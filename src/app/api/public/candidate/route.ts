import {z} from "zod";
import {checkOrigin,rateLimit,HttpError,json,errorResponse} from "@/panel/server/auth";
import {email} from "@/panel/model";
import {createCandidate} from "@/panel/v19/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=30;
export async function POST(req:Request){try{
 checkOrigin(req);
 await rateLimit("candidate:"+ (process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")?.split(",")[0]||"unknown":"local"),10,3600);
 if(!req.headers.get("content-type")?.startsWith("multipart/form-data"))throw new HttpError(415,"Formato no permitido.");
 const limit=2_650_000; if(Number(req.headers.get("content-length")||0)>limit)throw new HttpError(413,"El PDF debe pesar menos de 2,5 MB.");
 const reader=req.body?.getReader();if(!reader)throw new HttpError(400,"Solicitud vacía.");
 const chunks:Uint8Array[]=[];let size=0;while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>limit){await reader.cancel();throw new HttpError(413,"El PDF debe pesar menos de 2,5 MB.");}chunks.push(value);}
 // Parse bounded body with original multipart boundary.
 const f=await new Response(new Uint8Array(Buffer.concat(chunks)),{headers:{"Content-Type":req.headers.get("content-type")!}}).formData();
 if(f.get("website"))throw new HttpError(400,"No se pudo procesar la solicitud.");
 const input=z.object({name:z.string().trim().min(2).max(120),email,phone:z.string().trim().max(35),profile:z.string().trim().min(2).max(1000),consent:z.literal("yes")}).parse({name:f.get("name"),email:f.get("email"),phone:f.get("phone"),profile:f.get("profile"),consent:f.get("consent")});
 const cv=f.get("cv");if(!(cv instanceof File)||cv.size<10||cv.size>2_500_000||cv.type!=="application/pdf")throw new HttpError(400,"Adjunta tu hoja de vida en PDF (máximo 2,5 MB).");
 const buffer=Buffer.from(await cv.arrayBuffer());if(buffer.subarray(0,5).toString()!=="%PDF-")throw new HttpError(400,"El archivo no es un PDF válido.");
 await rateLimit("candidate-email:"+input.email,3,86400);
 const {consent,...data}=input;await createCandidate(data,buffer);return json({ok:true},201);
 }catch(e){return errorResponse(e);}}
