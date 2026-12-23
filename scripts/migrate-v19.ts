import {readFileSync} from "node:fs";
import {loadEnvConfig} from "@next/env";
import {db,migrate,closeDB} from "../src/panel/server/db";
loadEnvConfig(process.cwd());
async function run(){
 if(!process.env.DATABASE_URL&&!process.env.TSV_LOCAL_DB)throw Error("Configura la base de datos de TSV en .env.local.");
 if(!/^[a-fA-F0-9]{64}$/.test(process.env.TSV_ENCRYPTION_KEY||""))throw Error("Configura la misma TSV_ENCRYPTION_KEY de V18.");
 await db.query("SELECT id FROM panel_users LIMIT 1");
 await migrate(readFileSync("db/v19.sql","utf8"));
 console.log("V19: tablas de informes y candidaturas listas. No se modificaron usuarios ni registros existentes.");
}
run().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(closeDB);
