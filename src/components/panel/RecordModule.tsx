"use client";
import {useEffect,useState} from "react";
import {Plus,Pencil,Archive,RotateCcw,FileDown,Upload,CalendarDays,ArrowUpRight,Link2,Filter,List} from "lucide-react";
import {type Actor,type Entry,type RecordKey,configs,statuses,can,isExternal,areas,areaAllowed,colombiaISO,colombiaLocal,dateTime,money} from "@/panel/model";
import {Button,ValidatedForm,Badge,Card,Empty,ErrorBox,Field,Modal,Pager,SearchBox,CsvButton,useTable,Loading} from "./ui";
import {AgendaCalendar} from "./AgendaCalendar";
import {type CalendarView} from "@/panel/calendar";
export type Api=(path:string,method?:string,data?:unknown,download?:boolean)=>Promise<any>;
type Lookup={organizations:{id:string;name:string;type:string}[];assignees:{id:string;name:string;role:string}[]};
function defaultVal(field:any){if(field.type==="number")return field.key==="duracion"?60:0;if(field.type==="select")return field.options[0];return "";}
function pretty(m:RecordKey,key:string,value:any){
 if(value===undefined||value===null||value==="")return "—";
 if(key==="estado")return <Badge value={String(value)}/>;
 if(key==="inicio")return dateTime(String(value));
 if(key==="valor"||key==="participacion")return money(Number(value));
 if(key==="avance")return <span>{value}%</span>;
 return String(value);
}
export function RecordModule({module,actor,api,lookups,readonly,notify,refreshKey}:{module:RecordKey;actor:Actor;api:Api;lookups:Lookup;readonly:boolean;notify:(msg:string,kind?:"success"|"error")=>void;refreshKey:number}){
 const config=configs[module],ext=isExternal(actor.role);
 const [rows,setRows]=useState<Entry[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[archived,setArchived]=useState(false),[filter,setFilter]=useState(""),[panel,setPanel]=useState<{row?:Entry;start?:string}|null>(null),[confirm,setConfirm]=useState<Entry|null>(null),[fileFor,setFileFor]=useState<Entry|null>(null),[file,setFile]=useState<File|null>(null),[busy,setBusy]=useState(false),[mutationError,setMutationError]=useState("");
 const [agendaView,setAgendaView]=useState<CalendarView|"list">("month");
 const useCalendar=module==="agenda"&&!archived&&agendaView!=="list";
 const reload=()=>{setLoading(true);setError("");return api(`records/${module}?archived=${archived?1:0}`).then(r=>setRows(r.rows)).catch(e=>{setError(e.message);setRows([]);}).finally(()=>setLoading(false));};
 useEffect(()=>{let active=true;setLoading(true);setError("");api(`records/${module}?archived=${archived?1:0}`).then(r=>{if(active)setRows(r.rows)}).catch(e=>{if(active){setError(e.message);setRows([])}}).finally(()=>{if(active)setLoading(false)});return()=>{active=false;};},[module,archived,api,refreshKey]);
 const table=useTable(rows,(r,q)=>[r.org_name,r.assignee_name,r.area,...Object.values(r.data)].join(" ").toLowerCase().includes(q),r=>!filter||r.data.estado===filter);
 const allowed=(act:"read"|"create"|"update"|"delete"|"restore")=>can(actor,module,act)&&!readonly;
 const archive=async()=>{if(!confirm)return;setBusy(true);setMutationError("");try{await api(`records/${module}/${confirm.id}`,archived?"PUT":"DELETE",{version:confirm.version});setConfirm(null);notify(archived?"Registro restaurado":"Registro archivado");await reload();}catch(e:any){setMutationError(e.message);}finally{setBusy(false);}};
 async function download(r:Entry){try{const blob=await api("files/"+r.id,"GET",undefined,true);const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=r.file_name||"documento-tsv";a.click();URL.revokeObjectURL(url);}catch(e:any){notify(e.message,"error");}}
 async function upload(){if(!file||!fileFor)return;setBusy(true);setMutationError("");try{const f=new FormData();f.append("file",file);await api("files/"+fileFor.id,"POST",f);setFileFor(null);setFile(null);notify("Archivo guardado");await reload();}catch(e:any){setMutationError(e.message);}finally{setBusy(false);}}
 return <>
  <div className="tsv-p-module-heading"><div><span className="tsv-p-eyebrow"><span/> {ext?"Mi espacio":"Gestión empresarial"}</span><h1>{ext&&module==="agenda"?"Mis reuniones":config.title}</h1><p>{config.description}</p></div><div className="tsv-p-actions">
   {!ext&&!readonly&&<CsvButton name={module} rows={table.filtered.map(r=>({cliente:r.org_name||"",area:r.area,...r.data}))}/>}
   {allowed("create")&&!archived&&<Button onClick={()=>setPanel({})}><Plus size={17}/> {ext&&module==="agenda"?"Solicitar reunión":`Crear ${config.singular}`}</Button>}
  </div></div>
  {module==="agenda"&&<div className="tsv-p-banner"><CalendarDays size={19}/><span>Horario Colombia (UTC−5). Una solicitud queda pendiente hasta que el equipo confirme la cita y asigne un responsable.</span></div>}
  {module==="ingresos"&&<div className="tsv-p-banner"><span>Registra acuerdos de participación y recaudos reales. No emite facturas ni procesa pagos.</span></div>}
  {module==="canales"&&<div className="tsv-p-banner"><Link2 size={18}/><span>Usa enlaces con UTM en Instagram y otras campañas. Al registrar una consulta se guarda el origen y el código de campaña.</span></div>}
  <Card className="tsv-p-table-card">
   <div className="tsv-p-table-tools"><SearchBox value={table.query} onChange={table.setQuery}/><div className="tsv-p-filter"><Filter size={15}/><select aria-label="Filtrar por estado" value={filter} onChange={e=>{setFilter(e.target.value);table.setPage(1)}}><option value="">Todos los estados</option>{statuses[module].map(x=><option key={x}>{x}</option>)}</select></div>
   {can(actor,module,"restore")&&!ext&&!readonly&&<Button variant={archived?"primary":"secondary"} onClick={()=>{setArchived(!archived);table.setPage(1)}}><Archive size={16}/> {archived?"Ver activos":"Archivados"}</Button>}
   {module==="agenda"&&!archived&&<div className="tsv-cal-switch" role="group" aria-label="Vista de agenda">{([{id:"month",label:"Mes"},{id:"week",label:"Semana"},{id:"list",label:"Lista"}] as const).map(v=><button type="button" aria-pressed={agendaView===v.id} className={agendaView===v.id?"active":""} key={v.id} onClick={()=>setAgendaView(v.id)}>{v.id==="list"?<List size={15}/>:<CalendarDays size={15}/>} {v.label}</button>)}</div>}
   <span className="tsv-p-result-count">{table.filtered.length} registros</span></div>
   <ErrorBox message={error}/>
   {loading?<Loading/>:useCalendar&&!error?<AgendaCalendar rows={table.filtered} view={agendaView as CalendarView} onOpen={r=>setPanel({row:r})} onCreate={allowed("create")?start=>setPanel({start}):undefined} onArchive={allowed("delete")?r=>{setConfirm(r);setMutationError("")}:undefined}/>:table.visible.length?<div className="tsv-p-table-scroll"><table className="tsv-p-table"><thead><tr>{config.columns.map(k=><th key={k}>{config.fields.find(f=>f.key===k)?.label||k}</th>)}{!ext&&<th>Cliente / Área</th>}<th>Acciones</th></tr></thead><tbody>
    {table.visible.map(r=><tr key={r.id}>{config.columns.map((k,i)=><td key={k} className={i===0?"tsv-p-primary-cell":""}>{pretty(module,k,r.data[k])}{i===0&&module==="documentos"&&r.file_name&&<small>{r.file_name}</small>}</td>)}{!ext&&<td><span>{r.org_name||"—"}</span><small>{r.area} {r.assignee_name?` · ${r.assignee_name}`:""}</small></td>}<td><div className="tsv-p-row-actions">
     {module==="canales"&&!archived&&<Button title="Copiar enlace de campaña" variant="ghost" aria-label="Copiar enlace de campaña" onClick={async()=>{try{const u=new URL("/",window.location.origin);u.searchParams.set("utm_source",String(r.data.origen).toLowerCase());u.searchParams.set("utm_campaign",r.data.codigo);await navigator.clipboard.writeText(u.href);notify("Enlace copiado");}catch{notify("No se pudo copiar el enlace.","error");}}}><Link2 size={16}/></Button>}
     {!archived&&<Button variant="ghost" aria-label="Ver detalle" title="Ver detalle" onClick={()=>setPanel({row:r})}>{allowed("update")?<Pencil size={16}/>:<ArrowUpRight size={16}/>}</Button>}
     {module==="documentos"&&!archived&&r.file_name&&<Button variant="ghost" aria-label="Descargar archivo" title="Descargar archivo" onClick={()=>download(r)}><FileDown size={16}/></Button>}
     {module==="documentos"&&!archived&&((allowed("update")&&!ext)||(allowed("create")&&ext&&!r.file_name))&&<Button variant="ghost" aria-label="Cargar archivo" title="Cargar archivo" onClick={()=>{setFileFor(r);setFile(null);setMutationError("")}}><Upload size={16}/></Button>}
     {allowed(archived?"restore":"delete")&&<Button variant="ghost" aria-label={archived?"Restaurar registro":"Archivar registro"} title={archived?"Restaurar registro":"Archivar registro"} onClick={()=>{setConfirm(r);setMutationError("")}}>{archived?<RotateCcw size={16}/>:<Archive size={16}/>}</Button>}
    </div></td></tr>)}
   </tbody></table></div>:!error&&<Empty message={archived?"No hay registros archivados.":"Todavía no hay registros en esta vista."}/>}
   {!loading&&!useCalendar&&<Pager page={table.page} total={table.filtered.length} setPage={table.setPage}/>}
  </Card>
  {panel&&<RecordForm key={panel.row?.id||"new"} module={module} actor={actor} row={panel.row} initialStart={panel.start} lookups={lookups} disabled={readonly||!!panel.row&&!allowed("update")} onClose={()=>setPanel(null)} onSave={async(value)=>{await api(`records/${module}`+(panel.row?"/"+panel.row.id:""),panel.row?"PATCH":"POST",value);setPanel(null);notify("Registro guardado correctamente");await reload();}}/>}
  {confirm&&<Modal title={archived?"Restaurar registro":"Archivar registro"} subtitle={confirm.data.titulo} onClose={()=>!busy&&setConfirm(null)}><div className="tsv-p-modal-body"><p>{archived?"El registro volverá al listado activo.":"El registro dejará de mostrarse en los listados activos. Se conserva su historial y se puede restaurar."}</p><ErrorBox message={mutationError}/></div><div className="tsv-p-modal-footer"><Button variant="secondary" disabled={busy} onClick={()=>setConfirm(null)}>Cancelar</Button><Button variant={archived?"primary":"danger"} disabled={busy} onClick={archive}>{busy?"Procesando...":archived?"Restaurar":"Archivar"}</Button></div></Modal>}
  {fileFor&&<Modal title="Cargar documento" subtitle={fileFor.data.titulo} onClose={()=>!busy&&setFileFor(null)}><div className="tsv-p-modal-body space-y-4"><p>PDF, CSV o TXT de hasta 2,5 MB. Se almacena cifrado y se descarga únicamente con permisos.</p><input aria-label="Seleccionar archivo privado" type="file" accept=".pdf,.csv,.txt" onChange={e=>setFile(e.target.files?.[0]||null)} className="tsv-p-file"/><ErrorBox message={mutationError}/></div><div className="tsv-p-modal-footer"><Button variant="secondary" disabled={busy} onClick={()=>setFileFor(null)}>Cancelar</Button><Button disabled={!file||busy} onClick={upload}>{busy?"Cargando...":"Guardar archivo"}</Button></div></Modal>}
 </>;
}
function RecordForm({module,actor,row,initialStart,lookups,disabled,onClose,onSave}:{module:RecordKey;actor:Actor;row?:Entry;initialStart?:string;lookups:Lookup;disabled:boolean;onClose:()=>void;onSave:(v:any)=>Promise<void>}){
 const config=configs[module],ext=isExternal(actor.role);
 const [org,setOrg]=useState(row?.org_id||actor.orgId||""),[assignee,setAssignee]=useState(row?.assignee_id||""),[area,setArea]=useState(row?.area|| (actor.role==="tecnologia"?"Digital":"Contable")),[visibility,setVisibility]=useState(row?.visibility|| (ext?"Cliente":"Interno"));
 const [values,setValues]=useState<Record<string,any>>(()=>Object.fromEntries(config.fields.map(f=>[f.key,row?(f.type==="datetime"?colombiaLocal(row.data[f.key]):row.data[f.key]??defaultVal(f)):(f.key==="inicio"&&initialStart?initialStart:defaultVal(f))])));
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 async function save(e:React.FormEvent){e.preventDefault();if(disabled||busy)return;setBusy(true);setError("");try{const data={...values};for(const f of config.fields)if(f.type==="datetime"&&data[f.key])data[f.key]=colombiaISO(data[f.key]);await onSave({orgId:org||null,assigneeId:assignee||null,area,visibility,data,...(row?{version:row.version}:{})});}catch(e:any){setError(e.message);}finally{setBusy(false);}}
 return <Modal title={disabled?`Detalle de ${config.singular}`:row?`Editar ${config.singular}`:`Nueva ${config.singular}`} subtitle={disabled?"Consulta del registro":"Completa los datos de gestión."} onClose={()=>!busy&&onClose()} wide>
 <ValidatedForm onSubmit={save}><div className="tsv-p-modal-body tsv-p-form-grid">
 {!ext&&<><Field label={config.orgRequired?"Cliente / Empresa *":"Cliente / Empresa"}><select disabled={disabled} required={config.orgRequired} value={org} onChange={e=>setOrg(e.target.value)}><option value="">Sin asignar</option>{lookups.organizations.map(o=><option value={o.id} key={o.id}>{o.name}</option>)}</select></Field><Field label="Profesional responsable"><select disabled={disabled} value={assignee} onChange={e=>setAssignee(e.target.value)}><option value="">Sin asignar</option>{lookups.assignees.map(u=><option value={u.id} key={u.id}>{u.name}</option>)}</select></Field></>}
 <Field label="Área de servicio"><select disabled={disabled} value={area} onChange={e=>setArea(e.target.value)}>{areas.filter(x=>areaAllowed(actor,x)&&(!ext||x!=="Administrativa")).map(x=><option key={x}>{x}</option>)}</select></Field>
 {!ext&&!["ingresos","oportunidades","tareas","canales"].includes(module)&&<Field label="Visibilidad"><select disabled={disabled} value={visibility} onChange={e=>setVisibility(e.target.value)}><option>Interno</option><option>Cliente</option></select></Field>}
 {config.fields.filter(f=>!ext||!["estado","respuesta","origen","campana","nombre","correo"].includes(f.key)||disabled).map(f=><Field key={f.key} label={f.label+(f.required&&!disabled?" *":"")} wide={f.type==="textarea"}>
  {f.type==="select"?<select disabled={disabled} required={f.required} value={values[f.key]} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}>{f.options?.map(o=><option key={o}>{o}</option>)}</select>:
   f.type==="textarea"?<textarea disabled={disabled} required={f.required} rows={3} maxLength={f.max} value={values[f.key]} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/>:
   <input disabled={disabled} required={f.required} type={f.type==="datetime"?"datetime-local":f.type} min={f.min} max={f.type==="number"?f.max:undefined} maxLength={f.type!=="number"?f.max:undefined} step={f.type==="number"?1:undefined} value={values[f.key]} onChange={e=>setValues(v=>({...v,[f.key]:f.type==="number"?Number(e.target.value):e.target.value}))}/>}
 </Field>)}
 {ext&&!disabled&&module==="agenda"&&<input type="hidden" value={actor.email} readOnly/>}
 <div className="wide"><ErrorBox message={error}/></div>
 </div><div className="tsv-p-modal-footer"><Button variant="secondary" onClick={onClose} disabled={busy}>{disabled?"Cerrar":"Cancelar"}</Button>{!disabled&&<Button type="submit" loading={busy}>{busy?"Guardando...":"Guardar registro"}</Button>}</div></ValidatedForm></Modal>;
}
