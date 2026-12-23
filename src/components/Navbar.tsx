"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { TopInfoBar } from "./TopInfoBar";
import { Menu, X, Calendar, ArrowUpRight, ChevronDown, UserRound } from "lucide-react";
import { SERVICES_DATA } from "@/data/servicesData";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMobileMenuOpen(false); setServicesDropdownOpen(false); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const navItems = [
    { label: "Inicio", href: "/" },
    { label: "La Firma", href: "/nosotros" },
    { label: "Diagnóstico Fiscal", href: "/#diagnostico" },
    { label: "Metodología & FAQ", href: "/#faq" },
    { label: "Contacto", href: "/#contacto" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#07375C]/12 shadow-sm">
      <TopInfoBar />

      <div className="max-w-7xl mx-auto px-5 max-[360px]:px-3 sm:px-8 py-3.5">
        <div className="flex items-center justify-between gap-3 max-[360px]:gap-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 max-[375px]:shrink max-[375px]:min-w-0 max-[375px]:[&_.leading-tight]:min-w-0 focus:outline-none"
          >
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden min-[1280px]:flex items-center gap-4">
            <Link
              href="/"
              className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-[#07375C] hover:text-[#00A3E0] transition-colors"
            >
              Inicio
            </Link>

            <Link
              href="/nosotros"
              className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-[#07375C] hover:text-[#00A3E0] transition-colors"
            >
              La Firma
            </Link>

            {/* Dropdown de Servicios */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
              onFocus={() => setServicesDropdownOpen(true)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServicesDropdownOpen(false); }}
            >
              <Link
                href="/#servicios"
                className="inline-flex items-center gap-1 font-display text-xs font-semibold tracking-[0.08em] uppercase text-[#07375C] hover:text-[#00A3E0] transition-colors py-1"
              >
                <span>Servicios</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#00A3E0]" />
              </Link>

              {servicesDropdownOpen && (
                <div className="tsv-menu-enter absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-white rounded-2xl border border-[#07375C]/12 shadow-xl p-2 space-y-1">
                    {SERVICES_DATA.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/servicios/${srv.slug}`}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="block px-3.5 py-2.5 rounded-xl hover:bg-[#EBF7FD] transition-colors"
                      >
                        <div className="font-display text-xs font-semibold text-[#07375C]">
                          {srv.shortTitle}
                        </div>
                        <div className="text-[11px] text-[#2B4C65] line-clamp-1 mt-0.5">
                          Pilar {srv.code} • Ver alcance y detalles
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(2).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-display text-xs font-semibold tracking-[0.08em] uppercase text-[#07375C] hover:text-[#00A3E0] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link href="/acceso" aria-label="Iniciar sesión · Acceso privado" title="Iniciar sesión" className="inline-flex items-center gap-1.5 rounded-xl border border-[#07375C]/15 px-2.5 max-[375px]:px-2 py-2.5 text-[#07375C] hover:bg-[#EBF7FD] transition-colors font-display text-xs font-semibold whitespace-nowrap">
              <UserRound className="w-4 h-4"/><span className="hidden sm:inline">Acceso privado</span>
            </Link>
            <Link
              href="/#agenda"
              className="hidden md:inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] px-4 py-2.5 rounded-xl bg-[#07375C] hover:bg-[#00A3E0] text-white shadow-sm transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendar Cita</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            aria-controls="tsv-mobile-menu"
            className="min-[1280px]:hidden p-2 rounded-xl border border-[#07375C]/15 text-[#07375C] hover:bg-[#07375C]/5 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="tsv-mobile-menu" className="tsv-menu-enter min-[1280px]:hidden mt-3 pt-3 border-t border-[#07375C]/10 space-y-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]"
            >
              Inicio
            </Link>
            <Link
              href="/nosotros"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]"
            >
              La Firma (Nosotros)
            </Link>
            <div className="px-3 py-1.5">
              <div className="font-display text-[11px] font-semibold uppercase tracking-wider text-[#00A3E0] mb-1">
                Servicios Especializados
              </div>
              <div className="space-y-1 pl-2 border-l-2 border-[#00A3E0]/30">
                {SERVICES_DATA.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/servicios/${srv.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 text-xs font-medium text-[#07375C] hover:text-[#00A3E0]"
                  >
                    {srv.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/#diagnostico"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]"
            >
              Diagnóstico Fiscal
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]"
            >
              Metodología &amp; FAQ
            </Link>
            <Link
              href="/#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]"
            >
              Contacto
            </Link>
            <Link href="/trabaja-con-nosotros" onClick={()=>setMobileMenuOpen(false)} className="block py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]">Trabaja con nosotros</Link>
            <Link href="/acceso" onClick={()=>setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 px-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] hover:bg-[#EBF7FD]"><UserRound size={16}/> Iniciar sesión · Acceso privado</Link>
            <div className="pt-2">
              <Link
                href="/#agenda"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-3 px-4 rounded-xl bg-[#00A3E0] text-white font-display text-xs font-semibold uppercase tracking-wider"
              >
                Agendar Cita
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
