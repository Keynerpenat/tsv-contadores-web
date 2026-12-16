"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { TopInfoBar } from "./TopInfoBar";
import { Menu, X, ArrowUpRight, ChevronDown, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/servicesData";

const nav = [
  ["La firma", "/nosotros"],
  ["Diagnóstico", "/diagnostico"],
  ["Actualidad", "/actualidad"],
  ["Contacto", "/contacto"],
];

export function Navbar() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const root = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => href === "/" ? path === "/" : path.startsWith(href);
  useEffect(() => { setMenu(false); setDrop(false); }, [path]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") { if (menu) mobileToggle.current?.focus(); else if (drop) servicesToggle.current?.focus(); setMenu(false); setDrop(false); } };
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setMenu(false); setDrop(false); } };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", close); document.removeEventListener("pointerdown", outside); };
  }, [menu, drop]);
  return (
    <header ref={root} className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#07375C]/10">
      <TopInfoBar />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-3 min-h-[76px] lg:min-h-[93px]">
          <Link href="/" aria-label="TSV — Inicio" className="shrink-0"><BrandLogo /></Link>
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-5 xl:gap-8">
            <Link href="/" className="tsv-navlink" aria-current={isActive("/") ? "page" : undefined}>Inicio</Link>
            <Link href="/nosotros" className="tsv-navlink" aria-current={isActive("/nosotros") ? "page" : undefined}>La firma</Link>
            <div className="relative flex items-center" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <Link href="/servicios" className="tsv-navlink" aria-current={isActive("/servicios") ? "page" : undefined}>Servicios</Link>
              <button ref={servicesToggle} type="button" className="p-2 text-[#07375C]" aria-label="Mostrar áreas de práctica" aria-expanded={drop} aria-controls="service-menu" onClick={() => setDrop(!drop)}><ChevronDown size={16} className={drop ? "rotate-180 transition-transform" : "transition-transform"} /></button>
              {drop && <div id="service-menu" className="absolute left-0 top-full pt-4 w-[310px]"><div className="bg-white shadow-xl border border-slate-200 rounded-xl p-2 tsv-pop">
                {SERVICES_DATA.map(s => <Link key={s.slug} href={`/servicios/${s.slug}`} className="flex items-center justify-between gap-2 px-4 py-4 rounded-lg hover:bg-[#EBF7FD] transition-colors text-sm" onClick={() => setDrop(false)}>{s.shortTitle}<ArrowRight size={15} className="shrink-0 text-[#008AC2]" /></Link>)}
              </div></div>}
            </div>
            {nav.slice(1).map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className="tsv-navlink">{label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/agenda" className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#07375C] text-white px-5 py-3 hover:bg-[#008AC2] text-sm font-medium tsv-action">Agendar cita <ArrowUpRight size={16} /></Link>
            <button ref={mobileToggle} type="button" onClick={() => setMenu(!menu)} aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-expanded={menu} aria-controls="mobile-menu" className="lg:hidden p-3 rounded-xl border border-[#07375C]/15 min-h-11">{menu ? <X size={23} /> : <Menu size={23} />}</button>
          </div>
        </div>
        {menu && <nav id="mobile-menu" aria-label="Navegación móvil" className="lg:hidden tsv-pop border-t border-slate-200 pb-5 pt-3 max-h-[calc(100dvh-120px)] overflow-y-auto">
          {[["Inicio","/"], nav[0],["Servicios","/servicios"], ...nav.slice(1)].map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setMenu(false)} className="flex justify-between items-center py-3.5 px-2 border-b border-slate-100 text-base">{label}<ArrowRight size={17} className="text-[#008AC2]" /></Link>)}
          <Link href="/agenda" onClick={() => setMenu(false)} className="flex justify-center gap-2 mt-4 bg-[#07375C] text-white rounded-xl py-3.5">Agendar cita <ArrowUpRight size={17} /></Link>
        </nav>}
      </div>
    </header>
  );
}
