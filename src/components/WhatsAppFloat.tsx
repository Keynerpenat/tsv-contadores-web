"use client";

import React, { useState } from "react";
import { X, Instagram, Clock, ArrowUpRight } from "lucide-react";

const WHATSAPP_NUMBER = "573007128788";
const DEFAULT_MSG =
  "Hola, estoy interesado en conocer los servicios de TSV Contadores Públicos. Me gustaría recibir información sobre una asesoría.";
const INSTAGRAM_URL = "https://www.instagram.com/tsvcontadorespublicos/";

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MSG)}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-[#07375C]/15 overflow-hidden text-[#07375C]">
          <div className="bg-[#07375C] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-white rounded-lg p-1 shrink-0">
                <img
                  src="/isotipo-tsv.png"
                  alt="TSV"
                  className="w-6 h-6 object-contain"
                />
              </div>
              <div>
                <div className="font-display text-xs font-semibold tracking-wide">
                  TSV Contadores Públicos
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#7DD3FC]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                  Atención ejecutiva directa
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar panel de contacto"
              className="text-white/75 hover:text-white p-1 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3.5 bg-[#FAF7F2]">
            <div className="bg-white rounded-xl p-3 border border-[#07375C]/10 text-xs text-[#2B4C65] leading-relaxed">
              Bienvenido a <strong className="text-[#07375C]">TSV Contadores Públicos S.A.S.</strong> Escríbenos directamente para resolver tus inquietudes contables, tributarias o agendar una asesoría.
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#2B4C65] px-1">
              <Clock className="w-3.5 h-3.5 text-[#00A3E0] shrink-0" />
              <span>Lun – Vie: 8:00 a. m. – 6:00 p. m. (Hora Colombia)</span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display text-xs font-semibold tracking-wider uppercase py-3 px-4 rounded-xl shadow-sm transition-colors"
            >
              Iniciar chat en WhatsApp
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EBF7FD] text-[#07375C] border border-[#07375C]/15 font-display text-[11px] font-medium tracking-wider uppercase py-2.5 px-4 rounded-xl transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#00A3E0]" />
              También en @tsvcontadorespublicos
            </a>
          </div>
        </div>
      )}

      <div className="group relative flex items-center">
        {!isOpen && (
          <span className="pointer-events-none hidden md:inline-block mr-3 px-3.5 py-2 rounded-xl bg-white text-[#07375C] border border-[#07375C]/12 shadow-md font-display text-xs font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
            ¿Necesitas asesoría? Escríbenos
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Abrir chat de WhatsApp de TSV Contadores Públicos"
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <svg
              className="w-7 h-7 fill-current"
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.674h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.752-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.388h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.904 1.024 1.042-3.806-.252-.402a10.587 10.587 0 0 1-1.624-5.692c0-5.864 4.772-10.636 10.64-10.636 2.84 0 5.51 1.108 7.518 3.118a10.568 10.568 0 0 1 3.114 7.522c0 5.866-4.772 10.636-10.632 10.636zm5.834-7.966c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.824 1.04-1.01 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.212 0-.558.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.212 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.766.244 1.462.21 2.012.128.614-.092 1.892-.774 2.158-1.52.266-.746.266-1.386.186-1.52-.08-.132-.292-.212-.612-.372z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
