/** Las consultas públicas se almacenan antes de confirmar el registro. */
export async function submitInquiry(payload: Record<string,string>) {
  const params=new URLSearchParams(window.location.search);
  const c=new AbortController();const timeout=setTimeout(()=>c.abort(),25000);
  try{
    const response=await fetch("/api/public/inquiry",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({...payload,Origen:(params.get("utm_source")||"Web").slice(0,30),Campana:(params.get("utm_campaign")||"").slice(0,80)}),signal:c.signal});
    const result=await response.json();if(!response.ok||result.success!==true)throw new Error(result.error||"No se pudo registrar la solicitud.");
  }finally{clearTimeout(timeout);}
}
