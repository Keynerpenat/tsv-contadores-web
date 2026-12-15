"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "light" | "blue";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const dims = {
    sm: { box: 40, title: "text-[15px]", sub: "text-[7px]" },
    md: { box: 48, title: "text-[18px]", sub: "text-[8px]" },
    lg: { box: 64, title: "text-xl sm:text-2xl", sub: "text-[9.5px]" },
  }[size];

  const thomasColor = variant === "light" ? "text-[#07375C]" : "text-white";
  const santoyaColor = variant === "light" ? "text-[#00A3E0]" : "text-[#E0F2FE]";
  const subColor = variant === "light" ? "text-[#2B4C65]" : "text-white";

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width={dims.box}
        height={dims.box}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="TSV Isotipo Oficial"
      >
        <polygon
          points="50,6 91,29 91,73 50,96 9,73 9,29"
          fill="#07375C"
          stroke={variant === "blue" ? "#FFFFFF" : "#07375C"}
          strokeWidth={variant === "blue" ? "2.5" : "1.2"}
          strokeLinejoin="round"
        />
        <polygon
          points="50,13 77,28 70,32 50,21 30,32 23,28"
          fill="#00A8E8"
        />
        <polygon
          points="44,23 56,23 56,42 50,45.5 44,42"
          fill="#00A8E8"
        />
        <polygon
          points="16,35 45,51 45,58 23,46 23,53 45,65 45,86 16,70 16,63 38,75 38,68 16,56"
          fill="#FFFFFF"
        />
        <polygon
          points="55,51 63,46.5 70,71 77,38.5 85,34 74,83 66,87.5"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className={`font-display tracking-[0.03em] uppercase ${dims.title}`}>
          <span className={`font-bold ${thomasColor}`}>THOMAS</span>
          <span className={`font-semibold ${santoyaColor}`}>SANTOYA</span>
        </div>
        <span
          className={`font-display font-normal tracking-[0.2em] uppercase mt-1 ${dims.sub} ${subColor}`}
        >
          CONTADORES PÚBLICOS S.A.S
        </span>
      </div>
    </div>
  );
}
