"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { TopInfoBar } from "./TopInfoBar";
import { Menu, X, Calendar, Instagram } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Inicio", href: "/" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Diagnóstico", href: "/#diagnostico" },
    { label: "Actualidad", href: "/#actualidad" },
    { label: "Contacto", href: "/#contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#07375C]/10 shadow-sm"
          : "bg-white/90 backdrop-blur-sm border-b border-[#07375C]/8"
      }`}
    >
      <TopInfoBar />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" aria-label="Inicio TSV Contadores Públicos">
          <BrandLogo variant="light" size="md" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-[15px] font-normal text-[#07375C] hover:text-[#00A3E0] transition-colors tracking-wide"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3.5">
          <a
            href="https://www.instagram.com/tsvcontadorespublicos/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram TSV Contadores Públicos"
            title="Instagram @tsvcontadorespublicos"
            className="p-2.5 rounded-xl text-[#07375C] hover:text-[#00A3E0] hover:bg-[#EBF7FD] transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <Link
            href="/#agenda"
            className="inline-flex items-center gap-2 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.12em] uppercase px-5 py-3 rounded-xl transition-all shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5" />
            Agendar asesoría
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2.5 text-[#07375C] rounded-xl border border-[#07375C]/15"
          aria-label="Abrir menú"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#07375C]/10 px-6 py-5 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block font-display text-base font-normal text-[#07375C] hover:text-[#00A3E0]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
            <Link
              href="/#agenda"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 font-display text-xs font-medium tracking-widest uppercase bg-[#00A3E0] text-white py-3 rounded-xl"
            >
              <Calendar className="w-4 h-4" />
              Agendar asesoría
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
