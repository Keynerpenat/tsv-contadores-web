import React from "react";
import { MessageCircle } from "lucide-react";

export const WhatsAppFloat: React.FC = () => {
  const whatsappUrl =
    "https://wa.me/573007128788?text=" +
    encodeURIComponent(
      "Hola equipo TSV — Thomas Santoya Contadores Públicos, deseo agendar una consultoría corporativa."
    );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a TSV Contadores por WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 rounded-full bg-tsv-purple border border-tsv-gold/60 pl-4 pr-3 py-3 text-white shadow-luxury-dark hover:bg-tsv-amethyst transition-all duration-300"
    >
      <span className="hidden sm:inline-block text-xs font-semibold tracking-wide text-slate-100 group-hover:text-tsv-gold transition-colors">
        Línea Directa
      </span>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white shadow-inner">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30" />
        <MessageCircle className="w-5 h-5 relative z-10" />
      </span>
    </a>
  );
};
