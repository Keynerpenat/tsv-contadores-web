import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { AssistantWidget } from "@/components/AssistantWidget";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "TSV — Thomas Santoya Contadores Públicos S.A.S. | Auditoría, Tributaria y Finanzas",
  description:
    "Firma de contadores públicos, revisoría fiscal, auditoría y planeación tributaria para empresas líderes en Cartagena, Barranquilla y Santa Marta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${plusJakartaSans.variable}`}>
      <body className="font-sans antialiased bg-[#EAF1F7] text-[#07375C] overflow-x-hidden">
        {children}
        <AssistantWidget />
      </body>
    </html>
  );
}
