import { Mail, Phone, Instagram, MapPin } from "lucide-react";

export function TopInfoBar() {
  return (
    <div className="bg-[#07375C] text-white text-xs">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2 flex items-center justify-between gap-4">
        <span className="flex items-center gap-2 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
          <span className="truncate">Cartagena · Barranquilla · Santa Marta</span>
        </span>
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <a href="mailto:tsvcontadorespublicossas2@gmail.com" className="hidden xl:flex items-center gap-2 hover:text-[#38BDF8]" aria-label="Correo de contacto"><Mail className="w-3.5 h-3.5" /> <span>Escríbenos</span></a>
          <a href="https://wa.me/573013546932" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#38BDF8]" aria-label="WhatsApp de TSV"><Phone className="w-3.5 h-3.5" /><span className="hidden md:inline">+57 301 354 6932</span></a>
          <a href="https://www.instagram.com/tsvcontadorespublicos/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#38BDF8]" aria-label="Instagram de TSV"><Instagram className="w-3.5 h-3.5" /><span className="hidden sm:inline">@tsvcontadorespublicos</span></a>
        </div>
      </div>
    </div>
  );
}
