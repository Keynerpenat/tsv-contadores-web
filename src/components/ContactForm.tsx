"use client";

import React, { useState, useEffect } from "react";
import { submitInquiry } from "./submitInquiry";
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Clock,
  ExternalLink,
} from "lucide-react";

interface ContactFormProps {
  prefilledMessage?: string;
}

export function ContactForm({ prefilledMessage = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Cartagena de Indias");
  const [service, setService] = useState("Revisoría Fiscal y Auditoría");
  const [message, setMessage] = useState(prefilledMessage);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !consent) return;
    setStatus("sending");
    try {
      await submitInquiry({
        _subject: `Nueva Consulta Ejecutiva TSV — ${company || name}`,
        Nombre: name.trim(), Empresa: company.trim(), Correo: email.trim(),
        Telefono: phone.trim(), Ciudad: city, Servicio: service, Mensaje: message.trim(),
        Autorizacion: "Sí",
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-24 bg-[#EBF7FD] border-t border-[#07375C]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0]">
              Atención Ejecutiva Directa
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[#07375C] leading-tight">
              Agende una <span className="font-normal">consultoría confidencial</span> con nuestra firma.
            </h2>
            <p className="text-[#2B4C65] text-sm sm:text-base leading-relaxed">
              Analizamos la situación contable, tributaria y financiera de su organización en Cartagena, Barranquilla o Santa Marta con absoluta reserva profesional.
            </p>

            <div className="bg-white rounded-2xl p-7 border border-[#07375C]/10 space-y-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-xs font-medium uppercase tracking-wider text-[#07375C]">
                    Sede Principal Cartagena
                  </div>
                  <div className="text-sm text-[#2B4C65] mt-0.5">
                    Centro Banco Cafetero, Oficina 602 • Cartagena de Indias, Colombia
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Centro+Banco+Cafetero+Cartagena+de+Indias"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#00A3E0] hover:underline mt-1"
                  >
                    Cómo llegar en Google Maps
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-xs font-medium uppercase tracking-wider text-[#07375C]">
                    WhatsApp Ejecutivo Directo
                  </div>
                  <a
                    href="https://wa.me/573007128788?text=Hola%20TSV%20Contadores%20P%C3%BAblicos,%20me%20gustar%C3%ADa%20recibir%20asesor%C3%ADa."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#00A3E0] hover:underline mt-0.5 inline-block"
                  >
                    +57 300 7128788
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-xs font-medium uppercase tracking-wider text-[#07375C]">
                    Instagram Oficial
                  </div>
                  <a
                    href="https://www.instagram.com/tsvcontadorespublicos/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#00A3E0] hover:underline mt-0.5 inline-block"
                  >
                    @tsvcontadorespublicos
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EBF7FD] text-[#00A3E0] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-xs font-medium uppercase tracking-wider text-[#07375C]">
                    Correo Institucional
                  </div>
                  <div className="text-sm text-[#2B4C65] mt-0.5 break-all">
                    tsvcontadorespublicossas2@gmail.com
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-[#F2F6FA] text-[#07375C] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs text-[#2B4C65] space-y-1">
                  <div className="font-display font-medium uppercase tracking-wider text-[#07375C]">
                    Horarios de Atención (Colombia)
                  </div>
                  <div>Lunes a Viernes: 8:00 a. m. – 6:00 p. m.</div>
                  <div>Cobertura regional: Cartagena, Barranquilla y Santa Marta</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl p-7 sm:p-10 border border-[#07375C]/10 shadow-xs">
            {status === "sent" ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-normal text-[#07375C]">
                  Solicitud Enviada Correctamente
                </h3>
                <p className="text-[#2B4C65] text-sm max-w-md mx-auto">
                  Un socio de <strong>TSV — Thomas Santoya Contadores Públicos S.A.S.</strong> revisará su requerimiento y se pondrá en contacto a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="font-display text-xs font-medium uppercase tracking-widest text-[#00A3E0] hover:underline pt-2"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                      Empresa / Razón Social
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Nombre de su compañía"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                      Correo Corporativo *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="gerencia@empresa.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+57 300 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                      Ciudad de Operación
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] bg-white focus:outline-none focus:border-[#00A3E0]"
                    >
                      <option>Cartagena de Indias</option>
                      <option>Barranquilla</option>
                      <option>Santa Marta</option>
                      <option>Otra ciudad de Colombia</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                      Área de Interés
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] bg-white focus:outline-none focus:border-[#00A3E0]"
                    >
                      <option>Revisoría Fiscal y Auditoría</option>
                      <option>Asesoría Contable y NIIF</option>
                      <option>Planeación Tributaria DIAN</option>
                      <option>Consultoría Financiera y UGPP</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-display text-xs font-medium uppercase tracking-wider text-[#07375C] mb-2">
                    Detalles de su Requerimiento
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntenos brevemente sobre su empresa y el acompañamiento que necesita..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#2B4C65] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#00A3E0] focus:ring-[#00A3E0]"
                  />
                  <span>
                    Autorizo a TSV a utilizar mis datos para responder esta consulta mediante FormSubmit y el correo de contacto. No incluyas información financiera sensible.
                  </span>
                </label>

                {status === "error" && (
                  <p role="alert" className="text-xs text-red-800 bg-red-50 p-3 rounded-xl">
                    No pudimos confirmar el envío. Tus datos se conservan; vuelve a intentar o <a className="underline" href="https://wa.me/573007128788" target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a>.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.16em] uppercase py-4 rounded-xl transition-all shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  {status === "sending" ? "Enviando solicitud..." : "Solicitar Diagnóstico Confidencial"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
