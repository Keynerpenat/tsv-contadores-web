"use client";
import React,{useMemo,useState} from "react";
import {Archive,ArrowUpRight,CalendarDays,ChevronLeft,ChevronRight,Clock,MapPin,Plus,Video} from "lucide-react";
import {type Entry,colombiaLocal} from "@/panel/model";
import {calendarDays,calendarPeriodLabel,groupMeetings,meetingTone,movePeriod,parseDay,todayColombia,type CalendarView} from "@/panel/calendar";
import {Badge,Button,cx} from "./ui";
const weekdays=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
const longDate=new Intl.DateTimeFormat("es-CO",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
const clock=new Intl.DateTimeFormat("es-CO",{hour:"numeric",minute:"2-digit",timeZone:"America/Bogota"});
const legend=["Confirmada","Solicitada","Reprogramada","Realizada","Cancelada"];
function time(row:Entry){const d=new Date(String(row.data.inicio));return Number.isNaN(d.getTime())?"Sin hora":clock.format(d);}
export function AgendaCalendar({rows,view,onOpen,onCreate,onArchive}:{rows:Entry[];view:CalendarView;onOpen:(r:Entry)=>void;onCreate?:(date:string)=>void;onArchive?:(r:Entry)=>void}){
 const today=todayColombia();
 const [chosen,setChosen]=useState(today);
 const grouped=useMemo(()=>groupMeetings(rows),[rows]);
 const days=calendarDays(chosen,view);
 const selected=grouped.get(chosen)||[];
 const visibleCount=days.reduce((acc,d)=>acc+(grouped.get(d)?.length||0),0);
 const move=(n:number)=>setChosen(d=>movePeriod(d,view,n));
 return <div className="tsv-cal">
  <div className="tsv-cal-toolbar">
   <div><h2>{calendarPeriodLabel(chosen,view)}</h2><p>{visibleCount} {visibleCount===1?"reunión":"reuniones"} en esta vista · Hora Colombia</p></div>
   <div className="tsv-cal-nav"><Button variant="secondary" aria-label="Periodo anterior" onClick={()=>move(-1)}><ChevronLeft size={18}/></Button><Button variant="secondary" onClick={()=>setChosen(today)}>Hoy</Button><Button variant="secondary" aria-label="Periodo siguiente" onClick={()=>move(1)}><ChevronRight size={18}/></Button></div>
  </div>
  <div className="tsv-cal-body">
   <div className="tsv-cal-main">
    <div className="tsv-cal-weekdays">{weekdays.map(d=><span key={d}>{d}</span>)}</div>
    <div className={cx("tsv-cal-grid",view==="week"&&"weekly")}>
    {days.map(day=>{
     const entries=grouped.get(day)||[],otherMonth=view==="month"&&day.slice(0,7)!==chosen.slice(0,7);
     return <div key={day} className={cx("tsv-cal-day",day===chosen&&"selected",otherMonth&&"other-month",day===today&&"today")}>
      <button type="button" className="tsv-cal-date" aria-pressed={day===chosen} aria-current={day===today?"date":undefined} aria-label={longDate.format(parseDay(day))+", "+entries.length+" reuniones"} onClick={()=>setChosen(day)}><span>{Number(day.slice(-2))}</span>{entries.length>0&&<small>{entries.length}</small>}</button>
      <div className="tsv-cal-events">
      {entries.slice(0,view==="week"?6:2).map(row=><button type="button" className={cx("tsv-cal-event",meetingTone(row.data.estado))} key={row.id} title={time(row)+" · "+row.data.titulo+" · "+row.data.estado} onClick={()=>{setChosen(day);onOpen(row)}}><i aria-hidden="true"/><span><b>{time(row)}</b><span>{String(row.data.titulo||"Reunión")}</span></span></button>)}
      {entries.length>(view==="week"?6:2)&&<button type="button" className="tsv-cal-more" onClick={()=>setChosen(day)}>+{entries.length-(view==="week"?6:2)} más</button>}
      </div>
      {entries.length>0&&<button type="button" className="tsv-cal-dots" onClick={()=>setChosen(day)} aria-label={"Ver "+entries.length+" reuniones"}>{entries.slice(0,3).map(row=><i key={row.id} className={meetingTone(row.data.estado)}/>)}</button>}
     </div>
    })}
    </div>
    <div className="tsv-cal-legend">{legend.map(state=><span key={state}><i className={meetingTone(state)}/>{state}</span>)}</div>
   </div>
   <aside className="tsv-cal-detail" aria-label="Reuniones del día">
    <div className="tsv-cal-detail-head"><CalendarDays size={21}/><div><h3>{longDate.format(parseDay(chosen))}</h3><span>{selected.length} {selected.length===1?"reunión":"reuniones"}</span></div></div>
    {selected.length?selected.map(row=><div key={row.id} className={cx("tsv-cal-detail-item",meetingTone(row.data.estado))}>
      <div className="tsv-cal-detail-time"><Clock size={14}/><strong>{time(row)}</strong><Badge value={String(row.data.estado)}/></div>
      <button className="tsv-cal-open" type="button" onClick={()=>onOpen(row)}><strong>{String(row.data.titulo||"Reunión")}</strong><ArrowUpRight size={15}/></button>
      <p>{row.org_name||String(row.data.nombre||"")}</p>
      <div className="tsv-cal-meta">{row.data.modalidad==="Virtual"?<Video size={14}/>:<MapPin size={14}/>}<span>{row.data.modalidad}{Number(row.data.duracion)>0?" · "+row.data.duracion+" min":""}</span>{onArchive&&<button type="button" className="tsv-cal-archive" title="Archivar reunión" aria-label="Archivar reunión" onClick={()=>onArchive(row)}><Archive size={16}/></button>}</div>
    </div>):<div className="tsv-cal-empty"><CalendarDays size={34}/><strong>Sin reuniones</strong><span>No hay citas con los filtros actuales.</span></div>}
    {onCreate&&<Button className="tsv-cal-create" onClick={()=>onCreate(chosen+"T09:00")}><Plus size={16}/> Nueva reunión</Button>}
   </aside>
  </div>
 </div>;
}
