import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SERVICES_DATA } from "@/data/servicesData";
import { CheckCircle2, AlertCircle, Calendar, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = SERVICES_DATA.find((s) => s.slug === params.slug);
  if (!service) return { title: "Servicio | TSV Contadores Públicos" };
  return {
    title: `${service.title} | TSV Contadores Públicos S.A.S.`,
    description: service.desc,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = SERVICES_DATA.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const whatsappServiceUrl = `https://wa.me/573007128788?text=${encodeURIComponent(
    `Hola TSV Contadores Públicos, estoy interesado en el servicio de ${service.title}. Me gustaría recibir información.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F6FA] text-[#07375C]">
      <Navbar />

      <main className="flex-1 pt-36 pb-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
          <div>
            <Link
              href="/#servicios"
              className="inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-wider text-[#00A3E0] hover:text-[#07375C] mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a todos los servicios
            </Link>

            <div className="space-y-4">
              <span className="inline-block font-display text-xs font-medium tracking-[0.22em] uppercase text-[#00A3E0]">
                Área de Práctica • Pilar {service.code}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-light text-[#07375C] leading-tight">
                {service.title}
              </h1>
              <p className="text-[#2B4C65] text-base sm:text-lg leading-relaxed max-w-3xl">
                {service.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-6">
              <Link
                href={`/?servicio=${encodeURIComponent(service.shortTitle)}#agenda`}
                className="inline-flex items-center gap-2 bg-[#00A3E0] hover:bg-[#07375C] text-white font-display text-xs font-medium tracking-[0.14em] uppercase px-7 py-4 rounded-xl transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Agendar asesoría en este servicio
              </Link>
              <a
                href={whatsappServiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F4EFE6] text-[#07375C] border border-[#07375C]/20 font-display text-xs font-medium tracking-[0.14em] uppercase px-6 py-4 rounded-xl transition-colors"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="bg-white rounded-2xl p-7 border border-[#07375C]/10 space-y-4">
              <h2 className="font-display text-xl font-normal text-[#07375C]">
                Problemas que ayudamos a resolver
              </h2>
              <ul className="space-y-3">
                {service.problems.map((prob) => (
                  <li
                    key={prob}
                    className="flex items-start gap-2.5 text-sm text-[#2B4C65]"
                  >
                    <AlertCircle className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                    <span>{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-[#07375C]/10 space-y-4">
              <h2 className="font-display text-xl font-normal text-[#07375C]">
                Beneficios para tu organización
              </h2>
              <ul className="space-y-3">
                {service.benefits.map((ben) => (
                  <li
                    key={ben}
                    className="flex items-start gap-2.5 text-sm text-[#2B4C65]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#F4EFE6] rounded-2xl p-8 border border-[#07375C]/10 space-y-5">
            <h2 className="font-display text-2xl font-light text-[#07375C]">
              Alcance del <span className="font-normal">acompañamiento</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {service.scope.map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-xl p-4 border border-[#07375C]/10 flex items-center gap-3 text-sm font-medium text-[#07375C]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#00A3E0] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <div className="pt-2 text-xs sm:text-sm text-[#2B4C65]">
              <strong className="text-[#07375C]">Dirigido a:</strong> {service.targetClient}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#07375C]/10 space-y-5">
            <h2 className="font-display text-2xl font-light text-[#07375C]">
              Preguntas frecuentes sobre <span className="font-normal">{service.shortTitle}</span>
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-display text-base font-medium text-[#07375C] mb-1.5">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-[#2B4C65] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
