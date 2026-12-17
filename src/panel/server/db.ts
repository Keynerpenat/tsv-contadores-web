import { Pool } from "pg";
import type { PGlite } from "@electric-sql/pglite";

export type DBResult<T=Record<string,any>>={rows:T[];rowCount:number};
export interface Executor {query<T=Record<string,any>>(sql:string,params?:any[]):Promise<DBResult<T>>;}
type Local= {kind:"local";client:PGlite};
type Remote={kind:"pg";pool:Pool};
type Backend=Local|Remote;
declare global { var __tsvDB: Promise<Backend>|undefined; }
async function open():Promise<Backend>{
  if(process.env.DATABASE_URL) return {kind:"pg",pool:new Pool({connectionString:process.env.DATABASE_URL,max:3,connectionTimeoutMillis:5000,idleTimeoutMillis:10000,statement_timeout:8000})};
  if(process.env.VERCEL || !process.env.TSV_LOCAL_DB) throw new Error("DATABASE_URL no configurada");
  if(process.env.TSV_LOCAL_DB==="memory:") {
    const {PGlite}=await import("@electric-sql/pglite");return {kind:"local",client:await PGlite.create()};
  }
  const {PGlite}=await import("@electric-sql/pglite");
  return {kind:"local",client:await PGlite.create(process.env.TSV_LOCAL_DB)};
}
const backend=()=>globalThis.__tsvDB??=(open().catch(e=>{globalThis.__tsvDB=undefined;throw e;}));
export const db:Executor={
  async query<T>(sql:string,params:any[]=[]):Promise<DBResult<T>>{
    const b=await backend();
    if(b.kind==="pg"){const r=await b.pool.query(sql,params);return {rows:r.rows,rowCount:r.rowCount??0};}
    const r=await b.client.query<T>(sql,params);return {rows:r.rows,rowCount:r.affectedRows??r.rows.length};
  }
};
export async function transaction<T>(fn:(q:Executor)=>Promise<T>):Promise<T>{
  const b=await backend();
  if(b.kind==="local"){
    return b.client.transaction(async tx=>fn({async query<U>(s:string,p:any[]=[]){const r=await tx.query<U>(s,p);return {rows:r.rows,rowCount:r.affectedRows??r.rows.length};}}));
  }
  const c=await b.pool.connect();
  try{await c.query("BEGIN");const value=await fn({async query<U>(s:string,p:any[]=[]){const r=await c.query(s,p);return {rows:r.rows as U[],rowCount:r.rowCount??0};}});await c.query("COMMIT");return value;}
  catch(e){await c.query("ROLLBACK");throw e;}finally{c.release();}
}
export async function migrate(sql:string){const b=await backend();if(b.kind==="local")await b.client.exec(sql);else await b.pool.query(sql);}
export async function closeDB(){if(!globalThis.__tsvDB)return;const b=await globalThis.__tsvDB;if(b.kind==="local")await b.client.close();else await b.pool.end();globalThis.__tsvDB=undefined;}
