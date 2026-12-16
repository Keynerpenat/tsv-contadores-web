import type { Metadata } from "next";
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
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#F2F6FA] text-[#07375C] overflow-x-hidden">
        {children}
              <AssistantWidget />
      </body>
    </html>
  );
}
