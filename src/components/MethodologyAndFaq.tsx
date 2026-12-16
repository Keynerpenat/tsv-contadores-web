"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Contacto inicial",
    desc: "Escuchamos el contexto de tu empresa mediante asesoría agendada o canal ejecutivo directo.",
  },
  {
    num: "02",
    title: "Identificación de necesidades",
    desc: "Definimos el alcance contable, tributario, laboral o de auditoría que requiere tu operación.",
  },
  {
    num: "03",
    title: "Diagnóstico profesional",
    desc: "Evaluamos estados financieros, cumplimiento DIAN/UGPP y controles internos existentes.",
  },
  {
    num: "04",
    title: "Propuesta de acompañamiento",
    desc: "Presentamos un plan de trabajo claro, cronograma de entregables y alcance formal.",
  },
  {
    num: "05",
    title: "Ejecución y seguimiento",
    desc: "Implementamos soluciones con informes periódicos y comunicación directa con gerencia.",
  },
];

const faqs = [
  {
    q: "¿Qué empresas pueden trabajar con TSV Contadores Públicos S.A.S.?",
    a: "Acompañamos a pequeñas y medianas empresas, sociedades comerciales, industriales, logísticas y de servicios, así como a empresarios y personas naturales que requieren planeación tributaria o asesoría especializada.",
  },
  {
    q: "¿Atienden únicamente en Cartagena o también en otras ciudades?",
    a: "Nuestra sede principal está en Cartagena de Indias (Centro Banco Cafetero, Of. 602), y contamos con cobertura regional en Barranquilla y Santa Marta, además de atención virtual para empresas en toda Colombia.",
  },
  {
    q: "¿Cómo funciona la primera asesoría?",
    a: "Puedes reservar tu espacio en la sección Agenda de esta página eligiendo el servicio, modalidad (virtual o presencial), fecha y hora. En esa sesión revisamos tu situación actual y definimos los siguientes pasos.",
  },
  {
    q: "¿Qué información debo tener a la mano para la consulta?",
    a: "Para la conversación inicial no necesitas enviar documentos financieros confidenciales. Basta con comentarnos el sector de tu empresa, su régimen tributario general y el requerimiento principal.",
  },
  {
    q: "¿Puedo reprogramar o cancelar una cita agendada?",
    a: "Sí. Si necesitas cambiar la fecha o modalidad de tu asesoría, puedes escribirnos directamente a nuestro WhatsApp ejecutivo (+57 300 7128788) o correo institucional con anticipación.",
  },
];

export function MethodologyAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Metodología de Trabajo */}
      <section className="py-24 bg-[#FAF7F2] border-t border-[#07375C]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0] mb-3">
              Proceso de Acompañamiento
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[#07375C] leading-tight">
              Cómo trabajamos con <span className="font-normal">tu empresa</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="border-t-2 border-[#00A3E0] pt-5 pr-2 space-y-2.5"
              >
                <div className="font-display text-xs font-semibold tracking-widest text-[#00A3E0]">
                  FASE {step.num}
                </div>
                <h3 className="font-display text-lg font-normal text-[#07375C]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B4C65] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section id="faq" className="py-24 bg-white border-t border-[#07375C]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0] mb-3">
              Resolvemos tus inquietudes
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[#07375C]">
              Preguntas <span className="font-normal">Frecuentes</span>
            </h2>
          </div>

          <div className="divide-y divide-[#07375C]/12 border-y border-[#07375C]/12">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-normal text-[#07375C]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#00A3E0] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#2B4C65] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
