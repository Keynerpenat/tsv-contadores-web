import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/PageFrame";
import { ARTICLES } from "@/data/articles";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
export function generateStaticParams() { return ARTICLES.map(a=>({slug:a.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const a=ARTICLES.find(a=>a.slug===slug); return a?{title:a.title+" | TSV",description:a.summary}:{}; }
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const a=ARTICLES.find(a=>a.slug===slug); if(!a) notFound();
 return <PageFrame><article className="max-w-5xl mx-auto px-5 sm:px-8 py-14 lg:py-20"><Link className="inline-flex items-center gap-2 text-[#0076A6]" href="/actualidad"><ArrowLeft size={17}/> Todos los recursos</Link><p className="text-[#0076A6] mt-10 text-sm">{a.category}</p><h1 className="font-display text-4xl sm:text-6xl font-light leading-tight mt-4">{a.title}</h1><p className="text-lg text-[#2B4C65] leading-relaxed mt-6">{a.intro}</p><div className="mt-12 divide-y border-y border-[#07375C]/15">{a.steps.map(([title,desc])=><section key={title} className="grid sm:grid-cols-12 gap-4 py-8"><h2 className="sm:col-span-4 font-display text-2xl font-normal">{title}</h2><p className="sm:col-span-8 leading-relaxed text-[#2B4C65]">{desc}</p></section>)}</div><p className="text-sm text-[#2B4C65] mt-6">Material orientativo de preparación; no constituye un concepto tributario, laboral ni contable.</p><div className="mt-10 rounded-2xl bg-[#07375C] text-white p-7 sm:p-10"><h2 className="font-display text-3xl font-light">¿Necesitas una revisión profesional?</h2><Link href={`/servicios/${a.service}`} className="inline-flex gap-2 items-center bg-white text-[#07375C] px-6 py-3.5 rounded-xl mt-5">Conocer el servicio <ArrowUpRight size={18}/></Link></div></article></PageFrame>;
}
