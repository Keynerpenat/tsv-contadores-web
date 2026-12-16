import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CheckCircle2, Award, Shield, Building2, Calendar, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Nosotros | TSV — Thomas Santoya Contadores Públicos S.A.S.",
  description:
    "Conoce la historia, misión, visión, valores corporativos y liderazgo de TSV — Thomas Santoya Contadores Públicos S.A.S. en el Caribe colombiano.",
};

export default function NosotrosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#07375C]">
      <Navbar />

      <main className="flex-1 pt-36 pb-20">
        {/* Encabezado Institucional */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0]">
              Nuestra Firma • Identidad Institucional
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-light text-[#07375C] leading-tight">
              Rigor técnico contable y{" "}
              <span className="font-normal text-[#00A3E0]">cercanía directiva</span> al servicio del empresario.
            </h1>
            <p className="text-[#2B4C65] text-base sm:text-lg leading-relaxed">
              En <strong className="text-[#07375C]">TSV — Thomas Santoya Contadores Públicos S.A.S.</strong> acompañamos a organizaciones del Caribe colombiano con soluciones precisas en contabilidad, auditoría, revisoría fiscal y planeación tributaria.
            </p>
          </div>
        </section>

        {/* Historia y Quiénes Somos */}
        <section className="bg-white py-20 border-y border-[#07375C]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-light text-[#07375C]">
                Quiénes <span className="font-normal">somos</span>
              </h2>
              <p className="text-sm sm:text-base text-[#2B4C65] leading-relaxed">
                TSV nace con el propósito de elevar el estándar de la asesoría contable y financiera para pequeñas y medianas empresas en Cartagena, Barranquilla y Santa Marta, integrando criterio normativo riguroso con una comunicación clara para gerentes y juntas directivas.
              </p>
              <p className="text-sm sm:text-base text-[#2B4C65] leading-relaxed">
                Nuestro compromiso es que cada decisión empresarial esté respaldada por información financiera confiable, cumplimiento oportuno ante la DIAN, Supersociedades y UGPP, y absoluta confidencialidad profesional.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#F4EFE6] rounded-2xl p-7 border border-[#07375C]/10 space-y-3">
                <div className="font-display text-xs font-semibold tracking-widest uppercase text-[#00A3E0]">
                  Misión
                </div>
                <p className="text-sm text-[#07375C] leading-relaxed">
                  Ofrecer soluciones y alternativas precisas en contabilidad, auditoría, revisoría fiscal y planeación tributaria de manera efectiva, eficiente y oportuna.
                </p>
              </div>

              <div className="bg-[#EBF7FD] rounded-2xl p-7 border border-[#00A3E0]/25 space-y-3">
                <div className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                  Visión
                </div>
                <p className="text-sm text-[#07375C] leading-relaxed">
                  Consolidarnos como la firma de contadores más representativa del Caribe colombiano, cimentados en la confianza, experiencia y rigor legal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Valores Corporativos */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
          <div className="max-w-2xl mb-12">
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0] mb-2">
              Principios Rectores
            </span>
            <h2 className="font-display text-3xl font-light text-[#07375C]">
              Valores <span className="font-normal">Corporativos</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: Shield,
                title: "Confidencialidad y Ética",
                desc: "Protegemos la información financiera y estratégica de cada cliente bajo estricta reserva profesional.",
              },
              {
                icon: Award,
                title: "Rigor Técnico y Legal",
                desc: "Actuamos con estricto apego a las Normas Internacionales (NIIF / NIA) y a la legislación tributaria colombiana.",
              },
              {
                icon: Building2,
                title: "Oportunidad y Cercanía",
                desc: "Acompañamos de forma proactiva a la dirección empresarial con respuestas claras y a tiempo.",
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl p-7 border border-[#07375C]/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-normal text-[#07375C]">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#2B4C65] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Dirección Ejecutiva: Thomas Santoya */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#07375C]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block font-display text-xs font-medium tracking-[0.2em] uppercase text-[#00A3E0]">
                Dirección Ejecutiva
              </span>
              <h2 className="font-display text-3xl font-normal text-[#07375C]">
                Thomas Santoya
              </h2>
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-[#2B4C65]">
                Socio Fundador • Contador Público
              </p>
              <p className="text-sm sm:text-base text-[#2B4C65] leading-relaxed">
                Lidera la práctica profesional de TSV — Thomas Santoya Contadores Públicos S.A.S., dirigiendo equipos especializados en revisoría fiscal, auditoría financiera, planeación tributaria y consultoría empresarial para compañías del sector comercial, industrial y de servicios.
              </p>
              <div className="space-y-2.5 pt-2">
                {[
                  "Acompañamiento directo en juntas directivas y cierres fiscales",
                  "Enfoque preventivo frente a criterios de DIAN, Supersociedades y UGPP",
                  "Atención ejecutiva en Cartagena, Barranquilla y Santa Marta",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#07375C]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00A3E0] shrink-0" />
                    {pt}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F4EFE6] rounded-2xl p-7 border border-[#07375C]/10 space-y-5">
              <h3 className="font-display text-xl font-normal text-[#07375C]">
                ¿Conversamos sobre tu empresa?
              </h3>
              <p className="text-xs sm:text-sm text-[#2B4C65] leading-relaxed">
                Agenda una sesión privada con nuestro equipo para evaluar las necesidades contables, tributarias o de auditoría de tu organización.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/#agenda"
                  className="inline-flex items-center justify-center gap-2 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.14em] uppercase px-6 py-3.5 rounded-xl transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Agendar asesoría
                </Link>
                <Link
                  href="/#servicios"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EBF7FD] text-[#07375C] border border-[#07375C]/15 font-display text-xs font-medium tracking-[0.14em] uppercase px-6 py-3 rounded-xl transition-colors"
                >
                  Ver áreas de práctica
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
