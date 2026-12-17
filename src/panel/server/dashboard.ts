import {can,recordKeys,type Actor,type RecordKey} from "../model";
import {listRecords,listOrgs} from "./records";
import {db} from "./db";
export async function dashboard(a:Actor){
 const visible=recordKeys.filter(m=>can(a,m,"read"));
 const values=await Promise.all(visible.map(async m=>[m,await listRecords(a,m)] as const));
 const grouped=Object.fromEntries(values) as Partial<Record<RecordKey,any[]>>;
 const lead=grouped.oportunidades||[],appointments=grouped.agenda||[],projects=grouped.proyectos||[],tasks=grouped.tareas||[],income=grouped.ingresos||[];
 let clients=0,companies=0;
 if(can(a,"clientes","read"))clients=(await listOrgs(a,"individual")).length;if(can(a,"empresas","read"))companies=(await listOrgs(a,"company")).length;
 const active=appointments.filter(x=>["Solicitada","Confirmada","Reprogramada"].includes(x.data.estado));
 const paid=income.filter(x=>x.data.estado==="Pagado");
 const stats={newLeads:lead.filter(x=>x.data.estado==="Nueva").length,meetings:active.length,clients:clients+companies,activeProjects:projects.filter(x=>!["Finalizado","Pausado"].includes(x.data.estado)).length,openTasks:tasks.filter(x=>x.data.estado!=="Completada").length,paidTotal:paid.reduce((s,x)=>s+Number(x.data.valor||0),0),partnerTotal:paid.reduce((s,x)=>s+Number(x.data.participacion||0),0)};
 return{
  presentation: (await db.query("SELECT id FROM audit_events WHERE action='PRESENTATION_SEED' LIMIT 1")).rows.length>0,
  empty: values.every(([,rows])=>rows.length===0)&&clients+companies===0,
  stats,
  upcoming:active.sort((x,y)=>String(x.data.inicio).localeCompare(String(y.data.inicio))).slice(0,6),
  pipeline:["Nueva","Contactada","Calificada","Propuesta","Ganada","Perdida"].map(label=>({label,count:lead.filter(x=>x.data.estado===label).length})),
  channels:["Web","Instagram","WhatsApp","Referido","Otro"].map(label=>({label,count:[...lead,...appointments].filter(x=>x.data.origen===label).length})),
  tasks:tasks.filter(x=>x.data.estado!=="Completada").slice(0,5),projects:projects.slice(0,5),
  notifications:can(a,"notificaciones","read")?(await db.query("SELECT id,subject,status,created_at FROM outbox ORDER BY created_at DESC LIMIT 4")).rows:[],
 };
}
