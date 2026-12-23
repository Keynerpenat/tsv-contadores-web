import { z } from "zod";

export const roles = ["superadmin", "admin", "contador", "comercial", "tecnologia", "cliente", "empresa"] as const;
export type Role = typeof roles[number];
export const roleNames: Record<Role,string> = {
  superadmin:"Super administrador", admin:"Administrador", contador:"Profesional contable",
  comercial:"Gestor comercial", tecnologia:"Gestor tecnológico", cliente:"Cliente", empresa:"Empresa"
};
export const moduleKeys = ["agenda","oportunidades","clientes","empresas","cotizaciones","proyectos","tareas","documentos","solicitudes","ingresos","canales","informes","candidatos","usuarios","notificaciones","auditoria"] as const;
export type ModuleKey = typeof moduleKeys[number];
export const recordKeys = ["agenda","oportunidades","cotizaciones","proyectos","tareas","documentos","solicitudes","ingresos","canales"] as const;
export type RecordKey = typeof recordKeys[number];
export type Action = "read"|"create"|"update"|"delete"|"restore";
export const actions:Action[] = ["read","create","update","delete","restore"];
export type Permission = `${ModuleKey}:${Action}`;
export type PermissionMap = Partial<Record<Permission,boolean>>;
export type Actor = {id:string;name:string;email:string;role:Role;orgId:string|null;permissions:PermissionMap;mustChange:boolean; mfaEnabled:boolean};
export const isExternal = (r:Role) => r==="cliente" || r==="empresa";
export const isManagement = (r:Role) => r==="superadmin" || r==="admin";
const readOnly: Action[] = ["read"];
const edit: Action[] = ["read","create","update","delete","restore"];
const limited:Action[] = ["read","create","update"];
const policy:Partial<Record<Role,Partial<Record<ModuleKey,Action[]>>>> = {
  contador: {informes:limited,agenda:limited,clientes:readOnly,empresas:readOnly,proyectos:limited,tareas:limited,documentos:limited,solicitudes:limited,cotizaciones:readOnly},
  comercial: {agenda:limited,oportunidades:limited,clientes:limited,empresas:limited,cotizaciones:limited,proyectos:readOnly,tareas:limited,solicitudes:limited,canales:limited},
  tecnologia: {agenda:limited,oportunidades:limited,proyectos:limited,tareas:limited,solicitudes:limited,cotizaciones:readOnly,documentos:limited},
  cliente: {informes:readOnly,agenda:["read","create"],cotizaciones:readOnly,proyectos:readOnly,documentos:["read","create"],solicitudes:["read","create"]},
  empresa: {informes:readOnly,agenda:["read","create"],cotizaciones:readOnly,proyectos:readOnly,documentos:["read","create"],solicitudes:["read","create"]},
};
export function can(actor:Actor,module:ModuleKey,action:Action):boolean {
  if(actor.mustChange) return false;
  if(module==="auditoria") return actor.role==="superadmin" && action==="read";
  if(module==="notificaciones") return isManagement(actor.role) && ["read","update"].includes(action);
  if(module==="usuarios") return isManagement(actor.role) && edit.includes(action);
  if(actor.role==="superadmin") return true;
  if(module==="candidatos"&&isExternal(actor.role))return false;
  if(module==="informes"&&!areaAllowed(actor,"Contable"))return false;
  if(isExternal(actor.role)) return !!actor.orgId && !!policy[actor.role]?.[module]?.includes(action) && actor.permissions[`${module}:${action}`]!==false;
  const override=actor.permissions[`${module}:${action}`];
  if(typeof override==="boolean") return override;
  if(actor.role==="admin") return true;
  return !!policy[actor.role]?.[module]?.includes(action);
}
export function effectiveRole(a:Actor,role:Role,orgId:string|null):Actor {
  return {...a,role,orgId,permissions:{},mustChange:false};
}
export function areaAllowed(a:Actor,area:string):boolean {
  if(a.role==="tecnologia") return area==="Digital";
  if(a.role==="contador") return area==="Contable";
  return true;
}
export function rowVisible(a:Actor,r:{org_id:string|null;area:string;visibility:string;module:string;data:Record<string,unknown>}):boolean {
  if(!areaAllowed(a,r.area)) return false;
  if(isExternal(a.role)) {
    if(r.org_id!==a.orgId || r.visibility!=="Cliente") return false;
    if(r.module==="cotizaciones" && r.data.estado==="Borrador") return false;
  }
  return true;
}
export const permissionsSchema=z.record(z.string(),z.boolean()).superRefine((value, ctx)=>{
  for (const k of Object.keys(value)) {
    const [m,a,...rest]=k.split(":");
    if(rest.length || !moduleKeys.includes(m as ModuleKey) || !actions.includes(a as Action) || ["usuarios","auditoria","notificaciones"].includes(m)) ctx.addIssue({code:"custom",message:"Permiso no válido"});
  }
});
export const uuid=z.string().uuid();
export const email=z.string().trim().email("Correo no válido").max(254).transform(v=>v.toLowerCase());
export const nameSchema=z.string().trim().min(2,"Introduce al menos 2 caracteres").max(120);
export const passwordSchema=z.string().min(15,"Utiliza al menos 15 caracteres").max(128).refine(v=>v.trim().length===v.length,"No uses espacios al principio o al final");
export const areas=["Contable","Digital","Administrativa"] as const;
export const statuses:Record<RecordKey,string[]> = {
  agenda:["Solicitada","Confirmada","Reprogramada","Realizada","Cancelada"],
  oportunidades:["Nueva","Contactada","Calificada","Propuesta","Ganada","Perdida"],
  cotizaciones:["Borrador","Enviada","Aceptada","Rechazada","Vencida"],
  proyectos:["Pendiente","En ejecución","En revisión","Finalizado","Pausado"],
  tareas:["Pendiente","En curso","Completada"],
  documentos:["Solicitado","Recibido","Revisado","Observado"],
  solicitudes:["Abierta","En atención","Respondida","Cerrada"],
  ingresos:["Pendiente","Pagado","Cancelado"],
  canales:["Activo","Pausado","Finalizado"],
};
export const sourceOptions=["Web","Instagram","WhatsApp","Referido","Otro"];
export const cities=["Cartagena de Indias","Barranquilla","Santa Marta","Otra"];
export type Field = {key:string;label:string;type:"text"|"email"|"tel"|"number"|"date"|"datetime"|"select"|"textarea";required?:boolean;options?:string[];min?:number;max?:number;placeholder?:string};
const t=(key:string,label:string,required=true,max=160):Field=>({key,label,type:"text",required,max});
const txt=(key:string,label:string,required=false,max=2000):Field=>({key,label,type:"textarea",required,max});
const sel=(key:string,label:string,options:string[],required=true):Field=>({key,label,type:"select",required,options});
const num=(key:string,label:string,max=1_000_000_000_000):Field=>({key,label,type:"number",required:true,min:0,max});
const date=(key:string,label:string,required=true):Field=>({key,label,type:"date",required});
const mail=(key:string,label:string,required=true):Field=>({key,label,type:"email",required,max:254});
const tel=(key:string,label:string,required=false):Field=>({key,label,type:"tel",required,max:25});
const title=t("titulo","Título",true,160);
export const configs:Record<RecordKey,{title:string;singular:string;description:string;fields:Field[];columns:string[];orgRequired:boolean}> = {
  agenda:{title:"Agenda",singular:"reunión",description:"Gestiona solicitudes y horarios de atención en hora Colombia.",orgRequired:false,columns:["titulo","nombre","inicio","modalidad","estado"],fields:[
    t("titulo","Servicio / asunto"),t("nombre","Nombre del solicitante"),mail("correo","Correo electrónico"),tel("telefono","WhatsApp"),sel("ciudad","Ciudad",cities),sel("modalidad","Modalidad",["Virtual","Presencial"]),{key:"inicio",label:"Fecha y hora (Colombia)",type:"datetime",required:true},num("duracion","Duración (minutos)",240),sel("estado","Estado",statuses.agenda),txt("detalle","Motivo de consulta"),sel("origen","Origen",sourceOptions),t("campana","Código de campaña",false,80)]},
  oportunidades:{title:"Oportunidades",singular:"oportunidad",description:"Seguimiento comercial desde la consulta inicial hasta la contratación.",orgRequired:false,columns:["titulo","nombre","origen","valor","estado"],fields:[title,t("nombre","Nombre de contacto"),mail("correo","Correo electrónico",false),tel("telefono","Teléfono"),t("empresa","Empresa",false),sel("ciudad","Ciudad",cities),sel("origen","Origen",sourceOptions),num("valor","Valor estimado (COP)"),sel("estado","Estado",statuses.oportunidades),date("seguimiento","Próximo seguimiento",false),txt("detalle","Requerimiento"),t("campana","Código de campaña",false,80)]},
  cotizaciones:{title:"Cotizaciones",singular:"cotización",description:"Propuestas de servicios contables y digitales.",orgRequired:true,columns:["titulo","valor","vigencia","estado"],fields:[title,num("valor","Valor total (COP)"),date("vigencia","Válida hasta"),sel("estado","Estado",statuses.cotizaciones),txt("detalle","Alcance de la propuesta",true)]},
  proyectos:{title:"Proyectos",singular:"proyecto",description:"Control de servicios contratados y entregables.",orgRequired:true,columns:["titulo","avance","entrega","estado"],fields:[title,date("entrega","Fecha de entrega",false),num("avance","Avance (%)",100),sel("estado","Estado",statuses.proyectos),txt("detalle","Descripción / entregable")]},
  tareas:{title:"Tareas",singular:"tarea",description:"Prioridades, responsables y seguimiento operativo.",orgRequired:false,columns:["titulo","entrega","prioridad","estado"],fields:[title,date("entrega","Fecha límite",false),sel("prioridad","Prioridad",["Baja","Media","Alta"]),sel("estado","Estado",statuses.tareas),txt("detalle","Instrucciones")]},
  documentos:{title:"Documentos",singular:"documento",description:"Solicitudes y archivos privados, separados por cliente.",orgRequired:true,columns:["titulo","categoria","estado"],fields:[title,sel("categoria","Categoría",["Informe","Certificación","Contrato","Soporte","Otro"]),sel("estado","Estado",statuses.documentos),txt("detalle","Descripción del documento")]},
  solicitudes:{title:"Solicitudes",singular:"solicitud",description:"Atención y seguimiento de requerimientos de clientes.",orgRequired:true,columns:["titulo","prioridad","estado"],fields:[title,sel("prioridad","Prioridad",["Baja","Media","Alta"]),sel("estado","Estado",statuses.solicitudes),txt("detalle","Consulta",true),txt("respuesta","Respuesta de TSV")]},
  ingresos:{title:"Ingresos y reparto",singular:"registro de ingreso",description:"Control comercial de montos acordados, recaudo y participación. No sustituye la contabilidad.",orgRequired:false,columns:["titulo","valor","participacion","fecha","estado"],fields:[title,num("valor","Monto total (COP)"),num("participacion","Participación tecnológica acordada (COP)"),date("fecha","Fecha de registro"),sel("estado","Estado",statuses.ingresos),txt("detalle","Acuerdo / referencia")]},
  canales:{title:"Canales y campañas",singular:"campaña",description:"Registra campañas y sus códigos para atribuir consultas.",orgRequired:false,columns:["titulo","origen","codigo","estado"],fields:[title,sel("origen","Canal",sourceOptions),t("codigo","Código de campaña",true,80),sel("estado","Estado",statuses.canales),txt("detalle","Objetivo")]},
};
export const moduleNames:Record<ModuleKey,string>={...Object.fromEntries(recordKeys.map(k=>[k,configs[k].title])),clientes:"Clientes",empresas:"Empresas",informes:"Informes financieros",candidatos:"Candidaturas",usuarios:"Usuarios y permisos",auditoria:"Auditoría",notificaciones:"Notificaciones"} as Record<ModuleKey,string>;
export function schemaFor(key:RecordKey) {
  const shape:Record<string,z.ZodTypeAny>={};
  for(const field of configs[key].fields){
    let s:z.ZodTypeAny;
    if(field.type==="number") s=z.number().finite().int().min(field.min??0).max(field.max??1e12);
    else if(field.type==="select") s=z.string().refine(v=>field.options?.includes(v),"Selecciona una opción válida");
    else if(field.type==="email") s=email;
    else if(field.type==="date") s=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>{const d=new Date(v+"T00:00:00Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;},"Fecha inválida");
    else if(field.type==="datetime") s=z.string().datetime({offset:true});
    else s=z.string().trim().min(field.required?1:0).max(field.max??160);
    if(!field.required) s=z.union([z.literal(""),s]).optional().default("");
    shape[field.key]=s;
  }
  return z.object(shape).strict().superRefine((v,ctx)=>{
    if(key==="agenda" && Number(v.duracion)<15) ctx.addIssue({code:"custom",path:["duracion"],message:"La duración mínima es de 15 minutos"});
    if(key==="ingresos" && Number(v.participacion)>Number(v.valor)) ctx.addIssue({code:"custom",path:["participacion"],message:"La participación no puede superar el total"});
    if(key==="canales" && !/^[a-zA-Z0-9_-]+$/.test(String(v.codigo))) ctx.addIssue({code:"custom",path:["codigo"],message:"Usa letras, números, guion o guion bajo"});
  });
}
export const recordSchema=z.object({orgId:uuid.nullable(),assigneeId:uuid.nullable(),area:z.enum(areas),visibility:z.enum(["Interno","Cliente"]),data:z.record(z.string(),z.unknown()),version:z.number().int().positive().optional()}).strict();
export const orgSchema=z.object({name:nameSchema,type:z.enum(["individual","company"]),email:z.union([email,z.literal("")]),phone:z.string().trim().max(25),city:z.enum(["Cartagena de Indias","Barranquilla","Santa Marta","Otra"]),taxId:z.string().trim().max(40),notes:z.string().trim().max(1000),version:z.number().int().positive().optional()}).strict();
export const userInput=z.object({name:nameSchema,email,role:z.enum(roles),orgId:uuid.nullable(),active:z.boolean(),permissions:permissionsSchema,version:z.number().int().positive().optional()}).strict().refine(v=>isExternal(v.role)?!!v.orgId:!v.orgId,{message:"Los clientes o empresas requieren una entidad asignada; el personal interno no."});
export function colombiaISO(v:string){return new Date(v+"-05:00").toISOString();}
export function colombiaLocal(iso:string){ if(!iso) return ""; const d=new Date(iso); if(Number.isNaN(d.getTime())) return ""; return new Date(d.getTime()-5*3600*1000).toISOString().slice(0,16); }
export const money=(n:number)=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n);
export const dateTime=(v:string)=>new Intl.DateTimeFormat("es-CO",{dateStyle:"medium",timeStyle:"short",timeZone:"America/Bogota"}).format(new Date(v));
export type Entry={id:string;module:RecordKey;org_id:string|null;org_name:string|null;assignee_id:string|null;assignee_name:string|null;area:string;visibility:string;data:Record<string,any>;version:number;archived_at:string|null;created_at:string;updated_at:string;file_name?:string|null;file_size?:number|null};
export type Org={id:string;name:string;type:"individual"|"company";email:string;phone:string;city:string;tax_id:string;notes:string;version:number;archived_at:string|null};
export type UserView={id:string;name:string;email:string;role:Role;org_id:string|null;org_name:string|null;active:boolean;permissions:PermissionMap;version:number;mfa_enabled:boolean;must_change:boolean};
