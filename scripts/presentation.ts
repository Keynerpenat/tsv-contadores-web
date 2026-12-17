/** Semilla de presentación: exclusivamente base aislada de pruebas, nunca producción. */
import {loadEnvConfig} from "@next/env";
import {randomUUID,randomBytes} from "node:crypto";
import {closeDB,transaction} from "../src/panel/server/db";
import {hashPassword,encrypt} from "../src/panel/server/security";
import {schemaFor,colombiaLocal,type RecordKey} from "../src/panel/model";
loadEnvConfig(process.cwd());
async function run(){
 const local=!process.env.DATABASE_URL&&!!process.env.TSV_LOCAL_DB&&process.env.TSV_DEMO==="true";
 if(process.env.VERCEL||process.env.TSV_CONFIRM_PRESENTATION!=="TSV_PREVIEW_ONLY")throw new Error("Confirma explícitamente que la base es exclusiva de presentación: TSV_CONFIRM_PRESENTATION=TSV_PREVIEW_ONLY.");
 if(!local){
   if(!process.env.DATABASE_URL)throw new Error("Falta DATABASE_URL de la base de Preview.");
   const origin=new URL(process.env.APP_ORIGIN||"");
   if(origin.protocol!=="https:"||!origin.hostname.endsWith(".vercel.app")||!origin.hostname.includes("-git-")||origin.pathname!=="/")throw new Error("APP_ORIGIN debe ser el dominio estable de la rama Preview de Vercel, no el de producción.");
   if(!process.env.TSV_ADMIN_EMAIL)throw new Error("Falta TSV_ADMIN_EMAIL.");
 }
 if(!/^[a-fA-F0-9]{64}$/.test(process.env.TSV_ENCRYPTION_KEY||""))throw new Error("Falta TSV_ENCRYPTION_KEY.");
 // No crea ni cambia credenciales del administrador. Las cuentas ficticias quedan inactivas.
 const hash=await hashPassword(randomBytes(48).toString("base64url"));
 const today=colombiaLocal(new Date().toISOString()).slice(0,10),day=(plus:number)=>new Date(new Date(today+"T12:00:00Z").getTime()+plus*86400000).toISOString().slice(0,10);
 const iso=(offset:number,t:string)=>new Date(day(offset)+"T"+t+"-05:00").toISOString();
 const seeded=await transaction(async q=>{
 if(!local)await q.query("LOCK TABLE organizations, records, panel_users, outbox, audit_events IN SHARE ROW EXCLUSIVE MODE");
 if((await q.query("SELECT id FROM audit_events WHERE action='PRESENTATION_SEED' LIMIT 1")).rows.length)return false;
 const adminRows=(await q.query("SELECT id,name,email,role,active FROM panel_users")).rows;
 if(adminRows.length!==1||adminRows[0].role!=="superadmin"||!adminRows[0].active||adminRows[0].email.toLowerCase()!==(process.env.TSV_ADMIN_EMAIL||"").toLowerCase())throw new Error("Se requiere una base exclusiva de presentación con únicamente el superadministrador previamente creado.");
 const counts=(await q.query("SELECT (SELECT count(*) FROM organizations) AS orgs,(SELECT count(*) FROM records) AS records,(SELECT count(*) FROM outbox) AS outbox")).rows[0];
 if(Number(counts.orgs)||Number(counts.records)||Number(counts.outbox))throw new Error("La base ya contiene información operativa. No se realizará ningún cambio.");
 const admin=adminRows[0].id,staff=admin,company=randomUUID(),client=randomUUID(),org2=randomUUID(),org3=randomUUID();
 const orgs=[{id:company,name:"Grupo Costa Empresarial (demo)",type:"company",email:"contacto@example.test",city:"Cartagena de Indias"},{id:client,name:"María Torres (demo)",type:"individual",email:"maria@example.test",city:"Barranquilla"},{id:org2,name:"Servicios Bahía (demo)",type:"company",email:"bahia@example.test",city:"Santa Marta"},{id:org3,name:"Inversiones Faro (demo)",type:"company",email:"faro@example.test",city:"Cartagena de Indias"}];
 for(const o of orgs)await q.query("INSERT INTO organizations(id,name,type,email,city) VALUES($1,$2,$3,$4,$5)",[o.id,o.name,o.type,o.email,o.city]);
 const users=[{id:randomUUID(),name:"Laura · Profesional demo",email:"contador@example.test",role:"contador",org:null},{id:randomUUID(),name:"Equipo comercial · Demo",email:"comercial@example.test",role:"comercial",org:null},{id:randomUUID(),name:"Tecnología · Demo",email:"digital@example.test",role:"tecnologia",org:null},{id:randomUUID(),name:"Empresa demo",email:"empresa@example.test",role:"empresa",org:company},{id:randomUUID(),name:"María Torres (demo)",email:"cliente@example.test",role:"cliente",org:client}];
 for(const u of users)await q.query("INSERT INTO panel_users(id,name,email,role,org_id,password_hash,must_change,active) VALUES($1,$2,$3,$4,$5,$6,true,false)",[u.id,u.name,u.email,u.role,u.org,hash]);
 const add=async(m:RecordKey,org:string|null,data:any,area="Contable",visibility="Interno",assignee:string|null=staff)=>{const id=randomUUID();const validated=schemaFor(m).parse({...data,titulo:data.titulo+" · DEMO"});await q.query("INSERT INTO records(id,module,org_id,assignee_id,area,visibility,data,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8)",[id,m,org,assignee,area,visibility,JSON.stringify(validated),admin]);return id;};
 const arr=[
  {titulo:"Revisión tributaria empresarial",nombre:"Grupo Costa Empresarial",correo:"contacto@example.test",telefono:"",ciudad:"Cartagena de Indias",modalidad:"Virtual",inicio:iso(1,"09:00"),duracion:60,estado:"Confirmada",detalle:"Demo",origen:"Web",campana:""},
  {titulo:"Consultoría financiera",nombre:"María Torres",correo:"maria@example.test",telefono:"",ciudad:"Barranquilla",modalidad:"Presencial",inicio:iso(1,"11:30"),duracion:60,estado:"Solicitada",detalle:"Demo",origen:"Instagram",campana:""},
  {titulo:"Diagnóstico de procesos digitales",nombre:"Servicios Bahía",correo:"bahia@example.test",telefono:"",ciudad:"Santa Marta",modalidad:"Virtual",inicio:iso(2,"15:00"),duracion:60,estado:"Confirmada",detalle:"Demo",origen:"Referido",campana:""},
  {titulo:"Planeación tributaria",nombre:"Inversiones Faro",correo:"faro@example.test",telefono:"",ciudad:"Cartagena de Indias",modalidad:"Virtual",inicio:iso(3,"10:00"),duracion:60,estado:"Reprogramada",detalle:"Demo",origen:"WhatsApp",campana:""},
 ];
 for(let i=0;i<arr.length;i++)await add("agenda",orgs[i].id,arr[i],i===2?"Digital":"Contable","Cliente",i===2?admin:staff);
 const phases=["Nueva","Nueva","Nueva","Contactada","Contactada","Calificada","Calificada","Propuesta","Ganada","Perdida"];
 for(let i=0;i<phases.length;i++)await add("oportunidades",i%2===0?company:null,{titulo:["Asesoría NIIF","Auditoría","Desarrollo web","Automatización","Planeación fiscal"][i%5],nombre:"Contacto demostración "+(i+1),correo:`contacto${i}@example.test`,telefono:"",empresa:"Empresa ficticia",ciudad:"Cartagena de Indias",origen:["Instagram","Web","Referido","WhatsApp"][i%4],valor:500000+(i*150000),estado:phases[i],seguimiento:day(4),detalle:"Datos ficticios",campana:""},i%3===0?"Digital":"Contable","Interno",staff);
 await add("cotizaciones",company,{titulo:"Acompañamiento tributario",valor:2500000,vigencia:day(15),estado:"Enviada",detalle:"Propuesta de demostración"},"Contable","Cliente");
 await add("cotizaciones",org2,{titulo:"Plataforma digital empresarial",valor:4800000,vigencia:day(15),estado:"Borrador",detalle:"Propuesta de demostración"},"Digital","Interno",admin);
 await add("proyectos",company,{titulo:"Cierre contable mensual",avance:72,entrega:day(12),estado:"En ejecución",detalle:"Demo"},"Contable","Cliente");
 await add("proyectos",org2,{titulo:"Automatización de procesos",avance:48,entrega:day(18),estado:"En ejecución",detalle:"Demo"},"Digital","Cliente",admin);
 await add("proyectos",org3,{titulo:"Planeación de auditoría",avance:20,entrega:day(21),estado:"En revisión",detalle:"Demo"},"Contable","Cliente");
 await add("tareas",company,{titulo:"Revisar información del cliente",entrega:day(2),prioridad:"Alta",estado:"Pendiente",detalle:"Demo"});
 await add("tareas",org2,{titulo:"Preparar propuesta tecnológica",entrega:day(4),prioridad:"Media",estado:"En curso",detalle:"Demo"},"Digital","Interno",admin);
 await add("documentos",company,{titulo:"Documentación de cierre",categoria:"Informe",estado:"Solicitado",detalle:"Demo"},"Contable","Cliente");
 const doc=await add("documentos",company,{titulo:"Informe de seguimiento",categoria:"Informe",estado:"Revisado",detalle:"Archivo de texto ficticio, cifrado con la clave del entorno."},"Contable","Cliente");
 const bytes=Buffer.from("TSV Business Center — DEMOSTRACIÓN\nInforme de seguimiento de ejemplo.\nSin datos de clientes reales ni cifras certificadas.\n","utf8");
 await q.query("INSERT INTO files(record_id,file_name,mime,size,encrypted) VALUES($1,$2,$3,$4,$5)",[doc,"informe-demostracion.txt","text/plain",bytes.length,encrypt(bytes,"file:"+doc)]);

 await add("solicitudes",client,{titulo:"Consulta sobre asesoría",prioridad:"Media",estado:"Abierta",detalle:"Demo",respuesta:""},"Contable","Cliente");
 await add("cotizaciones",client,{titulo:"Asesoría financiera personal",valor:750000,vigencia:day(15),estado:"Enviada",detalle:"Alcance ficticio para presentación"},"Contable","Cliente");
 await add("proyectos",client,{titulo:"Organización documental",avance:35,entrega:day(16),estado:"En ejecución",detalle:"Ejemplo ficticio"},"Contable","Cliente");
 await add("documentos",client,{titulo:"Soportes de asesoría",categoria:"Soporte",estado:"Solicitado",detalle:"Ejemplo; no contiene información personal"},"Contable","Cliente");
 await add("solicitudes",company,{titulo:"Consulta sobre automatización",prioridad:"Alta",estado:"En atención",detalle:"Ejemplo de requerimiento digital",respuesta:"Revisión programada"},"Digital","Cliente");
 await add("ingresos",company,{titulo:"Servicio de asesoría mensual",valor:4800000,participacion:500000,fecha:today,estado:"Pagado",detalle:"Ejemplo ficticio"},"Contable","Interno",admin);
 await add("ingresos",org2,{titulo:"Proyecto de digitalización",valor:6700000,participacion:2300000,fecha:today,estado:"Pagado",detalle:"Ejemplo ficticio"},"Digital","Interno",admin);
 await add("canales",null,{titulo:"Campaña informativa Instagram",origen:"Instagram",codigo:"tsv-demo",estado:"Activo",detalle:"Demo"},"Administrativa","Interno",admin);
 // No se simulan entregas ni se crean mensajes pendientes de envío.
 await q.query("INSERT INTO audit_events(id,actor_id,actor_name,action,module,summary) VALUES($1,$2,$3,'PRESENTATION_SEED','seguridad','Datos exclusivamente ficticios de presentación. No se enviaron correos.')",[randomUUID(),admin,adminRows[0].name]);
 return true;
 });
 console.log(seeded?"Datos ficticios creados. 4 entidades, 5 cuentas inactivas de ejemplo y registros para todos los módulos operativos. No se han enviado correos.":"La presentación ya estaba inicializada. No se han duplicado registros.");
}
run().catch(e=>{console.error(e.message);process.exitCode=1}).finally(closeDB);
