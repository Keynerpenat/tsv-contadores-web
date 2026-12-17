import {randomBytes, scrypt as cb, timingSafeEqual, createHash, createCipheriv, createDecipheriv, createHmac} from "node:crypto";
import {promisify} from "node:util";
const scrypt=promisify(cb);
export const randomToken=(n=32)=>randomBytes(n).toString("base64url");
export const hashToken=(s:string)=>createHash("sha256").update(s).digest("hex");
export const equal=(a:string,b:string)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);};
export async function hashPassword(password:string){
  const salt=randomBytes(16).toString("hex");
  const key=await new Promise<Buffer>((resolve,reject)=>cb(password,salt,64,{N:131072,r:8,p:1,maxmem:160*1024*1024},(e,k)=>e?reject(e):resolve(k)));
  return `scrypt-v1$${salt}$${key.toString("hex")}`;
}
export async function verifyPassword(password:string,encoded:string){
  const [v,salt,key]=encoded.split("$");
  if(v!=="scrypt-v1"||!salt||!key)return false;
  const test=await new Promise<Buffer>((resolve,reject)=>cb(password,salt,64,{N:131072,r:8,p:1,maxmem:160*1024*1024},(e,k)=>e?reject(e):resolve(k)));
  return equal(test.toString("hex"),key);
}
function encryptionKey(){
  const k=process.env.TSV_ENCRYPTION_KEY;
  if(!k || !/^[a-fA-F0-9]{64}$/.test(k))throw new Error("TSV_ENCRYPTION_KEY debe ser una clave hexadecimal de 32 bytes");
  return Buffer.from(k,"hex");
}
export function encrypt(data:Buffer,aad:string){
  const iv=randomBytes(12), c=createCipheriv("aes-256-gcm",encryptionKey(),iv);
  c.setAAD(Buffer.from(aad));
  const result=Buffer.concat([c.update(data),c.final()]);
  return [iv,c.getAuthTag(),result].map(v=>v.toString("base64")).join(".");
}
export function decrypt(encoded:string,aad:string){
  const [iv,tag,data]=encoded.split(".").map(x=>Buffer.from(x,"base64"));
  const c=createDecipheriv("aes-256-gcm",encryptionKey(),iv);c.setAAD(Buffer.from(aad));c.setAuthTag(tag);
  return Buffer.concat([c.update(data),c.final()]);
}
const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export function newTotpSecret(){
  let bits=0,value=0,out="";
  for(const b of Array.from(randomBytes(20))){value=(value<<8)|b;bits+=8;while(bits>=5){out+=alphabet[(value>>>(bits-5))&31];bits-=5;}}
  if(bits)out+=alphabet[(value<<(5-bits))&31];return out;
}
function base32Decode(s:string){
  let bits=0,v=0;const out:number[]=[];
  for(const c of s){const i=alphabet.indexOf(c);if(i<0)throw new Error("Invalid secret");v=(v<<5)|i;bits+=5;if(bits>=8){out.push((v>>>(bits-8))&255);bits-=8;}}
  return Buffer.from(out);
}
export function totpCode(secret:string,step:number){
  const count=Buffer.alloc(8);count.writeBigUInt64BE(BigInt(step));const hash=createHmac("sha1",base32Decode(secret)).update(count).digest();const p=hash[hash.length-1]&15;
  return ((hash.readUInt32BE(p)&0x7fffffff)%1000000).toString().padStart(6,"0");
}
export function verifyTotp(secret:string,code:string,lastStep=-1,now=Date.now()):number|null{
  if(!/^\d{6}$/.test(code))return null;
  const step=Math.floor(now/30000);
  for(const n of [step,step-1,step+1]) if(n>lastStep&&equal(totpCode(secret,n),code))return n;
  return null;
}
