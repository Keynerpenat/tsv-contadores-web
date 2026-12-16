import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { ARTICLES } from "@/data/articles";
import { ArrowUpRight, Instagram } from "lucide-react";
export const metadata = {title: "Actualidad y recursos | TSV", description: "Guías de organización empresarial y preparación de consultas."};
export default function ResourcesPage() {
 return <PageFrame><section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24"><div className="max-w-3xl"><h1 className="font-display text-4xl sm:text-6xl font-light">Actualidad y recursos.</h1><p className="mt-5 text-lg text-[#2B4C65]">Guías prácticas para conversar con tu contador y organizar la gestión de tu empresa.</p></div><div className="mt-12 divide-y border-y border-[#07375C]/15">{ARTICLES.map(a => <Link key={a.slug} href={`/actualidad/${a.slug}`} className="tsv-resource-row flex items-center justify-between gap-6 px-3 py-8"><div><span className="text-sm text-[#0076A6]">{a.category}</span><h2 className="font-display text-2xl sm:text-3xl mt-2">{a.title}</h2><p className="mt-3 text-[#2B4C65]">{a.summary}</p></div><ArrowUpRight size={25} className="shrink-0 text-[#008AC2]"/></Link>)}</div><a href="https://www.instagram.com/tsvcontadorespublicos/" className="inline-flex mt-10 gap-2 items-center text-[#0076A6]" target="_blank" rel="noopener noreferrer"><Instagram size={20}/> Más contenido en Instagram <ArrowUpRight size={16}/></a></section></PageFrame>;
}
