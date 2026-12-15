"use client";

import React, { useState, useEffect } from "react";
import { BrandLogo } from "./BrandLogo";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "La Firma", href: "#firma" },
    { label: "Servicios", href: "#servicios" },
    { label: "Cobertura Caribe", href: "#cobertura" },
    { label: "Comunidad", href: "#comunidad" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#093E67]/10 shadow-sm py-3"
          : "bg-white/90 backdrop-blur-sm border-b border-[#093E67]/8 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#" aria-label="Inicio TSV">
          <BrandLogo variant="light" size="md" />
        </a>

        {/* Navegación Desktop sobre fondo blanco limpio */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#093E67] hover:text-[#0096D6] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#diagnostico"
            className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#0096D6] hover:text-[#093E67] px-3 py-2 transition-colors"
          >
            Test Fiscal
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 bg-[#0096D6] hover:bg-[#093E67] text-white text-xs font-bold tracking-[0.12em] uppercase px-5 py-3 rounded-lg transition-all shadow-sm"
          >
            Solicitar Diagnóstico
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[#093E67] rounded-lg border border-[#093E67]/15"
          aria-label="Abrir menú"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#093E67]/10 px-6 py-5 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-semibold text-[#093E67]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="#diagnostico"
              onClick={() => setMobileOpen(false)}
              className="text-center text-xs font-bold tracking-widest uppercase text-[#0096D6] py-2.5 border border-[#0096D6]/30 rounded-lg"
            >
              Test Fiscal Gratuito
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="text-center text-xs font-bold tracking-widest uppercase bg-[#0096D6] text-white py-3 rounded-lg"
            >
              Solicitar Diagnóstico
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
