"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/573007128788?text=Hola%20TSV%20Contadores%20P%C3%BAblicos,%20quisiera%20agendar%20una%20consultor%C3%ADa."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 bg-[#093E67] hover:bg-[#0096D6] text-white pl-4 pr-3 py-2.5 rounded-full shadow-lg border border-white/20 transition-all"
    >
      <span className="text-xs font-bold tracking-wide">Línea Directa</span>
      <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center">
        <MessageCircle className="w-4 h-4" />
      </span>
    </a>
  );
}
