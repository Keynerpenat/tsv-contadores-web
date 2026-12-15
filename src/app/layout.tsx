import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "TSV — Thomas Santoya Contadores Públicos | Auditoría, Tributaria y Finanzas",
  description:
    "Firma boutique de auditoría, revisoría fiscal, planeación tributaria y consultoría financiera para empresas líderes en Cartagena, Barranquilla y Santa Marta.",
  keywords: [
    "Contadores Públicos Cartagena",
    "Revisoría Fiscal Caribe Colombiano",
    "Planeación Tributaria DIAN",
    "Auditoría Financiera Barranquilla Santa Marta",
    "Thomas Santoya Contadores",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-tsv-alabaster text-tsv-purple overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
