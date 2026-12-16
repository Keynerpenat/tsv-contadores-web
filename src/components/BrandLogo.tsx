import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showSubtext?: boolean;
}

export function BrandLogo({ variant = "dark", showSubtext = true }: BrandLogoProps) {
  const isLight = variant === "light";
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="w-10 h-10 rounded-xl bg-white p-1.5 shadow-sm border border-[#07375C]/10 flex items-center justify-center shrink-0">
        <img
          src="/isotipo-tsv.png"
          alt="TSV Isotipo"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`font-display text-xs sm:text-sm font-bold tracking-[0.06em] uppercase ${
            isLight ? "text-white" : "text-[#07375C]"
          }`}
        >
          THOMAS <span className={isLight ? "text-[#38BDF8]" : "text-[#00A3E0]"}>SANTOYA</span>
        </div>
        {showSubtext && (
          <div
            className={`text-[10px] font-medium tracking-[0.14em] uppercase ${
              isLight ? "text-sky-200/85" : "text-[#2B4C65]"
            }`}
          >
            CONTADORES PÚBLICOS S.A.S
          </div>
        )}
      </div>
    </div>
  );
}
