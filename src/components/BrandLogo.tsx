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
  const heightMap = {
    sm: "h-12 sm:h-14",
    md: "h-14 sm:h-16",
    lg: "h-24 sm:h-28",
  }[size];

  if (variant === "blue") {
    return (
      <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
        <div className="bg-white rounded-2xl p-2.5 shadow-sm inline-flex items-center justify-center shrink-0">
          <img
            src="/logo-tsv-original.png"
            alt="THOMAS SANTOYA Contadores Públicos S.A.S."
            className={`${heightMap} w-auto object-contain`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/logo-tsv-original.png"
        alt="THOMAS SANTOYA Contadores Públicos S.A.S."
        className={`${heightMap} w-auto object-contain`}
      />
    </div>
  );
}
