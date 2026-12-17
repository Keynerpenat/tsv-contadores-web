"""Integration suite against an ISOLATED, seeded demo DB, never production.
Requires Python 3 + playwright + chromium (or TSV_CHROMIUM). All entries fictitious.
Run from project root, after npm run demo:seed and npm run start.
"""
import os, json, uuid, datetime
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
env=dict(x.split("=",1) for x in Path(".env.local").read_text().splitlines() if "=" in x and not x.startswith("#"))
assert env.get("TSV_DEMO")=="true" and not env.get("DATABASE_URL"), "Solo ejecutar en demo local aislada"
base=env["APP_ORIGIN"]; assert base.startswith("http://localhost:")
password=env["TSV_ADMIN_PASSWORD"]
admin_email=os.getenv("TSV_QA_ADMIN_EMAIL",env.get("TSV_ADMIN_EMAIL","keynerpenatorres@gmail.com"))
tag=uuid.uuid4().hex[:8]
def fixture(r): return r.json()
def require(r,status):
    assert r.status==status, f"{r.request.method if hasattr(r,'request') else ''} {r.url}: expected {status}, got {r.status} {r.text()[:300]}"
    return r
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("TSV_CHROMIUM") or None,args=["--no-sandbox"])
    def login(email,password):
        c=browser.new_context()
        r=require(c.request.post(base+"/api/panel/login",data={"email":email,"password":password},headers={"Origin":base}),200)
        return c,r.json()["csrf"]
    def fetch(c,csrf,method,path,body=None,status=200,**kwargs):
        headers={"Origin":base,"x-tsv-csrf":csrf}
        r=c.request.fetch(base+"/api/panel/"+path,method=method,data=body,headers=headers,**kwargs)
        return require(r,status)
    anon=browser.new_context()
    require(anon.request.get(base+"/api/panel/dashboard"),401)
    require(anon.request.post(base+"/api/panel/login",data={"email":admin_email,"password":password},headers={"Origin":"https://untrusted.example"}),403)
    admin,csrf=login(admin_email,password)
    def a(method,path,body=None,status=200,**kw): return fetch(admin,csrf,method,path,body,status,**kw)
    require(admin.request.post(base+"/api/panel/records/tareas",headers={"Origin":base},data={}),403)
    orgs=a("GET","organizations/empresas").json()["rows"]; company=next(o for o in orgs if o["name"].startswith("Grupo Costa"));other=next(o for o in orgs if o["id"]!=company["id"])
    staff=a("GET","lookups").json()["assignees"][0]["id"]
    def entry(data,org=company["id"],area="Contable",visibility="Interno",assignee=None):
        return {"orgId":org,"assigneeId":assignee,"area":area,"visibility":visibility,"data":data}
    def rows(m,archived=False): return a("GET","records/"+m+("?archived=1" if archived else "")).json()["rows"]
    def record(m,id,archived=False): return next(r for r in rows(m,archived) if r["id"]==id)
    def crud(m,body):
        id=a("POST","records/"+m,body,201).json()["id"]; r=record(m,id)
        body["version"]=r["version"]; body["data"]["titulo"]+=" editado"
        a("PATCH",f"records/{m}/{id}",body)
        a("PATCH",f"records/{m}/{id}",body,409)
        r=record(m,id); a("DELETE",f"records/{m}/{id}",{"version":r["version"]})
        r=record(m,id,True); a("PUT",f"records/{m}/{id}",{"version":r["version"]})
        assert record(m,id)["data"]["titulo"].endswith("editado")
        return id
    future=(datetime.date.today()+datetime.timedelta(days=40)).isoformat()
    crud("tareas",entry({"titulo":"QA tarea "+tag,"entrega":future,"prioridad":"Alta","estado":"Pendiente","detalle":"Prueba"}))
    crud("proyectos",entry({"titulo":"QA proyecto "+tag,"avance":30,"entrega":future,"estado":"En ejecución","detalle":"Prueba"},visibility="Cliente"))
    crud("cotizaciones",entry({"titulo":"QA cotización "+tag,"valor":100000,"vigencia":future,"estado":"Borrador","detalle":"Prueba"},visibility="Cliente"))
    crud("ingresos",entry({"titulo":"QA ingreso "+tag,"valor":100000,"participacion":20000,"fecha":future,"estado":"Pendiente","detalle":"Prueba"}))
    a("POST","records/ingresos",entry({"titulo":"Inválido","valor":100,"participacion":101,"fecha":future,"estado":"Pendiente","detalle":""}),400)
    crud("canales",entry({"titulo":"QA campaña "+tag,"origen":"Instagram","codigo":"qa-"+tag,"estado":"Activo","detalle":""},org=None,area="Administrativa"))
    crud("oportunidades",entry({"titulo":"QA oportunidad "+tag,"nombre":"Persona ficticia","correo":"qa@example.test","telefono":"","empresa":"","ciudad":"Otra","origen":"Instagram","valor":300,"estado":"Nueva","seguimiento":future,"detalle":"","campana":"qa-"+tag}))
    agenda=entry({"titulo":"QA reunión "+tag,"nombre":"Persona ficticia","correo":"qa@example.test","telefono":"","ciudad":"Otra","modalidad":"Virtual","inicio":future+"T14:00:00.000Z","duracion":45,"estado":"Confirmada","detalle":"QA","origen":"Web","campana":""},visibility="Cliente",assignee=staff)
    agenda_id=a("POST","records/agenda",agenda,201).json()["id"]
    a("POST","records/agenda",agenda,409)
    org_entry={"name":"QA entidad "+tag,"type":"company","email":"qa@example.test","phone":"","city":"Otra","taxId":"","notes":""}
    oid=a("POST","organizations/empresas",org_entry,201).json()["id"]
    getorg=lambda archived=False: next(o for o in a("GET","organizations/empresas"+("?archived=1" if archived else "")).json()["rows"] if o["id"]==oid)
    org_entry["version"]=getorg()["version"];org_entry["notes"]="QA actualizado";a("PATCH","organizations/empresas/"+oid,org_entry)
    a("DELETE","organizations/empresas/"+oid,{"version":getorg()["version"]});a("PUT","organizations/empresas/"+oid,{"version":getorg(True)["version"]})
    ext,extcsrf=login("empresa@example.com",password)
    def e(method,path,body=None,status=200,**kw): return fetch(ext,extcsrf,method,path,body,status,**kw)
    for mod in ["ingresos","usuarios","oportunidades"]:
        e("GET","records/"+mod if mod!="usuarios" else "users",status=403)
    visible=e("GET","records/agenda").json()["rows"];assert visible and all(r["org_id"]==company["id"] and r["visibility"]=="Cliente" for r in visible)
    assert all(r["data"]["estado"]!="Borrador" for r in e("GET","records/cotizaciones").json()["rows"])
    a("POST","records/tareas?view=empresa&org="+company["id"],{},403)
    preview=a("GET","records/agenda?view=empresa&org="+company["id"]).json()["rows"];assert {r["id"] for r in preview}=={r["id"] for r in visible}
    e("PATCH","records/agenda/"+agenda_id,agenda,403)
    otherdoc=a("POST","records/documentos",entry({"titulo":"QA ajeno "+tag,"categoria":"Informe","estado":"Solicitado","detalle":""},org=other["id"],visibility="Cliente"),201).json()["id"]
    e("GET","files/"+otherdoc,status=404)
    doc=e("POST","records/documentos",entry({"titulo":"QA documento "+tag,"categoria":"Soporte","estado":"Revisado","detalle":""},org=other["id"],visibility="Interno"),201).json()["id"]
    assert record("documentos",doc)["org_id"]==company["id"] and record("documentos",doc)["data"]["estado"]=="Solicitado"
    require(ext.request.post(base+"/api/panel/files/"+doc,headers={"Origin":base,"x-tsv-csrf":extcsrf},multipart={"file":{"name":"bad.exe","mimeType":"application/octet-stream","buffer":b"bad"}}),400)
    require(ext.request.post(base+"/api/panel/files/"+doc,headers={"Origin":base,"x-tsv-csrf":extcsrf},multipart={"file":{"name":"qa.txt","mimeType":"text/plain","buffer":b"TSV QA encrypted document"}}),200)
    assert e("GET","files/"+doc).body()==b"TSV QA encrypted document"
    assert record("documentos",doc)["data"]["estado"]=="Recibido"
    req=e("POST","records/solicitudes",entry({"titulo":"QA consulta "+tag,"prioridad":"Media","estado":"Cerrada","detalle":"Consulta ficticia","respuesta":"No autorizado"},org=other["id"]),201).json()["id"]
    r=record("solicitudes",req);assert r["data"]["respuesta"]=="" and r["data"]["estado"]=="Abierta" and r["org_id"]==company["id"]
    user={"name":"QA Usuario "+tag,"email":"qa-"+tag+"@example.test","role":"tecnologia","orgId":None,"active":True,"permissions":{}}
    created=a("POST","users",user,201).json();uid=created["id"]
    new,newcsrf=login(user["email"],created["temporaryPassword"])
    fetch(new,newcsrf,"GET","dashboard",status=403)
    fetch(new,newcsrf,"POST","password",{"current":created["temporaryPassword"],"password":"Qa!"+uuid.uuid4().hex},200)
    fetch(new,newcsrf,"GET","dashboard",status=200)
    fetch(new,newcsrf,"GET","records/ingresos",status=403)
    user["version"]=next(u["version"] for u in a("GET","users").json()["rows"] if u["id"]==uid);user["active"]=False
    a("PATCH","users/"+uid,user);fetch(new,newcsrf,"GET","dashboard",status=401)
    inquiry={"_subject":"QA","Nombre":"Contacto ficticio","Empresa":"Empresa demo","Correo":"qa-"+tag+"@example.test","Ciudad":"Cartagena de Indias","Servicio":"QA formulario "+tag,"Autorizacion":"Sí","Telefono":"3000000000","Mensaje":"Consulta ficticia","Origen":"Instagram","Campana":"qa-"+tag}
    i1=require(anon.request.post(base+"/api/public/inquiry",data=inquiry,headers={"Origin":base}),201).json()
    i2=require(anon.request.post(base+"/api/public/inquiry",data=inquiry,headers={"Origin":base}),201).json()
    assert i1["reference"]==i2["reference"]; assert record("oportunidades",i1["reference"])["data"]["origen"]=="Instagram"
    out=a("GET","outbox").json()["rows"];assert any(x["subject"]=="Nueva consulta comercial TSV" for x in out)
    assert a("GET","audit").json()["rows"]
    page=admin.new_page();page.set_viewport_size({"width":390,"height":844})
    errors=[];page.on("pageerror",lambda e: errors.append(str(e)))
    for path in ["/admin","/admin/agenda","/admin/usuarios","/"]:
        page.goto(base+path,wait_until="networkidle")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),path
    assert not errors, errors
    print("PASS: auth, origin/CSRF, roles, CRUD, stale version, schedule conflict, tenant scope, preview, upload/download, forced change, session revocation, dedupe, outbox, audit, mobile.",flush=True)
    browser.close()
