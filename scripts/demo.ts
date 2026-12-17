/** Datos ficticios exclusivamente en una base local. Nunca se ejecuta en Vercel o DATABASE_URL. */
import {loadEnvConfig} from "@next/env";
import {readFileSync} from "node:fs";
import {randomUUID} from "node:crypto";
import {db,migrate,closeDB,transaction} from "../src/panel/server/db";
import {hashPassword} from "../src/panel/server/security";
import {passwordSchema,colombiaLocal} from "../src/panel/model";
loadEnvConfig(process.cwd());
async function run(){
 if(process.env.VERCEL||process.env.DATABASE_URL||!process.env.TSV_LOCAL_DB||process.env.TSV_DEMO!=="true")throw new Error("Solo se admite una base local aislada con TSV_DEMO=true.");
 if(!/^[a-fA-F0-9]{64}$/.test(process.env.TSV_ENCRYPTION_KEY||""))throw new Error("Falta TSV_ENCRYPTION_KEY.");
 const password=passwordSchema.parse(process.env.TSV_ADMIN_PASSWORD);
 await migrate(readFileSync("db/schema.sql","utf8"));
 if(Number((await db.query("SELECT count(*) AS count FROM panel_users")).rows[0].count)>0)throw new Error("La base no está vacía. Usa una carpeta nueva exclusiva para la demostración.");
 const hash=await hashPassword(password);
 const today=colombiaLocal(new Date().toISOString()).slice(0,10),day=(plus:number)=>new Date(new Date(today+"T12:00:00Z").getTime()+plus*86400000).toISOString().slice(0,10);
 const iso=(offset:number,t:string)=>new Date(day(offset)+"T"+t+"-05:00").toISOString();
 await transaction(async q=>{
 const admin=randomUUID(),staff=randomUUID(),company=randomUUID(),client=randomUUID(),org2=randomUUID(),org3=randomUUID();
 const orgs=[{id:company,name:"Grupo Costa Empresarial (demo)",type:"company",email:"contacto@empresa.example",city:"Cartagena de Indias"},{id:client,name:"María Torres (demo)",type:"individual",email:"maria@example.com",city:"Barranquilla"},{id:org2,name:"Servicios Bahía (demo)",type:"company",email:"bahia@example.com",city:"Santa Marta"},{id:org3,name:"Inversiones Faro (demo)",type:"company",email:"faro@example.com",city:"Cartagena de Indias"}];
 for(const o of orgs)await q.query("INSERT INTO organizations(id,name,type,email,city) VALUES($1,$2,$3,$4,$5)",[o.id,o.name,o.type,o.email,o.city]);
 const users=[{id:admin,name:process.env.TSV_ADMIN_NAME||"Administrador TSV",email:process.env.TSV_ADMIN_EMAIL||"keynerpenatorres@gmail.com",role:"superadmin",org:null},{id:staff,name:"Laura · Profesional demo",email:"contador@example.com",role:"contador",org:null},{id:randomUUID(),name:"Empresa demo",email:"empresa@example.com",role:"empresa",org:company},{id:randomUUID(),name:"María Torres (demo)",email:"cliente@example.com",role:"cliente",org:client}];
 for(const u of users)await q.query("INSERT INTO panel_users(id,name,email,role,org_id,password_hash,must_change) VALUES($1,$2,$3,$4,$5,$6,false)",[u.id,u.name,u.email,u.role,u.org,hash]);
 const add=async(m:string,org:string|null,data:any,area="Contable",visibility="Interno",assignee:string|null=staff)=>{const id=randomUUID();await q.query("INSERT INTO records(id,module,org_id,assignee_id,area,visibility,data,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8)",[id,m,org,assignee,area,visibility,JSON.stringify(data),admin]);return id;};
 const arr=[
  {titulo:"Revisión tributaria empresarial",nombre:"Grupo Costa Empresarial",correo:"contacto@empresa.example",telefono:"",ciudad:"Cartagena de Indias",modalidad:"Virtual",inicio:iso(1,"09:00"),duracion:60,estado:"Confirmada",detalle:"Demo",origen:"Web",campana:""},
  {titulo:"Consultoría financiera",nombre:"María Torres",correo:"maria@example.com",telefono:"",ciudad:"Barranquilla",modalidad:"Presencial",inicio:iso(1,"11:30"),duracion:60,estado:"Solicitada",detalle:"Demo",origen:"Instagram",campana:""},
  {titulo:"Diagnóstico de procesos digitales",nombre:"Servicios Bahía",correo:"bahia@example.com",telefono:"",ciudad:"Santa Marta",modalidad:"Virtual",inicio:iso(2,"15:00"),duracion:60,estado:"Confirmada",detalle:"Demo",origen:"Referido",campana:""},
  {titulo:"Planeación tributaria",nombre:"Inversiones Faro",correo:"faro@example.com",telefono:"",ciudad:"Cartagena de Indias",modalidad:"Virtual",inicio:iso(3,"10:00"),duracion:60,estado:"Reprogramada",detalle:"Demo",origen:"WhatsApp",campana:""},
 ];
 for(let i=0;i<arr.length;i++)await add("agenda",orgs[i].id,arr[i],i===2?"Digital":"Contable","Cliente",i===2?admin:staff);
 const phases=["Nueva","Nueva","Nueva","Contactada","Contactada","Calificada","Calificada","Propuesta","Ganada","Perdida"];
 for(let i=0;i<phases.length;i++)await add("oportunidades",i%2===0?company:null,{titulo:["Asesoría NIIF","Auditoría","Desarrollo web","Automatización","Planeación fiscal"][i%5],nombre:"Contacto demostración "+(i+1),correo:`contacto${i}@example.com`,telefono:"",empresa:"Empresa ficticia",ciudad:"Cartagena de Indias",origen:["Instagram","Web","Referido","WhatsApp"][i%4],valor:500000+(i*150000),estado:phases[i],seguimiento:day(4),detalle:"Datos ficticios",campana:""},i%3===0?"Digital":"Contable","Interno",staff);
 await add("cotizaciones",company,{titulo:"Acompañamiento tributario",valor:2500000,vigencia:day(15),estado:"Enviada",detalle:"Propuesta de demostración"},"Contable","Cliente");
 await add("cotizaciones",org2,{titulo:"Plataforma digital empresarial",valor:4800000,vigencia:day(15),estado:"Borrador",detalle:"Propuesta de demostración"},"Digital","Interno",admin);
 await add("proyectos",company,{titulo:"Cierre contable mensual",avance:72,entrega:day(12),estado:"En ejecución",detalle:"Demo"},"Contable","Cliente");
 await add("proyectos",org2,{titulo:"Automatización de procesos",avance:48,entrega:day(18),estado:"En ejecución",detalle:"Demo"},"Digital","Cliente",admin);
 await add("proyectos",org3,{titulo:"Planeación de auditoría",avance:20,entrega:day(21),estado:"En revisión",detalle:"Demo"},"Contable","Cliente");
 await add("tareas",company,{titulo:"Revisar información del cliente",entrega:day(2),prioridad:"Alta",estado:"Pendiente",detalle:"Demo"});
 await add("tareas",org2,{titulo:"Preparar propuesta tecnológica",entrega:day(4),prioridad:"Media",estado:"En curso",detalle:"Demo"},"Digital","Interno",admin);
 await add("documentos",company,{titulo:"Documentación de cierre",categoria:"Informe",estado:"Solicitado",detalle:"Demo"},"Contable","Cliente");
 await add("solicitudes",client,{titulo:"Consulta sobre asesoría",prioridad:"Media",estado:"Abierta",detalle:"Demo",respuesta:""},"Contable","Cliente");
 await add("ingresos",company,{titulo:"Servicio de asesoría mensual",valor:4800000,participacion:500000,fecha:today,estado:"Pagado",detalle:"Ejemplo ficticio"},"Contable","Interno",admin);
 await add("ingresos",org2,{titulo:"Proyecto de digitalización",valor:6700000,participacion:2300000,fecha:today,estado:"Pagado",detalle:"Ejemplo ficticio"},"Digital","Interno",admin);
 await add("canales",null,{titulo:"Campaña informativa Instagram",origen:"Instagram",codigo:"tsv-demo",estado:"Activo",detalle:"Demo"},"Administrativa","Interno",admin);
 await q.query("INSERT INTO outbox(id,recipient,subject,body,status) VALUES($1,$2,$3,$4,'Pendiente')",[randomUUID(),"admin@example.com","Nueva solicitud de agenda","Demostración (no enviada)"]);
 await q.query("INSERT INTO audit_events(id,actor_id,actor_name,action,module,summary) VALUES($1,$2,$3,'CREATE','agenda','Registro de demostración')",[randomUUID(),admin,process.env.TSV_ADMIN_NAME||"Administrador TSV"]);
 });
 console.log("Datos ficticios locales registrados. Usuario administrador: el definido en TSV_ADMIN_EMAIL. Usuarios demo: empresa@example.com, cliente@example.com, contador@example.com. Contraseña: la definida por ti (TSV_ADMIN_PASSWORD).");
}
run().catch(e=>{console.error(e.message);process.exitCode=1}).finally(closeDB);
