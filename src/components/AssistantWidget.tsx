"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Calendar, Sparkles, Instagram, Phone, ChevronUp } from "lucide-react";

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "¿Qué servicios contables y tributarios ofrecen?",
  "¿Atienden en Cartagena, Barranquilla y Santa Marta?",
  "¿Cómo agendo una cita y recibo confirmación?",
  "¿Qué necesito para Revisoría Fiscal o NIIF?",
];

const WHATSAPP_URL =
  "https://wa.me/573013546932?text=" +
  encodeURIComponent(
    "Hola, estoy interesado en conocer los servicios de TSV Contadores Públicos. Me gustaría recibir información sobre una asesoría."
  );
const INSTAGRAM_URL = "https://www.instagram.com/tsvcontadorespublicos/";

function generateAssistantReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("cita") || q.includes("agendar") || q.includes("whatsapp") || q.includes("correo")) {
    return "Puedes agendar en la sección de Agenda eligiendo servicio, modalidad (Virtual o Presencial en Cartagena), fecha y hora. Envía una solicitud y el equipo confirmará la disponibilidad. También puedes compartir el resumen por WhatsApp.";
  }
  if (q.includes("cartagena") || q.includes("barranquilla") || q.includes("santa marta") || q.includes("fuera") || q.includes("cobertura")) {
    return "Nuestra sede principal está en Cartagena de Indias (Centro Banco Cafetero, Of. 602), con cobertura activa en Barranquilla, Santa Marta y asesoría contable, tributaria y financiera virtual en toda Colombia.";
  }
  if (q.includes("revisor") || q.includes("niif") || q.includes("dian") || q.includes("exogena") || q.includes("exógena")) {
    return "Acompañamos procesos de Revisoría Fiscal, adopción/mantenimiento NIIF, planeación y declaraciones tributarias ante la DIAN, información exógena, nómina electrónica y diagnóstico de salud fiscal.";
  }
  return "En TSV — Thomas Santoya Contadores Públicos S.A.S. brindamos Contabilidad y NIIF, Planeación Tributaria DIAN, Revisoría Fiscal, Auditoría y Consultoría Financiera. Puedes realizar el Test Fiscal o agendar una cita en la Agenda.";
}

export function AssistantWidget() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hola, soy el asistente virtual de TSV Contadores Públicos S.A.S. ¿En qué tema contable, tributario o de agendamiento te puedo orientar hoy?",
    },
  ]);

  const messageEnd = useRef<HTMLDivElement>(null);
  useEffect(() => { messageEnd.current?.scrollIntoView({block:"nearest",behavior:"auto"}); }, [messages,chatOpen]);
  useEffect(() => { const close = (e: KeyboardEvent) => {if(e.key==="Escape"){setChatOpen(false);setMenuOpen(false);}}; window.addEventListener("keydown",close);return ()=>window.removeEventListener("keydown",close); },[]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const reply = generateAssistantReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      { sender: "bot", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {chatOpen && (
        <div className="w-[min(370px,calc(100vw-32px))] max-h-[calc(100dvh-100px)] tsv-pop rounded-2xl bg-white border border-[#07375C]/15 shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-[#07375C] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#00A3E0]/20 border border-[#38BDF8]/40 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <div>
                <div className="font-display text-xs font-semibold tracking-wider uppercase">
                  Asistente TSV Contable
                </div>
                <div className="text-[11px] text-sky-200/85">
                  Orientación automática · No asesoría profesional
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Cerrar asistente"
              className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div role="log" aria-live="polite" className="p-3.5 min-h-0 flex-1 max-h-72 overflow-y-auto space-y-3 bg-[#F8FBFE] text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3.5 py-2.5 leading-relaxed ${
                  m.sender === "user"
                    ? "bg-[#00A3E0] text-white ml-7 font-medium"
                    : "bg-white text-[#07375C] border border-[#07375C]/10 mr-5"
                }`}
              >
                {m.text}
              </div>
            ))}

            {messages.length === 1 && <div className="pt-1 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => sendMessage(qp)}
                  className="text-left text-[11px] bg-white hover:bg-[#00A3E0]/10 text-[#07375C] border border-[#07375C]/15 rounded-lg px-2.5 py-1.5 transition-colors"
                >
                  {qp}
                </button>
              ))}
            </div>}
            <div ref={messageEnd} />
          </div>

          <div className="px-3.5 py-2 bg-[#F2F6FA] border-t border-[#07375C]/10 flex items-center justify-between gap-2 text-[11px]">
            <a
              href="/agenda"
              onClick={() => setChatOpen(false)}
              className="inline-flex items-center gap-1 font-display font-semibold uppercase text-[#07375C] hover:text-[#00A3E0]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#00A3E0]" />
              Agendar cita
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-semibold uppercase text-emerald-700 hover:underline"
            >
              WhatsApp Directo →
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-white border-t border-[#07375C]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Escribe tu consulta" maxLength={500} placeholder="Escribe tu consulta..."
              className="flex-1 text-xs min-w-0 px-3 py-2 rounded-xl bg-[#F8FBFE] border border-slate-200 text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
            />
            <button
              type="submit"
              aria-label="Enviar mensaje"
              className="p-2.5 rounded-xl bg-[#07375C] hover:bg-[#00A3E0] text-white transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {menuOpen && !chatOpen && (
        <div className="flex flex-col items-end gap-2.5 mb-1">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setChatOpen(true);
            }}
            className="inline-flex items-center gap-3 bg-white hover:bg-[#F8FBFE] text-[#07375C] border border-[#07375C]/15 pl-4 pr-2.5 py-2 rounded-full shadow-md transition-all"
          >
            <span className="font-display text-xs font-semibold tracking-wide">
              Asistente virtual
            </span>
            <span className="w-9 h-9 rounded-full bg-[#07375C] text-[#38BDF8] flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" />
            </span>
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-3 bg-white hover:bg-[#F8FBFE] text-[#07375C] border border-[#07375C]/15 pl-4 pr-2.5 py-2 rounded-full shadow-md transition-all"
          >
            <span className="font-display text-xs font-semibold tracking-wide">
              Hablar por WhatsApp
            </span>
            <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-3 bg-white hover:bg-[#F8FBFE] text-[#07375C] border border-[#07375C]/15 pl-4 pr-2.5 py-2 rounded-full shadow-md transition-all"
          >
            <span className="font-display text-xs font-semibold tracking-wide">
              Hablar por Instagram
            </span>
            <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
              <Instagram className="w-4 h-4" />
            </span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          if (chatOpen) {
            setChatOpen(false);
          } else {
            setMenuOpen((prev) => !prev);
          }
        }}
        aria-expanded={menuOpen || chatOpen}
        className="h-14 inline-flex items-center gap-2.5 bg-[#07375C] hover:bg-[#00A3E0] text-white font-display text-xs font-semibold uppercase tracking-wider px-5 rounded-full shadow-lg border border-[#38BDF8]/35 transition-all whitespace-nowrap"
      >
        <MessageSquare className="w-4 h-4 text-[#38BDF8]" />
        <span>{chatOpen ? "Cerrar Chat" : "Asistente TSV"}</span>
        {!chatOpen && (
          <ChevronUp
            className={`w-4 h-4 text-sky-200 transition-transform duration-200 ${
              menuOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </button>
    </div>
  );
}
