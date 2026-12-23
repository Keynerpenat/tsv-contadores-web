"use client";
import React,{useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {LayoutDashboard,CalendarDays,Users,Building2,Handshake,FileText,FolderKanban,ListChecks,FolderLock,MessagesSquare,Wallet,BarChart3,ShieldCheck,Settings,UserRoundCog,Bell,LogOut,Menu,X,ChevronDown,ChevronRight,Eye,ArrowUpRight,PanelLeftClose,PanelLeftOpen,LockKeyhole} from "lucide-react";
import {BrandLogo} from "@/components/BrandLogo";
import {can,isExternal,roleNames,roles,moduleNames,recordKeys,type Actor,type ModuleKey,type Role,type RecordKey} from "@/panel/model";
import {FinancialModule,CandidateModule} from "./V19Modules";
import {Dashboard} from "./Dashboard";
import {RecordModule,type Api} from "./RecordModule";
import {OrgModule,UserModule,LogModule,Profile} from "./EntityModules";
import {Button,Card,ErrorBox,Field,Loading,Modal,Toast,cx} from "./ui";

const groups=[
 {name:"OPERACIÓN",items:[{key:"agenda",icon:CalendarDays},{key:"oportunidades",icon:Handshake},{key:"clientes",icon:Users},{key:"empresas",icon:Building2},{key:"cotizaciones",icon:FileText}]},
 {name:"SERVICIOS",items:[{key:"proyectos",icon:FolderKanban},{key:"tareas",icon:ListChecks},{key:"documentos",icon:FolderLock},{key:"informes",icon:BarChart3},{key:"solicitudes",icon:MessagesSquare}]},
 {name:"DESARROLLO COMERCIAL",items:[{key:"ingresos",icon:Wallet},{key:"canales",icon:BarChart3}]},
 {name:"ADMINISTRACIÓN",items:[{key:"usuarios",icon:UserRoundCog},{key:"candidatos",icon:Users},{key:"notificaciones",icon:Bell},{key:"auditoria",icon:ShieldCheck}]},
] as const;
type Lookups={organizations:{id:string;name:string;type:string}[];assignees:{id:string;name:string;role:string}[]};
export function PanelApp({actor:actual,viewActor,csrf,section,view,org,requiredMfa,portal}:{actor:Actor;viewActor:Actor;csrf:string;section:string;view?:Role;org?:string;requiredMfa:boolean;portal:boolean}){
 const router=useRouter(),preview=!!view&&view!=="superadmin",actor=viewActor,ext=isExternal(actor.role);
 const [mobile,setMobile]=useState(false),[folded,setFolded]=useState(false),[toast,setToast]=useState<{kind:"success"|"error";text:string}|null>(null),[lookups,setLookups]=useState<Lookups>({organizations:[],assignees:[]}),[refresh,setRefresh]=useState(0),[data,setData]=useState<any>(null),[error,setError]=useState(""),[viewModal,setViewModal]=useState(false),[selectedRole,setSelectedRole]=useState<Role>("cliente"),[selectedOrg,setSelectedOrg]=useState(""),[viewError,setViewError]=useState(""),[loggingOut,setLoggingOut]=useState(false),[logoutModal,setLogoutModal]=useState(false),[logoutError,setLogoutError]=useState("");
 const notify=useCallback((text:string,kind:"success"|"error"="success")=>setToast({kind,text}),[]),closeToast=useCallback(()=>setToast(null),[]);
 const base=portal?"/portal":"/admin";
 const qp=preview?`view=${encodeURIComponent(view!)}${org?"&org="+encodeURIComponent(org):""}`:"";
 const href=(m:string)=>base+(m==="inicio"?"":"/"+m)+(qp?"?"+qp:"");
 const api:Api=useCallback(async(path,method="GET",body,download=false)=>{
  const url="/api/panel/"+path+(qp?(path.includes("?")?"&":"?")+qp:"");
  const headers:Record<string,string>={"Accept":download?"application/octet-stream":"application/json"};
  let payload:any=undefined;if(method!=="GET"){headers["x-tsv-csrf"]=csrf;if(body instanceof FormData)payload=body;else{headers["Content-Type"]="application/json";payload=JSON.stringify(body??{});}}
  const result=await fetch(url,{method,headers,body:payload,cache:"no-store"});
  if(result.status===401){router.replace("/acceso");throw new Error("La sesión ha expirado.");}
  if(download&&result.ok)return result.blob();
  const response=await result.json().catch(()=>({error:"No se pudo leer la respuesta."}));
  if(!result.ok)throw new Error(response.error||"No se pudo completar la operación.");
  return response;
 },[csrf,qp,router]);
 useEffect(()=>{setMobile(false)},[section,view,org]);
 useEffect(()=>{try{setFolded(window.localStorage.getItem("tsv-sidebar-folded")==="1")}catch{/* El panel también funciona sin almacenamiento local. */}},[]);
 function toggleFolded(){const next=!folded;setFolded(next);try{window.localStorage.setItem("tsv-sidebar-folded",next?"1":"0")}catch{/* Preferencia opcional. */}}
 useEffect(()=>{if(section==="perfil"||actual.mustChange||requiredMfa&&!actual.mfaEnabled)return;let active=true;api("lookups").then(v=>{if(active)setLookups(v)}).catch(e=>{if(active)notify(e.message,"error")});return()=>{active=false}},[api,refresh,section,actual.mustChange,actual.mfaEnabled,requiredMfa,notify]);
 useEffect(()=>{if(section!=="inicio")return;let active=true;setData(null);setError("");api("dashboard").then(v=>{if(active)setData(v)}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[api,section,refresh]);
 useEffect(()=>{if(mobile){const cb=(e:KeyboardEvent)=>{if(e.key==="Escape")setMobile(false)};document.addEventListener("keydown",cb);return()=>document.removeEventListener("keydown",cb)}},[mobile]);
 const reload=()=>setRefresh(v=>v+1);
 const nav=groups.map(g=>({...g,items:g.items.filter(i=>can({...actor,mustChange:false},i.key,"read"))})).filter(g=>g.items.length);
 const title=section==="inicio"?"Resumen general":section==="perfil"?"Mi perfil":moduleNames[section as ModuleKey]||"Panel";
 const restricted=actual.mustChange||(requiredMfa&&!actual.mfaEnabled);
 async function logout(){if(loggingOut)return;setLogoutError("");setLoggingOut(true);try{await api("logout","POST",{});router.replace("/acceso");router.refresh()}catch(e:any){setLogoutError(e.message);setLoggingOut(false)}}
 function openView(){setSelectedRole("cliente");setSelectedOrg("");setViewError("");setViewModal(true)}
 function chooseView(){if(isExternal(selectedRole)&&!selectedOrg){setViewError("Selecciona una entidad.");return;}setViewModal(false);router.push("/admin?view="+selectedRole+(isExternal(selectedRole)?"&org="+selectedOrg:""));}
 return <div className={cx("tsv-panel",folded&&"collapsed")}>
 {mobile&&<button className="tsv-p-overlay" aria-label="Cerrar navegación" onClick={()=>setMobile(false)}/>}
 <aside id="tsv-panel-sidebar" className={cx("tsv-p-sidebar",mobile&&"open")} aria-label="Menú del panel">
  <div className="tsv-p-side-logo"><Link href={restricted?base+"/perfil":href("inicio")} className="tsv-p-brand" aria-label="TSV · Inicio del panel" title="Inicio del panel"><BrandLogo variant="dark"/></Link><button type="button" className="tsv-p-mobile-close" aria-label="Cerrar menú" onClick={()=>setMobile(false)}><X size={20}/></button></div>
  <div className="tsv-p-workspace"><span className="tsv-p-workspace-icon"><LayoutDashboard size={18}/></span><div><strong>{ext?"TSV 360":"TSV Business Center"}</strong><small>{ext?"Portal privado":"Plataforma de administración"}</small></div></div>
  <nav className="tsv-p-nav" aria-label="Módulos de administración">
   {restricted?<div className="tsv-p-nav-lock-note"><LockKeyhole size={15}/><span>Completa la activación para desbloquear los módulos.</span></div>:<Link title="Resumen general" aria-label="Resumen general" aria-current={section==="inicio"?"page":undefined} href={href("inicio")} className={cx("tsv-p-nav-link",section==="inicio"&&"active")}><LayoutDashboard size={18}/><span>Resumen general</span></Link>}
   {nav.map(g=><div className="tsv-p-nav-group" key={g.name}><span className="tsv-p-nav-label">{g.name}</span>{g.items.map(i=>restricted?<div key={i.key} title={moduleNames[i.key]+" · Disponible tras activar tu cuenta"} className="tsv-p-nav-link locked" aria-label={moduleNames[i.key]+" · Bloqueado"} aria-disabled="true"><i.icon size={17}/><span>{moduleNames[i.key]}</span><LockKeyhole size={13} className="tsv-p-lock-icon"/></div>:<Link title={ext&&i.key==="agenda"?"Mis reuniones":moduleNames[i.key]} aria-label={ext&&i.key==="agenda"?"Mis reuniones":moduleNames[i.key]} aria-current={section===i.key?"page":undefined} href={href(i.key)} key={i.key} className={cx("tsv-p-nav-link",section===i.key&&"active")}><i.icon size={17}/><span>{ext&&i.key==="agenda"?"Mis reuniones":moduleNames[i.key]}</span></Link>)}</div>)}
   {!preview&&<div className="tsv-p-nav-group"><span className="tsv-p-nav-label">CUENTA</span><Link title="Mi perfil" aria-label="Mi perfil" aria-current={section==="perfil"?"page":undefined} href={base+"/perfil"} className={cx("tsv-p-nav-link",section==="perfil"&&"active")}><Settings size={17}/><span>Mi perfil</span></Link></div>}
  </nav>
  <div className="tsv-p-side-footer"><div className="tsv-p-security-inline" title="Espacio privado TSV"><ShieldCheck size={17}/><span>Espacio privado TSV</span></div><Link href="/" target="_blank" rel="noopener noreferrer" title="Ir a la web" aria-label="Ver sitio web (abre otra pestaña)"><span>Ver sitio web</span><ArrowUpRight size={15}/></Link></div>
 </aside>
 <div className="tsv-p-main">
 <header className="tsv-p-topbar"><div className="tsv-p-breadcrumb"><button type="button" className="tsv-p-mobile-menu" aria-label="Abrir menú del panel" aria-controls="tsv-panel-sidebar" aria-expanded={mobile} onClick={()=>setMobile(true)}><Menu size={23}/></button><button type="button" className="tsv-p-sidebar-toggle" aria-label={folded?"Expandir menú":"Contraer menú"} title={folded?"Expandir menú":"Contraer menú"} aria-controls="tsv-panel-sidebar" aria-expanded={!folded} onClick={toggleFolded}>{folded?<PanelLeftOpen size={19}/>:<PanelLeftClose size={19}/>}</button><span>{ext?"Portal":"Administración"}</span><ChevronRight size={14}/><strong>{title}</strong></div><div className="tsv-p-top-actions">
 {actual.role==="superadmin"&&!restricted&&!preview&&<Button variant="secondary" className="tsv-p-view-button" onClick={openView}><Eye size={16}/> <span>Vista de usuario</span></Button>}
 {preview&&<Button variant="secondary" onClick={()=>router.push("/admin")}><X size={15}/> Salir de vista</Button>}
 {!restricted&&!preview&&can(actual,"notificaciones","read")&&<Link href="/admin/notificaciones" className="tsv-p-top-icon" aria-label="Notificaciones"><Bell size={20}/></Link>}
 <div className="tsv-p-account"><div className="tsv-p-avatar">{actual.name.split(" ").slice(0,2).map(s=>s[0]).join("").toUpperCase()}</div><div className="tsv-p-account-name"><strong>{actual.name}</strong><small>{roleNames[actual.role]}</small></div><button className="tsv-p-top-icon" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={()=>{setLogoutError("");setLogoutModal(true)}} disabled={loggingOut}><LogOut size={18}/></button></div>
 </div></header>
 <main className="tsv-p-content">
 {preview&&<div className="tsv-p-preview"><Eye size={18}/><span><strong>Modo vista de usuario · {roleNames[actor.role]}</strong> — simulación de permisos en solo lectura, no has cambiado tu sesión.</span><button onClick={()=>router.push("/admin")}>Volver al superadministrador</button></div>}
 {section==="inicio"?(error?<ErrorBox message={error}/>:data?<Dashboard data={data} actor={actor} href={href}/>:<Loading/>):
  section==="perfil"?<Profile actor={actual} api={api} notify={notify} requiredMfa={requiredMfa} onRefresh={()=>router.refresh()} onComplete={()=>{router.replace(base);router.refresh()}}/>:
  recordKeys.includes(section as any)?<RecordModule key={section+qp} module={section as RecordKey} actor={actor} api={api} lookups={lookups} readonly={preview} notify={notify} refreshKey={refresh}/>:
  section==="clientes"||section==="empresas"?<OrgModule key={section+qp} module={section} actor={actor} api={api} readonly={preview} notify={notify} onChange={reload}/>:
  section==="informes"?<FinancialModule key={section+qp} actor={actor} api={api} readonly={preview} notify={notify} organizations={lookups.organizations}/>: 
  section==="candidatos"?<CandidateModule key={section+qp} actor={actor} api={api} readonly={preview} notify={notify}/>: 
  section==="usuarios"?<UserModule actor={actor} api={api} lookups={lookups} readonly={preview} notify={notify} onChange={reload}/>:
  section==="auditoria"||section==="notificaciones"?<LogModule key={section} module={section} api={api} readonly={preview} notify={notify}/>:<Card><ErrorBox message="La ruta no está disponible."/></Card>}
 <footer className="tsv-p-page-footer">TSV — Thomas Santoya Contadores Públicos S.A.S. <span>Plataforma empresarial privada</span></footer>
 </main>
 </div>
 {logoutModal&&<Modal title="¿Cerrar sesión?" subtitle="Tu sesión actual se cerrará de forma segura." onClose={()=>{if(!loggingOut)setLogoutModal(false)}}><div className="tsv-p-modal-body"><p>Para volver a entrar necesitarás tus credenciales y, si está activada, la verificación en dos pasos.</p><ErrorBox message={logoutError}/></div><div className="tsv-p-modal-footer"><Button variant="secondary" disabled={loggingOut} onClick={()=>setLogoutModal(false)}>Seguir en el panel</Button><Button loading={loggingOut} onClick={logout}>{loggingOut?"Cerrando sesión...":"Cerrar sesión"}</Button></div></Modal>}
 <Toast toast={toast} onClose={closeToast}/>
 {viewModal&&<Modal title="Vista de usuario" subtitle="Comprueba los módulos y registros disponibles para cada perfil." onClose={()=>setViewModal(false)}><div className="tsv-p-modal-body tsv-p-form"><Field label="Perfil de visualización"><select value={selectedRole} onChange={e=>{setSelectedRole(e.target.value as Role);setSelectedOrg("")}}>{roles.filter(r=>r!=="superadmin").map(r=><option key={r} value={r}>{roleNames[r]}</option>)}</select></Field>{isExternal(selectedRole)&&<Field label="Entidad a visualizar"><select required value={selectedOrg} onChange={e=>setSelectedOrg(e.target.value)}><option value="">Selecciona un cliente o empresa</option>{lookups.organizations.filter(o=>o.type===(selectedRole==="cliente"?"individual":"company")).map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>}<ErrorBox message={viewError}/><div className="tsv-p-banner"><LockKeyhole size={17}/><span>La vista no permite editar, crear ni eliminar registros, y conserva tu sesión real de superadministrador.</span></div></div><div className="tsv-p-modal-footer"><Button variant="secondary" onClick={()=>setViewModal(false)}>Cancelar</Button><Button onClick={chooseView}>Abrir vista</Button></div></Modal>}
 </div>;
}
