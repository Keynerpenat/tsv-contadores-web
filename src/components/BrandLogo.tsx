import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light" | "blue";
  size?: "sm" | "md" | "lg";
  showSubtext?: boolean;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  showSubtext = true,
}: BrandLogoProps) {
  const isLight = variant === "light" || variant === "blue";
  const boxSize =
    size === "lg"
      ? "w-14 h-14 rounded-2xl p-2"
      : size === "sm"
      ? "w-11 h-11 rounded-xl p-1.5"
      : "w-10 h-10 rounded-xl p-1.5";
  const titleSize =
    size === "lg"
      ? "text-base sm:text-lg"
      : size === "sm"
      ? "text-sm sm:text-base"
      : "text-xs sm:text-sm";

  return (
    <div className="flex items-center gap-3.5 select-none">
      <div
        className={`${boxSize} bg-white shadow-[0_10px_22px_-6px_rgba(7,55,92,0.22)] border border-[#07375C]/15 flex items-center justify-center shrink-0`}
      >
        <img
          src="/isotipo-tsv.png"
          alt="TSV Isotipo"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`font-display ${titleSize} font-bold tracking-[0.06em] uppercase ${
            isLight ? "text-white" : "text-[#07375C]"
          }`}
        >
          THOMAS{" "}
          <span className={isLight ? "text-[#38BDF8]" : "text-[#00A3E0]"}>
            SANTOYA
          </span>
        </div>
        {showSubtext && (
          <div
            className={`text-[10px] font-semibold tracking-[0.14em] uppercase mt-0.5 ${
              isLight ? "text-sky-200" : "text-[#2B4C65]"
            }`}
          >
            CONTADORES PÚBLICOS S.A.S
          </div>
        )}
      </div>
    </div>
  );
}
