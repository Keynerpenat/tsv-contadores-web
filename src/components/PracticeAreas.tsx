"use client";

import React, { useState } from "react";
import {
  FileSpreadsheet,
  Scale,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

interface PracticeArea {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tag: string;
  icon: React.ElementType;
}

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "contable",
    number: "01",
    title: "Asesoría Contable",
    subtitle: "Arquitectura de información financiera bajo estándares NIIF",
    description:
      "Diagnóstico integral de su empresa e implementación de procesos que garantizan el control, la seguridad y la sincronía exacta de sus operaciones diarias y estados financieros.",
    deliverables: [
      "Diagnóstico estructural y depuración de balances",
      "Implementación y parametrización bajo NIIF para Pymes",
      "Cierres contables mensuales auditados y reportes gerenciales",
      "Control documental y conciliaciones bancarias automatizadas",
    ],
    tag: "Control & Sincronía Operativa",
    icon: FileSpreadsheet,
  },
  {
    id: "tributaria",
    number: "02",
    title: "Asesoría Tributaria",
    subtitle: "Planeación fiscal preventiva y blindaje ante la DIAN",
    description:
      "Contador público senior asignado para análisis fiscal continuo, máxima eficiencia tributaria dentro del marco legal y alertas oportunas sobre vencimientos y obligaciones ante la DIAN y entes territoriales.",
    deliverables: [
      "Contador público dedicado con monitoreo de calendario fiscal",
      "Planeación tributaria anual (Renta, IVA, Retefuente, ICA)",
      "Elaboración y revisión rigurosa de Información Exógena",
      "Atención de requerimientos y respuesta técnica ante la DIAN",
    ],
    tag: "Eficiencia & Cumplimiento DIAN",
    icon: Scale,
  },
  {
    id: "financiera",
    number: "03",
    title: "Asesoría Financiera",
    subtitle: "Inteligencia de capital y modelación para expansión",
    description:
      "Consultoría financiera estratégica para definir planes de acción concretos, mitigar riesgos de liquidez y estructurar rutas de crecimiento sostenible en pequeñas y medianas empresas del Caribe.",
    deliverables: [
      "Diagnóstico de rentabilidad, márgenes y capital de trabajo",
      "Proyección de flujos de caja y presupuestos operativos",
      "Análisis de viabilidad para inversión y apalancamiento bancario",
      "Tableros de indicadores clave (KPIs) para juntas directivas",
    ],
    tag: "Estrategia & Crecimiento",
    icon: TrendingUp,
  },
  {
    id: "auditoria",
    number: "04",
    title: "Auditoría, Revisoría Fiscal y Laboral",
    subtitle: "Gobierno corporativo, control interno y cumplimiento laboral",
    description:
      "Blindaje normativo independiente, evaluación de sistemas de control interno y gestión administrativa y laboral integral para proteger el patrimonio de socios y accionistas.",
    deliverables: [
      "Revisoría fiscal estatutaria con enfoque preventivo de riesgos",
      "Auditoría forense, operativa y de cumplimiento normativo",
      "Estructuración de nómina, seguridad social y auditoría UGPP",
      "Consultoría administrativa y gobierno corporativo familiar",
    ],
    tag: "Blindaje Patrimonial & UGPP",
    icon: ShieldCheck,
  },
];

interface PracticeAreasProps {
  onSelectServiceForContact: (serviceName: string) => void;
}

export const PracticeAreas: React.FC<PracticeAreasProps> = ({
  onSelectServiceForContact,
}) => {
  const [activeId, setActiveId] = useState<string>("contable");
  const activeArea =
    PRACTICE_AREAS.find((area) => area.id === activeId) || PRACTICE_AREAS[0];

  return (
    <section id="servicios" className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-tsv-cyan mb-3">
              Áreas de Práctica Especializada
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-tsv-purple tracking-[-0.02em] leading-[1.1]">
              Precisión técnica en cada frente{" "}
              <span className="italic font-normal text-tsv-amethyst">
                de su operación.
              </span>
            </h2>
          </div>
          <p className="text-tsv-slate max-w-md text-sm sm:text-base leading-relaxed">
            Seleccione un pilar de práctica para explorar el alcance técnico y
            los entregables ejecutivos diseñados para empresas en expansión.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {PRACTICE_AREAS.map((area) => {
              const Icon = area.icon;
              const isSelected = area.id === activeId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  className={`group text-left p-6 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? "bg-tsv-purple text-white border-tsv-gold shadow-luxury"
                      : "bg-tsv-alabaster text-tsv-purple border-slate-200/80 hover:border-tsv-gold/60 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-serif text-2xl font-semibold ${
                          isSelected ? "text-tsv-gold" : "text-tsv-steel"
                        }`}
                      >
                        {area.number}.
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight">
                          {area.title}
                        </h3>
                        <p
                          className={`text-xs mt-1 ${
                            isSelected ? "text-slate-300" : "text-tsv-slate"
                          }`}
                        >
                          {area.tag}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`p-2.5 rounded-xl transition-colors ${
                        isSelected
                          ? "bg-tsv-amethyst text-tsv-cyanLight border border-tsv-gold/30"
                          : "bg-white text-tsv-purple border border-slate-200 group-hover:text-tsv-cyan"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-tsv-alabaster border border-tsv-gold/40 p-8 sm:p-11 shadow-luxury flex flex-col justify-between relative overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-6 font-serif text-[140px] font-bold text-tsv-purple/[0.04] select-none"
              >
                {activeArea.number}
              </span>

              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tsv-purple text-tsv-gold text-[11px] font-bold uppercase tracking-[0.16em] mb-6">
                  <span>Pilar {activeArea.number}</span>
                  <span className="text-white/30">•</span>
                  <span className="text-tsv-cyanLight">{activeArea.tag}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-tsv-purple tracking-[-0.02em]">
                  {activeArea.title}
                </h3>
                <p className="text-sm font-semibold text-tsv-cyan mt-2">
                  {activeArea.subtitle}
                </p>

                <div className="h-px w-full bg-gold-hairline my-6" />

                <p className="text-tsv-slate text-base leading-relaxed">
                  {activeArea.description}
                </p>

                <div className="mt-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-tsv-purple mb-4">
                    Alcance y Entregables Ejecutivos
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeArea.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-tsv-cyan shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-tsv-purple font-medium leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-tsv-slate">
                  Atención presencial y remota en Cartagena, Barranquilla y Santa Marta.
                </span>
                <a
                  href="#contacto"
                  onClick={() => onSelectServiceForContact(activeArea.title)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-tsv-purple px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-tsv-amethyst border border-tsv-gold/40 transition-all shrink-0"
                >
                  Cotizar {activeArea.title}
                  <ArrowRight className="w-4 h-4 text-tsv-gold" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
