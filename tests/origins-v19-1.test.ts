import test from "node:test";
import assert from "node:assert/strict";
import {allowedOrigins,isAllowedRequestOrigin,canonicalAppOrigin} from "../src/panel/server/origins";
const stable="tsv-git-develop-example.vercel.app";
const deploy="tsv-abc123-example.vercel.app";
const preview={VERCEL:"1",VERCEL_ENV:"preview",VERCEL_BRANCH_URL:stable,VERCEL_URL:deploy,APP_ORIGIN:"https://old-preview.vercel.app/"};
const req=(origin?:string,site?:string,url="https://"+deploy+"/api/panel/login")=>new Request(url,{method:"POST",headers:{...(origin?{origin}:{}),...(site?{"sec-fetch-site":site}:{})}});
test("V19.1 origin: allow exact Vercel preview deployment and branch aliases",()=>{
 assert.ok(isAllowedRequestOrigin(req("https://"+deploy,"same-origin"),preview));
 assert.ok(isAllowedRequestOrigin(req("https://"+stable,"same-origin"),preview));
 assert.ok(isAllowedRequestOrigin(req("https://old-preview.vercel.app"),preview));
 assert.equal(canonicalAppOrigin(preview),"https://"+stable);
});
test("V19.1 origin: reject foreign, wildcard lookalike, cross-site, or missing origin",()=>{
 for(const origin of ["https://unrelated.vercel.app","https://"+stable+".evil.example","https://"+stable+":443","null","https://evil.example","http://"+stable])assert.ok(!isAllowedRequestOrigin(req(origin),preview));
 assert.ok(!isAllowedRequestOrigin(req("https://"+stable,"cross-site"),preview));
 assert.ok(!isAllowedRequestOrigin(req(),preview));
 assert.ok(!isAllowedRequestOrigin(req("https://evil.example","same-origin","https://evil.example/api"),preview));
});
test("V19.1 origin: production requires explicit canonical origin, no preview bypass",()=>{
 const prod={...preview,VERCEL_ENV:"production",APP_ORIGIN:"https://tsv.example/"};
 assert.deepEqual(allowedOrigins(prod),["https://tsv.example"]);
 assert.ok(isAllowedRequestOrigin(req("https://tsv.example"),prod));
 assert.ok(!isAllowedRequestOrigin(req("https://"+deploy),prod));
 assert.equal(canonicalAppOrigin(prod),"https://tsv.example");
 assert.deepEqual(allowedOrigins({...prod,APP_ORIGIN:undefined}),[]);
});
test("V19.1 origin: only explicitly enabled local loopback fallback and valid configuration",()=>{
 const local={TSV_ALLOW_HTTP:"true",TSV_LOCAL_DB:"memory:"};
 assert.ok(isAllowedRequestOrigin(req("http://localhost:3000",undefined,"http://localhost:3000/api/panel/login"),local));
 assert.ok(!isAllowedRequestOrigin(req("http://malicious.test",undefined,"http://malicious.test/api"),local));
 assert.ok(!isAllowedRequestOrigin(req("http://localhost:3000",undefined,"http://localhost:3000/api"),{...local,DATABASE_URL:"remote"}));
 for(const bad of ["https://user@tsv.example","https://tsv.example/acceso","https://tsv.example/?x=1","http://example.test","https://tsv.example/#path"])assert.deepEqual(allowedOrigins({APP_ORIGIN:bad}),[]);
});
