import Link from "next/link";
import { FileSpreadsheet, ShieldCheck, TrendingUp, Scale, ArrowUpRight, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/servicesData";

const icons = [FileSpreadsheet, ShieldCheck, Scale, TrendingUp];
export function PracticeAreas({compact = false}: {compact?: boolean}) {
  const Heading = compact ? "h2" : "h1";
  return (
    <section id="servicios" className="bg-[#F4EFE6] py-16 lg:py-24 border-y border-[#07375C]/10">
      <div data-reveal className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 lg:self-start">
          <Heading className="font-display text-4xl sm:text-5xl font-light leading-[1.12] tracking-tight">Experticia para cada etapa <span className="text-[#008AC2]">de tu empresa.</span></Heading>
          <p className="mt-5 text-[#2B4C65] text-base sm:text-lg leading-relaxed max-w-md">Cuatro áreas de práctica que integran contabilidad, control, gestión tributaria y estrategia financiera.</p>
          {compact && <Link href="/servicios" className="mt-7 inline-flex gap-2 items-center text-[#0076A6] font-medium hover:text-[#07375C]">Ver todos los servicios <ArrowRight size={18}/></Link>}
        </div>
        <div className="lg:col-span-7 border-y divide-y divide-[#07375C]/15 border-[#07375C]/15">
          {SERVICES_DATA.map((s,i) => {
            const Icon = icons[i];
            return <article key={s.slug} className="group py-6 sm:py-7 transition-colors">
              <Link href={`/servicios/${s.slug}`} className="grid grid-cols-[auto_1fr_auto] items-start gap-4 sm:gap-5">
                <Icon className="mt-1 text-[#008AC2]" strokeWidth={1.5} size={26}/>
                <div><h3 className="font-display text-xl sm:text-2xl font-normal group-hover:text-[#0076A6] transition-colors">{s.title}</h3><p className="text-sm sm:text-base mt-2 text-[#2B4C65] leading-relaxed">{s.desc}</p>
                  {!compact && <p className="text-sm text-[#2B4C65] mt-3">{s.targetClient}</p>}
                </div>
                <ArrowUpRight size={20} className="mt-1 text-[#008AC2] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"/>
              </Link>
              {!compact && <Link href={`/agenda?servicio=${encodeURIComponent(s.shortTitle)}`} className="ml-[42px] sm:ml-[46px] mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#0076A6] hover:text-[#07375C]">Solicitar asesoría <ArrowRight size={15}/></Link>}
            </article>
          })}
        </div>
      </div>
    </section>
  );
}
