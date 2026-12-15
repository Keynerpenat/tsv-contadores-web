"use client";

import React, { useState } from "react";
import { Sparkles, Building2, Target, ArrowRight, Check } from "lucide-react";

type CompanySize = "Microempresa" | "Pequeña Empresa" | "Mediana Empresa";
type PrimaryNeed =
  | "Optimización Tributaria"
  | "Orden Contable"
  | "Revisoría Fiscal";

interface Recommendation {
  serviceMapped: string;
  headline: string;
  strategy: string;
  priorityAction: string;
  estimatedImpact: string;
}

const MATRIX: Record<CompanySize, Record<PrimaryNeed, Recommendation>> = {
  Microempresa: {
    "Optimización Tributaria": {
      serviceMapped: "Asesoría Tributaria",
      headline:
        "Blindaje Fiscal Inicial y Evaluación de Régimen (Simple vs. Ordinario)",
      strategy:
        "Asignación de contador público para estructurar su calendario tributario ante la DIAN, depurar retenciones y evaluar si el Régimen Simple de Tributación reduce su carga impositiva efectiva.",
      priorityAction:
        "Auditoría de RUT, responsabilidades fiscales y calendario de vencimientos.",
      estimatedImpact:
        "Cero sanciones por extemporaneidad y ahorro legal en flujo de caja.",
    },
    "Orden Contable": {
      serviceMapped: "Asesoría Contable",
      headline:
        "Implementación de Contabilidad Sistematizada y Control de Caja",
      strategy:
        "Levantamiento de procesos contables claros desde cero, conciliación bancaria mensual y separación estricta entre patrimonio personal y flujo operativo del negocio.",
      priorityAction:
        "Diagnóstico contable inicial y parametrización de software en la nube.",
      estimatedImpact:
        "Estados financieros listos para solicitud de crédito bancario en 30 días.",
    },
    "Revisoría Fiscal": {
      serviceMapped: "Auditoría, Revisoría Fiscal y Laboral",
      headline:
        "Auditoría Preventiva de Control Interno y Cumplimiento Societario",
      strategy:
        "Aunque por topes legales no esté obligada a Revisoría Fiscal, implementamos una auditoría preventiva de control interno y cumplimiento laboral/UGPP para blindar su crecimiento.",
      priorityAction:
        "Revisión de contratos laborales, aportes a seguridad social y libros legales.",
      estimatedImpact:
        "Prevención temprana de contingencias ante UGPP y Ministerio de Trabajo.",
    },
  },
  "Pequeña Empresa": {
    "Optimización Tributaria": {
      serviceMapped: "Asesoría Tributaria",
      headline:
        "Planeación Tributaria Trimestral y Control de Información Exógena",
      strategy:
        "Análisis anticipado de renta líquida, revisión de deducciones procedentes, cruce preventivo de medios magnéticos (Exógena) y control estricto de IVA, Retefuente e ICA municipal.",
      priorityAction:
        "Pre-cierre fiscal trimestral con contador senior asignado.",
      estimatedImpact:
        "Optimización de tasa efectiva de tributación y eliminación de hallazgos DIAN.",
    },
    "Orden Contable": {
      serviceMapped: "Asesoría Contable",
      headline: "Sincronía Operativa NIIF y Reportes Gerenciales Mensuales",
      strategy:
        "Reingeniería del ciclo contable para integrar facturación electrónica, inventarios, cartera y tesorería con cierres mensuales oportunos antes del día 10 de cada mes.",
      priorityAction:
        "Auditoría de saldos de cartera, proveedores y conciliaciones bancarias.",
      estimatedImpact:
        "Visibilidad financiera en tiempo real para toma de decisiones directivas.",
    },
    "Revisoría Fiscal": {
      serviceMapped: "Auditoría, Revisoría Fiscal y Laboral",
      headline:
        "Auditoría Integral de Procesos, Nómina y Gobierno Corporativo",
      strategy:
        "Evaluación independiente del sistema de control interno, validación de liquidación de nómina electrónica y verificación de cumplimiento estatutario frente a socios.",
      priorityAction:
        "Mapeo de riesgos operativos, fiscales y laborales de la compañía.",
      estimatedImpact:
        "Seguridad jurídica y transparencia total frente a socios y entidades financieras.",
    },
  },
  "Mediana Empresa": {
    "Optimización Tributaria": {
      serviceMapped: "Asesoría Tributaria",
      headline:
        "Ingeniería Fiscal Corporativa y Defensa Tributaria Especializada",
      strategy:
        "Estructuración tributaria avanzada para operaciones multi-ciudad en el Caribe, optimización de beneficios tributarios vigentes, revisión exhaustiva de Exógena y blindaje probatorio ante la DIAN.",
      priorityAction:
        "Auditoría tributaria retrospectiva y proyección de impuesto de renta.",
      estimatedImpact:
        "Protección patrimonial de alto nivel y eficiencia financiera sostenible.",
    },
    "Orden Contable": {
      serviceMapped: "Asesoría Contable",
      headline:
        "Consolidación Financiera bajo NIIF Plenas/Pymes y Centros de Costos",
      strategy:
        "Implementación de contabilidad por centros de costos o unidades de negocio (Cartagena, Barranquilla, Santa Marta), control riguroso de activos fijos y estados financieros dictaminados.",
      priorityAction:
        "Revisión de políticas contables NIIF y automatización de cierres.",
      estimatedImpact:
        "Información financiera con estándar institucional para juntas e inversionistas.",
    },
    "Revisoría Fiscal": {
      serviceMapped: "Auditoría, Revisoría Fiscal y Laboral",
      headline:
        "Revisoría Fiscal Estatutaria de Alto Rigor y Dictamen Ejecutivo",
      strategy:
        "Ejercicio integral de Revisoría Fiscal bajo Normas Internacionales de Auditoría (NIA), supervisión continua de control interno, cumplimiento SARLAFT/PTEE (si aplica) y auditoría UGPP.",
      priorityAction: "Plan anual de auditoría basado en riesgos críticos del sector.",
      estimatedImpact:
        "Máximo respaldo institucional, confianza bancaria y blindaje corporativo.",
    },
  },
};

