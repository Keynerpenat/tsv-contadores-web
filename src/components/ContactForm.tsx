"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Phone,
  Mail,
  Shield,
} from "lucide-react";

// Cambiar aquí por info@tsvcontadores.com al activar dominio corporativo
const CORREO_EMPRESA = "tsvcontadorespublicossas2@gmail.com";
const CORREO_MONITOREO = "keynerpenatorres@gmail.com";

export interface PrefilledContactData {
  service?: string;
  details?: string;
  timestamp?: number;
}

interface ContactFormProps {
  prefilledData?: PrefilledContactData | null;
}

interface FormState {
  nombre: string;
  cargoEmpresa: string;
  ciudad: string;
  servicio: string;
  telefono: string;
  email: string;
  detalles: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ prefilledData }) => {
  const [formData, setFormData] = useState<FormState>({
    nombre: "",
    cargoEmpresa: "",
    ciudad: "Cartagena",
    servicio: "Asesoría Tributaria",
    telefono: "",
    email: "",
    detalles: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [highlightBanner, setHighlightBanner] = useState(false);

  useEffect(() => {
    if (prefilledData) {
      setFormData((prev) => ({
        ...prev,
        servicio: prefilledData.service || prev.servicio,
        detalles: prefilledData.details || prev.detalles,
      }));
      setHighlightBanner(true);
      const timer = setTimeout(() => setHighlightBanner(false), 4500);
      return () => clearTimeout(timer);
    }
  }, [prefilledData]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};

    if (!formData.nombre.trim() || formData.nombre.trim().length < 3) {
      newErrors.nombre = "Ingrese su nombre completo.";
    }
    if (!formData.cargoEmpresa.trim()) {
      newErrors.cargoEmpresa = "Indique su cargo y el nombre de su empresa.";
    }
    if (!formData.telefono.trim() || formData.telefono.trim().length < 7) {
      newErrors.telefono = "Ingrese un número de teléfono o WhatsApp válido.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email =
        "Ingrese un correo electrónico corporativo o personal válido.";
    }
    if (!formData.detalles.trim() || formData.detalles.trim().length < 10) {
      newErrors.detalles =
        "Describa brevemente el requerimiento o situación de su empresa.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CORREO_MONITOREO}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Nueva Solicitud Corporativa TSV — ${formData.cargoEmpresa} (${formData.ciudad})`,
            _cc: CORREO_EMPRESA,
            _template: "table",
            _captcha: "false",
            Nombre_Completo: formData.nombre,
            Cargo_y_Empresa: formData.cargoEmpresa,
            Ciudad_Operacion: formData.ciudad,
            Area_de_Practica: formData.servicio,
            Telefono_WhatsApp: formData.telefono,
            Correo_Electronico: formData.email,
            Detalle_Consulta: formData.detalles,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Error en el servicio de mensajería");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-24 sm:py-32 bg-tsv-alabaster relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-tsv-cyan mb-3">
              Consultoría Privada & Cotizaciones
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-tsv-purple tracking-[-0.02em] leading-[1.1]">
              Inicie una conversación{" "}
              <span className="italic font-normal text-tsv-amethyst">
                confidencial.
              </span>
            </h2>
            <p className="text-tsv-slate mt-5 text-base leading-relaxed">
              Nuestro equipo de socios y contadores públicos revisará su caso
              con absoluta reserva para estructurar una propuesta técnica a la
              medida de su empresa.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="p-3 rounded-xl bg-tsv-purple text-tsv-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-tsv-purple">
                    Sede Principal Cartagena
                  </h3>
                  <p className="text-xs sm:text-sm text-tsv-slate mt-1">
                    Centro, Edificio Banco Cafetero, Oficina 602.
                    <br />
                    Cobertura ejecutiva en Barranquilla y Santa Marta.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="p-3 rounded-xl bg-tsv-purple text-tsv-cyanLight shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-tsv-purple">
                    Línea Directa Gerencial
                  </h3>
                  <a
                    href="https://wa.me/573007128788"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-tsv-cyan hover:underline mt-1 inline-block"
                  >
                    +57 300 712 8788
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="p-3 rounded-xl bg-tsv-purple text-tsv-gold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-tsv-purple">
                    Correo Institucional
                  </h3>
                  <a
                    href={`mailto:${CORREO_EMPRESA}`}
                    className="text-xs sm:text-sm font-medium text-tsv-slate hover:text-tsv-purple mt-1 inline-block break-all"
                  >
                    {CORREO_EMPRESA}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-tsv-slate">
              <Shield className="w-4 h-4 text-tsv-gold shrink-0" />
              <span>
                Información protegida bajo estricto secreto profesional y Ley
                1581 de Habeas Data.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-tsv-gold/40 p-8 sm:p-11 shadow-luxury">
              {highlightBanner && (
                <div className="mb-6 rounded-xl bg-tsv-purple text-white px-4 py-3 border border-tsv-gold/50 flex items-center justify-between text-xs">
                  <span>
                    <strong className="text-tsv-gold">
                      Diagnóstico aplicado:
                    </strong>{" "}
                    Hemos precargado el servicio y alcance sugerido.
                  </span>
                </div>
              )}

              {status === "success" ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-tsv-purple text-tsv-gold mx-auto flex items-center justify-center mb-6 border border-tsv-gold/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-tsv-purple">
                    Solicitud Recibida con Éxito
                  </h3>
                  <p className="text-tsv-slate text-sm sm:text-base max-w-md mx-auto mt-3 leading-relaxed">
                    Gracias, <strong>{formData.nombre}</strong>. Hemos
                    registrado su consulta para{" "}
                    <strong>{formData.cargoEmpresa}</strong> ({formData.ciudad}
                    ). Un socio consultor de TSV se comunicará con usted a la
                    brevedad.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setFormData({
                        nombre: "",
                        cargoEmpresa: "",
                        ciudad: "Cartagena",
                        servicio: "Asesoría Tributaria",
                        telefono: "",
                        email: "",
                        detalles: "",
                      });
                    }}
                    className="mt-8 inline-flex items-center justify-center rounded-xl bg-tsv-purple px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-tsv-amethyst transition-colors"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="nombre"
                        className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                      >
                        Nombre Completo *
                      </label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Ej. Carlos Mendoza"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.nombre
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-200 focus:border-tsv-cyan focus:ring-tsv-cyan/20"
                        }`}
                      />
                      {errors.nombre && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.nombre}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cargoEmpresa"
                        className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                      >
                        Cargo / Empresa *
                      </label>
                      <input
                        id="cargoEmpresa"
                        name="cargoEmpresa"
                        type="text"
                        value={formData.cargoEmpresa}
                        onChange={handleChange}
                        placeholder="Ej. Gerente General — Grupo Caribe S.A.S."
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.cargoEmpresa
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-200 focus:border-tsv-cyan focus:ring-tsv-cyan/20"
                        }`}
                      />
                      {errors.cargoEmpresa && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.cargoEmpresa}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="ciudad"
                        className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                      >
                        Ciudad de Operación *
                      </label>
                      <select
                        id="ciudad"
                        name="ciudad"
                        value={formData.ciudad}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:border-tsv-cyan focus:outline-none focus:ring-2 focus:ring-tsv-cyan/20 transition-all"
                      >
                        <option value="Cartagena">
                          Cartagena (Sede Principal)
                        </option>
                        <option value="Barranquilla">Barranquilla</option>
                        <option value="Santa Marta">Santa Marta</option>
                        <option value="Otra">Otra ciudad de Colombia</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="servicio"
                        className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                      >
                        Área de Práctica *
                      </label>
                      <select
                        id="servicio"
                        name="servicio"
                        value={formData.servicio}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:border-tsv-cyan focus:outline-none focus:ring-2 focus:ring-tsv-cyan/20 transition-all"
                      >
                        <option value="Asesoría Contable">
                          01. Asesoría Contable
                        </option>
                        <option value="Asesoría Tributaria">
                          02. Asesoría Tributaria
                        </option>
                        <option value="Asesoría Financiera">
                          03. Asesoría Financiera
                        </option>
                        <option value="Auditoría, Revisoría Fiscal y Laboral">
                          04. Auditoría, Revisoría Fiscal y Laboral
                        </option>
                        <option value="Diagnóstico Integral Corporativo">
                          Diagnóstico Integral Corporativo
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="telefono"
                        className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        value={formData.telefono}
                        onChange={handleChange}
                        placeholder="Ej. +57 300 000 0000"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.telefono
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-200 focus:border-tsv-cyan focus:ring-tsv-cyan/20"
                        }`}
                      />
                      {errors.telefono && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.telefono}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                      >
                        Correo Electrónico *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="gerencia@suempresa.com"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? "border-red-500 focus:ring-red-200"
                            : "border-slate-200 focus:border-tsv-cyan focus:ring-tsv-cyan/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="detalles"
                      className="block text-xs font-bold uppercase tracking-wider text-tsv-purple mb-2"
                    >
                      Detalles de la Consulta *
                    </label>
                    <textarea
                      id="detalles"
                      name="detalles"
                      rows={4}
                      value={formData.detalles}
                      onChange={handleChange}
                      placeholder="Cuéntenos brevemente sobre su empresa, sector económico y el requerimiento contable, tributario o de revisoría fiscal..."
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-tsv-purple bg-tsv-alabaster/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        errors.detalles
                          ? "border-red-500 focus:ring-red-200"
                          : "border-slate-200 focus:border-tsv-cyan focus:ring-tsv-cyan/20"
                      }`}
                    />
                    {errors.detalles && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.detalles}
                      </p>
                    )}
                  </div>

                  {status === "error" && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-800 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>
                        No fue posible procesar el envío en este instante. Por
                        favor intente nuevamente o contáctenos directamente vía
                        WhatsApp al <strong>+57 300 712 8788</strong>.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-tsv-purple px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-tsv-amethyst border border-tsv-gold/50 shadow-luxury transition-all disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-tsv-gold" />
                        Transmitiendo Solicitud Segura...
                      </>
                    ) : (
                      <>
                        Solicitar Propuesta y Diagnóstico
                        <Send className="w-4 h-4 text-tsv-gold" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
