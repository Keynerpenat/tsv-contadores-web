import {redirect,notFound} from "next/navigation";
import {getSession} from "@/panel/server/auth";
import {db} from "@/panel/server/db";
import {moduleKeys,roles,effectiveRole,isExternal,isManagement,can,uuid,type Role,type ModuleKey} from "@/panel/model";
import {PanelApp} from "./PanelApp";
import {BrandLogo} from "@/components/BrandLogo";
import Link from "next/link";
export async function PanelPage({section,search,portal}:{section:string;search:{view?:string;org?:string};portal:boolean}){
 let session;
 try{session=await getSession()}catch{return <div className="min-h-screen flex items-center justify-center p-8 bg-[#EAF1F7]"><div className="bg-white rounded-2xl p-8 max-w-lg"><BrandLogo/><h1 className="font-display text-2xl mt-8">Servicio temporalmente no disponible</h1><p className="text-sm mt-4">Verifica la configuración de la base de datos o vuelve a intentar más tarde.</p><Link className="text-[#0284C7] inline-block mt-4" href="/acceso">Volver a acceso</Link></div></div>}
 if(!session)redirect("/acceso");
 const a=session.actor;
 if(isExternal(a.role)!==portal)redirect(isExternal(a.role)?"/portal":"/admin");
 const requiredMfa=(process.env.VERCEL==="1"||process.env.TSV_REQUIRE_MFA==="true")&&isManagement(a.role);
 let viewActor=a,view:Role|undefined,org:string|undefined;
 if(search.view&&a.role==="superadmin"&&!portal&&!a.mustChange&&(!requiredMfa||a.mfaEnabled)&&roles.includes(search.view as Role)&&search.view!=="superadmin"){
  view=search.view as Role;
  if(isExternal(view)){
    if(!search.org||!uuid.safeParse(search.org).success)redirect("/admin");
    const o=(await db.query("SELECT id,name,type FROM organizations WHERE id=$1 AND archived_at IS NULL",[search.org])).rows[0];
    if(!o||o.type!==(view==="cliente"?"individual":"company"))redirect("/admin");
    org=o.id;viewActor={...effectiveRole(a,view,org!),name:o.name};
  }else viewActor=effectiveRole(a,view,null);
 }
 if((a.mustChange||requiredMfa&&!a.mfaEnabled)&&section!=="perfil")redirect((portal?"/portal":"/admin")+"/perfil");
 if(section!=="inicio"&&section!=="perfil"){
  if(!moduleKeys.includes(section as ModuleKey))notFound();
  if(!can(viewActor,section as ModuleKey,"read"))redirect((portal?"/portal":"/admin")+(view?`?view=${view}${org?"&org="+org:""}`:""));
 }
 if(section==="perfil"&&view)redirect("/admin/perfil");
 return <PanelApp actor={a} viewActor={viewActor} csrf={session.csrf} section={section} view={view} org={org} requiredMfa={requiredMfa} portal={portal}/>;
}
