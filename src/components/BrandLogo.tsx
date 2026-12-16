interface BrandLogoProps {
  variant?: "dark" | "light" | "blue";
  size?: "sm" | "md" | "lg";
  showSubtext?: boolean;
}

/** Preserve the approved image, including its original lettering and geometry. */
export function BrandLogo({ size = "md", showSubtext = true }: BrandLogoProps) {
  const sizeClass = size === "lg" ? "tsv-logo--large" : size === "sm" ? "tsv-logo--small" : "tsv-logo--nav";
  if (!showSubtext) return <img src="/brand/isotipo-tsv.webp" alt="TSV" width={689} height={689} className="h-14 w-14 rounded-lg object-contain" />;
  return (
    <div className={`tsv-logo ${sizeClass}`}>
      <img src="/brand/logo-tsv.webp" alt="Thomas Santoya Contadores Públicos S.A.S." width={847} height={705} decoding="async" />
    </div>
  );
}
