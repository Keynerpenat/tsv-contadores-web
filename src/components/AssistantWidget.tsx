"use client";

import React, { useState } from "react";
import { MessageSquare, X, Send, Calendar, Sparkles } from "lucide-react";

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "¿Qué servicios contables y tributarios ofrecen?",
  "¿Atienden fuera de Cartagena?",
  "¿Cómo agendo una cita y recibo confirmación?",
  "¿Qué necesito para Revisoría Fiscal o NIIF?",
];

function generateAssistantReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("cita") || q.includes("agendar") || q.includes("whatsapp") || q.includes("correo")) {
    return "Puedes agendar en la sección #agenda eligiendo servicio, modalidad (Virtual o Presencial en Cartagena), fecha y hora. Al confirmar se registra al correo de TSV y te habilita un botón directo para enviar/confirmar por WhatsApp (+57 301 3546932).";
  }
  if (q.includes("cartagena") || q.includes("barranquilla") || q.includes("santa marta") || q.includes("fuera") || q.includes("cobertura")) {
    return "Nuestra sede principal está en Cartagena de Indias (Centro Banco Cafetero, Of. 602), con cobertura activa en Barranquilla, Santa Marta y asesoría contable, tributaria y financiera virtual en toda Colombia.";
  }
  if (q.includes("revisor") || q.includes("niif") || q.includes("dian") || q.includes("exogena") || q.includes("exógena")) {
    return "Acompañamos procesos de Revisoría Fiscal, adopción/mantenimiento NIIF, planeación y declaraciones tributarias ante la DIAN, información exógena, nómina electrónica y diagnóstico de salud fiscal.";
  }
  return "En TSV — Thomas Santoya Contadores Públicos S.A.S. brindamos Contabilidad y NIIF, Planeación Tributaria DIAN, Revisoría Fiscal, Auditoría y Consultoría Financiera. Si deseas, puedes hacer el Test Fiscal o agendar una sesión directa.";
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hola, soy el asistente virtual de TSV Contadores Públicos S.A.S. ¿En qué tema contable, tributario o de agendamiento te puedo orientar hoy?",
    },
  ]);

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
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3">
      {open && (
        <div className="w-[330px] sm:w-[370px] max-w-[calc(100vw-2.5rem)] rounded-2xl bg-white border border-[#07375C]/15 shadow-[0_24px_60px_-15px_rgba(7,55,92,0.35)] overflow-hidden flex flex-col">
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
                  Orientación rápida • Respuesta inmediata
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 max-h-72 overflow-y-auto space-y-3 bg-[#F8FBFE] text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3.5 py-2.5 leading-relaxed ${
                  m.sender === "user"
                    ? "bg-[#00A3E0] text-white ml-7 font-medium"
                    : "bg-white text-[#07375C] border border-[#07375C]/10 mr-5 shadow-2xs"
                }`}
              >
                {m.text}
              </div>
            ))}

            <div className="pt-1 flex flex-wrap gap-1.5">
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
            </div>
          </div>

          <div className="px-3.5 py-2 bg-[#F2F6FA] border-t border-[#07375C]/10 flex items-center justify-between gap-2 text-[11px]">
            <a
              href="/#agenda"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 font-display font-semibold uppercase text-[#07375C] hover:text-[#00A3E0]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#00A3E0]" />
              Agendar cita
            </a>
            <a
              href="https://wa.me/573013546932"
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
              placeholder="Escribe tu consulta..."
              className="flex-1 text-xs px-3 py-2 rounded-xl bg-[#F8FBFE] border border-slate-200 text-[#07375C] focus:outline-none focus:border-[#00A3E0]"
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

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 bg-[#07375C] hover:bg-[#00A3E0] text-white font-display text-xs font-semibold uppercase tracking-wider px-4 py-3.5 rounded-full shadow-[0_14px_30px_-8px_rgba(7,55,92,0.55)] border border-[#38BDF8]/30 transition-all"
      >
        <MessageSquare className="w-4 h-4 text-[#38BDF8]" />
        <span className="hidden sm:inline">{open ? "Cerrar Chat" : "Asistente TSV"}</span>
        <span className="sm:hidden">{open ? "Cerrar" : "Asistente"}</span>
      </button>
    </div>
  );
}
