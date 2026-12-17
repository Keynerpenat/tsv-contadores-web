/** Recovery for the authorized database operator; not exposed over HTTP. */
import {loadEnvConfig} from "@next/env";
import {db,transaction,closeDB} from "../src/panel/server/db";
import {hashPassword} from "../src/panel/server/security";
import {passwordSchema,email} from "../src/panel/model";
import {randomUUID} from "node:crypto";
loadEnvConfig(process.cwd());
async function run(){
 const address=email.parse(process.env.TSV_ADMIN_EMAIL||"keynerpenatorres@gmail.com");
 if(process.env.TSV_CONFIRM_RECOVERY!==address)throw new Error("Establece TSV_CONFIRM_RECOVERY exactamente igual al correo del administrador para confirmar.");
 const hash=await hashPassword(passwordSchema.parse(process.env.TSV_ADMIN_PASSWORD));
 await transaction(async q=>{
  const u=(await q.query("SELECT id,name FROM panel_users WHERE email=$1 AND role='superadmin' AND active FOR UPDATE",[address])).rows[0];
  if(!u)throw new Error("No existe un superadministrador activo con ese correo.");
  await q.query("UPDATE panel_users SET password_hash=$1,must_change=true,mfa_secret=NULL,mfa_pending=NULL,last_totp_step=-1,version=version+1,updated_at=now() WHERE id=$2",[hash,u.id]);
  await q.query("DELETE FROM sessions WHERE user_id=$1",[u.id]);
  await q.query("INSERT INTO audit_events(id,actor_id,actor_name,action,module,target_id,summary) VALUES($1,$2,'Operador de base autorizado','RECOVERY','seguridad',$2,'Recuperación fuera de línea; sesiones revocadas')",[randomUUID(),u.id]);
 });
 console.log("Recuperación completada. Cambia la contraseña y vuelve a activar MFA inmediatamente; elimina las variables temporales.");
}
run().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(closeDB);
