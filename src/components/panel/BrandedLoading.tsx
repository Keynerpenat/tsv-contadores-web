import React from "react";
import {BrandLogo} from "@/components/BrandLogo";

/** Indeterminate status: no simulated percentages or delays. */
export function BrandedLoading({message="Preparando tu espacio",description="Estamos cargando tu información."}:{message?:string;description?:string}){
 return <main className="tsv-p-route-loading tsv-branded-loading" role="status" aria-live="polite">
  <div className="tsv-loader-card">
   <div className="tsv-loader-brand"><BrandLogo variant="dark" size="sm"/></div>
   <div className="tsv-loader-visual" aria-hidden="true">
    <div className="tsv-loader-orbit"/><div className="tsv-loader-symbol tsv-brand-symbol"><img src="/isotipo-tsv.png" alt=""/></div>
    <div className="tsv-loader-chart"><i/><i/><i/><i/><i/></div>
   </div>
   <h2>{message}</h2><p>{description}</p>
   <div className="tsv-loader-track" aria-hidden="true"><i/></div>
  </div>
 </main>;
}
