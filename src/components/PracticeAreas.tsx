"use client";
import React from "react";
import Link from "next/link";
import {FileSpreadsheet,ShieldCheck,TrendingUp,Scale,ArrowUpRight,Calendar} from "lucide-react";
import {PublicCareersBanner} from "./PublicCareersBanner";
import {SERVICES_DATA} from "@/data/servicesData";

const media:Record<string,{src:string;alt:string;icon:typeof FileSpreadsheet;summary:string}>={
 "01":{src:"/images/tsv-auditoria.webp",alt:"Análisis de libros contables y conciliación de documentos",icon:FileSpreadsheet,summary:"Estados financieros claros, cierres oportunos y contabilidad bajo NIIF."},
 "02":{src:"/images/tsv-tax.webp",alt:"Consultoría tributaria y revisión profesional de documentación",icon:ShieldCheck,summary:"Planeación tributaria y acompañamiento para cumplir tus obligaciones ante la DIAN."},
 "03":{src:"/images/tsv-finanzas.webp",alt:"Profesionales analizando indicadores y controles financieros",icon:Scale,summary:"Control interno, auditoría y revisoría fiscal para tomar decisiones con confianza."},
 "04":{src:"/images/tsv-analisis-financiero.webp",alt:"Herramientas de análisis y planeación financiera empresarial",icon:TrendingUp,summary:"Indicadores de gestión, prevención de riesgos y apoyo a tu estrategia empresarial."}
};
interface PracticeAreasProps{onSelectServiceForBooking?:(serviceTitle:string)=>void}
export function PracticeAreas({onSelectServiceForBooking}:PracticeAreasProps){
 return <>
  <section id="servicios" className="py-16 lg:py-24 bg-[#F4F8FB] border-y border-[#07375C]/10 scroll-mt-32">
   <div className="max-w-7xl mx-auto px-5 sm:px-8">
    <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-4">
     <h2 className="font-display text-3xl sm:text-5xl font-light text-[#07375C] leading-tight tracking-tight max-w-3xl">Soluciones contables para <span className="font-normal text-[#0076A6]">cada etapa</span> de tu empresa.</h2>
     <p className="text-[#2B4C65] text-sm leading-relaxed max-w-sm">Contabilidad, tributaria, auditoría y consultoría financiera con alcance profesional en el Caribe colombiano.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
    {SERVICES_DATA.map(srv=>{
     const image=media[srv.code]||media["01"],Icon=image.icon;
     return <article key={srv.slug} className="tsv-editorial-card group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#07375C]/10 shadow-sm">
      <Link href={`/servicios/${srv.slug}`} className="relative block aspect-[2.15/1] overflow-hidden" aria-label={srv.title}>
       <img src={image.src} alt={image.alt} width={1200} height={800} className="tsv-editorial-image w-full h-full object-cover" loading="lazy" decoding="async"/>
       <span className="absolute inset-0 bg-gradient-to-t from-[#07375C]/45 to-transparent pointer-events-none"/>
       <span className="absolute bottom-4 left-5 flex items-center justify-center rounded-xl w-11 h-11 bg-white text-[#0076A6] shadow-md"><Icon className="w-5 h-5"/></span>
      </Link>
      <div className="p-5 sm:p-7 flex flex-col flex-1">
       <h3 className="font-display text-2xl font-normal text-[#07375C] leading-tight">{srv.title}</h3>
       <p className="mt-3 text-[#2B4C65] text-sm leading-relaxed">{image.summary}</p>
       <details className="mt-5 border-t border-[#07375C]/10 pt-4 mb-5">
        <summary className="cursor-pointer text-sm font-medium text-[#0076A6]">Ver alcance y a quién se dirige</summary>
        <div className="text-sm space-y-3 mt-4 text-[#2B4C65] leading-relaxed">
         <p>{srv.desc}</p><p>{srv.targetClient}</p>
         <ul className="space-y-2">{srv.scope.map(item=><li key={item} className="flex items-start gap-2"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00A3E0] shrink-0"/>{item}</li>)}</ul>
        </div>
       </details>
       <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <Link href={`/servicios/${srv.slug}`} className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[#07375C] hover:text-[#0076A6]">Conocer más <ArrowUpRight size={17}/></Link>
        {onSelectServiceForBooking?<a href="#agenda" onClick={()=>onSelectServiceForBooking(srv.shortTitle)} className="tsv-editorial-cta"><Calendar size={15}/> Agendar asesoría</a>:<Link href={`/?servicio=${encodeURIComponent(srv.shortTitle)}#agenda`} className="tsv-editorial-cta"><Calendar size={15}/> Agendar asesoría</Link>}
       </div>
      </div>
     </article>
    })}
    </div>
   </div>
  </section>
  <PublicCareersBanner/>
 </>;
}
