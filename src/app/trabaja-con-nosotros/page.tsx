import {Navbar} from "@/components/Navbar";
import {Footer} from "@/components/Footer";
import {RecruitmentForm} from "@/components/RecruitmentForm";
import {BriefcaseBusiness,ShieldCheck} from "lucide-react";

export const metadata={title:"Trabaja con nosotros | TSV",description:"Envía tu hoja de vida a Thomas Santoya Contadores Públicos S.A.S."};

export default function Page(){
 return (
  <div className="min-h-screen bg-[#E8F0F7] text-[#07375C]">
    <Navbar/>
    <main className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-20">
      <div className="grid gap-8 lg:gap-12 lg:grid-cols-[1fr_1.15fr] items-start">
        <section>
          <div className="inline-flex items-center gap-2 text-[#0076A6] uppercase tracking-widest text-xs font-semibold"><BriefcaseBusiness size={17}/> Talento TSV</div>
          <h1 className="font-display font-light text-4xl sm:text-5xl leading-tight mt-4">Construye tu futuro <span className="text-[#0076A6]">con nosotros.</span></h1>
          <p className="text-[#2B4C65] mt-4 leading-relaxed">Comparte tu perfil para futuras oportunidades profesionales en la firma.</p>
          <figure className="mt-7">
            <img src="/images/tsv-real-talento.webp" width={1400} height={934} alt="Personas colaborando alrededor de una mesa de trabajo" className="w-full aspect-[3/2] object-cover rounded-2xl border border-[#07375C]/10 shadow-sm" decoding="async"/>
            <figcaption className="text-[11px] text-[#607888] mt-2">Fotografía de referencia · Pexels</figcaption>
          </figure>
          <div className="flex items-start gap-3 bg-white/70 rounded-xl p-4 mt-4 border border-[#07375C]/10 text-sm text-[#2B4C65]"><ShieldCheck size={20} className="shrink-0 text-[#0076A6]"/><span>Tu candidatura se recibe en el espacio privado de selección, sin necesidad de crear una cuenta.</span></div>
        </section>
        <RecruitmentForm/>
      </div>
    </main>
    <Footer/>
  </div>
 );
}
