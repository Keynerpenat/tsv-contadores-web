import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import type {Actor,Role,PermissionMap} from "../model";
import { db, transaction, type Executor } from "./db";
import { randomToken,hashToken,hashPassword,verifyPassword,equal,decrypt,verifyTotp } from "./security";

export class HttpError extends Error {constructor(public status:number,message:string,public code?:string){super(message);}}
export const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store, private","X-Content-Type-Options":"nosniff"}});
export function errorResponse(e:unknown){
  if(e instanceof HttpError)return json({error:e.message,code:e.code},e.status);
  if(e instanceof z.ZodError)return json({error:e.issues.map(x=>`${x.path.join(".")||"Datos"}: ${x.message}`).join(" · ")},400);
  const c=(e as any)?.code;
  if(c==="23505")return json({error:"Ya existe un registro con ese valor."},409);
  if(c==="23503")return json({error:"Este registro tiene dependencias."},409);
  console.error("[TSV] internal request failure",e instanceof Error?e.name:"Unknown");
  return json({error:"No se pudo completar la operación. Verifica la conexión o inténtalo nuevamente."},503);
}
const localHttp=()=>!process.env.VERCEL&&process.env.TSV_ALLOW_HTTP==="true"&&!!process.env.TSV_LOCAL_DB&&!process.env.DATABASE_URL;
const cookieName=()=>localHttp()?"tsv_local_session":"__Host-tsv_session";
export const cookieOpts=()=>({httpOnly:true,secure:!localHttp(),sameSite:"strict" as const,path:"/",maxAge:8*60*60});
export type Session={actor:Actor;csrf:string;hash:string};
export function checkOrigin(req:Request){
  const origin=req.headers.get("origin");
  const expected=process.env.APP_ORIGIN || (localHttp()?new URL(req.url).origin:null);
  if(!expected||!origin||origin!==expected||req.headers.get("sec-fetch-site")==="cross-site")throw new HttpError(403,"Origen de solicitud no permitido.");
}
export async function readJson(req:Request,max=50000){
  const content=req.headers.get("content-type")||"";
  if(!content.startsWith("application/json"))throw new HttpError(415,"Formato de solicitud no permitido.");
  const length=Number(req.headers.get("content-length")||0);
  if(length>max)throw new HttpError(413,"Solicitud demasiado grande.");
  const text=await req.text();if(Buffer.byteLength(text)>max)throw new HttpError(413,"Solicitud demasiado grande.");
  try{return JSON.parse(text);}catch{throw new HttpError(400,"JSON inválido.");}
}
export async function getSession():Promise<Session|null>{
  const token=(await cookies()).get(cookieName())?.value;
  if(!token || !/^[A-Za-z0-9_-]{43}$/.test(token))return null;
  const h=hashToken(token);
  const r=await db.query(`SELECT s.csrf_token,u.id,u.name,u.email,u.role,u.org_id,u.permissions,u.must_change,(u.mfa_secret IS NOT NULL) AS mfa_enabled
  FROM sessions s JOIN panel_users u ON u.id=s.user_id LEFT JOIN organizations o ON o.id=u.org_id
  WHERE s.token_hash=$1 AND s.expires_at>now() AND u.active=true AND (u.org_id IS NULL OR (o.archived_at IS NULL AND o.id IS NOT NULL))`,[h]);
  const u=r.rows[0];if(!u)return null;
  return {actor:{id:u.id,name:u.name,email:u.email,role:u.role as Role,orgId:u.org_id,permissions:u.permissions as PermissionMap,mustChange:u.must_change,mfaEnabled:u.mfa_enabled},csrf:u.csrf_token,hash:h};
}
export async function requireSession(req?:Request,mutate=false,allowPassword=false){
  const s=await getSession();if(!s)throw new HttpError(401,"Inicia sesión.");
  if(mutate){if(!req)throw new Error("Missing request");checkOrigin(req);if(!equal(req.headers.get("x-tsv-csrf")||"",s.csrf))throw new HttpError(403,"Sesión no válida para esta operación.");}
  if(!allowPassword&&s.actor.mustChange)throw new HttpError(403,"Cambia tu contraseña antes de continuar.","password_required");
  return s;
}
export async function audit(q:Executor,actor:Actor|null,action:string,module:string,target:string|null,summary:string){
  await q.query("INSERT INTO audit_events(id,actor_id,actor_name,action,module,target_id,summary) VALUES($1,$2,$3,$4,$5,$6,$7)",[randomUUID(),actor?.id??null,actor?.name??"Web pública",action,module,target,summary.slice(0,200)]);
}
export async function rateLimit(key:string,limit:number,seconds=900){
  const r=await db.query(`INSERT INTO rate_limits(key,count,window_start) VALUES($1,1,now()) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN rate_limits.window_start<now()-($2::integer * interval '1 second') THEN 1 ELSE rate_limits.count+1 END,window_start=CASE WHEN rate_limits.window_start<now()-($2::integer * interval '1 second') THEN now() ELSE rate_limits.window_start END RETURNING count`,[hashToken(key),seconds]);
  if(Number(r.rows[0].count)>limit)throw new HttpError(429,"Demasiados intentos. Espera unos minutos antes de volver a intentarlo.");
}
function clientBucket(req:Request){
  // On Vercel the platform-supplied header is preferred. Otherwise the email limiter and shared bucket are authoritative.
  const ip=process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim():null;
  return ip||"local";
}
export async function login(req:Request){
  checkOrigin(req);
  const body=z.object({email:z.string().email().max(254).transform(v=>v.toLowerCase()),password:z.string().min(1).max(128),code:z.string().max(6).optional().default("")}).strict().parse(await readJson(req));
  await rateLimit("login-ip:"+clientBucket(req),50);
  await rateLimit("login-email:"+body.email,8);
  const u=(await db.query("SELECT * FROM panel_users WHERE email=$1",[body.email])).rows[0];
  const dummy="scrypt-v1$"+"0".repeat(32)+"$"+"0".repeat(128);
  const pass=await verifyPassword(body.password,u?.password_hash??dummy);
  if(!u||!pass||!u.active)throw new HttpError(401,"Correo o credenciales incorrectos.");
  if(u.org_id && !(await db.query("SELECT id FROM organizations WHERE id=$1 AND archived_at IS NULL",[u.org_id])).rows.length)throw new HttpError(401,"Correo o credenciales incorrectos.");
  let step:number|null=null;
  if(u.mfa_secret){
    if(!body.code)throw new HttpError(428,"Introduce el código de tu aplicación de autenticación.","mfa_required");
    step=verifyTotp(decrypt(u.mfa_secret,"mfa:"+u.id).toString(),body.code,Number(u.last_totp_step));
    if(step===null)throw new HttpError(401,"Código de verificación incorrecto.");
  }
  const token=randomToken(),csrf=randomToken();
  const actor:Actor={id:u.id,name:u.name,email:u.email,role:u.role,orgId:u.org_id,permissions:u.permissions,mustChange:u.must_change,mfaEnabled:!!u.mfa_secret};
  await transaction(async q=>{
    if(step!==null){
      const updated=await q.query("UPDATE panel_users SET last_totp_step=$1 WHERE id=$2 AND last_totp_step<$1 AND active=true RETURNING id",[step,u.id]);
      if(!updated.rows.length)throw new HttpError(401,"Código ya utilizado.");
    }
    const current=(await q.query("SELECT active,password_hash,version FROM panel_users WHERE id=$1 FOR UPDATE",[u.id])).rows[0];
    if(!current?.active||current.password_hash!==u.password_hash||current.version!==u.version)throw new HttpError(401,"Las credenciales han cambiado. Inicia sesión de nuevo.");
    await q.query("DELETE FROM sessions WHERE expires_at<=now()");
    await q.query("INSERT INTO sessions(token_hash,csrf_token,user_id,expires_at) VALUES($1,$2,$3,now()+interval '8 hours')",[hashToken(token),csrf,u.id]);
    await q.query("DELETE FROM rate_limits WHERE key=$1",[hashToken("login-email:"+body.email)]);
    await audit(q,actor,"LOGIN","seguridad",u.id,"Inicio de sesión");
  });
  const result=json({actor,csrf});
  result.cookies.set(cookieName(),token,cookieOpts());return result;
}
export async function logout(req:Request){
  const s=await requireSession(req,true,true);
  await transaction(async q=>{await q.query("DELETE FROM sessions WHERE token_hash=$1",[s.hash]);await audit(q,s.actor,"LOGOUT","seguridad",s.actor.id,"Sesión cerrada");});
  const result=json({ok:true});result.cookies.set(cookieName(),"",{...cookieOpts(),maxAge:0});return result;
}
export async function updatePassword(s:Session,old:string,newPassword:string){
  const user=(await db.query("SELECT password_hash FROM panel_users WHERE id=$1",[s.actor.id])).rows[0];
  await rateLimit("password:"+s.actor.id,5);
  if(!user||!await verifyPassword(old,user.password_hash))throw new HttpError(400,"Contraseña actual incorrecta.");
  if(old===newPassword)throw new HttpError(400,"Elige una contraseña distinta.");
  const hashed=await hashPassword(newPassword);
  await transaction(async q=>{
    const changed=await q.query("UPDATE panel_users SET password_hash=$1,must_change=false,version=version+1,updated_at=now() WHERE id=$2 AND password_hash=$3 RETURNING id",[hashed,s.actor.id,user.password_hash]);
    if(!changed.rows.length)throw new HttpError(409,"La contraseña ha cambiado.");
    await q.query("DELETE FROM sessions WHERE user_id=$1 AND token_hash<>$2",[s.actor.id,s.hash]);
    await audit(q,s.actor,"PASSWORD","seguridad",s.actor.id,"Contraseña actualizada");
  });
}
