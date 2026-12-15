"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, ArrowRight, RotateCcw } from "lucide-react";

interface DiagnosticProps {
  onSelectResult: (summary: string) => void;
}

const questions = [
  {
    id: "niif",
    question: "¿Sus estados financieros se cierran mensualmente bajo estándares NIIF con análisis gerencial?",
    options: [
      { label: "Sí, recibimos informes ejecutivos cada mes", score: 2 },
      { label: "Solo se preparan al cierre anual para impuestos", score: 1 },
      { label: "Tenemos atrasos o inconsistencias contables", score: 0 },
    ],
  },
  {
    id: "dian",
    question: "¿Cuentan con planeación tributaria preventiva antes del cierre fiscal (Renta, IVA, Exógena)?",
    options: [
      { label: "Sí, proyectamos impuestos trimestralmente", score: 2 },
      { label: "Calculamos impuestos días antes del vencimiento", score: 1 },
      { label: "Hemos recibido requerimientos o sanciones DIAN", score: 0 },
    ],
  },
  {
    id: "ugpp",
    question: "¿Han auditado su estructura de nómina, bonificaciones y aportes frente a criterios UGPP?",
    options: [
      { label: "Sí, está revisada y documentada legalmente", score: 2 },
      { label: "Parcialmente, tenemos dudas con pagos no salariales", score: 1 },
      { label: "Nunca se ha realizado una auditoría laboral/UGPP", score: 0 },
    ],
  },
];

export function FiscalHealthDiagnostic({ onSelectResult }: DiagnosticProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const totalScore = Object.values(answers).reduce((acc, v) => acc + v, 0);

  const handleSelect = (qId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: score }));
    setSubmitted(false);
  };

  const getDiagnosis = () => {
    if (totalScore >= 5) {
      return {
        level: "Blindaje Alto — Optimización Estratégica",
        badge: "ESTRUCTURA SÓLIDA",
        color: "text-emerald-700 bg-emerald-50 border-emerald-200",
        advice:
          "Su empresa mantiene buenas prácticas de cumplimiento. El siguiente paso es implementar planeación tributaria avanzada y auditoría preventiva para maximizar rentabilidad.",
      };
    }
    if (totalScore >= 3) {
      return {
        level: "Exposición Moderada — Requiere Revisión Preventiva",
        badge: "ATENCIÓN RECOMENDADA",
        color: "text-[#093E67] bg-[#EBF6FC] border-[#0096D6]/40",
        advice:
          "Existen brechas operativas en cierres periódicos o planeación fiscal que pueden generar sobrecostos tributarios o contingencias ante DIAN / UGPP.",
      };
    }
    return {
      level: "Riesgo Fiscal Elevado — Intervención Prioritaria",
      badge: "ACCIÓN INMEDIATA",
      color: "text-amber-800 bg-amber-50 border-amber-300",
      advice:
        "Recomendamos una auditoría diagnóstica inmediata para depurar saldos contables, regularizar obligaciones tributarias y proteger el patrimonio societario.",
    };
  };

  const diagnosis = getDiagnosis();

  return (
    <section id="diagnostico" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold tracking-[0.22em] uppercase text-[#0096D6] mb-3">
            Herramienta Ejecutiva TSV
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#093E67] mb-3">
            Diagnóstico Rápido de Salud Fiscal &amp; Contable
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Evalúe en 30 segundos el nivel de blindaje tributario de su empresa en Colombia.
          </p>
        </div>

        <div className="bg-[#F6F3EE] border border-[#093E67]/12 rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="space-y-8">
            {questions.map((q, idx) => (
              <div key={q.id} className="bg-white rounded-xl p-6 border border-[#093E67]/10">
                <div className="text-xs font-extrabold tracking-widest uppercase text-[#0096D6] mb-1.5">
                  Indicador 0{idx + 1}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#093E67] mb-4">
                  {q.question}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.score;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelect(q.id, opt.score)}
                        className={`text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                          selected
                            ? "bg-[#0096D6] text-white border-[#0096D6] shadow-sm font-semibold"
                            : "bg-slate-50/70 text-[#093E67] border-slate-200 hover:border-[#0096D6]/60 hover:bg-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-500">
              Progreso: {answeredCount} de {totalQuestions} indicadores evaluados
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#093E67]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reiniciar
                </button>
              )}
              <button
                type="button"
                disabled={answeredCount < totalQuestions}
                onClick={() => setSubmitted(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#093E67] disabled:bg-slate-300 hover:bg-[#0096D6] text-white text-xs font-bold tracking-[0.14em] uppercase px-7 py-3.5 rounded-xl transition-colors"
              >
                Ver Resultado del Diagnóstico
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {submitted && (
            <div className={`mt-8 p-6 rounded-xl border ${diagnosis.color}`}>
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest uppercase mb-2">
                {totalScore >= 5 ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertTriangle className="w-4 h-4" />
                )}
                {diagnosis.badge} ({totalScore}/6 PUNTOS)
              </div>
              <h4 className="font-serif text-2xl font-bold mb-2">{diagnosis.level}</h4>
              <p className="text-sm leading-relaxed mb-5">{diagnosis.advice}</p>
              <a
                href="#contacto"
                onClick={() =>
                  onSelectResult(
                    `Resultado Test Fiscal TSV (${totalScore}/6 pts): ${diagnosis.level}. Solicito revisión con un socio.`
                  )
                }
                className="inline-flex items-center gap-2 bg-[#0096D6] hover:bg-[#093E67] text-white text-xs font-bold tracking-widest uppercase px-5 py-3 rounded-lg transition-colors"
              >
                Enviar diagnóstico y agendar sesión
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
