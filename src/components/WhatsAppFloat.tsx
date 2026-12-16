"use client";

import React, { useState, useEffect } from "react";
import { Instagram, MessageCircle } from "lucide-react";

const dynamicPrompts = [
  "¿Dudas con la DIAN? Escríbenos",
  "Habla con un Contador por WhatsApp",
  "Escríbenos por Insta o WhatsApp",
  "Atención directa en el Caribe",
];

const WHATSAPP_URL =
  "https://wa.me/573007128788?text=Hola%20TSV%20Contadores%20P%C3%BAblicos,%20me%20gustar%C3%ADa%20recibir%20asesor%C3%ADa%20para%20mi%20empresa.";
const INSTAGRAM_URL = "https://www.instagram.com/tsvcontadorespublicos/";

export function WhatsAppFloat() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % dynamicPrompts.length);
        setFade(true);
      }, 280);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5">
      {openMenu && (
        <div className="bg-white rounded-2xl shadow-2xl border border-[#07375C]/15 p-3 w-64 space-y-2 animate-fade-in">
          <div className="px-2 py-1 text-[11px] font-display font-semibold uppercase tracking-wider text-[#2B4C65]">
            Escríbenos directamente
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#EBF7FD] text-[#07375C] transition-colors"
          >
            <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-semibold">WhatsApp Directo</span>
              <span className="text-[11px] text-[#00A3E0] font-medium">+57 300 7128788</span>
            </div>
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAF7F2] text-[#07375C] transition-colors"
          >
            <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
              <Instagram className="w-4 h-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-semibold">Instagram DM</span>
              <span className="text-[11px] text-[#2B4C65] font-medium">@tsvcontadorespublicos</span>
            </div>
          </a>
        </div>
      )}

      <div className="flex items-center gap-2">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por Instagram a TSV Contadores Públicos"
          title="Escribir por Instagram (@tsvcontadorespublicos)"
          className="w-11 h-11 rounded-full bg-white hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] text-[#07375C] hover:text-white border border-[#07375C]/15 shadow-lg flex items-center justify-center transition-all duration-300"
        >
          <Instagram className="w-5 h-5" />
        </a>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp a TSV Contadores Públicos al +57 300 7128788"
          className="group inline-flex items-center gap-3 bg-white hover:bg-[#07375C] text-[#07375C] hover:text-white pl-4 pr-2.5 py-2 rounded-full shadow-xl border border-[#07375C]/15 transition-all duration-300 animate-float-slow"
        >
          <div className="flex flex-col text-right pr-0.5">
            <span
              className={`font-display text-xs font-medium tracking-wide transition-opacity duration-300 ${
                fade ? "opacity-100" : "opacity-0"
              }`}
            >
              {dynamicPrompts[index]}
            </span>
            <span className="text-[10px] font-semibold text-[#00A3E0] group-hover:text-[#7DD3FC] leading-tight">
              WhatsApp • +57 300 7128788
            </span>
          </div>

          <span className="relative w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md shrink-0">
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
            <svg
              className="w-5 h-5 fill-current relative z-10"
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.674h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.752-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.388h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.904 1.024 1.042-3.806-.252-.402a10.587 10.587 0 0 1-1.624-5.692c0-5.864 4.772-10.636 10.64-10.636 2.84 0 5.51 1.108 7.518 3.118a10.568 10.568 0 0 1 3.114 7.522c0 5.866-4.772 10.636-10.632 10.636zm5.834-7.966c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.824 1.04-1.01 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.212 0-.558.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.212 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.766.244 1.462.21 2.012.128.614-.092 1.892-.774 2.158-1.52.266-.746.266-1.386.186-1.52-.08-.132-.292-.212-.612-.372z" />
            </svg>
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpenMenu((prev) => !prev)}
          aria-label="Más opciones de contacto rápido"
          title="Canales de contacto"
          className="hidden sm:flex w-8 h-8 rounded-full bg-[#07375C] text-white text-xs font-bold items-center justify-center shadow-md hover:bg-[#00A3E0] transition-colors"
        >
          {openMenu ? "×" : "+"}
        </button>
      </div>
    </div>
  );
}