interface FiscalHealthDiagnosticProps {
  onApplyDiagnostic: (payload: { service: string; details: string }) => void;
}

export const FiscalHealthDiagnostic: React.FC<FiscalHealthDiagnosticProps> = ({
  onApplyDiagnostic,
}) => {
  const [size, setSize] = useState<CompanySize>("Pequeña Empresa");
  const [need, setNeed] = useState<PrimaryNeed>("Optimización Tributaria");

  const result = MATRIX[size][need];

  const handleTransferToForm = () => {
    const prefilledSummary = `[Diagnóstico Interactivo TSV] Tamaño de empresa: ${size} | Prioridad: ${need}. Requiero iniciar con: ${result.priorityAction}`;
    onApplyDiagnostic({
      service: result.serviceMapped,
      details: prefilledSummary,
    });
  };

  return (
    <section
      id="diagnostico-interactivo"
      className="py-24 sm:py-28 bg-tsv-purple text-white relative overflow-hidden architectural-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-tsv-cyan/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 w-96 h-96 rounded-full bg-tsv-gold/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tsv-amethyst border border-tsv-gold/40 text-tsv-gold text-xs font-bold uppercase tracking-[0.18em] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Herramienta Ejecutiva TSV</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1]">
            Diagnóstico Rápido de{" "}
            <span className="italic font-normal text-tsv-gold">
              Salud Fiscal y Contable
            </span>
          </h2>
          <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
            Configure el perfil de su organización para obtener una hoja de ruta
            preliminar diseñada por nuestros socios y transferirla directamente a
            su solicitud de consultoría.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-tsv-amethyst/75 border border-tsv-gold/30 p-7 sm:p-9 backdrop-blur-md flex flex-col justify-between gap-8">
            <div>
              <div className="mb-8">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tsv-gold mb-4">
                  <Building2 className="w-4 h-4 text-tsv-cyanLight" />
                  1. Escala de su Organización
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {(
                    [
                      "Microempresa",
                      "Pequeña Empresa",
                      "Mediana Empresa",
                    ] as CompanySize[]
                  ).map((item) => {
                    const active = size === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSize(item)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl border text-left text-sm font-semibold transition-all ${
                          active
                            ? "bg-tsv-purple border-tsv-cyanLight text-white shadow-md"
                            : "bg-tsv-purple/40 border-white/10 text-slate-300 hover:border-tsv-gold/40"
                        }`}
                      >
                        <span>{item}</span>
                        {active && (
                          <Check className="w-4 h-4 text-tsv-cyanLight" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tsv-gold mb-4">
                  <Target className="w-4 h-4 text-tsv-cyanLight" />
                  2. Prioridad Estratégica Actual
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {(
                    [
                      "Optimización Tributaria",
                      "Orden Contable",
                      "Revisoría Fiscal",
                    ] as PrimaryNeed[]
                  ).map((item) => {
                    const active = need === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setNeed(item)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl border text-left text-sm font-semibold transition-all ${
                          active
                            ? "bg-tsv-purple border-tsv-gold text-tsv-goldLight shadow-md"
                            : "bg-tsv-purple/40 border-white/10 text-slate-300 hover:border-tsv-gold/40"
                        }`}
                      >
                        <span>{item}</span>
                        {active && <Check className="w-4 h-4 text-tsv-gold" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed border-t border-white/10 pt-4">
              * Clasificación referencial conforme a criterios empresariales
              colombianos (Decreto 957 de 2019).
            </p>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#230E3D] to-[#140724] border border-tsv-gold/50 p-8 sm:p-11 shadow-luxury-dark flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-tsv-gold/20">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-tsv-cyanLight">
                  Dictamen Preliminar TSV
                </span>
                <span className="px-3 py-1 rounded-full bg-tsv-gold/15 border border-tsv-gold/40 text-tsv-gold text-xs font-semibold">
                  {size} • {need}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-6 leading-snug">
                {result.headline}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4">
                {result.strategy}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-tsv-gold mb-1.5">
                    Acción Prioritaria (Día 1)
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {result.priorityAction}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-tsv-cyan/30 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-tsv-cyanLight mb-1.5">
                    Impacto Esperado
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {result.estimatedImpact}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-[11px] uppercase tracking-widest text-slate-400">
                  Área Asignada
                </span>
                <span className="text-sm font-bold text-white">
                  {result.serviceMapped}
                </span>
              </div>

              <a
                href="#contacto"
                onClick={handleTransferToForm}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-tsv-gold to-[#DFC286] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-tsv-purple shadow-lg hover:brightness-105 transition-all"
              >
                Autocompletar Solicitud con este Diagnóstico
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
