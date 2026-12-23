"use client";

import React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  ShieldCheck,
  TrendingUp,
  Scale,
  ArrowUpRight,
  Calendar,
} from "lucide-react";
import { PublicCareersBanner } from "./PublicCareersBanner";
import { SERVICES_DATA } from "@/data/servicesData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "01": FileSpreadsheet,
  "02": ShieldCheck,
  "03": Scale,
  "04": TrendingUp,
};

interface PracticeAreasProps {
  onSelectServiceForBooking?: (serviceTitle: string) => void;
}

export function PracticeAreas({ onSelectServiceForBooking }: PracticeAreasProps) {
  return (
    <>
    <section id="servicios" className="py-24 bg-[#F4EFE6] border-y border-[#07375C]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-14 gap-8">
          <div>
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0] mb-3">
              Áreas de Práctica Especializada
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-[#07375C] leading-[1.14] tracking-tight">
              Soluciones integrales para{" "}
              <span className="font-normal text-[#00A3E0]">blindar y escalar</span> su empresa.
            </h2>
            <p className="mt-4 max-w-2xl text-[#2B4C65] text-sm sm:text-base leading-relaxed">Acompañamos a gerentes, juntas directivas y empresarios en cada etapa de crecimiento con rigor técnico y cercanía ejecutiva.</p>
          </div>
          <figure className="w-full max-w-[390px] lg:w-[360px] shrink-0">
            <img src="/images/tsv-real-servicios.webp" alt="Manos revisando documentos y gráficos financieros en un escritorio" width={1400} height={934} loading="lazy" decoding="async" className="w-full aspect-[1.9/1] object-cover rounded-2xl border border-[#07375C]/10"/>
            <figcaption className="mt-2 text-[11px] text-[#526C7F]">Fotografía de referencia · Pexels</figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SERVICES_DATA.map((srv) => {
            const Icon = iconMap[srv.code] || FileSpreadsheet;
            return (
              <div
                key={srv.code}
                className="group bg-white rounded-2xl p-8 sm:p-9 border border-[#07375C]/10 hover:border-[#00A3E0] transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#00A3E0] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center group-hover:bg-[#00A3E0] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display text-xs font-medium tracking-[0.22em] text-[#07375C]/45">
                      PILAR {srv.code}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-normal text-[#07375C] mb-3">
                    {srv.title}
                  </h3>
                  <p className="text-[#2B4C65] text-sm leading-relaxed mb-5">
                    {srv.desc}
                  </p>

                  <div className="mb-5">
                    <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-[#07375C]/70 mb-2">
                      Dirigido a:
                    </div>
                    <p className="text-xs text-[#2B4C65] leading-relaxed">
                      {srv.targetClient}
                    </p>
                  </div>
                </div>

                <div>
                  <details className="border-t border-[#F4EFE6] pt-4 mb-6">
                    <summary className="cursor-pointer text-xs font-display font-semibold text-[#07375C] focus-visible:outline-[#00A3E0]">Alcance del servicio</summary>
                    <div className="space-y-2 mt-3">
                    {srv.scope.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-medium text-[#07375C]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0] shrink-0" />
                        {item}
                      </div>
                    ))}
                    </div>
                  </details>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F4EFE6]">
                    <Link
                      href={`/servicios/${srv.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-medium tracking-[0.14em] uppercase text-[#07375C] hover:text-[#00A3E0] transition-colors py-2"
                    >
                      Conocer más
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={onSelectServiceForBooking ? "#agenda" : `/?servicio=${encodeURIComponent(srv.shortTitle)}#agenda`}
                      onClick={() => onSelectServiceForBooking?.(srv.shortTitle)}
                      className="inline-flex items-center gap-1.5 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.12em] uppercase px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Agendar asesoría
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    <PublicCareersBanner />
    </>
  );
}
