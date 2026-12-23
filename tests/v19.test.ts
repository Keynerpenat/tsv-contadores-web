import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {readFileSync} from "node:fs";
import {computeReport} from "../src/panel/v19/finance";
import {reportPdf} from "../src/panel/v19/pdf";
import {brandedMail} from "../src/panel/v19/mail";
import {can,type Actor} from "../src/panel/model";
import {authorizeUserChange} from "../src/panel/server/records";
import {db,migrate,closeDB} from "../src/panel/server/db";
import {POST as candidatePOST} from "../src/app/api/public/candidate/route";
import {reports,candidates,createCandidate} from "../src/panel/v19/server";
const cutoff="2026-12-01",source="cliente;documento;vencimiento;saldo\nEmpresa A;F001;2026-12-01;100.01\nEmpresa B;F002;2026-11-01;200.02";
const actor:Actor={id:randomUUID(),name:"QA",role:"superadmin",email:"qa@example.com",orgId:null,permissions:{},mustChange:false,mfaEnabled:true};
test("V19 cartera: vencimiento al corte, mora, centavos exactos",()=>{const r=computeReport("cartera",cutoff,source);assert.equal(r.metrics[0].value,30003);assert.equal(r.metrics[1].value,20002);assert.equal(r.metrics[3].value,20002);assert.throws(()=>computeReport("cartera",cutoff,source+"\nEmpresa A;F001;2026-11-01;10"),/duplicado/);assert.throws(()=>computeReport("cartera","2026-02-31",source),/Fecha/);});
test("V19 estados: cuadre, campos completos, márgenes",()=>{const src="concepto;valor\nactivo_corriente;120\nactivo_no_corriente;80\npasivo_corriente;30\npasivo_no_corriente;50\npatrimonio;120";assert.equal(computeReport("situacion",cutoff,src).metrics[0].value,20000);assert.throws(()=>computeReport("situacion",cutoff,src.replace("patrimonio;120","patrimonio;119")),/no cuadra/);const p=computeReport("resultados",cutoff,"concepto;valor\ningresos;1000\ncostos;400\ngastos_operativos;200\notros_ingresos;10\notros_gastos;20\nimpuesto;100","2026-01-01");assert.equal(p.metrics[3].value,29000);assert.equal(p.metrics[3].percent,.29);});
test("V19 PDF con logo y paginación; correo escapa HTML",()=>{const r=computeReport("cartera",cutoff,source);const pdf=reportPdf(r,"Compañía (NIT)","Borrador",actor.id).toString("latin1");assert.ok(pdf.startsWith("%PDF-1.4"));assert.match(pdf,/\/Subtype \/Image/);assert.ok(pdf.includes("Compañía"));assert.ok(pdf.endsWith("%%EOF\n"));assert.match(brandedMail("<script>","<img onerror=evil>"),/&lt;img/);assert.doesNotMatch(brandedMail("<script>","<img onerror=evil>"),/<script>/);});
test("V19 permisos: cliente no escribe ni accede a candidatos; área y delegación",()=>{const external:Actor={...actor,role:"empresa",orgId:randomUUID()};assert.equal(can(external,"informes","read"),true);assert.equal(can({...external,permissions:{"informes:read":false}},"informes","read"),false);assert.equal(can(external,"informes","create"),false);assert.equal(can(external,"candidatos","read"),false);assert.equal(can({...actor,role:"tecnologia",permissions:{"informes:read":true}},"informes","read"),false);const admin:Actor={...actor,role:"admin",permissions:{"informes:read":false}};assert.throws(()=>authorizeUserChange(admin,null,{role:"contador",permissions:{}}));});
test("V19 persistencia, aprobación, aislamiento, versiones y candidaturas",async()=>{
 process.env.TSV_LOCAL_DB="memory:";delete process.env.DATABASE_URL;delete process.env.SMTP_HOST;process.env.TSV_ENCRYPTION_KEY="a".repeat(64);
 const org=randomUUID(),other=randomUUID(),external:Actor={...actor,role:"empresa",orgId:org},stranger:Actor={...external,orgId:other};
 const req=(method:string,body?:unknown)=>new Request("http://localhost",{method,...(body===undefined?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(body)})});
 try{
 await migrate(readFileSync("db/schema.sql","utf8"));await migrate(readFileSync("db/v19.sql","utf8"));await migrate(readFileSync("db/v19.sql","utf8"));
 await db.query("INSERT INTO organizations(id,name,type) VALUES($1,'QA A','company'),($2,'QA B','company')",[org,other]);await db.query("INSERT INTO panel_users(id,name,email,role,password_hash) VALUES($1,'QA','qa@example.com','superadmin','unused')",[actor.id]);
 const r=await reports(req("POST",{orgId:org,kind:"cartera",cutoff,source}),actor);const {id}=await r.json();assert.equal(r.status,201);
 assert.equal((await (await reports(req("GET"),external)).json()).rows.length,0);await assert.rejects(reports(req("GET"),external,id,"pdf"));
 const draft=await (await reports(req("GET"),actor,id,"draft")).json();assert.equal(draft.source,source);await reports(req("POST",{orgId:org,kind:"cartera",cutoff,source,version:1}),actor,id,"draft");await reports(req("POST",{version:2}),actor,id,"approve");await assert.rejects(reports(req("GET"),actor,id,"draft"));
 assert.equal((await (await reports(req("GET"),external)).json()).rows.length,1);assert.equal((await (await reports(req("GET"),stranger)).json()).rows.length,0);await assert.rejects(reports(req("GET"),stranger,id,"pdf"));assert.equal((await reports(req("GET"),external,id,"pdf")).headers.get("content-type"),"application/pdf");
 await assert.rejects(reports(req("POST",{version:1}),actor,id,"archive"));await reports(req("POST",{version:3}),actor,id,"archive");await assert.rejects(reports(req("GET"),external,id,"pdf"));
 const c=await createCandidate({name:"QA persona",email:"qa@example.com",phone:"",profile:"QA"},Buffer.from("%PDF-1.4 dummy"));assert.equal((await (await candidates(req("GET"),actor)).json()).rows.length,1);await assert.rejects(candidates(req("GET"),external));assert.equal((await candidates(req("GET"),actor,c.id,"cv")).headers.get("content-type"),"application/pdf");await candidates(req("POST",{version:1,status:"Entrevista"}),actor,c.id,"status");assert.equal((await (await candidates(req("GET"),actor)).json()).rows[0].status,"Entrevista");
 process.env.APP_ORIGIN="http://localhost";const form=new FormData();form.set("name","Candidatura QA");form.set("email","candidate-qa@example.com");form.set("phone","");form.set("profile","Contabilidad");form.set("consent","yes");form.set("cv",new File([new Uint8Array(reportPdf(computeReport("cartera",cutoff,source),"QA","Borrador",actor.id))],"cv.pdf",{type:"application/pdf"}));const response=await candidatePOST(new Request("http://localhost/api/public/candidate",{method:"POST",headers:{origin:"http://localhost"},body:form}));assert.equal(response.status,201);const rejected=await candidatePOST(new Request("http://localhost/api/public/candidate",{method:"POST",headers:{origin:"http://example.org"},body:form}));assert.equal(rejected.status,403);assert.equal((await (await candidates(req("GET"),actor)).json()).rows.length,2);
 }finally{await closeDB();}
});
