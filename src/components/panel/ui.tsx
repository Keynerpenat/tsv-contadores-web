"use client";
import React,{useEffect,useRef,useState} from "react";
import {AlertCircle,CheckCircle2,X,LoaderCircle,Search,Inbox,ChevronLeft,ChevronRight,Download} from "lucide-react";
export const cx=(...s:(string|false|null|undefined)[])=>s.filter(Boolean).join(" ");
export function Button({children,variant="primary",className="",loading=false,disabled,...props}:React.ButtonHTMLAttributes<HTMLButtonElement>&{variant?:"primary"|"secondary"|"danger"|"ghost";loading?:boolean}){
 return <button type="button" className={cx("tsv-p-btn",`tsv-p-btn-${variant}`,className)} disabled={disabled||loading} aria-busy={loading||undefined} {...props}>{loading&&<LoaderCircle className="tsv-p-spin" size={16} aria-hidden="true"/>}{children}</button>;
}
export function Badge({value}:{value:string}){
 const green=["Confirmada","Ganada","Aceptada","Finalizado","Completada","Pagado","Activo","Enviado","Revisado","Realizada","Recibido","Activa","Respondida","Cerrada"];
 const yellow=["Pendiente","Solicitada","Nueva","Borrador","En revisión","Solicitado","Abierta","Calificada","En proceso","Reprogramada"];
 const red=["Cancelada","Perdida","Rechazada","Vencida","Error","Observado","Inactiva","Pausado"];
 return <span className={cx("tsv-p-badge",green.includes(value)?"green":yellow.includes(value)?"amber":red.includes(value)?"red":"blue")}><span/>{value}</span>;
}
export function Card({children,className=""}:{children:React.ReactNode;className?:string}){return <div className={cx("tsv-p-card",className)}>{children}</div>;}
export function Empty({message="No hay registros para mostrar"}:{message?:string}){return <div className="tsv-p-empty"><Inbox size={29}/><p>{message}</p></div>;}
export function Loading({message="Cargando información..."}:{message?:string}){return <div className="tsv-p-loading" role="status" aria-live="polite"><span className="tsv-mini-loader" aria-hidden="true"><span className="tsv-brand-symbol"><img src="/isotipo-tsv.png" alt=""/></span></span><span>{message}</span></div>;}
export function ValidatedForm({children,onSubmit,...props}:React.FormHTMLAttributes<HTMLFormElement>){
 const [message,setMessage]=useState("");
 return <form {...props} onChange={()=>setMessage("")} onInvalid={e=>{e.preventDefault();const field=e.target as HTMLInputElement;if(field.form?.querySelector(":invalid")===field){const label=field.closest("label")?.querySelector("span")?.textContent?.trim()||"Campo";setMessage(label+": "+(field.validity.valueMissing?"Completa este campo.":field.validity.typeMismatch?"Introduce un valor válido.":field.validity.tooShort?"El valor es demasiado corto.":field.validity.patternMismatch?"Revisa el formato indicado.":"Revisa este campo y sus límites."));field.focus();}}} onSubmit={e=>{setMessage("");onSubmit?.(e)}}>{message&&<div className="tsv-p-validation"><ErrorBox message={message}/></div>}{children}</form>;
}
export function ErrorBox({message}:{message:string}){return message?<div role="alert" className="tsv-p-error"><AlertCircle size={17} className="shrink-0"/><span>{message}</span></div>:null;}
export function Toast({toast,onClose}:{toast:{kind:"success"|"error";text:string}|null;onClose:()=>void}){
 useEffect(()=>{if(toast){const i=setTimeout(onClose,5000);return()=>clearTimeout(i);}},[toast,onClose]);
 if(!toast)return null;
 return <div className={cx("tsv-p-toast",toast.kind)} role="status">{toast.kind==="success"?<CheckCircle2 size={20}/>:<AlertCircle size={20}/>}<span>{toast.text}</span><button aria-label="Cerrar notificación" onClick={onClose}><X size={16}/></button></div>;
}
export function Modal({title,subtitle,children,onClose,wide=false}:{title:string;subtitle?:string;children:React.ReactNode;onClose:()=>void;wide?:boolean}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const el=ref.current;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close();};},[]);
 return <dialog ref={ref} className={cx("tsv-p-dialog",wide&&"wide")} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current)onClose();}} aria-labelledby="modal-heading">
  <div className="tsv-p-dialog-inner"><header><div><h2 id="modal-heading">{title}</h2>{subtitle&&<p>{subtitle}</p>}</div><Button variant="ghost" aria-label="Cerrar diálogo" onClick={onClose}><X size={20}/></Button></header>{children}</div>
 </dialog>;
}
export function Field({label,children,wide=false}:{label:string;children:React.ReactNode;wide?:boolean}){return <label className={cx("tsv-p-field",wide&&"wide")}><span>{label}</span>{children}</label>;}
export function SearchBox({value,onChange,placeholder="Buscar registros..."}:{value:string;onChange:(v:string)=>void;placeholder?:string}){return <div className="tsv-p-search"><Search size={16}/><input aria-label="Buscar registros" placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)}/></div>;}
export function Pager({page,total,setPage,size=10}:{page:number;total:number;setPage:(p:number)=>void;size?:number}){
 const max=Math.max(1,Math.ceil(total/size));return <div className="tsv-p-pager"><span>{total===0?"0 registros":`${(page-1)*size+1}–${Math.min(page*size,total)} de ${total} registros`}</span><div><Button variant="secondary" aria-label="Página anterior" disabled={page<=1} onClick={()=>setPage(page-1)}><ChevronLeft size={16}/></Button><span>{page} / {max}</span><Button variant="secondary" aria-label="Página siguiente" disabled={page>=max} onClick={()=>setPage(page+1)}><ChevronRight size={16}/></Button></div></div>;
}
export function exportCSV(name:string,rows:Record<string,unknown>[]){
 if(!rows.length)return;
 const keys=Object.keys(rows[0]);
 const cell=(x:unknown)=>{let s=String(x??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const text=[keys.map(cell).join(","),...rows.map(r=>keys.map(k=>cell(r[k])).join(","))].join("\r\n");
 const url=URL.createObjectURL(new Blob(["\ufeff"+text],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=`tsv-${name}.csv`;a.click();URL.revokeObjectURL(url);
}
export function CsvButton({name,rows}:{name:string;rows:Record<string,unknown>[]}){return <Button variant="secondary" disabled={!rows.length} onClick={()=>exportCSV(name,rows)}><Download size={15}/> Exportar</Button>;}
export function useTable<T>(rows:T[],predicate:(row:T,query:string)=>boolean,extra:(row:T)=>boolean=()=>true){
 const [query,setQuery]=useState(""),[page,setPage]=useState(1);
 const filtered=rows.filter(v=>predicate(v,query.toLocaleLowerCase("es"))&&extra(v)),max=Math.max(1,Math.ceil(filtered.length/10)),actual=Math.min(page,max);
 return {query,setQuery:(v:string)=>{setQuery(v);setPage(1);},page:actual,setPage,filtered,visible:filtered.slice((actual-1)*10,actual*10)};
}
