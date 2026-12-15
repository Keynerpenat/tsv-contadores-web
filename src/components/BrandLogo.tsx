import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "dark",
  className = "",
}) => {
  const isDarkBg = variant === "dark";

  const tColor = isDarkBg ? "#FFFFFF" : "#2D124D";
  const sPrimaryColor = isDarkBg ? "#38BDF8" : "#0284C7";
  const sAccentColor = isDarkBg ? "#C5A059" : "#2D124D";
  const vColor = isDarkBg ? "#CBD5E1" : "#64748B";
  const titleColor = isDarkBg ? "#FFFFFF" : "#18092B";
  const subtitleColor = isDarkBg ? "#C5A059" : "#475569";

  return (
    <div
      className={`inline-flex items-center gap-3.5 select-none ${className}`}
      aria-label="TSV — Thomas Santoya Contadores Públicos"
    >
      <svg
        width="54"
        height="42"
        viewBox="0 0 108 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M4 12H38V22H26V72H16V22H4V12Z" fill={tColor} />
        <rect x="4" y="8" width="34" height="2" fill="#C5A059" />
        <path
          d="M44 24C44 16.5 49.5 12 58.5 12H71V21.5H59C55.5 21.5 54 23 54 25.5C54 28 55.8 29.5 60 31L65.5 33C72.5 35.5 75 40 75 47.5C75 56.5 69 62 59.5 62H44V52.5H59C63 52.5 65 50.8 65 47.8C65 45 63.2 43.3 58.8 41.8L53.2 39.8C46.5 37.3 44 32.5 44 24Z"
          fill={sPrimaryColor}
        />
        <path d="M44 66H74V72H44V66Z" fill={sAccentColor} />
        <path
          d="M76 12H86.8L94 52.5L101.2 12H108L98.5 72H89.5L76 12Z"
          fill={vColor}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-sans text-[13px] sm:text-[14px] font-bold tracking-[0.16em] uppercase"
          style={{ color: titleColor }}
        >
          THOMAS SANTOYA
        </span>
        <span
          className="mt-1.5 font-sans text-[9px] sm:text-[9.5px] font-light tracking-[0.26em] uppercase"
          style={{ color: subtitleColor }}
        >
          CONTADORES PÚBLICOS
        </span>
      </div>
    </div>
  );
};
