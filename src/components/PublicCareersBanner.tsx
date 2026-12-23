import React from "react";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

export function PublicCareersBanner() {
  return (
    <section aria-labelledby="public-careers-title" className="bg-[#F4F8FB] px-5 sm:px-8 py-12 sm:py-16 border-b border-[#07375C]/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.15fr] overflow-hidden rounded-2xl bg-white border border-[#07375C]/12 shadow-sm">
          <figure className="order-2 md:order-1 flex flex-col min-w-0">
            <div className="relative min-h-[205px] md:min-h-[270px] flex-1 overflow-hidden">
              <img src="/images/tsv-real-talento.webp" alt="Personas colaborando alrededor de una mesa de trabajo" width={1400} height={934} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover"/>
            </div>
            <figcaption className="px-4 py-2 bg-white text-[11px] text-[#526C7F]">Fotografía de referencia · Pexels</figcaption>
          </figure>
          <div className="order-1 md:order-2 p-6 sm:p-9 lg:p-11 flex flex-col justify-center items-start gap-4">
            <span className="flex items-center gap-2 text-[#0076A6] font-display text-xs font-semibold tracking-widest uppercase"><BriefcaseBusiness className="w-4 h-4"/> Talento TSV</span>
            <h2 id="public-careers-title" className="font-display text-3xl sm:text-4xl font-light text-[#07375C] leading-tight">Trabaja con <span className="text-[#0076A6] font-normal">nosotros.</span></h2>
            <p className="max-w-xl text-sm sm:text-base text-[#2B4C65] leading-relaxed">Tu experiencia puede aportar al futuro de nuestra firma. Comparte tu perfil profesional y envíanos tu hoja de vida.</p>
            <Link href="/trabaja-con-nosotros" className="inline-flex items-center gap-2 rounded-xl bg-[#07375C] px-5 py-3.5 text-white font-display text-xs font-semibold tracking-wide uppercase hover:bg-[#0076A6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3E0] transition-colors">Enviar hoja de vida <ArrowUpRight size={17}/></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
