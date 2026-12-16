import { PageFrame } from "@/components/PageFrame";
import { DiagnosticFlow } from "@/components/DiagnosticFlow";
export const metadata = { title: "Diagnóstico fiscal orientativo | TSV", description: "Identifica prioridades de revisión contable y tributaria." };
export default function DiagnosticPage() { return <PageFrame><DiagnosticFlow/></PageFrame>; }
