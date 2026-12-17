"use client";
import Link from "next/link";
import {ArrowUpRight,CalendarDays,Building2,FolderKanban,TrendingUp,Wallet,ClipboardList,Inbox,Bell,ArrowRight,Clock,ShieldCheck} from "lucide-react";
import {type Actor,can,isExternal,money,dateTime,type ModuleKey} from "@/panel/model";
import {Card,Badge,Empty} from "./ui";
export function Dashboard({data,actor,href}:{data:any;actor:Actor;href:(m:string)=>string}){
 const ext=isExternal(actor.role);
 const items=[
  {label:"Nuevas oportunidades",value:data.stats.newLeads,icon:TrendingUp,module:"oportunidades",sub:"Pendientes de seguimiento"},
  {label:"Reuniones activas",value:data.stats.meetings,icon:CalendarDays,module:"agenda",sub:"Solicitudes y confirmaciones"},
  {label:"Clientes y empresas",value:data.stats.clients,icon:Building2,module:"clientes",sub:"Entidades registradas"},
  {label:"Proyectos activos",value:data.stats.activeProjects,icon:FolderKanban,module:"proyectos",sub:"Servicios en ejecución"},
 ].filter(x=>can(actor,x.module as ModuleKey,"read")||(x.module==="clientes"&&can(actor,"empresas","read")));
 if(ext&&can(actor,"documentos","read"))items.push({label:"Documentación",value:"",icon:FolderKanban,module:"documentos",sub:"Accede a tus documentos"} as any);
 const max=Math.max(1,...data.pipeline.map((x:any)=>x.count));
 const pipelineColors=["#00A3E0","#1784B4","#4B809E","#C5A059","#2B8D75","#889CAA"];
 return <>
  <div className="tsv-p-welcome">
   <div><span className="tsv-p-eyebrow"><span/> {ext?"Tu espacio empresarial":"TSV Business Center"}</span><h1>{ext?`Bienvenido, ${actor.name.split(" ")[0]}`:`Hola, ${actor.name.split(" ")[0]}.`}</h1><p>{ext?"Consulta tus reuniones, documentos y servicios en un único espacio privado.":"Gestiona las relaciones, reuniones y operaciones de la firma desde un solo lugar."}</p></div>
   <div className="tsv-p-date"><CalendarDays size={18}/><span>{new Intl.DateTimeFormat("es-CO",{weekday:"long",day:"numeric",month:"long",timeZone:"America/Bogota"}).format(new Date())}<small>Hora Colombia</small></span></div>
  </div>
  {data.presentation&&<div className="tsv-p-banner"><ShieldCheck size={18}/><span><strong>Entorno de demostración.</strong> Los registros de ejemplo, identificados como DEMO, son ficticios. Los importes no corresponden a ingresos reales.</span></div>}
  {data.empty&&!ext&&<Card className="tsv-p-empty-start"><h2>Tu espacio está listo para empezar</h2><p className="tsv-p-muted">Todavía no hay registros. Crea tus primeros clientes, reuniones y oportunidades desde los módulos.</p><div className="tsv-p-start-links">{[{key:"clientes",label:"Registrar cliente"},{key:"empresas",label:"Registrar empresa"},{key:"agenda",label:"Abrir agenda"},{key:"usuarios",label:"Gestionar usuarios"}].filter(v=>can(actor,v.key as ModuleKey,"read")).map(v=><Link className="tsv-p-btn tsv-p-btn-secondary" key={v.key} href={href(v.key)}>{v.label}<ArrowRight size={14}/></Link>)}</div></Card>}
  <div className="tsv-p-kpis">
    {items.map(item=><Link className="tsv-p-kpi" href={href(item.module)} key={item.label}><div className="tsv-p-kpi-top"><span className="tsv-p-iconbox"><item.icon size={20}/></span><ArrowUpRight size={16} className="text-[#7495a8]"/></div><span className="tsv-p-kpi-label">{item.label}</span><strong>{item.value||item.label==="Documentación"?(item.value===""?"Ver":item.value):0}</strong><span className="tsv-p-kpi-note">{item.sub}</span></Link>)}
  </div>
  {can(actor,"ingresos","read")&&<div className="tsv-p-revenue"><div><span>Ingresos registrados · pagados</span><strong>{money(data.stats.paidTotal)}</strong></div><div><span>Participación tecnológica</span><strong>{money(data.stats.partnerTotal)}</strong></div><Link href={href("ingresos")}>Ver control de ingresos <ArrowRight size={16}/></Link></div>}
  <div className="tsv-p-dashboard-grid">
    {can(actor,"agenda","read")&&<Card className="tsv-p-agenda-card"><div className="tsv-p-card-head"><div><h2>Próximas reuniones</h2><p>Agenda y solicitudes de asesoría</p></div><Link className="tsv-p-text-link" href={href("agenda")}>Ver agenda <ArrowRight size={14}/></Link></div>
     {data.upcoming.length?<div className="tsv-p-meeting-list">{data.upcoming.map((r:any)=><div className="tsv-p-meeting" key={r.id}><div className="tsv-p-meeting-icon"><CalendarDays size={18}/></div><div className="tsv-p-meeting-title"><strong>{r.data.titulo}</strong><span>{r.data.nombre} · {r.data.modalidad}</span></div><div className="tsv-p-meeting-time"><Clock size={13}/>{dateTime(r.data.inicio)}</div><Badge value={r.data.estado}/></div>)}</div>:<Empty message="Aún no tienes reuniones activas."/>}
    </Card>}
    {can(actor,"oportunidades","read")&&<Card><div className="tsv-p-card-head"><div><h2>Embudo comercial</h2><p>Estado de oportunidades</p></div><Link className="tsv-p-iconlink" href={href("oportunidades")} aria-label="Oportunidades"><ArrowUpRight size={18}/></Link></div><div className="tsv-p-pipeline">{data.pipeline.map((r:any,i:number)=><div key={r.label}><div><span>{r.label}</span><strong>{r.count}</strong></div><div className="tsv-p-bar"><div style={{width:`${(r.count/max)*100}%`,background:pipelineColors[i]}}/></div></div>)}</div></Card>}
    {can(actor,"tareas","read")&&<Card><div className="tsv-p-card-head"><div><h2>Prioridades de trabajo</h2><p>Tareas por gestionar</p></div><Link className="tsv-p-text-link" href={href("tareas")}>Ver tareas <ArrowRight size={14}/></Link></div>{data.tasks.length?data.tasks.map((r:any)=><div className="tsv-p-simple-row" key={r.id}><span className="tsv-p-iconbox small"><ClipboardList size={16}/></span><div><strong>{r.data.titulo}</strong><small>{r.org_name||r.area}{r.data.entrega?` · ${r.data.entrega}`:""}</small></div><Badge value={r.data.estado}/></div>):<Empty message="No hay tareas pendientes."/>}</Card>}
    {can(actor,"proyectos","read")&&<Card><div className="tsv-p-card-head"><div><h2>Seguimiento de proyectos</h2><p>Avance del equipo</p></div><Link className="tsv-p-text-link" href={href("proyectos")}>Ver proyectos <ArrowRight size={14}/></Link></div>{data.projects.length?data.projects.map((r:any)=><div className="tsv-p-progress" key={r.id}><div><strong>{r.data.titulo}</strong><span>{r.data.avance}%</span></div><div className="tsv-p-bar"><div style={{width:`${r.data.avance}%`}}/></div><small>{r.org_name||r.area}</small></div>):<Empty message="No hay proyectos registrados."/>}</Card>}
    {can(actor,"canales","read")&&<Card><div className="tsv-p-card-head"><div><h2>Origen de consultas</h2><p>Canales registrados en las oportunidades y agenda</p></div><Link href={href("canales")} className="tsv-p-text-link">Campañas <ArrowRight size={14}/></Link></div><div className="tsv-p-pipeline">{data.channels.map((r:any)=><div key={r.label}><div><span>{r.label}</span><strong>{r.count}</strong></div><div className="tsv-p-bar"><div style={{width:`${r.count/Math.max(1,...data.channels.map((v:any)=>v.count))*100}%`}}/></div></div>)}</div></Card>}
    {can(actor,"notificaciones","read")&&<Card><div className="tsv-p-card-head"><div><h2>Notificaciones recientes</h2><p>Estado de envío de correos</p></div><Link href={href("notificaciones")} className="tsv-p-iconlink" aria-label="Notificaciones"><Bell size={18}/></Link></div>{data.notifications.length?data.notifications.map((r:any)=><div className="tsv-p-simple-row" key={r.id}><span className="tsv-p-iconbox small"><Bell size={16}/></span><div><strong>{r.subject}</strong><small>{dateTime(r.created_at)}</small></div><Badge value={r.status}/></div>):<Empty message="No hay notificaciones registradas."/>}</Card>}
  </div>
  <div className="tsv-p-privacy"><ShieldCheck size={18}/><span>{ext?"Este espacio muestra únicamente información compartida con tu cuenta.":"Los indicadores corresponden a los registros disponibles para tu perfil (hasta 1.000 por módulo). No representan un estado financiero certificado."}</span></div>
 </>;
}
