import {equal} from "@/panel/server/security";
import {json,errorResponse,HttpError} from "@/panel/server/auth";
import {drainOutbox} from "@/panel/server/mail";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=60;
export async function GET(req:Request){
 try{const secret=process.env.CRON_SECRET;if(!secret||!equal(req.headers.get("authorization")||"",`Bearer ${secret}`))throw new HttpError(401,"No autorizado.");return json(await drainOutbox());}catch(e){return errorResponse(e);}
}
