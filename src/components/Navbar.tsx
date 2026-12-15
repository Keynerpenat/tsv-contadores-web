"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { label: "La Firma", href: "#la-firma" },
  { label: "Servicios", href: "#servicios" },
  { label: "Cobertura Caribe", href: "#cobertura" },
  { label: "Comunidad", href: "#comunidad" },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 px-4 sm:px-8" : "py-5 px-4 sm:px-8"
      }`}
    >
      <nav
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 border ${
          scrolled
            ? "glass-nav border-tsv-gold/30 shadow-luxury-dark px-5 py-3"
            : "bg-tsv-purple/60 backdrop-blur-md border-white/10 px-6 py-3.5"
        }`}
      >
        <div className="flex items-center justify-between">
          <a href="#" className="focus:outline-none">
            <BrandLogo variant="dark" />
          </a>

          <div className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-200 hover:text-tsv-gold transition-colors tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#diagnostico-interactivo"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-tsv-cyanLight hover:text-white transition-colors"
            >
              Test Fiscal
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-tsv-gold to-[#D8B46C] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-tsv-purple shadow-md hover:brightness-105 transition-all"
            >
              Solicitar Diagnóstico
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-tsv-gold hover:bg-white/5 transition-colors"
            aria-label="Abrir menú de navegación"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-tsv-gold/20 flex flex-col gap-4 pb-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-tsv-gold py-1.5"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="#diagnostico-interactivo"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-xl border border-tsv-cyan/50 py-2.5 text-xs font-semibold uppercase tracking-widest text-tsv-cyanLight"
              >
                Diagnóstico Rápido de Salud Fiscal
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-xl bg-tsv-gold py-3 text-xs font-bold uppercase tracking-widest text-tsv-purple"
              >
                Solicitar Diagnóstico
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
