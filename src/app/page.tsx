"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Compass,
  Award,
  Instagram,
  Facebook,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BrandLogo } from "@/components/BrandLogo";
import { PracticeAreas } from "@/components/PracticeAreas";
import { FiscalHealthDiagnostic } from "@/components/FiscalHealthDiagnostic";
import { ContactForm, PrefilledContactData } from "@/components/ContactForm";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

// Activar enlace de Facebook Corporativo cuando la página esté publicada
const FACEBOOK_CORPORATIVO_ACTIVO = false;
const FACEBOOK_URL = "https://facebook.com";
const INSTAGRAM_URL = "https://instagram.com";

export default function HomePage() {
  const [prefilledContact, setPrefilledContact] =
    useState<PrefilledContactData | null>(null);

  const handleSelectServiceForContact = (serviceName: string) => {
    setPrefilledContact({
      service: serviceName,
      timestamp: Date.now(),
    });
  };

  const handleApplyDiagnostic = (payload: {
    service: string;
    details: string;
  }) => {
    setPrefilledContact({
      service: payload.service,
      details: payload.details,
      timestamp: Date.now(),
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="relative bg-royal-gradient text-white pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden architectural-grid">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 right-0 w-[520px] h-[520px] rounded-full bg-tsv-cyan/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-tsv-gold/10 blur-3xl"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-tsv-gold/40 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-tsv-gold" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-tsv-gold">
                  FIRMA DE AUDITORÍA, TRIBUTARIA Y FINANZAS • CARIBE COLOMBIANO
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[66px] font-semibold text-white tracking-[-0.02em] leading-[1.06]">
                Rigor financiero y estrategia tributaria para empresas que{" "}
                <span className="italic font-normal text-tsv-goldLight">
                  lideran el Caribe.
                </span>
              </h1>

              <p className="mt-7 text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-light">
                Blindamos el patrimonio de pequeñas y medianas empresas en{" "}
                <strong className="font-semibold text-white">
                  Barranquilla, Cartagena y Santa Marta
                </strong>{" "}
                con la precisión de una firma corporativa.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-tsv-gold to-[#DFC286] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-tsv-purple shadow-luxury-dark hover:brightness-105 transition-all"
                >
                  Agendar Consultoría Privada
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/20 hover:border-tsv-cyanLight/60 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all"
                >
                  Conocer Áreas de Práctica
                </a>
              </div>
            </div>

            <div
              id="cobertura"
              className="mt-20 rounded-2xl bg-tsv-amethyst/60 backdrop-blur-md border border-tsv-gold/35 p-6 sm:px-8 sm:py-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-6 flex items-start sm:items-center gap-3.5 md:border-r md:border-tsv-gold/25 md:pr-6">
                  <div className="p-2.5 rounded-xl bg-tsv-purple border border-tsv-gold/40 text-tsv-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                        CARTAGENA
                      </span>
                      <span className="px-2 py-0.5 rounded bg-tsv-gold/20 text-tsv-gold text-[10px] font-bold uppercase tracking-wider">
                        Sede Principal
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      Centro Banco Cafetero Of. 602 • Operación Central
                    </p>
                  </div>
                </div>

                <div className="md:col-span-3 flex items-center gap-3 md:border-r md:border-tsv-gold/25 md:px-4">
                  <span className="h-2 w-2 rounded-full bg-tsv-cyanLight shrink-0" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-white">
                      BARRANQUILLA
                    </span>
                    <span className="text-[11px] text-slate-300">
                      Hub Industrial & Portuario
                    </span>
                  </div>
                </div>

                <div className="md:col-span-3 flex items-center gap-3 md:pl-4">
                  <span className="h-2 w-2 rounded-full bg-tsv-cyanLight shrink-0" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-white">
                      SANTA MARTA
                    </span>
                    <span className="text-[11px] text-slate-300">
                      Hub Logístico & Turístico
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="la-firma" className="py-24 sm:py-32 bg-tsv-alabaster">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-32">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-tsv-cyan mb-3">
                  La Firma • Identidad & Gobierno
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-tsv-purple tracking-[-0.02em] leading-[1.1]">
                  Autoridad técnica respaldada por{" "}
                  <span className="italic font-normal text-tsv-amethyst">
                    estricta legalidad.
                  </span>
                </h2>
                <p className="mt-6 text-tsv-slate text-base leading-relaxed">
                  En <strong>Thomas Santoya Contadores Públicos</strong>{" "}
                  entendemos que detrás de cada balance hay décadas de esfuerzo
                  empresarial. Operamos como aliados estratégicos de juntas
                  directivas y gerentes en toda la región Caribe.
                </p>

                <div className="mt-8 pt-8 border-t border-tsv-gold/30 grid grid-cols-2 gap-6">
                  <div>
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-tsv-purple">
                      3 Hubs
                    </span>
                    <p className="text-xs text-tsv-slate mt-1">
                      Cobertura directa en Bolívar, Atlántico y Magdalena.
                    </p>
                  </div>
                  <div>
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-tsv-cyan">
                      100% NIIF
                    </span>
                    <p className="text-xs text-tsv-slate mt-1">
                      Rigor normativo, fiscal y de revisoría estatutaria.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <article className="rounded-3xl bg-white border border-tsv-gold/45 p-8 sm:p-11 shadow-luxury relative">
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-tsv-gold">
                      <Compass className="w-4 h-4" />
                      Nuestra Misión
                    </span>
                    <span className="font-serif text-sm italic text-tsv-steel">
                      Compromiso de Servicio
                    </span>
                  </div>
                  <blockquote className="font-serif text-2xl sm:text-[26px] text-tsv-purple leading-relaxed font-medium">
                    “Ofrecer a nuestros clientes las mejores soluciones y
                    alternativas a sus necesidades y requerimientos;
                    asesorándolos en el área contable, auditoría, revisoría
                    fiscal, planeación tributaria, consultoría laboral y
                    administrativa de manera efectiva, eficiente y oportuna,
                    respaldados por profesionales calificados y diligentes.”
                  </blockquote>
                </article>

                <article className="lg:ml-10 rounded-3xl bg-tsv-purple text-white border border-tsv-gold/50 p-8 sm:p-11 shadow-luxury-dark relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-tsv-cyan/15 blur-2xl"
                  />
                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-tsv-gold">
                      <Award className="w-4 h-4 text-tsv-cyanLight" />
                      Nuestra Visión
                    </span>
                    <span className="font-serif text-sm italic text-slate-300">
                      Liderazgo Regional
                    </span>
                  </div>
                  <blockquote className="font-serif text-2xl sm:text-[26px] text-white leading-relaxed font-medium relative z-10">
                    “Ser la firma de contadores más representativa del Caribe
                    colombiano, ofreciendo servicios basados en la confianza,
                    experiencia, conocimiento, trayectoria y estricta
                    legalidad.”
                  </blockquote>
                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-3 relative z-10">
                    {[
                      "Confianza",
                      "Experiencia",
                      "Conocimiento",
                      "Trayectoria",
                      "Estricta Legalidad",
                    ].map((pillar) => (
                      <span
                        key={pillar}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-tsv-gold/30 text-[11px] font-medium text-tsv-goldLight"
                      >
                        <CheckCircle2 className="w-3 h-3 text-tsv-cyanLight" />
                        {pillar}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <PracticeAreas
          onSelectServiceForContact={handleSelectServiceForContact}
        />

        <FiscalHealthDiagnostic onApplyDiagnostic={handleApplyDiagnostic} />

        <section
          id="comunidad"
          className="py-24 bg-white border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-tsv-cyan mb-3">
                  Ecosistema Digital TSV
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-tsv-purple tracking-[-0.02em]">
                  Actualidad tributaria y{" "}
                  <span className="italic font-normal text-tsv-amethyst">
                    comunidad ejecutiva.
                  </span>
                </h2>
              </div>
              <p className="text-tsv-slate max-w-md text-sm sm:text-base">
                Compartimos alertas normativas, vencimientos DIAN y cápsulas de
                gestión financiera para empresarios del Caribe.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl bg-tsv-purple text-white border border-tsv-gold/45 p-8 sm:p-10 shadow-luxury hover:border-tsv-gold transition-all flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-tsv-cyan/15 blur-2xl group-hover:bg-tsv-cyan/25 transition-all"
                />
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-tsv-amethyst border border-tsv-gold/40 text-tsv-gold">
                        <Instagram className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-[0.18em] text-tsv-cyanLight">
                          Canal Oficial Activo
                        </span>
                        <span className="text-lg font-bold text-white">
                          @tsvcontadores
                        </span>
                      </div>
                    </div>
                    <span className="p-2.5 rounded-full bg-white/5 border border-white/15 group-hover:bg-tsv-gold group-hover:text-tsv-purple transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Síganos en Instagram para acceder a boletines rápidos sobre
                    reforma tributaria, fechas clave de información exógena y
                    recomendaciones financieras para Pymes.
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-tsv-gold font-semibold uppercase tracking-widest">
                    Visitar Perfil Corporativo
                  </span>
                  <span className="text-slate-400">instagram.com</span>
                </div>
              </a>

              {FACEBOOK_CORPORATIVO_ACTIVO ? (
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-tsv-alabaster border border-tsv-gold/40 p-8 sm:p-10 shadow-sm hover:border-tsv-purple transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="inline-flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-tsv-purple text-tsv-cyanLight">
                          <Facebook className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase tracking-[0.18em] text-tsv-cyan">
                            Comunidad Empresarial
                          </span>
                          <span className="text-lg font-bold text-tsv-purple">
                            TSV Contadores Públicos
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-tsv-purple" />
                    </div>
                    <p className="text-tsv-slate text-sm sm:text-base leading-relaxed">
                      Conecte con nuestra red institucional en Facebook para
                      transmisiones, seminarios tributarios y análisis de
                      coyuntura económica regional.
                    </p>
                  </div>
                  <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-tsv-purple font-bold uppercase tracking-widest">
                      Ir a Página Oficial
                    </span>
                    <span className="text-tsv-slate">facebook.com</span>
                  </div>
                </a>
              ) : (
                <div className="rounded-3xl bg-tsv-alabaster border border-dashed border-tsv-gold/50 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="inline-flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-white border border-slate-200 text-tsv-steel">
                          <Facebook className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold uppercase tracking-[0.18em] text-tsv-steel">
                            Expansión Digital
                          </span>
                          <span className="text-lg font-bold text-tsv-purple">
                            Facebook Corporativo
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-tsv-purple text-tsv-gold text-[11px] font-bold uppercase tracking-[0.16em] border border-tsv-gold/40">
                        Próximamente
                      </span>
                    </div>

                    <p className="text-tsv-slate text-sm sm:text-base leading-relaxed">
                      Estamos estructurando nuestro canal institucional en
                      Facebook para webinars ejecutivos, análisis sectoriales y
                      foros empresariales del Caribe colombiano.
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-200/80 flex items-center justify-between text-xs text-tsv-slate">
                    <span className="font-medium">
                      Canal en fase de despliegue editorial
                    </span>
                    <span className="text-tsv-gold font-semibold">
                      TSV Digital
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <ContactForm prefilledData={prefilledContact} />
      </main>

      <footer className="bg-tsv-purple text-white border-t border-tsv-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <BrandLogo variant="dark" />
              <p className="mt-5 text-sm text-slate-300 max-w-sm leading-relaxed">
                Firma boutique de contaduría pública, auditoría, revisoría
                fiscal y consultoría tributaria y financiera para el sector
                empresarial del Caribe colombiano.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-xs text-tsv-gold">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  Ejercicio profesional regido bajo estándares éticos y normativos
                </span>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-tsv-gold mb-4">
                Navegación
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <a
                    href="#la-firma"
                    className="hover:text-tsv-gold transition-colors"
                  >
                    La Firma (Misión y Visión)
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="hover:text-tsv-gold transition-colors"
                  >
                    Áreas de Práctica
                  </a>
                </li>
                <li>
                  <a
                    href="#diagnostico-interactivo"
                    className="hover:text-tsv-gold transition-colors"
                  >
                    Diagnóstico de Salud Fiscal
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    className="hover:text-tsv-gold transition-colors"
                  >
                    Consultoría y Cotización
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-tsv-gold mb-4">
                Sede y Contacto Directo
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-tsv-cyanLight shrink-0 mt-1" />
                  <span>
                    Centro Banco Cafetero, Oficina 602, Cartagena de Indias,
                    Colombia.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-tsv-cyanLight shrink-0" />
                  <a
                    href="https://wa.me/573007128788"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white font-medium"
                  >
                    +57 300 712 8788
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-tsv-cyanLight shrink-0" />
                  <a
                    href="mailto:tsvcontadorespublicossas2@gmail.com"
                    className="hover:text-white break-all"
                  >
                    tsvcontadorespublicossas2@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} TSV — Thomas Santoya Contadores
              Públicos. Todos los derechos reservados.
            </p>
            <p className="text-tsv-gold/80">
              Cartagena • Barranquilla • Santa Marta
            </p>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
