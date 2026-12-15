"use client";

import React from "react";
import {
  FileSpreadsheet,
  ShieldCheck,
  TrendingUp,
  Scale,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    code: "01",
    title: "Asesoría Contable & NIIF",
    desc: "Estructuración de estados financieros bajo Normas Internacionales, depuración de balances y reporting gerencial mensual para decisiones seguras.",
    items: ["Implementación NIIF Pymes", "Contabilidad Gerencial", "Certificaciones Financieras"],
    icon: FileSpreadsheet,
  },
  {
    code: "02",
    title: "Planeación Tributaria DIAN",
    desc: "Optimización fiscal dentro del marco legal colombiano, prevención de sanciones, medios magnéticos y atención oportuna ante requerimientos.",
    items: ["Renta Personas Jurídicas y Naturales", "Auditoría Preventiva IVA / Retefuente", "Información Exógena"],
    icon: ShieldCheck,
  },
  {
    code: "03",
    title: "Auditoría & Revisoría Fiscal",
    desc: "Control independiente del patrimonio societario, evaluación de control interno y dictámenes bajo Normas Internacionales de Auditoría (NIA).",
    items: ["Revisoría Fiscal Estatutaria", "Auditoría Forense y de Cumplimiento", "Gobierno Corporativo"],
    icon: Scale,
  },
  {
    code: "04",
    title: "Consultoría Financiera & UGPP",
    desc: "Valoración de empresas, flujo de caja proyectado, auditoría de nómina y blindaje integral frente a fiscalizaciones de la UGPP.",
    items: ["Diagnóstico de Salud Financiera", "Auditoría UGPP y Seguridad Social", "Proyecciones y Presupuestos"],
    icon: TrendingUp,
  },
];

export function PracticeAreas() {
  return (
    <section id="servicios" className="py-24 bg-[#F4EFE6] border-y border-[#07375C]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0] mb-3">
              Áreas de Práctica Especializada
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-[#07375C] leading-[1.14] tracking-tight">
              Soluciones integrales para{" "}
              <span className="font-normal text-[#00A3E0]">blindar y escalar</span> su empresa.
            </h2>
          </div>
          <p className="text-[#2B4C65] max-w-md text-base leading-relaxed">
            Acompañamos a gerentes, juntas directivas y empresarios en cada etapa de crecimiento con rigor técnico y cercanía ejecutiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.code}
                className="group bg-white rounded-3xl p-8 sm:p-9 border border-[#07375C]/10 hover:border-[#00A3E0] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A3E0] to-[#07375C] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center group-hover:bg-[#00A3E0] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-display text-xs font-medium tracking-[0.22em] text-[#07375C]/45">
                      PILAR {srv.code}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-normal text-[#07375C] mb-3">
                    {srv.title}
                  </h3>
                  <p className="text-[#2B4C65] text-sm leading-relaxed mb-6">
                    {srv.desc}
                  </p>
                </div>

                <div>
                  <div className="border-t border-[#F4EFE6] pt-4 mb-5 space-y-2.5">
                    {srv.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-semibold text-[#07375C]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0]" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-1.5 font-display text-xs font-medium tracking-[0.16em] uppercase text-[#00A3E0] group-hover:text-[#07375C] transition-colors"
                  >
                    Consultar este servicio
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
