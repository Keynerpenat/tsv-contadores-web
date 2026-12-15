"use client";

import React, { useState, useEffect } from "react";
import { BrandLogo } from "./BrandLogo";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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
          ? "bg-white/95 backdrop-blur-md border-b border-[#07375C]/10 shadow-sm py-3"
          : "bg-white/85 backdrop-blur-sm border-b border-[#07375C]/8 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#" aria-label="Inicio TSV">
          <BrandLogo variant="light" size="md" />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[15px] font-normal text-[#07375C] hover:text-[#00A3E0] transition-colors tracking-wide"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#diagnostico"
            className="font-display text-xs font-medium tracking-[0.16em] uppercase text-[#00A3E0] hover:text-[#07375C] px-3 py-2 transition-colors"
          >
            Test Fiscal
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.14em] uppercase px-5 py-3 rounded-xl transition-all shadow-sm"
          >
            Solicitar Diagnóstico
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[#07375C] rounded-xl border border-[#07375C]/15"
          aria-label="Abrir menú"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#07375C]/10 px-6 py-5 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block font-display text-base font-normal text-[#07375C]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="#diagnostico"
              onClick={() => setMobileOpen(false)}
              className="text-center font-display text-xs font-medium tracking-widest uppercase text-[#00A3E0] py-2.5 border border-[#00A3E0]/35 rounded-xl"
            >
              Test Fiscal Gratuito
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="text-center font-display text-xs font-medium tracking-widest uppercase bg-[#00A3E0] text-white py-3 rounded-xl"
            >
              Solicitar Diagnóstico
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
