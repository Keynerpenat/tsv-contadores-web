"use client";
import React,{useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {ArrowRight,ArrowLeft,ShieldCheck,Eye,EyeOff,CalendarDays,FolderLock,LayoutDashboard,LockKeyhole} from "lucide-react";
import {BrandLogo} from "@/components/BrandLogo";
import {isExternal} from "@/panel/model";
import {Button,ErrorBox,Field} from "./ui";
export function LoginForm(){
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[code,setCode]=useState(""),[mfa,setMfa]=useState(false),[show,setShow]=useState(false),[busy,setBusy]=useState<"checking"|"opening"|null>(null),[error,setError]=useState("");
 const router=useRouter();
 async function handle(e:React.FormEvent){
 e.preventDefault();if(busy)return;setError("");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){setError("Introduce un correo electrónico válido.");return;}
 if(!password){setError("Introduce tu contraseña.");return;}
 if(mfa&&!/^\d{6}$/.test(code)){setError("Introduce los 6 dígitos de tu aplicación de autenticación.");return;}
 setBusy("checking");
 try{const r=await fetch("/api/panel/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email.trim(),password,code})});const data=await r.json();if(data.code==="mfa_required"){setMfa(true);setBusy(null);return;}if(!r.ok)throw new Error(data.error||"No se pudo iniciar sesión.");setBusy("opening");router.replace(isExternal(data.actor.role)?"/portal":"/admin");router.refresh();}
 catch(e:any){setError(e.message||"No se pudo conectar.");setBusy(null);}
 }
 return <main className="tsv-login">
  <section className="tsv-login-brand"><div className="tsv-login-brand-inner"><Link href="/" className="tsv-login-brand-logo"><BrandLogo variant="blue" size="lg"/></Link><div><span className="tsv-p-eyebrow"><span/> TSV Business Center</span><h1>Tu negocio.<br/> <em>En buenas manos.</em></h1><p>Conectamos a nuestros clientes, profesionales y aliados en un único espacio de trabajo.</p></div><div className="tsv-login-benefits"><div><CalendarDays size={20}/><span>Gestión de reuniones y atención</span></div><div><FolderLock size={20}/><span>Gestión documental</span></div><div><LayoutDashboard size={20}/><span>Seguimiento de servicios</span></div></div><span className="tsv-login-caption">Cartagena · Barranquilla · Santa Marta</span></div></section>
  <section className="tsv-login-form-side"><div className="tsv-login-top"><Link href="/" className="tsv-p-text-link"><ArrowLeft size={16}/> Volver al sitio web</Link><span className="tsv-p-security-inline"><LockKeyhole size={15}/> Iniciar sesión</span></div><div className="tsv-login-form-wrap"><div className="tsv-login-mobile-brand"><BrandLogo/></div><span className="tsv-p-eyebrow"><span/> TSV Business Center</span><h2>{mfa?"Verifica tu acceso":"Bienvenido de nuevo"}</h2><p>{mfa?"Introduce el código de tu aplicación de autenticación.":"Ingresa tus credenciales para acceder a tu espacio de trabajo."}</p><form className="tsv-p-form" noValidate onSubmit={handle} aria-busy={!!busy}>
   <Field label="Correo electrónico"><input type="email" placeholder="correo@empresa.com" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} disabled={mfa||!!busy}/></Field>
   <Field label="Contraseña"><div className="tsv-login-password"><input type={show?"text":"password"} autoComplete="current-password" required maxLength={128} placeholder="Tu contraseña" value={password} onChange={e=>setPassword(e.target.value)} disabled={mfa||!!busy}/><button type="button" aria-label={show?"Ocultar contraseña":"Mostrar contraseña"} onClick={()=>setShow(!show)}>{show?<EyeOff size={19}/>:<Eye size={19}/>}</button></div></Field>
   {mfa&&<Field label="Código de verificación"><input autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} disabled={!!busy} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))}/></Field>}
   <ErrorBox message={error}/>{busy&&<p className="tsv-p-muted" role="status" aria-live="polite">{busy==="opening"?"Acceso verificado. Preparando el panel de forma segura.":"Estamos verificando tu identidad."}</p>}
   <Button type="submit" className="tsv-login-submit" loading={!!busy}>{busy==="opening"?"Abriendo tu espacio de trabajo...":busy?"Verificando credenciales...":mfa?"Verificar código":"Iniciar sesión"} {!busy&&<ArrowRight size={18}/>}</Button>
   {mfa&&<Button variant="ghost" disabled={!!busy} onClick={()=>{setMfa(false);setCode("")}}>Volver a credenciales</Button>}
  </form><div className="tsv-login-help"><ShieldCheck size={19}/><span>¿Necesitas acceso o recuperar tus credenciales? Contacta al administrador de TSV.</span></div></div><div className="tsv-login-footer">Thomas Santoya Contadores Públicos S.A.S.</div></section>
 </main>;
}
