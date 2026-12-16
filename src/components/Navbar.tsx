"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Menu, X, Calendar, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "La Firma", href: "/nosotros" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Cobertura Caribe", href: "/#cobertura" },
    { label: "Metodología & FAQ", href: "/#faq" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2.5 px-3 sm:px-6" : "py-4 px-4 sm:px-8"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto rounded-2xl transition-all duration-300 border backdrop-blur-md ${
          scrolled
            ? "bg-[#07375C]/95 text-white border-[#00A3E0]/35 shadow-[0_18px_40px_-12px_rgba(7,55,92,0.45)] px-4 sm:px-6 py-2"
            : "bg-white/92 text-[#07375C] border-[#07375C]/12 shadow-[0_12px_30px_-14px_rgba(7,55,92,0.18)] px-5 sm:px-7 py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          >
            <BrandLogo variant={scrolled ? "light" : "dark"} />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`font-display text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                  scrolled
                    ? "text-white/90 hover:text-[#38BDF8]"
                    : "text-[#07375C]/85 hover:text-[#00A3E0]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/#diagnostico"
              className={`font-display text-[11px] font-semibold uppercase tracking-[0.1em] px-3.5 py-2 rounded-xl transition-colors ${
                scrolled
                  ? "text-[#38BDF8] hover:bg-white/10"
                  : "text-[#00A3E0] hover:bg-[#00A3E0]/10"
              }`}
            >
              Test Fiscal
            </Link>
            <Link
              href="/#agenda"
              className={`inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.1em] px-4 py-2.5 rounded-xl transition-all ${
                scrolled
                  ? "bg-[#00A3E0] hover:bg-[#38BDF8] text-white shadow-sm"
                  : "bg-[#07375C] hover:bg-[#00A3E0] text-white shadow-sm"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendar Cita</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className={`lg:hidden p-2 rounded-xl border transition-colors ${
              scrolled
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-[#07375C]/15 text-[#07375C] hover:bg-[#07375C]/5"
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            className={`lg:hidden mt-3 pt-3 border-t space-y-2 ${
              scrolled ? "border-white/15" : "border-[#07375C]/10"
            }`}
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 px-3 rounded-xl font-display text-xs font-medium uppercase tracking-wider ${
                  scrolled
                    ? "text-white/90 hover:bg-white/10"
                    : "text-[#07375C] hover:bg-[#07375C]/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <Link
                href="/#diagnostico"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 px-3 rounded-xl border border-[#00A3E0]/40 text-[#00A3E0] font-display text-xs font-semibold uppercase"
              >
                Test Fiscal
              </Link>
              <Link
                href="/#agenda"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 px-3 rounded-xl bg-[#00A3E0] text-white font-display text-xs font-semibold uppercase"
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
