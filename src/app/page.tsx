"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { BrandLogo } from "@/components/BrandLogo";
import { PracticeAreas } from "@/components/PracticeAreas";
import { BookingSection } from "@/components/BookingSection";
import { FiscalHealthDiagnostic } from "@/components/FiscalHealthDiagnostic";
import { MethodologyAndFaq } from "@/components/MethodologyAndFaq";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import {
  ArrowRight,
  MapPin,
  Shield,
  CheckCircle2,
  Building2,
  Award,
  Instagram,
  Calendar,
  FileText,
} from "lucide-react";

export default function HomePage() {
  const [prefilledMessage, setPrefilledMessage] = useState("");
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const srv = params.get("servicio");
      if (srv) setBookingService(srv);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#EAF1F7] text-[#07375C]">
      <Navbar />

      {/* ==================== 3. HERO PRINCIPAL ==================== */}
      <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-24 hero-glow architectural-dots overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#00A3E0]/35 text-[#07375C] font-display text-xs font-medium tracking-[0.16em] uppercase mb-7">
                <span className="w-2 h-2 rounded-full bg-[#00A3E0]" />
                Firma de Auditoría, Tributaria y Finanzas • Caribe Colombiano
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-light text-[#07375C] leading-[1.12] tracking-tight mb-6">
                Soluciones contables y{" "}
                <span className="font-normal text-[#00A3E0]">
                  financieras
                </span>{" "}
                para empresas que buscan crecer con confianza.
              </h1>

              <p className="text-[#2B4C65] text-base sm:text-lg leading-relaxed max-w-2xl mb-9">
                Acompañamos a pequeñas y medianas empresas en{" "}
                <strong className="text-[#07375C] font-semibold">
                  Cartagena, Barranquilla y Santa Marta
                </strong>{" "}
                con precisión técnica bajo NIIF, planeación tributaria preventiva y cercanía directiva.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#agenda"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.16em] uppercase px-8 py-4 rounded-xl transition-all shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  Agendar asesoría
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4EFE6] text-[#07375C] border border-[#07375C]/20 font-display text-xs font-medium tracking-[0.15em] uppercase px-7 py-4 rounded-xl transition-colors"
                >
                  Conoce nuestros servicios
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Tarjeta Institucional Ejecutiva con sombra 2D desplazada */}
            <div className="lg:col-span-5">
              <div className="relative">
                {/* Sombra sólida 2D desplazada detrás del cuadro */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 -rotate-1 rounded-3xl bg-[#E5DFD5] border border-[#07375C]/10 shadow-[0_24px_48px_-14px_rgba(7,55,92,0.22)]"
                />
                <div className="relative bg-[#07375C] text-white rounded-3xl p-8 sm:p-10 shadow-[0_20px_40px_-15px_rgba(7,55,92,0.35)] border border-[#07375C]">
                <div className="space-y-6">
                  <BrandLogo variant="blue" size="lg" />

                  <div className="h-px bg-white/15 w-full" />

                  <p className="font-display text-xl sm:text-2xl font-light leading-snug text-white">
                    “Transformamos el cumplimiento contable y fiscal en tranquilidad patrimonial y criterio estratégico.”
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                      <div className="font-display text-sm font-semibold text-[#38BDF8] uppercase tracking-wider">
                        Cobertura Regional
                      </div>
                      <div className="text-xs text-white/90 mt-1">
                        Cartagena, Barranquilla y Santa Marta
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                      <div className="font-display text-sm font-semibold text-[#38BDF8] uppercase tracking-wider">
                        Rigor Normativo
                      </div>
                      <div className="text-xs text-white/90 mt-1">
                        Estándares NIIF, NIA y normativa DIAN
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== 4. INDICADORES DE CONFIANZA Y COBERTURA ==================== */}
          <div id="cobertura" className="mt-16 bg-white border border-[#07375C]/12 rounded-2xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6 scroll-mt-32">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                    Cartagena de Indias
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#00A3E0] text-white">
                    Sede Principal
                  </span>
                </div>
                <p className="text-xs text-[#2B4C65] mt-1">
                  Centro Banco Cafetero Of. 602 • Operación Central
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:border-l md:border-[#F4EFE6] md:pl-6">
              <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#07375C] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                  Barranquilla &amp; Santa Marta
                </span>
                <p className="text-xs text-[#2B4C65] mt-1">
                  Cobertura ejecutiva en el sector comercial, industrial y portuario
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:border-l md:border-[#F4EFE6] md:pl-6">
              <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#07375C] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                  Confidencialidad &amp; Respaldo
                </span>
                <p className="text-xs text-[#2B4C65] mt-1">
                  Atención directa por especialistas con reserva profesional
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. PRESENTACIÓN INSTITUCIONAL ==================== */}
      <section id="firma" className="py-24 bg-white border-t border-[#07375C]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0]">
                Nuestra Identidad Institucional
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-[#07375C] leading-tight">
                Confianza, trayectoria y{" "}
                <span className="font-normal text-[#00A3E0]">estricto rigor legal.</span>
              </h2>
              <p className="text-[#2B4C65] text-base leading-relaxed">
                En <strong className="text-[#07375C]">TSV — Thomas Santoya Contadores Públicos S.A.S.</strong>, combinamos criterio técnico contable con visión estratégica empresarial para acompañar las decisiones más importantes de nuestros clientes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="bg-[#F4EFE6] rounded-2xl p-6 border border-[#07375C]/10">
                  <div className="font-display text-xs font-semibold tracking-widest uppercase text-[#00A3E0] mb-2">
                    Misión
                  </div>
                  <p className="text-xs sm:text-sm text-[#07375C] leading-relaxed">
                    Ofrecer soluciones y alternativas precisas en contabilidad, auditoría, revisoría fiscal y planeación tributaria de manera efectiva, eficiente y oportuna.
                  </p>
                </div>

                <div className="bg-[#EBF7FD] rounded-2xl p-6 border border-[#00A3E0]/25">
                  <div className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C] mb-2">
                    Visión
                  </div>
                  <p className="text-xs sm:text-sm text-[#07375C] leading-relaxed">
                    Consolidarnos como la firma de contadores más representativa del Caribe colombiano, cimentados en la confianza, experiencia y rigor legal.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/nosotros"
                  className="inline-flex items-center gap-2 font-display text-xs font-medium tracking-[0.16em] uppercase text-[#00A3E0] hover:text-[#07375C] transition-colors"
                >
                  Conocer más sobre nuestra firma y valores
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#F2F6FA] rounded-2xl p-8 sm:p-10 border border-[#07375C]/12 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-medium tracking-[0.18em] uppercase text-[#00A3E0]">
                    Dirección Ejecutiva
                  </span>
                  <Award className="w-5 h-5 text-[#07375C]" />
                </div>

                <div>
                  <h3 className="font-display text-3xl font-normal text-[#07375C]">
                    Thomas Santoya
                  </h3>
                  <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-[#2B4C65] mt-1">
                    Socio Fundador • Contador Público
                  </p>
                </div>

                <p className="text-sm text-[#2B4C65] leading-relaxed">
                  Liderando un equipo multidisciplinario de especialistas en auditoría, impuestos nacionales y territoriales, y consultoría financiera para empresas del sector comercial, industrial y de servicios.
                </p>

                <div className="space-y-3 pt-3 border-t border-[#07375C]/10">
                  {[
                    "Acompañamiento personalizado en juntas directivas y cierres fiscales",
                    "Prevención de riesgos ante DIAN, Supersociedades y UGPP",
                    "Comunicación clara, ejecutiva y oportuna para gerentes",
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#07375C]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00A3E0] shrink-0" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. SERVICIOS PROFESIONALES ==================== */}
      <PracticeAreas
        onSelectServiceForBooking={(srvTitle) => setBookingService(srvTitle)}
      />

      {/* ==================== 7. AGENDA DE ASESORÍAS (OBLIGATORIO DESPUÉS DE SERVICIOS) ==================== */}
      <BookingSection preselectedService={bookingService} />

      {/* ==================== 8. DIAGNÓSTICO FISCAL Y CONTABLE ==================== */}
      <FiscalHealthDiagnostic onSelectResult={(msg) => setPrefilledMessage(msg)} />

      {/* ==================== 9. METODOLOGÍA DE TRABAJO & 13. PREGUNTAS FRECUENTES ==================== */}
      <MethodologyAndFaq />

      {/* ==================== 11. ACTUALIDAD TRIBUTARIA & 12. INSTAGRAM ==================== */}
      <section id="actualidad" className="py-20 bg-[#F2F6FA] border-t border-[#07375C]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0] mb-2">
                Centro de Conocimiento
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-[#07375C]">
                Actualidad <span className="font-normal">Tributaria y Financiera</span>
              </h2>
            </div>
            <p className="text-sm text-[#2B4C65] max-w-md">
              Guías prácticas sobre obligaciones DIAN, cierres NIIF y prevención de riesgos empresariales en Colombia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                category: "Normativa DIAN",
                title: "Claves para preparar la Información Exógena sin inconsistencias",
                summary:
                  "Recomendaciones técnicas de conciliación previa entre declaraciones tributarias y reportes de medios magnéticos.",
              },
              {
                category: "Estándares NIIF",
                title: "Importancia del cierre contable mensual para gerencia",
                summary:
                  "Cómo contar con estados financieros depurados mejora la relación con entidades financieras y la toma de decisiones.",
              },
              {
                category: "Auditoría UGPP",
                title: "Criterios preventivos sobre pagos no salariales y nómina",
                summary:
                  "Aspectos fundamentales para documentar bonificaciones y aportes al sistema de seguridad social integral.",
              },
            ].map((art) => (
              <article
                key={art.title}
                className="bg-white rounded-2xl p-7 border border-[#07375C]/10 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold uppercase tracking-wider text-[#00A3E0]">
                    <FileText className="w-3.5 h-3.5" />
                    {art.category}
                  </span>
                  <h3 className="font-display text-xl font-normal text-[#07375C] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2B4C65] leading-relaxed">
                    {art.summary}
                  </p>
                </div>
                <a
                  href="#agenda"
                  className="inline-flex items-center gap-1.5 font-display text-xs font-medium uppercase tracking-wider text-[#07375C] hover:text-[#00A3E0] transition-colors"
                >
                  Consultar con un especialista
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>

          {/* Bloque Editorial Instagram: Conecta con TSV */}
          <div className="bg-[#07375C] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#38BDF8]">
                Conecta con TSV
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-light text-white leading-tight">
                Alertas tributarias, vencimientos DIAN y contenido empresarial en nuestro canal oficial.
              </h3>
              <p className="text-white/85 text-sm leading-relaxed">
                Sigue nuestra actividad institucional y actualizaciones normativas para empresarios del Caribe colombiano.
              </p>
            </div>

            <a
              href="https://www.instagram.com/tsvcontadorespublicos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-[#F4EFE6] text-[#07375C] font-display text-xs font-semibold tracking-[0.14em] uppercase px-6 py-4 rounded-xl transition-colors shrink-0"
            >
              <Instagram className="w-4 h-4 text-[#00A3E0]" />
              Síguenos en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 14. CONTACTO, UBICACIÓN Y HORARIOS ==================== */}
      <ContactForm prefilledMessage={prefilledMessage} />

      {/* ==================== 15. FOOTER INSTITUCIONAL ==================== */}
      <Footer />

      <WhatsAppFloat />
    </div>
  );
}
