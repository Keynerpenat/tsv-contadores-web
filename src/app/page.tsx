"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { BrandLogo } from "@/components/BrandLogo";
import { PracticeAreas } from "@/components/PracticeAreas";
import { FiscalHealthDiagnostic } from "@/components/FiscalHealthDiagnostic";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import {
  ArrowRight,
  MapPin,
  Shield,
  CheckCircle2,
  Building2,
  Award,
  Instagram,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const [prefilledMessage, setPrefilledMessage] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#07375C]">
      <Navbar />

      {/* ==================== HERO CON PERSONALIDAD, CALIDEZ BEIGE Y AZUL TSV ==================== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 hero-glow architectural-dots overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#00A3E0]/35 text-[#07375C] font-display text-xs font-medium tracking-[0.16em] uppercase mb-7 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#00A3E0]" />
                Firma de Auditoría, Tributaria y Finanzas • Caribe Colombiano
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-light text-[#07375C] leading-[1.12] tracking-tight mb-6">
                Rigor financiero y{" "}
                <span className="font-normal text-[#00A3E0]">
                  estrategia tributaria
                </span>{" "}
                para empresas que lideran el Caribe.
              </h1>

              <p className="text-[#2B4C65] text-base sm:text-lg leading-relaxed max-w-2xl mb-9">
                Blindamos el patrimonio de pequeñas y medianas empresas en{" "}
                <strong className="text-[#07375C] font-semibold">
                  Cartagena, Barranquilla y Santa Marta
                </strong>{" "}
                con la precisión técnica de una firma corporativa y cercanía directiva.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.16em] uppercase px-8 py-4 rounded-xl transition-all shadow-md"
                >
                  Agendar Consultoría Privada
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#diagnostico"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4EFE6] text-[#07375C] border border-[#07375C]/20 font-display text-xs font-medium tracking-[0.15em] uppercase px-7 py-4 rounded-xl transition-colors"
                >
                  Evaluar Salud Fiscal
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-medium text-[#2B4C65]">
                <a
                  href="https://wa.me/573007128788?text=Hola%20TSV%20Contadores%20P%C3%BAblicos,%20quiero%20escribirles%20por%20WhatsApp."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#00A3E0] transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                  WhatsApp directo: <strong className="text-[#07375C]">+57 300 7128788</strong>
                </a>
                <a
                  href="https://www.instagram.com/tsvcontadorespublicos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#00A3E0] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#00A3E0]" />
                  Instagram: <strong className="text-[#07375C]">@tsvcontadorespublicos</strong>
                </a>
              </div>
            </div>

            {/* Tarjeta Ejecutiva con Degradado Azul TSV + Marco Beige Arena */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="hidden sm:block absolute -inset-3 rounded-[28px] bg-[#E8DFD1]/75 -rotate-2" />

                <div className="relative bg-gradient-to-br from-[#00A3E0] via-[#008AC2] to-[#07375C] text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-white/20 overflow-hidden">
                  <div className="relative z-10 space-y-6">
                    <BrandLogo variant="blue" size="lg" />

                    <div className="h-px bg-white/25 w-full" />

                    <p className="font-display text-xl sm:text-2xl font-light leading-snug text-white">
                      “Transformamos el cumplimiento contable y fiscal en tranquilidad patrimonial y ventaja competitiva.”
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                        <div className="font-display text-2xl font-semibold text-white">3 Hubs</div>
                        <div className="text-xs text-white/90 mt-0.5">
                          Cartagena, B/quilla y Santa Marta
                        </div>
                      </div>
                      <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                        <div className="font-display text-2xl font-semibold text-white">100%</div>
                        <div className="text-xs text-white/90 mt-0.5">
                          Rigor NIIF y Normativa DIAN
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Barra de Hubs Regionales */}
          <div className="mt-16 bg-white border border-[#07375C]/12 rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                    Cartagena
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#00A3E0] text-white">
                    Sede Principal
                  </span>
                </div>
                <p className="text-xs text-[#2B4C65] mt-1">
                  Centro Banco Cafetero Of. 602 • Operación Central
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:border-l md:border-[#F4EFE6] md:pl-6">
              <div className="w-11 h-11 rounded-xl bg-[#F4EFE6] text-[#07375C] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                  Barranquilla
                </span>
                <p className="text-xs text-[#2B4C65] mt-1">
                  Hub Industrial, Logístico y Portuario
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:border-l md:border-[#F4EFE6] md:pl-6">
              <div className="w-11 h-11 rounded-xl bg-[#F4EFE6] text-[#07375C] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#07375C]">
                  Santa Marta
                </span>
                <p className="text-xs text-[#2B4C65] mt-1">
                  Hub Turístico, Comercial y Marítimo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== LA FIRMA: MISIÓN, VISIÓN Y LIDERAZGO ==================== */}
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
            </div>

            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-[#F4EFE6] to-[#FAF7F2] rounded-3xl p-8 sm:p-10 border border-[#07375C]/12 space-y-6 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-medium tracking-[0.18em] uppercase text-[#00A3E0]">
                    <Sparkles className="w-3.5 h-3.5" />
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

      {/* ==================== SERVICIOS ==================== */}
      <PracticeAreas />

      {/* ==================== DIAGNÓSTICO INTERACTIVO ==================== */}
      <FiscalHealthDiagnostic onSelectResult={(msg) => setPrefilledMessage(msg)} />

      {/* ==================== COMUNIDAD & COBERTURA ==================== */}
      <section id="cobertura" className="py-20 bg-white border-t border-[#07375C]/10">
        <div id="comunidad" className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-gradient-to-r from-[#07375C] via-[#0B4B7D] to-[#008AC2] text-white rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#7DD3FC]">
                Actualidad Tributaria &amp; Comunidad Empresarial
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
                Manténgase al día con los vencimientos DIAN y novedades normativas en Colombia.
              </h2>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                Compartimos análisis prácticos, alertas tributarias y recomendaciones financieras para empresarios del Caribe a través de nuestro canal oficial.
              </p>
            </div>

            <a
              href="https://www.instagram.com/tsvcontadorespublicos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white hover:bg-[#F4EFE6] text-[#07375C] font-display text-xs font-semibold tracking-[0.15em] uppercase px-7 py-4 rounded-xl transition-all shrink-0 shadow-md"
            >
              <Instagram className="w-4 h-4 text-[#00A3E0]" />
              Seguir @tsvcontadorespublicos
            </a>
          </div>
        </div>
      </section>

      {/* ==================== CONTACTO ==================== */}
      <ContactForm prefilledMessage={prefilledMessage} />

      {/* ==================== FOOTER EJECUTIVO ==================== */}
      <footer className="bg-white border-t border-[#07375C]/12 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <BrandLogo variant="light" size="sm" />
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#2B4C65]">
            <a
              href="https://wa.me/573007128788"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00A3E0] font-medium transition-colors"
            >
              WhatsApp: +57 300 7128788
            </a>
            <a
              href="https://www.instagram.com/tsvcontadorespublicos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#00A3E0] font-medium transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#00A3E0]" />
              @tsvcontadorespublicos
            </a>
            <span>
              © {new Date().getFullYear()} TSV — Thomas Santoya Contadores Públicos S.A.S. • Cartagena, Barranquilla y Santa Marta.
            </span>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
