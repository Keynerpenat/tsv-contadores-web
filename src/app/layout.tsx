import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import { PublicAssistant } from "@/components/PublicAssistant";
import "./globals.css";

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
    <html lang="es-CO">
      <body className="font-sans antialiased bg-[#EAF1F7] text-[#07375C] overflow-x-hidden">
        {children}
        <PublicAssistant />
      </body>
    </html>
  );
}
