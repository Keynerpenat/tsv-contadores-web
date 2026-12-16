import { PageFrame } from "@/components/PageFrame";
import { PracticeAreas } from "@/components/PracticeAreas";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Servicios especializados | TSV", description: "Áreas de asesoría contable, tributaria, auditoría y financiera de TSV." };
export default function ServicesPage() {
  return <PageFrame><PracticeAreas/><section className="bg-[#07375C] text-white py-14"><div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-6"><div><h2 className="font-display text-3xl font-light">¿No sabes qué servicio necesitas?</h2><p className="mt-2 text-white/80">Explora el diagnóstico orientativo.</p></div><Link href="/diagnostico" className="bg-white text-[#07375C] rounded-xl px-6 py-4 inline-flex gap-2">Realizar diagnóstico <ArrowUpRight size={18}/></Link></div></section></PageFrame>;
}
