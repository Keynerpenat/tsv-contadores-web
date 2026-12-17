import {readFileSync} from "node:fs";
import {randomUUID} from "node:crypto";
import {loadEnvConfig} from "@next/env";
loadEnvConfig(process.cwd());
import {db,migrate,closeDB,transaction} from "../src/panel/server/db";
import {hashPassword} from "../src/panel/server/security";
import {email,passwordSchema} from "../src/panel/model";
async function run(){
 if(!process.env.TSV_ENCRYPTION_KEY||!/^[a-fA-F0-9]{64}$/.test(process.env.TSV_ENCRYPTION_KEY))throw new Error("Configura TSV_ENCRYPTION_KEY con 64 caracteres hexadecimales antes de inicializar.");
 if(process.env.DATABASE_URL&&!process.env.APP_ORIGIN)throw new Error("Configura APP_ORIGIN con el dominio HTTPS de producción.");
 await migrate(readFileSync("db/schema.sql","utf8"));
 const adminEmail=email.parse(process.env.TSV_ADMIN_EMAIL||"keynerpenatorres@gmail.com");
 const exists=(await db.query("SELECT id,role FROM panel_users WHERE email=$1",[adminEmail])).rows[0];
 if(exists){if(exists.role!=="superadmin")throw new Error("El correo existe con otro perfil; no se modificó.");console.log("Esquema listo. El administrador existente no fue modificado.");return;}
 const password=passwordSchema.parse(process.env.TSV_ADMIN_PASSWORD);
 const hash=await hashPassword(password);
 await transaction(async q=>{
  await q.query("LOCK TABLE panel_users IN SHARE ROW EXCLUSIVE MODE");
  const count=Number((await q.query("SELECT count(*) AS count FROM panel_users")).rows[0].count);
  if(count!==0)throw new Error("Ya existen usuarios; no se puede crear automáticamente otro superadministrador.");
  await q.query("INSERT INTO panel_users(id,name,email,role,password_hash,must_change) VALUES($1,$2,$3,'superadmin',$4,true)",[randomUUID(),process.env.TSV_ADMIN_NAME||"Keyner Peña",adminEmail,hash]);
 });
 console.log("Esquema y primer superadministrador creados. La contraseña temporal debe cambiarse al ingresar.");
}
run().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(closeDB);
