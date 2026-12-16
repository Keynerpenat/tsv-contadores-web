import Link from "next/link";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { BrandLogo } from "@/components/BrandLogo";
import { PracticeAreas } from "@/components/PracticeAreas";
import { Footer } from "@/components/Footer";
import { MethodologyAndFaq } from "@/components/MethodologyAndFaq";
import { ARTICLES } from "@/data/articles";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Instagram, CalendarDays, ClipboardCheck } from "lucide-react";

const whatsapp = "https://wa.me/573013546932";

export default function HomePage({searchParams}: {searchParams:{servicio?:string}}) {
  if (typeof searchParams.servicio === "string" && searchParams.servicio.length <= 120) redirect(`/agenda?servicio=${encodeURIComponent(searchParams.servicio)}`);
  return (
    <div className="min-h-screen flex flex-col text-[#07375C] bg-[#F8FBFE]">
      <Navbar />
      <main>
        <section className="relative pt-12 pb-12 lg:pt-20 lg:pb-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7 tsv-hero-in">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#0076A6] font-medium mb-6">
                  <span className="h-px w-9 bg-[#00A3E0]" /> Auditoría, tributaria y finanzas
                </div>
                <h1 className="font-display text-[2.6rem] sm:text-[3.55rem] xl:text-[4.15rem] font-light leading-[1.07] tracking-[-0.035em] max-w-3xl mb-6">Soluciones contables y financieras para empresas que buscan <span className="text-[#008AC2] font-normal">crecer con confianza.</span></h1>
                <p className="text-[#2B4C65] text-base sm:text-lg leading-relaxed max-w-xl mb-8">Acompañamos a pequeñas y medianas empresas del Caribe colombiano con precisión técnica y cercanía profesional.</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link href="/agenda" className="tsv-action inline-flex items-center justify-center gap-3 bg-[#07375C] hover:bg-[#008AC2] text-white rounded-xl px-6 py-4 font-medium"><CalendarDays size={19} /> Agendar asesoría <ArrowUpRight size={17} /></Link>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="tsv-action inline-flex items-center justify-center gap-2 bg-white border border-[#07375C]/20 hover:border-[#008AC2] rounded-xl px-6 py-4 font-medium">Hablar por WhatsApp <ArrowUpRight size={17} /></a>
                </div>
                <Link href="/servicios" className="mt-5 inline-flex items-center gap-2 text-sm text-[#0076A6] hover:text-[#07375C]">Conocer nuestros servicios <ArrowRight size={16} /></Link>
              </div>

              {/* Exact visual direction requested: warm offset plate, three-tone gradient,
                  approved full logo, translucent metrics and generous spacing. */}
              <div className="lg:col-span-5 tsv-hero-card">
                <div className="relative">
                  <div aria-hidden="true" className="hidden sm:block absolute -inset-3 rounded-[28px] bg-[#E8DFD1]/75 -rotate-2" />
                  <div className="relative bg-gradient-to-br from-[#00A3E0] via-[#008AC2] to-[#07375C] text-white rounded-3xl p-7 sm:p-10 shadow-xl border border-white/20 overflow-hidden">
                    <div aria-hidden="true" className="absolute inset-0 tsv-hero-sweep" />
                    <div className="relative z-10 space-y-6">
                      <BrandLogo size="lg" />
                      <div className="h-px bg-white/25 w-full" />
                      <p className="font-display text-xl sm:text-2xl font-light leading-snug text-white">“Transformamos el cumplimiento contable y fiscal en tranquilidad patrimonial y ventaja competitiva.”</p>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
                        <div className="bg-white/15 backdrop-blur rounded-2xl p-4 border border-white/15">
                          <div className="font-display text-2xl font-normal text-white">3 ciudades</div>
                          <div className="text-xs text-white/90 mt-1">Cartagena, Barranquilla y Santa Marta</div>
                        </div>
                        <div className="bg-white/15 backdrop-blur rounded-2xl p-4 border border-white/15">
                          <div className="font-display text-2xl font-normal text-white">NIIF · DIAN</div>
                          <div className="text-xs text-white/90 mt-1">Rigor contable y normativo</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="cobertura" data-reveal className="mt-12 lg:mt-16 border-y border-[#07375C]/15 py-6 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
              <div className="flex items-start gap-3"><MapPin className="text-[#008AC2] shrink-0 mt-1" size={21}/><div><h2 className="font-display text-lg font-normal">Cartagena de Indias</h2><p className="text-sm text-[#2B4C65] mt-1">Sede principal · Centro Banco Cafetero, Of. 602</p></div></div>
              <div className="md:border-l md:pl-8 border-[#07375C]/10 flex gap-3"><MapPin className="text-[#008AC2] shrink-0 mt-1" size={21}/><div><h2 className="font-display text-lg">Barranquilla y Santa Marta</h2><p className="text-sm text-[#2B4C65] mt-1">Cobertura regional y asesoría virtual.</p></div></div>
              <div className="md:border-l md:pl-8 border-[#07375C]/10 flex gap-3"><ShieldCheck className="text-[#008AC2] shrink-0 mt-1" size={21}/><div><h2 className="font-display text-lg">Confidencialidad</h2><p className="text-sm text-[#2B4C65] mt-1">Atención bajo reserva profesional.</p></div></div>
            </div>
          </div>
        </section>

        <PracticeAreas compact />

        <section id="firma" className="bg-white py-20 lg:py-28">
          <div data-reveal className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-8 lg:gap-20 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1]">Confianza, trayectoria y <span className="text-[#008AC2]">rigor legal.</span></h2>
              <p className="text-[#2B4C65] mt-5 text-base sm:text-lg max-w-lg leading-relaxed">TSV combina criterio técnico contable con visión estratégica para acompañar las decisiones de los empresarios del Caribe colombiano.</p>
              <Link href="/nosotros" className="inline-flex items-center gap-2 mt-7 text-[#0076A6] font-medium hover:text-[#07375C]">Conoce nuestra firma <ArrowUpRight size={18}/></Link>
            </div>
            <div className="lg:col-span-6 bg-[#F4EFE6] rounded-3xl p-7 sm:p-10 border border-[#07375C]/10">
              <p className="font-display text-2xl sm:text-3xl font-light leading-snug mb-6">“Información confiable para decisiones empresariales mejor respaldadas.”</p>
              <div className="border-t border-[#07375C]/15 pt-5">
                <p className="font-display text-xl font-normal">Thomas Santoya</p><p className="text-sm text-[#2B4C65] mt-1">Dirección ejecutiva · Contador público</p>
              </div>
            </div>
          </div>
        </section>

        <section id="diagnostico" className="bg-[#07375C] text-white py-16 lg:py-20">
          <div data-reveal className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-9 items-center">
            <div className="lg:col-span-7">
              <div className="flex gap-2 items-center text-[#8BDFFF] text-sm mb-5"><ClipboardCheck size={19}/> Diagnóstico fiscal</div>
              <h2 className="font-display text-4xl sm:text-5xl font-light leading-tight">Identifica las prioridades de tu empresa.</h2>
              <p className="text-white/85 mt-4 max-w-xl leading-relaxed">Responde tres preguntas y recibe una orientación inicial para conversar con un especialista.</p>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <Link href="/diagnostico" className="inline-flex justify-center items-center gap-3 bg-white text-[#07375C] px-7 py-4 rounded-xl tsv-action hover:bg-[#EBF7FD] w-full sm:w-auto">Iniciar diagnóstico <ArrowUpRight size={19}/></Link>
              <p className="mt-3 text-xs text-white/80">Orientativo. No sustituye una revisión profesional.</p>
            </div>
          </div>
        </section>

        <section id="actualidad" className="bg-[#F4F8FB] py-20">
          <div data-reveal className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-5 mb-9">
              <h2 className="font-display text-4xl sm:text-5xl font-light">Actualidad y recursos.</h2>
              <Link href="/actualidad" className="inline-flex items-center gap-2 text-[#0076A6] font-medium">Explorar recursos <ArrowRight size={17}/></Link>
            </div>
            <div className="border-y border-[#07375C]/15 divide-y divide-[#07375C]/15">
              {ARTICLES.map(a => <Link key={a.slug} href={`/actualidad/${a.slug}`} className="tsv-resource-row py-6 px-2 sm:px-4 flex items-center justify-between gap-5"><div><p className="text-xs text-[#0076A6] font-medium mb-2">{a.category}</p><h3 className="font-display text-xl sm:text-2xl font-normal">{a.title}</h3></div><ArrowUpRight className="shrink-0 text-[#008AC2]" size={23}/></Link>)}
            </div>
            <a href="https://www.instagram.com/tsvcontadorespublicos/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-sm text-[#07375C] hover:text-[#0076A6]"><Instagram size={21} className="text-[#008AC2]"/> Sigue a TSV en Instagram <ArrowUpRight size={15}/></a>
          </div>
        </section>

        <MethodologyAndFaq />

        <section id="agenda" className="bg-[#F4EFE6] py-14 sm:py-20">
          <div data-reveal className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div><h2 className="font-display text-4xl sm:text-5xl font-light">Hablemos de tu empresa.</h2><p className="text-[#2B4C65] mt-3">Elige una fecha de preferencia o escríbenos directamente.</p></div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/agenda" className="tsv-action inline-flex justify-center items-center gap-2 bg-[#07375C] text-white px-6 py-4 rounded-xl hover:bg-[#008AC2]">Agendar cita <ArrowUpRight size={18}/></Link>
              <Link id="contacto" href="/contacto" className="tsv-action inline-flex justify-center items-center gap-2 bg-white px-6 py-4 rounded-xl border border-[#07375C]/15">Contactar <ArrowRight size={18}/></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
