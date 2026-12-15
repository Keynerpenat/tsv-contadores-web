import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-tsv-alabaster text-tsv-purple overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
