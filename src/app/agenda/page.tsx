import { PageFrame } from "@/components/PageFrame";
import { BookingSection } from "@/components/BookingSection";
import { SERVICES_DATA } from "@/data/servicesData";
export const metadata = { title: "Solicitar asesoría | TSV", description: "Elige un servicio y solicita una cita con TSV." };
export default function AgendaPage({searchParams}: {searchParams: {servicio?: string}}) {
  const service = SERVICES_DATA.find(s => s.shortTitle === searchParams.servicio || s.slug === searchParams.servicio);
  return <PageFrame><BookingSection preselectedService={service?.shortTitle}/></PageFrame>;
}
