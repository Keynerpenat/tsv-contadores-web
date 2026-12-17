import { PageFrame } from "@/components/PageFrame";
import { BookingSection } from "@/components/BookingSection";
import { SERVICES_DATA } from "@/data/servicesData";
export const metadata = { title: "Solicitar asesoría | TSV", description: "Elige un servicio y solicita una cita con TSV." };
export default async function AgendaPage({searchParams}: {searchParams: Promise<{servicio?: string}>}) {
  const {servicio} = await searchParams; const service = SERVICES_DATA.find(s => s.shortTitle === servicio || s.slug === servicio);
  return <PageFrame><BookingSection preselectedService={service?.shortTitle}/></PageFrame>;
}
