import {randomUUID} from "node:crypto";
import {z} from "zod";
import {can,moduleKeys,actions,areaAllowed,rowVisible,isExternal,isManagement,recordSchema,schemaFor,configs,orgSchema,userInput,uuid,type Actor,type Entry,type RecordKey,type ModuleKey,type Action} from "../model";
import {db,transaction,type Executor} from "./db";
import {HttpError,audit} from "./auth";
import {encrypt,decrypt,hashPassword,randomToken} from "./security";
import {enqueue,sendOne,adminEmail,appLink} from "./mail";

export function permit(a:Actor,m:ModuleKey,act:Action){if(!can(a,m,act))throw new HttpError(403,"No tienes permiso para esta operación.");}
const selectRecord=`SELECT r.id,r.module,r.org_id,o.name AS org_name,r.assignee_id,u.name AS assignee_name,r.area,r.visibility,r.data,r.version,r.archived_at,r.created_at,r.updated_at,f.file_name,f.size AS file_size FROM records r LEFT JOIN organizations o ON r.org_id=o.id LEFT JOIN panel_users u ON r.assignee_id=u.id LEFT JOIN files f ON f.record_id=r.id`;
export async function listRecords(a:Actor,m:RecordKey,archived=false){
 permit(a,m,"read");
 if(archived && (!can(a,m,"restore")||isExternal(a.role)))throw new HttpError(403,"No tienes acceso a archivos.");
 const params:any[]=[m];
 let where="r.module=$1 AND "+(archived?"r.archived_at IS NOT NULL":"r.archived_at IS NULL");
 if(isExternal(a.role)){params.push(a.orgId);where+=` AND r.org_id=$${params.length} AND r.visibility='Cliente'`;if(m==="cotizaciones")where+=" AND r.data->>'estado'<>'Borrador'";}
 if(a.role==="tecnologia")where+=" AND r.area='Digital'";
 if(a.role==="contador")where+=" AND r.area='Contable'";
 const r=await db.query<Entry>(selectRecord+" WHERE "+where+" ORDER BY r.updated_at DESC LIMIT 1000",params);
 return r.rows.filter(row=>rowVisible(a,row));
}
export async function getRecord(a:Actor,m:RecordKey,id:string,action:Action="read",q:Executor=db,lock=false){
 uuid.parse(id);permit(a,m,action);
 const r=await q.query<Entry>(selectRecord+" WHERE r.module=$1 AND r.id=$2"+(lock?" FOR UPDATE OF r":""),[m,id]);
 const row=r.rows[0];
 if(!row||!rowVisible(a,row))throw new HttpError(404,"Registro no encontrado.");
 return row;
}
async function assertOrg(q:Executor,id:string|null,required:boolean){
 if(!id){if(required)throw new HttpError(400,"Selecciona un cliente o empresa.");return;}
 if(!(await q.query("SELECT id FROM organizations WHERE id=$1 AND archived_at IS NULL FOR SHARE",[id])).rows.length)throw new HttpError(400,"El cliente o empresa no está activo.");
}
async function assertAssignee(q:Executor,id:string|null){
 if(!id)return;
 if(!(await q.query("SELECT id FROM panel_users WHERE id=$1 AND active AND role NOT IN ('cliente','empresa')",[id])).rows.length)throw new HttpError(400,"El responsable seleccionado no está activo.");
}
async function checkAppointment(q:Executor,id:string,assigned:string|null,area:string,data:Record<string,any>){
 if(!["Confirmada","Reprogramada"].includes(data.estado))return;
 if(!assigned)throw new HttpError(400,"Asigna un profesional antes de confirmar la reunión.");
 // Table lock serializes confirmed schedule updates across transactions.
 await q.query("LOCK TABLE records IN SHARE ROW EXCLUSIVE MODE");
 const r=await q.query(`SELECT id FROM records WHERE module='agenda' AND archived_at IS NULL AND assignee_id=$1 AND id<>$2 AND data->>'estado' IN ('Confirmada','Reprogramada') AND (data->>'inicio')::timestamptz < $3::timestamptz + ($4::integer * interval '1 minute') AND (data->>'inicio')::timestamptz + ((data->>'duracion')::integer * interval '1 minute') > $3::timestamptz LIMIT 1`,[assigned,id,data.inicio,data.duracion]);
 if(r.rows.length)throw new HttpError(409,"El profesional ya tiene una reunión en ese horario.");
}
function externalEntry(a:Actor,m:RecordKey,p:ReturnType<typeof recordSchema.parse>){
 if(!isExternal(a.role))return p;
 p.orgId=a.orgId;p.assigneeId=null;p.visibility="Cliente";
 if(p.area==="Administrativa")p.area="Contable";
 if(m==="agenda")p.data={...p.data,estado:"Solicitada",correo:a.email,nombre:a.name,origen:"Web"};
 if(m==="solicitudes")p.data={...p.data,estado:"Abierta",respuesta:""};
 if(m==="documentos")p.data={...p.data,estado:"Solicitado"};
 return p;
}
export async function writeRecord(a:Actor,m:RecordKey,input:unknown,id?:string){
 const action=id?"update":"create";permit(a,m,action);
 const p=externalEntry(a,m,recordSchema.parse(input));
 const data=schemaFor(m).parse(p.data);
 if(!areaAllowed(a,p.area))throw new HttpError(403,"No tienes acceso a esa área.");
 if(p.visibility==="Cliente"&&!p.orgId)throw new HttpError(400,"Selecciona un cliente para compartir el registro.");
 if(["ingresos","oportunidades","tareas","canales"].includes(m) && p.visibility!=="Interno")throw new HttpError(400,"Este módulo es de uso interno.");
 const target=id??randomUUID();
 const notificationIds:string[]=[];
 await transaction(async q=>{
  if(m==="agenda")await q.query("LOCK TABLE records IN SHARE ROW EXCLUSIVE MODE");
  let previous:any=null;
  if(id){previous=await getRecord(a,m,id,"update",q,true);if(previous.archived_at)throw new HttpError(409,"Restaura el registro para editarlo.");if(previous.version!==p.version)throw new HttpError(409,"El registro ha cambiado. Actualiza la vista.");}
  await assertOrg(q,p.orgId,configs[m].orgRequired);
  await assertAssignee(q,p.assigneeId);
  if(m==="agenda")await checkAppointment(q,target,p.assigneeId,p.area,data);
  if(id)await q.query("UPDATE records SET org_id=$1,assignee_id=$2,area=$3,visibility=$4,data=$5,version=version+1,updated_at=now() WHERE id=$6",[p.orgId,p.assigneeId,p.area,p.visibility,JSON.stringify(data),target]);
  else await q.query("INSERT INTO records(id,module,org_id,assignee_id,area,visibility,data,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8)",[target,m,p.orgId,p.assigneeId,p.area,p.visibility,JSON.stringify(data),a.id]);
  await audit(q,a,id?"UPDATE":"CREATE",m,target,id?"Registro actualizado":"Registro creado");
  if(m==="agenda"){
   if(!id)notificationIds.push(await enqueue(q,adminEmail(),"Nueva solicitud de agenda TSV",`Nueva reunión: ${data.titulo}.\nFecha solicitada: ${data.inicio} (UTC).\nConsulta el detalle privado: ${appLink("/admin/agenda")}`));
   if(id&&typeof data.estado==="string"&&typeof data.correo==="string"&&typeof data.inicio==="string"&&["Confirmada","Reprogramada","Cancelada"].includes(data.estado)&&(previous.data.estado!==data.estado||previous.data.inicio!==data.inicio)){
    notificationIds.push(await enqueue(q,data.correo,"Actualización de tu reunión TSV",`Tu solicitud está ${String(data.estado).toLowerCase()}.\nFecha: ${new Intl.DateTimeFormat("es-CO",{dateStyle:"full",timeStyle:"short",timeZone:"America/Bogota"}).format(new Date(data.inicio))} (Colombia).\nModalidad: ${data.modalidad}.\nTSV Contadores.`));
   }
  }
 });
 await Promise.all(notificationIds.map(n=>sendOne(n).catch(()=>false)));
 return {id:target};
}
export async function archiveRecord(a:Actor,m:RecordKey,id:string,restore:boolean,version:number){
 const act=restore?"restore":"delete";permit(a,m,act);
 await transaction(async q=>{
  if(m==="agenda")await q.query("LOCK TABLE records IN SHARE ROW EXCLUSIVE MODE");
  const row=await getRecord(a,m,id,act,q,true);
  if(row.version!==version)throw new HttpError(409,"Actualiza la vista.");
  if(restore&&!row.archived_at||!restore&&row.archived_at)throw new HttpError(409,"El estado ha cambiado.");
  if(restore){await assertOrg(q,row.org_id,configs[m].orgRequired);if(m==="agenda")await checkAppointment(q,id,row.assignee_id,row.area,row.data);}
  await q.query("UPDATE records SET archived_at="+(restore?"NULL":"now()")+",version=version+1,updated_at=now() WHERE id=$1",[id]);
  await audit(q,a,restore?"RESTORE":"ARCHIVE",m,id,restore?"Registro restaurado":"Registro archivado");
 });
}
export async function listOrgs(a:Actor,type:"individual"|"company",archived=false){
 const m=type==="individual"?"clientes":"empresas";permit(a,m,"read");
 if(archived&&!can(a,m,"restore"))throw new HttpError(403,"No tienes acceso.");
 return (await db.query("SELECT id,name,type,email,phone,city,tax_id,notes,version,archived_at FROM organizations WHERE type=$1 AND archived_at IS "+(archived?"NOT NULL":"NULL")+" ORDER BY name LIMIT 1000",[type])).rows;
}
export async function writeOrg(a:Actor,type:"individual"|"company",input:unknown,id?:string){
 const m=type==="individual"?"clientes":"empresas";permit(a,m,id?"update":"create");
 const p=orgSchema.parse(input);if(p.type!==type)throw new HttpError(400,"Tipo de entidad incorrecto.");
 const target=id??randomUUID();
 await transaction(async q=>{
  if(id){
   const old=(await q.query("SELECT * FROM organizations WHERE id=$1 AND type=$2 FOR UPDATE",[uuid.parse(id),type])).rows[0];
   if(!old)throw new HttpError(404,"Entidad no encontrada.");if(old.archived_at||p.version!==old.version)throw new HttpError(409,"Actualiza la vista.");
   await q.query("UPDATE organizations SET name=$1,email=$2,phone=$3,city=$4,tax_id=$5,notes=$6,version=version+1,updated_at=now() WHERE id=$7",[p.name,p.email,p.phone,p.city,p.taxId,p.notes,id]);
  }else await q.query("INSERT INTO organizations(id,type,name,email,phone,city,tax_id,notes) VALUES($1,$2,$3,$4,$5,$6,$7,$8)",[target,type,p.name,p.email,p.phone,p.city,p.taxId,p.notes]);
  await audit(q,a,id?"UPDATE":"CREATE",m,target,"Entidad guardada");
 });return {id:target};
}
export async function archiveOrg(a:Actor,type:"individual"|"company",id:string,restore:boolean,version:number){
 const m=type==="individual"?"clientes":"empresas";permit(a,m,restore?"restore":"delete");
 await transaction(async q=>{
  const org=(await q.query("SELECT * FROM organizations WHERE id=$1 AND type=$2 FOR UPDATE",[uuid.parse(id),type])).rows[0];
  if(!org)throw new HttpError(404,"Entidad no encontrada.");
  if(org.version!==version||!!org.archived_at!==restore)throw new HttpError(409,"Actualiza la vista.");
  if(!restore){
   await q.query("DELETE FROM sessions WHERE user_id IN (SELECT id FROM panel_users WHERE org_id=$1)",[id]);
  }
  await q.query("UPDATE organizations SET archived_at="+(restore?"NULL":"now()")+",version=version+1,updated_at=now() WHERE id=$1",[id]);await audit(q,a,restore?"RESTORE":"ARCHIVE",m,id,"Estado de entidad actualizado");
 });
}
export async function listUsers(a:Actor){
 permit(a,"usuarios","read");
 return (await db.query("SELECT u.id,u.name,u.email,u.role,u.org_id,o.name AS org_name,u.active,u.permissions,u.version,u.must_change,(u.mfa_secret IS NOT NULL) AS mfa_enabled FROM panel_users u LEFT JOIN organizations o ON o.id=u.org_id ORDER BY u.name LIMIT 1000")).rows;
}
export function authorizeUserChange(a:Actor,old:any,p:any){
 if(!isManagement(a.role))throw new HttpError(403,"Permiso insuficiente.");
 if(a.role!=="superadmin" && (old?.role==="superadmin"||old?.role==="admin"||p.role==="superadmin"||p.role==="admin"))throw new HttpError(403,"Solo el superadministrador puede modificar privilegios elevados.");
 if(a.role!=="superadmin"){
  for(const target of [old,p].filter(Boolean)){
   const t:Actor={...a,role:target.role,permissions:target.permissions||{},orgId:target.orgId??target.org_id??null,mustChange:false};
   for(const m of moduleKeys)for(const ac of actions)if(can(t,m,ac)&&!can(a,m,ac))throw new HttpError(403,"Solo el superadministrador puede gestionar una cuenta con permisos superiores a los tuyos.");
  }
 }
 if(old?.id===a.id&&(old.role!==p.role||!p.active||JSON.stringify(old.permissions)!==JSON.stringify(p.permissions)||old.email!==p.email))throw new HttpError(400,"No puedes reducir o modificar tus propios privilegios desde este módulo.");
}
export async function writeUser(a:Actor,input:unknown,id?:string){
 permit(a,"usuarios",id?"update":"create");const p=userInput.parse(input);
 const target=id??randomUUID();const temporary=id?undefined:"Tsv!"+randomToken(21);
 const hashed=temporary?await hashPassword(temporary):"";
 await transaction(async q=>{
  await q.query("LOCK TABLE panel_users IN SHARE ROW EXCLUSIVE MODE");
  const old=id?(await q.query("SELECT * FROM panel_users WHERE id=$1 FOR UPDATE",[uuid.parse(id)])).rows[0]:null;
  if(id&&!old)throw new HttpError(404,"Usuario no encontrado.");
  if(old&&old.version!==p.version)throw new HttpError(409,"Actualiza la vista.");
  authorizeUserChange(a,old,p);
  if(p.orgId){
   const o=(await q.query("SELECT type FROM organizations WHERE id=$1 AND archived_at IS NULL FOR SHARE",[p.orgId])).rows[0];
   if(!o || (p.role==="empresa"&&o.type!=="company")||(p.role==="cliente"&&o.type!=="individual"))throw new HttpError(400,"La entidad no corresponde al perfil.");
  }
  if(old?.role==="superadmin"&&old.active&&(!p.active||p.role!=="superadmin")){
   const total=Number((await q.query("SELECT count(*) AS count FROM panel_users WHERE role='superadmin' AND active")).rows[0].count);
   if(total<=1)throw new HttpError(409,"Debe existir al menos un superadministrador activo.");
  }
  if(id){await q.query("UPDATE panel_users SET name=$1,email=$2,role=$3,org_id=$4,active=$5,permissions=$6,version=version+1,updated_at=now() WHERE id=$7",[p.name,p.email,p.role,p.orgId,p.active,JSON.stringify(p.permissions),id]);await q.query("DELETE FROM sessions WHERE user_id=$1 AND user_id<>$2",[id,a.id]);}
  else await q.query("INSERT INTO panel_users(id,name,email,role,org_id,active,permissions,password_hash,must_change) VALUES($1,$2,$3,$4,$5,$6,$7,$8,true)",[target,p.name,p.email,p.role,p.orgId,p.active,JSON.stringify(p.permissions),hashed]);
  await audit(q,a,id?"UPDATE":"CREATE","usuarios",target,"Usuario y permisos guardados");
 });return {id:target,temporaryPassword:temporary};
}
export async function resetUser(a:Actor,id:string){
 permit(a,"usuarios","update");
 if(id===a.id)throw new HttpError(400,"Utiliza tu perfil para cambiar tu contraseña.");
 const temporary="Tsv!"+randomToken(21),hash=await hashPassword(temporary);
 await transaction(async q=>{
  const old=(await q.query("SELECT * FROM panel_users WHERE id=$1 FOR UPDATE",[uuid.parse(id)])).rows[0];
  if(!old)throw new HttpError(404,"Usuario no encontrado.");
  authorizeUserChange(a,old,{...old,permissions:old.permissions});
  if(old.mfa_secret && a.role!=="superadmin")throw new HttpError(403,"Solo un superadministrador puede recuperar un acceso protegido.");
  await q.query("UPDATE panel_users SET password_hash=$1,must_change=true,mfa_secret=NULL,mfa_pending=NULL,last_totp_step=-1,version=version+1 WHERE id=$2",[hash,id]);
  await q.query("DELETE FROM sessions WHERE user_id=$1",[id]);await audit(q,a,"RESET","usuarios",id,"Acceso recuperado; sesiones revocadas");
 });return {temporaryPassword:temporary};
}
export async function lookup(a:Actor){
 if(isExternal(a.role))return {organizations:[],assignees:[]};
 // Limited labels only for record association; no personal contact details.
 const organizations=(await db.query("SELECT id,name,type FROM organizations WHERE archived_at IS NULL ORDER BY name LIMIT 1000")).rows;
 const assignees=(await db.query("SELECT id,name,role FROM panel_users WHERE active AND role NOT IN ('cliente','empresa') ORDER BY name LIMIT 1000")).rows;return{organizations,assignees};
}
export async function uploadFile(a:Actor,id:string,file:File){
 if(file.size<1||file.size>2_500_000)throw new HttpError(400,"El archivo debe ser de máximo 2,5 MB.");
 const filename=file.name.replace(/[^\p{L}\p{N}._ -]/gu,"_").slice(0,120),ext=filename.toLowerCase().split(".").pop();
 const bytes=Buffer.from(await file.arrayBuffer());let mime:string;
 if(ext==="pdf"&&bytes.subarray(0,5).toString()==="%PDF-")mime="application/pdf";
 else if(ext==="csv"&&!bytes.includes(0))mime="text/csv";
 else if(ext==="txt"&&!bytes.includes(0))mime="text/plain";
 else throw new HttpError(400,"Solo se admiten archivos PDF, CSV y TXT válidos.");
 await transaction(async q=>{
  // A client may upload to its own document record but not alter protected metadata.
  const row=await getRecord(a,"documentos",id,isExternal(a.role)?"create":"update",q,true);
  if(row.archived_at)throw new HttpError(409,"Documento archivado.");
  if(isExternal(a.role)&&(await q.query("SELECT record_id FROM files WHERE record_id=$1",[id])).rows.length)throw new HttpError(409,"Este archivo ya fue cargado; crea una nueva solicitud.");
  await q.query("INSERT INTO files(record_id,file_name,mime,size,encrypted) VALUES($1,$2,$3,$4,$5) ON CONFLICT(record_id) DO UPDATE SET file_name=excluded.file_name,mime=excluded.mime,size=excluded.size,encrypted=excluded.encrypted,created_at=now()",[id,filename,mime,bytes.length,encrypt(bytes,"file:"+id)]);
  await q.query("UPDATE records SET data=jsonb_set(data,'{estado}','\"Recibido\"'::jsonb),version=version+1,updated_at=now() WHERE id=$1",[id]);
  await audit(q,a,"UPLOAD","documentos",id,"Archivo privado cargado");
 });
}
export async function downloadFile(a:Actor,id:string){
 const r=await getRecord(a,"documentos",id);if(r.archived_at)throw new HttpError(404,"Documento no disponible.");
 const f=(await db.query("SELECT * FROM files WHERE record_id=$1",[id])).rows[0];if(!f)throw new HttpError(404,"Archivo no encontrado.");
 await audit(db,a,"DOWNLOAD","documentos",id,"Descarga de archivo privado");
 const bytes=decrypt(f.encrypted,"file:"+id);
 return new Response(new Uint8Array(bytes),{headers:{"Content-Type":"application/octet-stream","Content-Disposition":`attachment; filename*=UTF-8''${encodeURIComponent(f.file_name)}`,"Cache-Control":"no-store, private","X-Content-Type-Options":"nosniff"}});
}
