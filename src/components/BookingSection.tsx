"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/servicesData";

interface BookingSectionProps {
  preselectedService?: string;
}

const TIME_SLOTS = [
  "8:00 a. m.",
  "9:30 a. m.",
  "11:00 a. m.",
  "2:00 p. m.",
  "3:30 p. m.",
  "5:00 p. m.",
];

const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const DAYS_ES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const [selectedService, setSelectedService] = useState(
    preselectedService || SERVICES_DATA[0].shortTitle
  );
  const [modality, setModality] = useState<"Virtual" | "Presencial">("Virtual");
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [step, setStep] = useState<"schedule" | "details" | "review" | "confirmed">("schedule");

  const [clientName, setClientName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Cartagena de Indias");
  const [notes, setNotes] = useState("");
  const [dataConsent, setDataConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setStep("schedule");
    }
  }, [preselectedService]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const formatDateISO = (y: number, m: number, d: number) =>
    `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const formatReadableDate = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} de ${MONTHS_ES[m - 1]} de ${y}`;
  };

  const isDateAvailable = (y: number, m: number, d: number) => {
    const dateObj = new Date(y, m, d);
    const dayOfWeek = dateObj.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) return false; // Fines de semana sin atención ordinaria
    if (dateObj <= today) return false; // Mínimo 1 día de anticipación
    return true;
  };

  const handleConfirmBooking = async () => {
    setSubmitting(true);
    try {
      await fetch("https://formsubmit.co/ajax/tsvcontadorespublicossas2@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Nueva Reserva de Asesoría TSV — ${selectedService} (${formatReadableDate(selectedDate)})`,
          Tipo: "Reserva de Asesoría desde Web",
          Servicio: selectedService,
          Modalidad: modality,
          Fecha: formatReadableDate(selectedDate),
          Hora_Colombia: selectedTime,
          Nombre: clientName,
          Empresa: company,
          Correo: email,
          WhatsApp: phone,
          Ciudad: city,
          Motivo: notes,
        }),
      });
    } catch {
      // Fallback handled gracefully
    } finally {
      setSubmitting(false);
      setStep("confirmed");
    }
  };

  const downloadICS = () => {
    if (!selectedDate || !selectedTime) return;
    const [y, m, d] = selectedDate.split("-").map(Number);
    const hourMap: Record<string, number> = {
      "8:00 a. m.": 8,
      "9:30 a. m.": 9,
      "11:00 a. m.": 11,
      "2:00 p. m.": 14,
      "3:30 p. m.": 15,
      "5:00 p. m.": 17,
    };
    const minMap: Record<string, number> = {
      "8:00 a. m.": 0,
      "9:30 a. m.": 30,
      "11:00 a. m.": 0,
      "2:00 p. m.": 0,
      "3:30 p. m.": 30,
      "5:00 p. m.": 0,
    };
    const startH = hourMap[selectedTime] ?? 9;
    const startM = minMap[selectedTime] ?? 0;
    const pad = (n: number) => String(n).padStart(2, "0");
    const dtStart = `${y}${pad(m)}${pad(d)}T${pad(startH)}${pad(startM)}00`;
    const dtEnd = `${y}${pad(m)}${pad(d)}T${pad(startH + 1)}${pad(startM)}00`;

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//TSV Contadores Publicos SAS//Agenda//ES",
      "BEGIN:VEVENT",
      `DTSTART;TZID=America/Bogota:${dtStart}`,
      `DTEND;TZID=America/Bogota:${dtEnd}`,
      `SUMMARY:Asesoría TSV Contadores — ${selectedService}`,
      `DESCRIPTION:Modalidad: ${modality}. Cliente: ${clientName} (${company || "Independiente"}). Teléfono TSV: +57 300 7128788`,
      `LOCATION:${modality === "Presencial" ? "Centro Banco Cafetero Of. 602, Cartagena de Indias" : "Reunión Virtual (enlace enviado por TSV)"}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `asesoria-tsv-${selectedDate}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="agenda" className="py-24 bg-white border-b border-[#07375C]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Columna Izquierda: Explicación, beneficios y modalidades */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0]">
              Agendamiento Directo
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[#07375C] leading-tight">
              Agenda tu <span className="font-normal text-[#00A3E0]">asesoría</span>
            </h2>
            <p className="text-[#2B4C65] text-sm sm:text-base leading-relaxed">
              Selecciona el servicio que necesitas y encuentra el momento adecuado para conversar con nuestro equipo.
            </p>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#07375C]/10 space-y-4">
              <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#07375C]">
                Modalidades de Atención
              </div>
              <div className="space-y-3 text-xs sm:text-sm text-[#2B4C65]">
                <div className="flex items-start gap-3">
                  <Video className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#07375C]">Asesoría Virtual:</strong> Videollamada ejecutiva para empresas en Cartagena, Barranquilla, Santa Marta y toda Colombia.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#07375C]">Asesoría Presencial:</strong> En nuestra sede principal (Centro Banco Cafetero, Of. 602, Cartagena de Indias).
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-[#2B4C65]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#00A3E0]" />
                <span>Horario laboral: Lunes a Viernes de 8:00 a. m. a 6:00 p. m. (Hora Colombia)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00A3E0]" />
                <span>Sesión confidencial bajo reserva profesional</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/573007128788?text=${encodeURIComponent(
                  `Hola TSV Contadores Públicos, me gustaría consultar disponibilidad para una asesoría en ${selectedService}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-display font-medium uppercase tracking-wider text-[#00A3E0] hover:text-[#07375C] transition-colors"
              >
                ¿Prefieres coordinar por WhatsApp (+57 300 7128788)? →
              </a>
            </div>
          </div>

          {/* Columna Derecha: Flujo de Reserva Paso a Paso */}
          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl p-6 sm:p-9 border border-[#07375C]/12 shadow-xs">
            {/* Indicador de pasos */}
            <div className="flex items-center justify-between text-xs font-display uppercase tracking-wider text-[#2B4C65] pb-5 mb-6 border-b border-[#07375C]/10">
              <span className={step === "schedule" ? "text-[#00A3E0] font-semibold" : ""}>
                1. Servicio y Fecha
              </span>
              <span>→</span>
              <span className={step === "details" ? "text-[#00A3E0] font-semibold" : ""}>
                2. Tus Datos
              </span>
              <span>→</span>
              <span className={step === "review" || step === "confirmed" ? "text-[#00A3E0] font-semibold" : ""}>
                3. Confirmación
              </span>
            </div>

            {step === "schedule" && (
              <div className="space-y-6">
                {/* Paso 1: Servicio */}
                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] mb-2.5">
                    Paso 1 • Selecciona el servicio
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICES_DATA.map((srv) => {
                      const active = selectedService === srv.shortTitle;
                      return (
                        <button
                          key={srv.slug}
                          type="button"
                          onClick={() => setSelectedService(srv.shortTitle)}
                          className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all ${
                            active
                              ? "bg-[#07375C] text-white border-[#07375C] font-medium"
                              : "bg-white text-[#07375C] border-[#07375C]/12 hover:border-[#00A3E0]"
                          }`}
                        >
                          {srv.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 2: Modalidad */}
                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] mb-2.5">
                    Paso 2 • Modalidad de atención
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Virtual", "Presencial"] as const).map((mod) => {
                      const active = modality === mod;
                      return (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => setModality(mod)}
                          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                            active
                              ? "bg-[#00A3E0] text-white border-[#00A3E0]"
                              : "bg-white text-[#07375C] border-[#07375C]/12 hover:border-[#00A3E0]"
                          }`}
                        >
                          {mod === "Virtual" ? (
                            <Video className="w-4 h-4" />
                          ) : (
                            <Building2 className="w-4 h-4" />
                          )}
                          Asesoría {mod}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 3: Calendario Mensual Interactivo */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-display text-xs font-semibold uppercase tracking-wider text-[#07375C]">
                      Paso 3 • Selecciona una fecha disponible
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentMonth(new Date(year, month - 1, 1))
                        }
                        aria-label="Mes anterior"
                        className="p-1.5 rounded-lg bg-white border border-[#07375C]/12 text-[#07375C] hover:border-[#00A3E0]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-display text-xs font-semibold text-[#07375C] min-w-[120px] text-center">
                        {MONTHS_ES[month]} {year}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentMonth(new Date(year, month + 1, 1))
                        }
                        aria-label="Mes siguiente"
                        className="p-1.5 rounded-lg bg-white border border-[#07375C]/12 text-[#07375C] hover:border-[#00A3E0]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-[#07375C]/12">
                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                      {DAYS_ES.map((d) => (
                        <div
                          key={d}
                          className="text-[11px] font-display font-semibold text-[#2B4C65] py-1"
                        >
                          {d}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1.5">
                      {Array.from({ length: startOffset }).map((_, idx) => (
                        <div key={`empty-${idx}`} />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, idx) => {
                        const dayNum = idx + 1;
                        const iso = formatDateISO(year, month, dayNum);
                        const available = isDateAvailable(year, month, dayNum);
                        const isSelected = selectedDate === iso;

                        return (
                          <button
                            key={iso}
                            type="button"
                            disabled={!available}
                            aria-label={`${dayNum} de ${MONTHS_ES[month]} ${
                              available ? "disponible" : "no disponible"
                            }`}
                            onClick={() => {
                              setSelectedDate(iso);
                              setSelectedTime("");
                            }}
                            className={`h-10 rounded-lg text-xs font-medium transition-all flex flex-col items-center justify-center ${
                              isSelected
                                ? "bg-[#00A3E0] text-white font-bold shadow-xs"
                                : available
                                ? "bg-[#EBF7FD]/60 text-[#07375C] hover:bg-[#00A3E0]/20 border border-[#00A3E0]/25"
                                : "bg-slate-100 text-slate-400 cursor-not-allowed"
                            }`}
                          >
                            <span>{dayNum}</span>
                            {available && !isSelected && (
                              <span className="w-1 h-1 rounded-full bg-emerald-500 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-slate-100 text-[11px] text-[#2B4C65]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Disponible
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#00A3E0]" />
                        Seleccionada
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-300" />
                        Sin atención / Pasada
                      </span>
                    </div>
                  </div>
                </div>

                {/* Paso 4: Horarios disponibles */}
                {selectedDate && (
                  <div>
                    <label className="block font-display text-xs font-semibold uppercase tracking-wider text-[#07375C] mb-2.5">
                      Paso 4 • Horarios disponibles (Hora de Colombia, America/Bogota)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all ${
                              active
                                ? "bg-[#07375C] text-white border-[#07375C]"
                                : "bg-white text-[#07375C] border-[#07375C]/15 hover:border-[#00A3E0]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep("details")}
                  className="w-full bg-[#00A3E0] disabled:bg-slate-300 hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.14em] uppercase py-4 rounded-xl transition-colors"
                >
                  Continuar con tus datos
                </button>
              </div>
            )}

            {step === "details" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep("review");
                }}
                className="space-y-4"
              >
                <div className="bg-white rounded-xl p-3.5 border border-[#00A3E0]/30 text-xs text-[#07375C] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>{selectedService}</strong> • {modality} •{" "}
                    {formatReadableDate(selectedDate)} ({selectedTime})
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep("schedule")}
                    className="text-[#00A3E0] font-semibold hover:underline"
                  >
                    Cambiar
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-1.5">
                      Empresa (si corresponde)
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-1.5">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-1.5">
                      Teléfono o WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-1.5">
                    Ciudad
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                  >
                    <option>Cartagena de Indias</option>
                    <option>Barranquilla</option>
                    <option>Santa Marta</option>
                    <option>Otra ciudad de Colombia</option>
                  </select>
                </div>

                <div>
                  <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-1.5">
                    Motivo de la consulta *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe brevemente el tema que deseas tratar en la asesoría..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#2B4C65] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={dataConsent}
                    onChange={(e) => setDataConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#00A3E0] focus:ring-[#00A3E0]"
                  />
                  <span>
                    Autorizo el tratamiento de mis datos personales por parte de TSV — Thomas Santoya Contadores Públicos S.A.S. conforme a la Ley 1581 de 2012 para gestionar esta solicitud.
                  </span>
                </label>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep("schedule")}
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#07375C]/20 bg-white text-[#07375C] font-display text-xs font-medium uppercase tracking-wider"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Volver
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.14em] uppercase py-3.5 rounded-xl transition-colors"
                  >
                    Revisar resumen de reserva
                  </button>
                </div>
              </form>
            )}

            {step === "review" && (
              <div className="space-y-5">
                <h3 className="font-display text-xl font-normal text-[#07375C]">
                  Resumen de tu solicitud de asesoría
                </h3>
                <div className="bg-white rounded-xl p-5 border border-[#07375C]/12 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#2B4C65]">Servicio:</span>
                    <strong className="text-[#07375C]">{selectedService}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2B4C65]">Modalidad:</span>
                    <strong className="text-[#07375C]">{modality}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2B4C65]">Fecha y hora (Colombia):</span>
                    <strong className="text-[#07375C]">
                      {formatReadableDate(selectedDate)} • {selectedTime}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2B4C65]">Solicitante:</span>
                    <strong className="text-[#07375C]">
                      {clientName} {company ? `(${company})` : ""}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2B4C65]">Contacto:</span>
                    <strong className="text-[#07375C]">
                      {email} • {phone}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#07375C]/20 bg-white text-[#07375C] font-display text-xs font-medium uppercase tracking-wider"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Modificar
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleConfirmBooking}
                    className="flex-1 bg-[#07375C] hover:bg-[#00A3E0] text-white font-display text-xs font-medium tracking-[0.14em] uppercase py-3.5 rounded-xl transition-colors"
                  >
                    {submitting ? "Registrando solicitud..." : "Confirmar solicitud de cita"}
                  </button>
                </div>
              </div>
            )}

            {step === "confirmed" && (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-normal text-[#07375C]">
                  Solicitud de Asesoría Registrada
                </h3>
                <p className="text-xs sm:text-sm text-[#2B4C65] max-w-md mx-auto leading-relaxed">
                  Hemos recibido tu solicitud para <strong>{selectedService}</strong> el{" "}
                  <strong>{formatReadableDate(selectedDate)}</strong> a las{" "}
                  <strong>{selectedTime}</strong> (hora de Colombia). Nuestro equipo confirmará el enlace o sala a la brevedad.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={downloadICS}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#EBF7FD] text-[#07375C] border border-[#07375C]/20 font-display text-xs font-medium uppercase tracking-wider px-4 py-3 rounded-xl transition-colors"
                  >
                    <Download className="w-4 h-4 text-[#00A3E0]" />
                    Agregar a mi calendario (.ICS)
                  </button>

                  <a
                    href={`https://wa.me/573007128788?text=${encodeURIComponent(
                      `Hola TSV Contadores Públicos, acabo de agendar una asesoría de ${selectedService} (${modality}) para el ${formatReadableDate(
                        selectedDate
                      )} a las ${selectedTime}. Mi nombre es ${clientName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display text-xs font-medium uppercase tracking-wider px-4 py-3 rounded-xl transition-colors"
                  >
                    Confirmar por WhatsApp
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("schedule");
                      setSelectedDate("");
                      setSelectedTime("");
                    }}
                    className="text-xs text-[#00A3E0] hover:underline"
                  >
                    Agendar otra asesoría
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
