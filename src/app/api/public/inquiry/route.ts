import {z} from "zod";
import {randomUUID} from "node:crypto";
import {db,transaction} from "@/panel/server/db";
import {checkOrigin,readJson,rateLimit,audit,json,errorResponse,HttpError} from "@/panel/server/auth";
import {hashToken} from "@/panel/server/security";
import {enqueue,sendOne,adminEmail,appLink} from "@/panel/server/mail";
import {email,schemaFor,cities,colombiaISO} from "@/panel/model";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=30;
const base=z.object({_subject:z.string().max(300),Nombre:z.string().trim().min(2).max(120),Empresa:z.string().trim().max(120),Correo:email,Ciudad:z.string().max(80),Servicio:z.string().trim().min(1).max(160),Autorizacion:z.literal("Sí"),Origen:z.string().max(30).optional(),Campana:z.string().max(80).optional()});
const consultation=base.extend({Telefono:z.string().trim().min(5).max(25),Mensaje:z.string().trim().max(2000)}).strict();
const booking=base.extend({Tipo:z.literal("Solicitud de Asesoría desde Web"),Modalidad:z.enum(["Virtual","Presencial"]),Fecha:z.string().max(60),FechaISO:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),Hora_Colombia:z.enum(["8:00 a. m.","9:30 a. m.","11:00 a. m.","2:00 p. m.","3:30 p. m.","5:00 p. m."]),WhatsApp:z.string().trim().min(5).max(25),Motivo:z.string().trim().min(1).max(2000)}).strict();
const hours:Record<string,string>={"8:00 a. m.":"08:00","9:30 a. m.":"09:30","11:00 a. m.":"11:00","2:00 p. m.":"14:00","3:30 p. m.":"15:30","5:00 p. m.":"17:00"};
function origin(v?:string){const s=(v||"").toLowerCase();return s==="instagram"?"Instagram":s==="whatsapp"?"WhatsApp":s==="referido"?"Referido":"Web";}
export async function POST(req:Request){
 try{
  checkOrigin(req);
  const raw=await readJson(req,15000),isBooking=raw.Tipo==="Solicitud de Asesoría desde Web";
  const p=(isBooking?booking:consultation).parse(raw) as z.infer<typeof booking>&z.infer<typeof consultation>;
  await rateLimit("public-inquiry:"+p.Correo,6,3600);
  const bucket=process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")?.split(",")[0]||"public":"local";
  await rateLimit("public-ip:"+bucket,60,3600);
  const city=cities.includes(p.Ciudad)?p.Ciudad:"Otra";
  let data:any;
  const campaign=p.Campana?.replace(/[^a-zA-Z0-9_-]/g,"").slice(0,80)||"";
  if(isBooking){
    const dateCheck=new Date(p.FechaISO+"T00:00:00Z");
    if(!Number.isFinite(dateCheck.getTime()) || dateCheck.toISOString().slice(0,10)!==p.FechaISO)throw new HttpError(400,"Selecciona una fecha válida.");
    const iso=colombiaISO(p.FechaISO+"T"+hours[p.Hora_Colombia]),d=new Date(iso);
    if(d.getTime()<Date.now()||d.getTime()>Date.now()+366*86400000||[0,6].includes(new Date(p.FechaISO+"T12:00:00Z").getUTCDay()))throw new HttpError(400,"Selecciona una fecha futura de lunes a viernes.");
    data=schemaFor("agenda").parse({titulo:p.Servicio,nombre:p.Nombre,correo:p.Correo,telefono:p.WhatsApp,ciudad:city,modalidad:p.Modalidad,inicio:iso,duracion:60,estado:"Solicitada",detalle:p.Motivo,origen:origin(p.Origen),campana:campaign});
  }else data=schemaFor("oportunidades").parse({titulo:p.Servicio,nombre:p.Nombre,correo:p.Correo,telefono:p.Telefono,empresa:p.Empresa,ciudad:city,origen:origin(p.Origen),valor:0,estado:"Nueva",seguimiento:"",detalle:p.Mensaje,campana:campaign});
  const module=isBooking?"agenda":"oportunidades",target=randomUUID();
  const key=hashToken(JSON.stringify(data)+module+new Date().toISOString().slice(0,10));
  const result=await transaction(async q=>{
   const locked=await q.query("INSERT INTO inbound_dedupe(request_key,record_id) VALUES($1,$2) ON CONFLICT(request_key) DO NOTHING RETURNING record_id",[key,target]);
   if(!locked.rows.length)return {duplicate:true,id:(await q.query("SELECT record_id FROM inbound_dedupe WHERE request_key=$1",[key])).rows[0].record_id,notifications:[] as string[]};
   await q.query("INSERT INTO records(id,module,area,visibility,data) VALUES($1,$2,'Contable','Interno',$3)",[target,module,JSON.stringify(data)]);
   await audit(q,null,"CREATE",module,target,"Solicitud desde la web; autorización registrada");
   const subject=isBooking?"Nueva solicitud de agenda TSV":"Nueva consulta comercial TSV";
   const body=`Servicio: ${data.titulo}\n${isBooking?"Horario solicitado: "+new Intl.DateTimeFormat("es-CO",{dateStyle:"medium",timeStyle:"short",timeZone:"America/Bogota"}).format(new Date(data.inicio))+" (Colombia)\n":""}Consulta los datos en el panel privado: ${appLink("/admin/"+module)}`;
   const notifications=[await enqueue(q,adminEmail(),subject,body)];
   if(process.env.TSV_COMPANY_EMAIL&&process.env.TSV_COMPANY_EMAIL!==adminEmail())notifications.push(await enqueue(q,process.env.TSV_COMPANY_EMAIL,subject,body));
   return {id:target,duplicate:false,notifications};
  });
  await Promise.all(result.notifications.map(n=>sendOne(n).catch(()=>false)));
  return json({success:true,reference:result.id},201);
 }catch(e){return errorResponse(e);}
}
