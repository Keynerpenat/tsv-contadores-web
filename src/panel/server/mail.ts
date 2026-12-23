import {canonicalAppOrigin} from "./origins";
import {brandedMail} from "../v19/mail";
import {logoBase64} from "../v19/brand";
import nodemailer from "nodemailer";
import {randomUUID} from "node:crypto";
import {db,type Executor} from "./db";
export const adminEmail=()=>process.env.TSV_ADMIN_EMAIL||"keynerpenatorres@gmail.com";
export function appLink(path:string){return (canonicalAppOrigin()||"http://localhost:3000")+path;}
export async function enqueue(q:Executor,recipient:string,subject:string,body:string){
 const id=randomUUID();await q.query("INSERT INTO outbox(id,recipient,subject,body) VALUES($1,$2,$3,$4)",[id,recipient,subject,body]);return id;
}
export async function sendOne(id:string){
 if(!process.env.SMTP_HOST||!process.env.SMTP_FROM) return false;
 const r=await db.query("UPDATE outbox SET status='En proceso',attempts=attempts+1,updated_at=now() WHERE id=$1 AND (status IN ('Pendiente','Error') OR (status='En proceso' AND updated_at<now()-interval '10 minutes')) AND attempts<10 RETURNING *",[id]);
 const item=r.rows[0];if(!item)return false;
 try{
  const port=Number(process.env.SMTP_PORT||587);
  const mailer=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:process.env.SMTP_USER?{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD}:undefined,connectionTimeout:5000,greetingTimeout:5000,socketTimeout:8000});
  await mailer.sendMail({from:process.env.SMTP_FROM,to:item.recipient,subject:item.subject,text:item.body,html:brandedMail(item.subject,item.body),attachments:[{filename:"tsv-logo.jpg",content:Buffer.from(logoBase64,"base64"),cid:"tsv-logo",contentType:"image/jpeg"}],messageId:`<${item.id}@tsv-notifications.local>`});
  await db.query("UPDATE outbox SET status='Enviado',last_error=NULL,updated_at=now() WHERE id=$1",[id]);return true;
 }catch{await db.query("UPDATE outbox SET status='Error',last_error='No se confirmó la entrega SMTP',updated_at=now() WHERE id=$1",[id]);return false;}
}
export async function drainOutbox(){
 const r=await db.query("SELECT id FROM outbox WHERE (status IN ('Pendiente','Error') OR(status='En proceso' AND updated_at<now()-interval '10 minutes')) AND attempts<10 ORDER BY created_at LIMIT 5");
 let sent=0;for(const x of r.rows)if(await sendOne(x.id))sent++;return {sent,pending:r.rows.length-sent};
}
