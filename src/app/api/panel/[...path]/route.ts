import {reports,candidates} from "@/panel/v19/server";
import {z} from "zod";
import {randomUUID} from "node:crypto";
import {roles,isExternal,isManagement,effectiveRole,moduleKeys,recordKeys,uuid,passwordSchema,can,type Actor,type RecordKey} from "@/panel/model";
import {HttpError,json,errorResponse,getSession,requireSession,readJson,login,logout,updatePassword,audit,rateLimit} from "@/panel/server/auth";
import {db,transaction} from "@/panel/server/db";
import {listRecords,writeRecord,archiveRecord,listOrgs,writeOrg,archiveOrg,listUsers,writeUser,resetUser,lookup,uploadFile,downloadFile,permit} from "@/panel/server/records";
import {dashboard} from "@/panel/server/dashboard";
import {encrypt,decrypt,newTotpSecret,verifyTotp,verifyPassword} from "@/panel/server/security";
import {sendOne} from "@/panel/server/mail";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=30;
type Context={params:Promise<{path:string[]}>};
const versionInput=z.object({version:z.number().int().positive()}).strict();
function enforceMfa(a:Actor){
 if((process.env.VERCEL==="1"||process.env.TSV_REQUIRE_MFA==="true")&&isManagement(a.role)&&!a.mfaEnabled)throw new HttpError(403,"Activa la verificación en dos pasos antes de acceder al panel.","mfa_setup_required");
}
async function preview(req:Request,a:Actor){
 const u=new URL(req.url),view=u.searchParams.get("view"),org=u.searchParams.get("org");
 if(!view&&!org)return a;
 if(a.role!=="superadmin"||!roles.includes(view as any))throw new HttpError(403,"Vista no autorizada.");
 if(view==="superadmin")return a;
 if(view==="cliente"||view==="empresa"){
  const row=org?(await db.query("SELECT type FROM organizations WHERE id=$1 AND archived_at IS NULL",[uuid.parse(org)])).rows[0]:null;
  if(!row||row.type!==(view==="cliente"?"individual":"company"))throw new HttpError(400,"Selecciona una entidad válida para la vista de cliente.");
 }
 return effectiveRole(a,view as any,isExternal(view as any)?org:null);
}
async function handler(req:Request,context:Context){
 try{
 const [group,param,sub,...rest]= (await context.params).path;
 if(rest.length)throw new HttpError(404,"Ruta no encontrada.");
 const method=req.method;
 if(group==="login"&&method==="POST"&&!param)return await login(req);
 if(group==="logout"&&method==="POST"&&!param)return await logout(req);
 const isMutation=method!=="GET";
 const s=await requireSession(req,isMutation,["session","password","mfa"].includes(group));
 if(group==="session"&&method==="GET"&&!param)return json({actor:s.actor,csrf:s.csrf,mfaRequired:(process.env.VERCEL==="1"||process.env.TSV_REQUIRE_MFA==="true")&&isManagement(s.actor.role)});
 if(group==="password"&&method==="POST"&&!param){
   const b=z.object({current:z.string().min(1).max(128),password:passwordSchema}).strict().parse(await readJson(req));
   await updatePassword(s,b.current,b.password);return json({ok:true});
 }
 if(group==="mfa"&&method==="POST"){
   if(s.actor.mustChange)throw new HttpError(403,"Cambia la contraseña primero.");
   await rateLimit("mfa:"+s.actor.id,10);
   if(param==="start"){
     const b=z.object({password:z.string().max(128)}).strict().parse(await readJson(req));
     const u=(await db.query("SELECT password_hash,mfa_secret FROM panel_users WHERE id=$1",[s.actor.id])).rows[0];
     if(u.mfa_secret)throw new HttpError(409,"La verificación ya está activada.");
     if(!await verifyPassword(b.password,u.password_hash))throw new HttpError(400,"Contraseña incorrecta.");
     const secret=newTotpSecret();await db.query("UPDATE panel_users SET mfa_pending=$1 WHERE id=$2",[encrypt(Buffer.from(secret),"mfa:"+s.actor.id),s.actor.id]);
     return json({secret,uri:`otpauth://totp/TSV:${encodeURIComponent(s.actor.email)}?secret=${secret}&issuer=TSV&digits=6&period=30`});
   }
   if(param==="enable"){
     const b=z.object({code:z.string().regex(/^\d{6}$/)}).strict().parse(await readJson(req));
     await transaction(async q=>{
      const u=(await q.query("SELECT mfa_pending,mfa_secret FROM panel_users WHERE id=$1 FOR UPDATE",[s.actor.id])).rows[0];
      if(!u.mfa_pending||u.mfa_secret)throw new HttpError(400,"Inicia primero la configuración.");
      const step=verifyTotp(decrypt(u.mfa_pending,"mfa:"+s.actor.id).toString(),b.code);
      if(step===null)throw new HttpError(400,"Código incorrecto.");
      await q.query("UPDATE panel_users SET mfa_secret=mfa_pending,mfa_pending=NULL,last_totp_step=$1,version=version+1 WHERE id=$2",[step,s.actor.id]);
      await q.query("DELETE FROM sessions WHERE user_id=$1 AND token_hash<>$2",[s.actor.id,s.hash]);await audit(q,s.actor,"MFA","seguridad",s.actor.id,"Segundo factor activado");
     });return json({ok:true});
   }
   throw new HttpError(404,"Operación desconocida.");
 }
 enforceMfa(s.actor);
 const url=new URL(req.url);
 if(isMutation&&(url.searchParams.has("view")||url.searchParams.has("org")))throw new HttpError(403,"Las vistas de rol son de solo lectura.");
 const a=await preview(req,s.actor);
 if(group==="informes")return await reports(req,a,param,sub);
 if(group==="candidatos")return await candidates(req,a,param,sub);
 if(group==="dashboard"&&method==="GET"&&!param)return json(await dashboard(a));
 if(group==="lookups"&&method==="GET"&&!param)return json(await lookup(a));
 if(group==="records"&&param&&recordKeys.includes(param as any)){
  const m=param as RecordKey;
  if(method==="GET"&&!sub)return json({rows:await listRecords(a,m,url.searchParams.get("archived")==="1")});
  if(method==="POST"&&!sub)return json(await writeRecord(a,m,await readJson(req)),201);
  if(!sub)throw new HttpError(404,"Registro no encontrado.");
  uuid.parse(sub);
  if(method==="PATCH")return json(await writeRecord(a,m,await readJson(req),sub));
  if(method==="DELETE"||method==="PUT"){const v=versionInput.parse(await readJson(req));await archiveRecord(a,m,sub,method==="PUT",v.version);return json({ok:true});}
 }
 if(group==="organizations"&&["clientes","empresas"].includes(param)){
  const type=param==="clientes"?"individual":"company";
  if(method==="GET"&&!sub)return json({rows:await listOrgs(a,type,url.searchParams.get("archived")==="1")});
  if(method==="POST"&&!sub)return json(await writeOrg(a,type,await readJson(req)),201);
  if(!sub)throw new HttpError(404,"Entidad no encontrada.");
  if(method==="PATCH")return json(await writeOrg(a,type,await readJson(req),sub));
  if(method==="DELETE"||method==="PUT"){const v=versionInput.parse(await readJson(req));await archiveOrg(a,type,sub,method==="PUT",v.version);return json({ok:true});}
 }
 if(group==="users"){
  if(method==="GET"&&!param)return json({rows:await listUsers(a)});
  if(method==="POST"&&!param)return json(await writeUser(a,await readJson(req)),201);
  if(param&&method==="PATCH"&&!sub)return json(await writeUser(a,await readJson(req),param));
  if(param&&method==="POST"&&sub==="reset")return json(await resetUser(a,param));
 }
 if(group==="files"&&param&&!sub){
  uuid.parse(param);
  if(method==="GET")return await downloadFile(a,param);
  if(method==="POST"){
   if(Number(req.headers.get("content-length")||0)>2_600_000)throw new HttpError(413,"Archivo demasiado grande.");
   const form=await req.formData();const file=form.get("file");
   if(!(file instanceof File))throw new HttpError(400,"Selecciona un archivo.");
   await uploadFile(a,param,file);return json({ok:true});
  }
 }
 if(group==="audit"&&method==="GET"&&!param){
  permit(a,"auditoria","read");return json({rows:(await db.query("SELECT id,actor_name,action,module,target_id,summary,created_at FROM audit_events ORDER BY created_at DESC LIMIT 500")).rows});
 }
 if(group==="outbox"){
  if(method==="GET"&&!param){permit(a,"notificaciones","read");return json({rows:(await db.query("SELECT id,recipient,subject,status,attempts,last_error,created_at,updated_at FROM outbox ORDER BY created_at DESC LIMIT 500")).rows,configured:!!process.env.SMTP_HOST&&!!process.env.SMTP_FROM});}
  if(method==="POST"&&param&&!sub){permit(a,"notificaciones","update");uuid.parse(param);if(!process.env.SMTP_HOST||!process.env.SMTP_FROM)throw new HttpError(409,"Configura el servicio SMTP antes de reintentar.");const result=await sendOne(param);await audit(db,s.actor,"RETRY","notificaciones",param,"Reintento de notificación");return json({sent:result});}
 }
 throw new HttpError(404,"Ruta no encontrada.");
 }catch(e){return errorResponse(e);}
}
export const GET=handler;export const POST=handler;export const PATCH=handler;export const PUT=handler;export const DELETE=handler;
