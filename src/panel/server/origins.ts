/** Exact application origins; no wildcard matching or client-supplied host trust. */
type Env = Record<string,string|undefined>;
function configuredOrigin(value:string|undefined):string|null {
 if(!value)return null;
 try {
   const url=new URL(value.trim());
   if(url.username||url.password||url.pathname!=="/"||url.search||url.hash)return null;
   if(url.protocol==="https:"||(url.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(url.hostname)))return url.origin;
 }catch{}
 return null;
}
function deploymentOrigin(host:string|undefined):string|null {
 // Values are injected server-side by Vercel. Never derive them from request headers.
 if(!host||!/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+vercel\.app$/i.test(host))return null;
 return configuredOrigin("https://"+host);
}
export function localHttpEnabled(env:Env=process.env):boolean {
 return !env.VERCEL&&env.TSV_ALLOW_HTTP==="true"&&!!env.TSV_LOCAL_DB&&!env.DATABASE_URL;
}
export function allowedOrigins(env:Env=process.env,localRequestUrl?:string):string[] {
 const allowed=new Set<string>();
 const configured=configuredOrigin(env.APP_ORIGIN);if(configured)allowed.add(configured);
 if(env.VERCEL==="1"&&env.VERCEL_ENV==="preview"){
  for(const host of [env.VERCEL_BRANCH_URL,env.VERCEL_URL]){const origin=deploymentOrigin(host);if(origin)allowed.add(origin);}
 }
 if(!allowed.size&&localHttpEnabled(env)&&localRequestUrl){
  try{const u=new URL(localRequestUrl);const origin=configuredOrigin(u.origin);if(origin&&u.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(u.hostname))allowed.add(origin);}catch{}
 }
 return [...allowed];
}
export function isAllowedRequestOrigin(req:Request,env:Env=process.env):boolean {
 const origin=req.headers.get("origin");
 return !!origin&&req.headers.get("sec-fetch-site")!=="cross-site"&&allowedOrigins(env,req.url).includes(origin);
}
export function canonicalAppOrigin(env:Env=process.env):string|null {
 // Preview emails point to a stable branch alias, rather than a short-lived deploy URL.
 if(env.VERCEL==="1"&&env.VERCEL_ENV==="preview"){
   const branch=deploymentOrigin(env.VERCEL_BRANCH_URL);if(branch)return branch;
 }
 return configuredOrigin(env.APP_ORIGIN)||(env.VERCEL==="1"&&env.VERCEL_ENV==="preview"?deploymentOrigin(env.VERCEL_URL):null);
}
