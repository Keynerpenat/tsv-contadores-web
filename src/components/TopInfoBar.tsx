"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, Clock, Instagram } from "lucide-react";

export function TopInfoBar() {
  const [statusLabel, setStatusLabel] = useState("Atención ejecutiva • Hora Colombia");
  const [colombiaClock, setColombiaClock] = useState("");
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const updateColombiaStatus = () => {
      try {
        const now = new Date();
        const colombiaTime = new Date(
          now.toLocaleString("en-US", { timeZone: "America/Bogota" })
        );
        const day = colombiaTime.getDay(); // 0 = Sun, 6 = Sat
        const hour = colombiaTime.getHours();

        const formattedClock = now.toLocaleTimeString("es-CO", {
          timeZone: "America/Bogota",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
        setColombiaClock(formattedClock);

        if (day >= 1 && day <= 5 && hour >= 8 && hour < 18) {
          setIsOpenNow(true);
          setStatusLabel("Estamos atendiendo • Lun–Vie 8:00 a. m. – 6:00 p. m.");
        } else {
          setIsOpenNow(false);
          setStatusLabel("Fuera de horario • Agenda digital abierta 24/7");
        }
      } catch {
        setIsOpenNow(true);
        setStatusLabel("Lun–Vie 8:00 a. m. – 6:00 p. m. (Colombia)");
      }
    };

    updateColombiaStatus();
    const timer = setInterval(updateColombiaStatus, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#07375C] text-white/95 text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isOpenNow ? "bg-[#25D366]" : "bg-[#38BDF8]"
            }`}
          />
          <Clock className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
          <span className="font-medium tracking-wide truncate">
            {statusLabel}
            {colombiaClock ? ` • ${colombiaClock} COT` : ""}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6 shrink-0">
          <a
            href="mailto:KEYNERPENATORRES@GMAIL.COM"
            className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>KEYNERPENATORRES@GMAIL.COM</span>
          </a>
          <a
            href="https://wa.me/573013546932"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>+57 301 3546932</span>
          </a>
          <a
            href="https://www.instagram.com/tsvcontadorespublicos/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram oficial de TSV Contadores Públicos"
            className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
          >
            <Instagram className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>@tsvcontadorespublicos</span>
          </a>
        </div>
      </div>
    </div>
  );
}
