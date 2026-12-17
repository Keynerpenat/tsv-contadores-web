import {PanelPage} from "@/components/panel/PanelPage";
import {notFound} from "next/navigation";
import "@/components/panel/panel.css";
export const dynamic="force-dynamic";
export const metadata={title:"TSV · Espacio privado",robots:{index:false,follow:false}};
export default async function Page({params,searchParams}:{params:Promise<{section?:string[]}>;searchParams:Promise<{view?:string;org?:string}>}){
 const path=(await params).section||[];
 if(path.length>1)notFound();
 return <PanelPage section={path[0]||"inicio"} search={await searchParams} portal={false}/>;
}
