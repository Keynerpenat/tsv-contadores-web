"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Instagram, Phone, Mail, MapPin, Calendar } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#E8F0F7] border-t border-[#07375C]/15 pt-16 pb-24 text-[#07375C]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#07375C]/12">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="sm" />
            <p className="text-xs sm:text-sm text-[#2B4C65] leading-relaxed max-w-sm">
              Firma de contadores públicos, revisoría fiscal, auditoría y planeación tributaria para empresas del Caribe colombiano.
            </p>
            <div className="pt-1">
              <Link
                href="/agenda"
                className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-[#00A3E0] hover:text-[#07375C] transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                Agendar asesoría →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#07375C]">
              Páginas
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2B4C65]">
              <li>
                <Link href="/" className="hover:text-[#00A3E0] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-[#00A3E0] transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="hover:text-[#00A3E0] transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/diagnostico" className="hover:text-[#00A3E0] transition-colors">
                  Diagnóstico Fiscal
                </Link>
              </li>
              <li>
                <Link href="/agenda" className="hover:text-[#00A3E0] transition-colors">
                  Agenda de Citas
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-[#00A3E0] transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#07375C]">
              Servicios Principales
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2B4C65]">
              <li>
                <Link href="/servicios/asesoria-contable-niif" className="hover:text-[#00A3E0] transition-colors">
                  Asesoría Contable y NIIF
                </Link>
              </li>
              <li>
                <Link href="/servicios/planeacion-tributaria" className="hover:text-[#00A3E0] transition-colors">
                  Planeación Tributaria DIAN
                </Link>
              </li>
              <li>
                <Link href="/servicios/auditoria-revisoria-fiscal" className="hover:text-[#00A3E0] transition-colors">
                  Auditoría y Revisoría Fiscal
                </Link>
              </li>
              <li>
                <Link href="/servicios/consultoria-financiera-ugpp" className="hover:text-[#00A3E0] transition-colors">
                  Consultoría Financiera y UGPP
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#07375C]">
              Contacto &amp; Horarios
            </div>
            <div className="space-y-2.5 text-xs text-[#2B4C65]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                <span>Centro Banco Cafetero Of. 602, Cartagena de Indias</span>
              </div>
              <a
                href="https://wa.me/573013546932"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00A3E0] transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span>WhatsApp: +57 301 354 6932</span>
              </a>
              <a
                href="mailto:keynerpenatorres@gmail.com"
                className="flex items-center gap-2 hover:text-[#00A3E0] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span>keynerpenatorres@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/tsvcontadorespublicos/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00A3E0] transition-colors font-medium"
              >
                <Instagram className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span>@tsvcontadorespublicos</span>
              </a>
              <div className="pt-1 text-[11px] text-[#2B4C65]/85">
                Lunes a Viernes: 8:00 a. m. – 6:00 p. m.
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#2B4C65]">
          <div>
            © {new Date().getFullYear()} TSV — Thomas Santoya Contadores Públicos S.A.S. • Todos los derechos reservados.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/nosotros" className="hover:text-[#00A3E0] transition-colors">
              Identidad Institucional
            </Link>
            <Link href="/contacto" className="hover:text-[#00A3E0] transition-colors">
              Tratamiento de Datos (Ley 1581 de 2012)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
