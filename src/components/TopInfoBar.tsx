"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Mail, Phone, Clock, Instagram, BriefcaseBusiness } from "lucide-react";

export function TopInfoBar() {
  const [statusLabel, setStatusLabel] = useState("Atención ejecutiva");
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    const updateColombiaStatus = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Bogota", hour: "numeric", hourCycle: "h23", weekday: "short",
        }).formatToParts(now);
        const weekday = parts.find((p) => p.type === "weekday")?.value;
        const day = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(weekday ?? "");
        const hour = Number(parts.find((p) => p.type === "hour")?.value);

        if (day >= 1 && day <= 5 && hour >= 8 && hour < 18) {
          setIsOpenNow(true);
          setStatusLabel("Estamos atendiendo • Lun–Vie 8:00 a. m. – 6:00 p. m.");
        } else {
          setIsOpenNow(false);
          setStatusLabel("Fuera de horario • Agenda digital abierta 24/7");
        }
      } catch {
        setIsOpenNow(false);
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
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link href="/trabaja-con-nosotros" className="hidden min-[1200px]:inline-flex items-center gap-1.5 whitespace-nowrap font-semibold hover:text-[#38BDF8] transition-colors">
            <BriefcaseBusiness className="w-3.5 h-3.5 text-[#38BDF8]" />
            Trabaja con nosotros
          </Link>
          <a
            href="mailto:tsvcontadorespublicossas2@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>tsvcontadorespublicossas2@gmail.com</span>
          </a>
          <a
            href="https://wa.me/573007128788"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>+57 300 7128788</span>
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
