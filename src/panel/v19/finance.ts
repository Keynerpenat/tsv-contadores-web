export const reportKinds=["cartera","situacion","resultados"] as const;
export type Kind=typeof reportKinds[number];
export const reportTitles:Record<Kind,string>={cartera:"Informe de cartera",situacion:"Estado de situación financiera",resultados:"Estado de resultados"};
const fields:Record<Exclude<Kind,"cartera">,string[]>={situacion:["activo_corriente","activo_no_corriente","pasivo_corriente","pasivo_no_corriente","patrimonio"],resultados:["ingresos","costos","gastos_operativos","otros_ingresos","otros_gastos","impuesto"]};
export type Metric={label:string;value:number;percent?:number};
export type Report={kind:Kind;cutoff:string;periodStart?:string;metrics:Metric[];details:string[][];headers:string[];rows:number};
export const currency=(n:number)=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:2}).format(n/100);
export const percent=(n:number)=>new Intl.NumberFormat("es-CO",{style:"percent",maximumFractionDigits:1}).format(n);
export function template(k:Kind){return k==="cartera"?"cliente;documento;vencimiento;saldo\n":"concepto;valor\n"+fields[k].map(x=>x+";").join("\n")+"\n";}
function date(s:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||Number.isNaN(Date.parse(s))||new Date(s).toISOString().slice(0,10)!==s)throw Error("Fecha inválida. Usa AAAA-MM-DD.");return Date.parse(s);}
function money(s:string,negative=false){s=s.trim().replace(",",".");if(!/^-?\d{1,12}(\.\d{1,2})?$/.test(s)||(!negative&&s.startsWith("-")))throw Error("Importe inválido: usa cifras sin separador de miles, con máximo dos decimales.");const [whole,dec=""]=s.replace("-","").split(".");return (Number(whole)*100+Number(dec.padEnd(2,"0")))*(s.startsWith("-")?-1:1);}
function split(line:string,sep:string){const result:string[]=[];let value="",quoted=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(quoted&&line[i+1]==='"'){value+='"';i++;}else if(quoted||!value)quoted=!quoted;else throw Error("Comillas CSV inválidas.");}else if(ch===sep&&!quoted){result.push(value.trim());value="";}else value+=ch;}if(quoted)throw Error("Comillas CSV sin cerrar.");result.push(value.trim());return result;}
export function computeReport(kind:Kind,cutoff:string,source:string,periodStart?:string):Report{
 if(!reportKinds.includes(kind))throw Error("Tipo de informe inválido.");
 const at=date(cutoff);
 if(kind==="resultados"&&(!periodStart||date(periodStart)>at))throw Error("Indica la fecha de inicio del período, anterior o igual al corte.");
 if(source.length>240000)throw Error("Archivo demasiado grande.");
 const lines=source.replace(/^\uFEFF/,"").split(/\r?\n/).filter(x=>x.trim());
 if(lines.length<2||lines.length>1001)throw Error("Introduce entre 1 y 1.000 filas de datos.");
 const sep=lines[0].includes("\t")?"\t":";";
 const h=split(lines[0],sep).join(";");
 if(h!==(kind==="cartera"?"cliente;documento;vencimiento;saldo":"concepto;valor"))throw Error("La cabecera no coincide con la plantilla. Usa CSV separado por punto y coma o pega desde Excel.");
 const ratio=(n:number,d:number)=>d?n/d:undefined;
 if(kind==="cartera"){
  const buckets=[0,0,0,0,0];const seen=new Set<string>();const details:string[][]=[];
  for(const [i,line] of lines.slice(1).entries()){const r=split(line,sep);if(r.length!==4||!r[0]||!r[1]||r[0].length>120||r[1].length>80)throw Error("Fila "+(i+2)+": cliente, documento, fecha y saldo requeridos.");const key=JSON.stringify(r.slice(0,2));if(seen.has(key))throw Error("Documento duplicado: "+r[1]);seen.add(key);const n=money(r[3]);const days=Math.floor((at-date(r[2]))/86400000);const idx=days<=0?0:days<=30?1:days<=60?2:days<=90?3:4;buckets[idx]+=n;details.push([r[0],r[1],r[2],currency(n),days<=0?"Al día":String(days)+" días"]);}
  const total=buckets.reduce((a,b)=>a+b,0);if(!Number.isSafeInteger(total))throw Error("Total fuera de rango."); const overdue=total-buckets[0];
  return {kind,cutoff,rows:details.length,headers:["Cliente","Documento","Vencimiento","Saldo COP","Mora"],details,metrics:[{label:"Cartera total",value:total},{label:"Cartera vencida",value:overdue,percent:ratio(overdue,total)},...["Al día","1–30 días","31–60 días","61–90 días","Más de 90 días"].map((label,i)=>({label,value:buckets[i],percent:ratio(buckets[i],total)}))]};
 }
 const values:Record<string,number>={};for(const line of lines.slice(1)){const r=split(line,sep);if(r.length!==2||!fields[kind].includes(r[0])||Object.hasOwn(values,r[0]))throw Error("Concepto no válido o duplicado: "+r[0]);values[r[0]]=money(r[1],kind==="situacion"&&r[0]==="patrimonio");}
 for(const f of fields[kind])if(!Object.hasOwn(values,f))throw Error("Falta "+f.replaceAll("_"," ")+". Indica 0 si no aplica.");
 const v=values;const details=fields[kind].map(k=>[k.replaceAll("_"," "),currency(v[k])]);
 let metrics:Metric[];
 if(kind==="situacion"){const assets=v.activo_corriente+v.activo_no_corriente,liab=v.pasivo_corriente+v.pasivo_no_corriente;if(assets!==liab+v.patrimonio)throw Error("El estado no cuadra: activos − pasivos − patrimonio = "+currency(assets-liab-v.patrimonio));metrics=[{label:"Activos",value:assets},{label:"Pasivos",value:liab,percent:ratio(liab,assets)},{label:"Patrimonio",value:v.patrimonio,percent:ratio(v.patrimonio,assets)},{label:"Capital de trabajo",value:v.activo_corriente-v.pasivo_corriente}];}
 else {const gross=v.ingresos-v.costos,operating=gross-v.gastos_operativos,net=operating+v.otros_ingresos-v.otros_gastos-v.impuesto;metrics=[{label:"Ingresos",value:v.ingresos},{label:"Utilidad bruta",value:gross,percent:ratio(gross,v.ingresos)},{label:"Resultado operativo",value:operating,percent:ratio(operating,v.ingresos)},{label:"Resultado neto",value:net,percent:ratio(net,v.ingresos)}];}
 return {kind,cutoff,...(kind==="resultados"?{periodStart}:{}),metrics,details,headers:["Concepto","Valor COP"],rows:details.length};
}

export const reportFilename=(name:string,kind:string,cutoff:string,id:string)=>"TSV-"+(name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,65)||"Entidad")+"-"+kind+"-"+cutoff+"-"+id.slice(0,8)+".pdf";
