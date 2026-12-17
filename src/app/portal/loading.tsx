import {LoaderCircle} from "lucide-react";
import "@/components/panel/panel.css";
export default function LoadingPanel(){return <main className="tsv-p-route-loading" role="status" aria-live="polite"><div><LoaderCircle className="tsv-p-spin" size={30} aria-hidden="true"/><h2>Preparando tu espacio</h2><p>Cargando el panel de forma segura...</p></div></main>}
