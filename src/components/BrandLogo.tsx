"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "light" | "blue";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  showText = true,
  className = "",
}: BrandLogoProps) {
  const dimensions = {
    sm: { box: 40, title: "text-sm", sub: "text-[7px]" },
    md: { box: 48, title: "text-[17px]", sub: "text-[8px]" },
    lg: { box: 64, title: "text-xl md:text-2xl", sub: "text-[9.5px]" },
  }[size];

  // En fondo blanco: THOMAS en Azul Marino (#093E67), SANTOYA en Azul Cian (#0096D6), descriptor en Gris Pizarra (#334155)
  // En fondo azul: THOMAS y CONTADORES PÚBLICOS S.A.S en Blanco Puro (#FFFFFF), SANTOYA en Azul Hielo (#E0F2FE)
  const thomasColor = variant === "light" ? "text-[#093E67]" : "text-white";
  const santoyaColor = variant === "light" ? "text-[#0096D6]" : "text-[#E0F2FE]";
  const subColor = variant === "light" ? "text-[#334155]" : "text-white";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Isotipo Original TSV: Cubo Hexagonal Isométrico */}
      <svg
        width={dimensions.box}
        height={dimensions.box}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="TSV Isotipo Oficial"
      >
        {/* Hexágono base en Azul Marino TSV (#093E67) */}
        <polygon
          points="50,6 91,29 91,73 50,96 9,73 9,29"
          fill="#093E67"
          stroke={variant === "blue" ? "#FFFFFF" : "#093E67"}
          strokeWidth={variant === "blue" ? "2.5" : "1.2"}
          strokeLinejoin="round"
        />

        {/* Cara Superior: Letra 'T' en perspectiva isométrica (Azul Cian #00A8E8) */}
        <polygon
          points="50,13 77,28 70,32 50,21 30,32 23,28"
          fill="#00A8E8"
        />
        <polygon
          points="44,23 56,23 56,42 50,45.5 44,42"
          fill="#00A8E8"
        />

        {/* Cara Izquierda: Letra 'S' geométrica isométrica en Blanco Puro */}
        <polygon
          points="16,35 45,51 45,58 23,46 23,53 45,65 45,86 16,70 16,63 38,75 38,68 16,56"
          fill="#FFFFFF"
        />

        {/* Cara Derecha: Letra 'V' geométrica isométrica en Blanco Puro */}
        <polygon
          points="55,51 63,46.5 70,71 77,38.5 85,34 74,83 66,87.5"
          fill="#FFFFFF"
        />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <div className={`font-sans tracking-[0.02em] uppercase ${dimensions.title}`}>
            <span className={`font-extrabold ${thomasColor}`}>THOMAS</span>
            <span className={`font-bold ${santoyaColor}`}>SANTOYA</span>
          </div>
          <span
            className={`font-sans font-semibold tracking-[0.18em] uppercase mt-1 ${dimensions.sub} ${subColor}`}
          >
            CONTADORES PÚBLICOS S.A.S
          </span>
        </div>
      )}
    </div>
  );
}
