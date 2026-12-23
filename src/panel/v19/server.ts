import {randomUUID} from "node:crypto";
import {z} from "zod";
import {db,transaction} from "../server/db";
import {HttpError,audit,json,readJson} from "../server/auth";
import {encrypt,decrypt} from "../server/security";
import {permit} from "../server/records";
import {can,isExternal,uuid,email,type Actor} from "../model";
import {enqueue,adminEmail,appLink,sendOne} from "../server/mail";
import {computeReport,reportKinds,reportTitles,reportFilename,type Report} from "./finance";
import {reportPdf} from "./pdf";
const version=z.object({version:z.number().int().positive()}).strict();
const reportInput=z.object({orgId:uuid,kind:z.enum(reportKinds),cutoff:z.string().length(10),periodStart:z.string().length(10).optional(),source:z.string().max(240000)}).strict();
const check=(condition:any,message:string,status=400)=>{if(!condition)throw new HttpError(status,message);};
const blob=(data:Buffer,name:string,mime:string)=>new Response(new Uint8Array(data),{headers:{"Content-Type":mime,"Content-Disposition":`attachment; filename="${name}"`,"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
export async function reports(req:Request,a:Actor,id?:string,action?:string){
 const ext=isExternal(a.role);const method=req.method;permit(a,"informes","read");
 if(method==="GET"&&!id){const r=await db.query("SELECT r.id,r.org_id,r.org_name,r.kind,r.cutoff::text,r.status,r.version,r.created_at,r.archived_at FROM financial_reports r JOIN organizations o ON o.id=r.org_id WHERE "+(ext?"r.org_id=$1 AND r.status='Aprobado' AND r.archived_at IS NULL AND o.archived_at IS NULL":can(a,"informes","restore")?"true":"r.archived_at IS NULL")+" ORDER BY r.created_at DESC LIMIT 300",ext?[a.orgId]:[]);return json({rows:r.rows});}
 if(method==="POST"&&!id){check(!ext,"Acceso denegado.",403);permit(a,"informes","create");const p=reportInput.parse(await readJson(req,1100000));let report:Report;try{report=computeReport(p.kind,p.cutoff,p.source,p.periodStart);}catch(e){throw new HttpError(400,(e as Error).message);}const ref=randomUUID();await transaction(async q=>{const org=(await q.query("SELECT name FROM organizations WHERE id=$1 AND archived_at IS NULL FOR SHARE",[p.orgId])).rows[0];check(org,"Entidad no disponible.",404);await q.query("INSERT INTO financial_reports(id,org_id,org_name,kind,cutoff,payload,created_by) VALUES($1,$2,$3,$4,$5,$6,$7)",[ref,p.orgId,org.name,p.kind,p.cutoff,encrypt(Buffer.from(JSON.stringify({report,source:p.source})),"report:"+ref),a.id]);await audit(q,a,"CREATE","informes",ref,"Informe creado");});return json({id:ref},201);}
 if(!id)throw new HttpError(404,"Operación no disponible.");uuid.parse(id);
 if(method==="GET"&&action==="pdf"){const r=(await db.query("SELECT r.* FROM financial_reports r JOIN organizations o ON o.id=r.org_id WHERE r.id=$1"+(ext?" AND r.org_id=$2 AND r.status='Aprobado' AND r.archived_at IS NULL AND o.archived_at IS NULL":""),ext?[id,a.orgId]:[id])).rows[0];check(r&&(!r.archived_at||can(a,"informes","restore")),"Informe no disponible.",404);const decoded=JSON.parse(decrypt(r.payload,"report:"+id).toString());const data=(decoded.report||decoded) as Report;return blob(reportPdf(data,r.org_name,r.status,id),reportFilename(r.org_name,data.kind,data.cutoff,id),"application/pdf");}
 if(action==="draft"&&method==="GET"){check(!ext,"Acceso denegado.",403);permit(a,"informes","update");const r=(await db.query("SELECT * FROM financial_reports WHERE id=$1 AND status='Borrador' AND archived_at IS NULL",[id])).rows[0];check(r,"Borrador no disponible.",404);const data=JSON.parse(decrypt(r.payload,"report:"+id).toString());return json({source:data.source,periodStart:data.report?.periodStart,cutoff:data.report?.cutoff,orgId:r.org_id,kind:r.kind,version:r.version});}
 if(action==="draft"&&method==="POST"){check(!ext,"Acceso denegado.",403);permit(a,"informes","update");const p=reportInput.extend({version:z.number().int().positive()}).parse(await readJson(req,1100000));let report:Report;try{report=computeReport(p.kind,p.cutoff,p.source,p.periodStart);}catch(e){throw new HttpError(400,(e as Error).message);}await transaction(async q=>{const r=(await q.query("SELECT * FROM financial_reports WHERE id=$1 FOR UPDATE",[id])).rows[0];check(r&&r.status==="Borrador"&&!r.archived_at,"Borrador no disponible.",404);check(r.version===p.version,"Actualiza la vista.",409);const org=(await q.query("SELECT name FROM organizations WHERE id=$1 AND archived_at IS NULL FOR SHARE",[p.orgId])).rows[0];check(org,"Entidad no disponible.",404);await q.query("UPDATE financial_reports SET org_id=$2,org_name=$3,kind=$4,cutoff=$5,payload=$6,version=version+1 WHERE id=$1",[id,p.orgId,org.name,p.kind,p.cutoff,encrypt(Buffer.from(JSON.stringify({report,source:p.source})),"report:"+id)]);await audit(q,a,"UPDATE","informes",id,"Borrador actualizado");});return json({ok:true});}
 check(!ext,"Acceso denegado.",403);check(method==="POST"&&["approve","archive","restore","notify"].includes(action||""),"Operación no disponible.",404);
 permit(a,"informes",action==="archive"?"delete":action==="restore"?"restore":"update");
 if(action==="approve"||action==="notify")check(a.role==="superadmin"||a.role==="admin"||a.role==="contador","Solo gestión o profesionales contables pueden aprobar o notificar.",403);
 const p=version.parse(await readJson(req));let notification:string|undefined;
 await transaction(async q=>{const r=(await q.query("SELECT * FROM financial_reports WHERE id=$1 FOR UPDATE",[id])).rows[0];check(r,"Informe no disponible.",404);check(r.version===p.version,"Actualiza la vista.",409);
 if(action==="approve"){check(!r.archived_at&&r.status==="Borrador","Solo se aprueban borradores activos.");await q.query("UPDATE financial_reports SET status='Aprobado',approved_by=$2,approved_at=now(),version=version+1 WHERE id=$1",[id,a.id]);}
 if(action==="archive"||action==="restore"){check(action==="archive"?!r.archived_at:!!r.archived_at,"El estado ha cambiado.",409);await q.query("UPDATE financial_reports SET archived_at="+(action==="archive"?"now()":"NULL")+",version=version+1 WHERE id=$1",[id]);}
 if(action==="notify"){check(!r.archived_at&&r.status==="Aprobado","Aprueba el informe antes de notificar.");const o=(await q.query("SELECT email FROM organizations WHERE id=$1 AND archived_at IS NULL",[r.org_id])).rows[0];check(o&&email.safeParse(o.email).success,"Configura el correo de la entidad.");notification=await enqueue(q,o.email,"Nuevo informe disponible en TSV","Tu informe está disponible en el portal privado de TSV. Ingresa con tus credenciales: "+appLink("/portal/informes"));await q.query("UPDATE financial_reports SET version=version+1 WHERE id=$1",[id]);}
 await audit(q,a,action!.toUpperCase(),"informes",id,"Acción sobre informe financiero");});
 return json({ok:true,sent:notification?await sendOne(notification):undefined,queued:!!notification});
}
export const candidateStatuses=["Nuevo","En revisión","Entrevista","Seleccionado","No seleccionado"] as const;
export async function candidates(req:Request,a:Actor,id?:string,action?:string){
 check(!isExternal(a.role),"Acceso denegado.",403);permit(a,"candidatos","read");
 if(req.method==="GET"&&!id){const r=await db.query("SELECT id,payload,status,version,created_at,archived_at FROM candidates "+(can(a,"candidatos","restore")?"":"WHERE archived_at IS NULL ")+"ORDER BY created_at DESC LIMIT 300");return json({rows:r.rows.map(({payload,...row})=>({...row,...JSON.parse(decrypt(payload,"candidate:"+row.id).toString())}))});}
 if(!id)throw new HttpError(404,"Operación no disponible.");uuid.parse(id);
 if(req.method==="GET"&&action==="cv"){const r=(await db.query("SELECT cv_encrypted,archived_at FROM candidates WHERE id=$1",[id])).rows[0];check(r&&(!r.archived_at||can(a,"candidatos","restore")),"Candidatura no disponible.",404);await audit(db,a,"DOWNLOAD","candidatos",id,"CV descargado");return blob(decrypt(r.cv_encrypted,"cv:"+id),"TSV-CV-"+id.slice(0,8)+".pdf","application/pdf");}
 check(req.method==="POST"&&["status","archive","restore"].includes(action||""),"Operación no disponible.",404);permit(a,"candidatos",action==="status"?"update":action==="archive"?"delete":"restore");
 const p=z.object({version:z.number().int().positive(),status:z.enum(candidateStatuses).optional()}).strict().parse(await readJson(req));
 await transaction(async q=>{const r=(await q.query("SELECT version,archived_at FROM candidates WHERE id=$1 FOR UPDATE",[id])).rows[0];check(r,"Candidatura no disponible.",404);check(r.version===p.version,"Actualiza la vista.",409);
 if(action==="status"){check(!r.archived_at&&p.status,"Selecciona un estado válido.");await q.query("UPDATE candidates SET status=$2,version=version+1 WHERE id=$1",[id,p.status]);}
 else {check(action==="archive"?!r.archived_at:!!r.archived_at,"El estado ha cambiado.",409);await q.query("UPDATE candidates SET archived_at="+(action==="archive"?"now()":"NULL")+",version=version+1 WHERE id=$1",[id]);}
 await audit(q,a,action!.toUpperCase(),"candidatos",id,"Candidatura actualizada");});return json({ok:true});
}
export async function createCandidate(input:{name:string;email:string;phone:string;profile:string},cv:Buffer){
 const id=randomUUID();let notification="";
 await transaction(async q=>{await q.query("INSERT INTO candidates(id,payload,cv_encrypted) VALUES($1,$2,$3)",[id,encrypt(Buffer.from(JSON.stringify(input)),"candidate:"+id),encrypt(cv,"cv:"+id)]);await audit(q,null,"CREATE","candidatos",id,"Candidatura web recibida");notification=await enqueue(q,process.env.TSV_HR_EMAIL||adminEmail(),"Nueva candidatura TSV","Se ha recibido una nueva candidatura. Consulta los detalles en el panel privado: "+appLink("/admin/candidatos"));});
 // Keep submission independent of SMTP; outbox remains retryable.
 if(notification)await sendOne(notification).catch(()=>false);
 return {id};
}
