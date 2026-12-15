"use client";

import React from "react";
import {
  FileSpreadsheet,
  ShieldCheck,
  TrendingUp,
  Scale,
  Users,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    code: "01",
    title: "Asesoría Contable & NIIF",
    desc: "Estructuración de estados financieros bajo Normas Internacionales, depuración de balances y reporting gerencial mensual para toma de decisiones.",
    items: ["Implementación NIIF Pymes", "Contabilidad Gerencial", "Certificaciones Financieras"],
    icon: FileSpreadsheet,
  },
  {
    code: "02",
    title: "Planeación Tributaria DIAN",
    desc: "Optimización fiscal dentro del marco legal colombiano, prevención de sanciones, medios magnéticos y atención de requerimientos oficiales.",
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
    title: "Consultoría Financiera & Laboral",
    desc: "Valoración de empresas, flujo de caja proyectado, auditoría de nómina y blindaje frente a fiscalizaciones de la UGPP.",
    items: ["Diagnóstico de Salud Financiera", "Auditoría UGPP y Seguridad Social", "Proyecciones y Presupuestos"],
    icon: TrendingUp,
  },
];

export function PracticeAreas() {
  return (
    <section id="servicios" className="py-24 bg-[#F6F3EE] border-y border-[#093E67]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <span className="inline-block text-xs font-extrabold tracking-[0.22em] uppercase text-[#0096D6] mb-3">
              Áreas de Práctica Especializada
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#093E67] leading-tight">
              Soluciones integrales para blindar y escalar su empresa.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-base leading-relaxed">
            Acompañamos a gerentes, juntas directivas y empresarios en cada etapa de crecimiento con rigor técnico y cercanía ejecutiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.code}
                className="group bg-white rounded-2xl p-8 border border-[#093E67]/10 hover:border-[#0096D6] transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#EBF6FC] text-[#0096D6] flex items-center justify-center group-hover:bg-[#0096D6] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold tracking-[0.2em] text-slate-400">
                      PILAR {srv.code}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#093E67] mb-3">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {srv.desc}
                  </p>
                </div>

                <div>
                  <div className="border-t border-slate-100 pt-4 mb-5 space-y-2">
                    {srv.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-semibold text-[#093E67]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0096D6]" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.14em] uppercase text-[#0096D6] group-hover:text-[#093E67] transition-colors"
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
