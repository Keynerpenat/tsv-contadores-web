import test from "node:test";
import assert from "node:assert/strict";
import {calendarDays,movePeriod,todayColombia,groupMeetings,meetingTone} from "../src/panel/calendar";
import {type Entry} from "../src/panel/model";
test("V19.2 calendario mensual: semana inicia lunes, leap year y diciembre",()=>{
 const days=calendarDays("2024-02-13","month");
 assert.equal(days[0],"2024-01-29");assert.equal(days.at(-1),"2024-03-03");assert.ok(days.includes("2024-02-29"));assert.equal(days.length,35);
 const december=calendarDays("2026-12-23","month");assert.equal(december[0],"2026-11-30");assert.ok(december.includes("2026-12-31"));assert.equal(movePeriod("2026-12-23","month",1),"2027-01-01");assert.equal(movePeriod("2026-01-31","month",-1),"2025-12-01");
});
test("V19.2 semana y hoy en Colombia: cambio de mes y día UTC",()=>{
 assert.deepEqual(calendarDays("2026-12-31","week"),["2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"]);
 assert.equal(movePeriod("2026-12-31","week",1),"2027-01-07");
 assert.equal(todayColombia(new Date("2026-12-23T02:00:00Z")),"2026-12-22");
});
test("V19.2 agrupa datos reales por hora Colombia y mantiene orden sin mutar",()=>{
 const row=(id:string,inicio:string,estado="Confirmada")=>({id,module:"agenda",org_id:null,org_name:null,assignee_id:null,assignee_name:null,area:"Contable",visibility:"Interno",data:{inicio,estado},version:1,archived_at:null,created_at:inicio,updated_at:inicio} satisfies Entry);
 const input=[row("b","2026-12-23T04:30:00Z"),row("a","2026-12-22T14:00:00Z"),row("c","2026-12-23T05:30:00Z"),row("bad","invalid"),row("cancel","2026-12-23T07:30:00Z","Cancelada")];
 const grouped=groupMeetings(input);
 assert.deepEqual(grouped.get("2026-12-22")?.map(r=>r.id),["a","b"]);assert.deepEqual(grouped.get("2026-12-23")?.map(r=>r.id),["c","cancel"]);assert.equal(input[0].id,"b");assert.equal(grouped.size,2);
});
test("V19.2 estados: colores distintos sin inferir confirmaciones",()=>{
 const statuses=["Confirmada","Solicitada","Reprogramada","Realizada","Cancelada"];assert.equal(new Set(statuses.map(meetingTone)).size,5);assert.equal(meetingTone(null),"other");
});
test("V19.2 calendario renderiza datos y acciones según permisos",async()=>{
 const {createElement}=await import("react");const {renderToStaticMarkup}=await import("react-dom/server");
 const {AgendaCalendar}=await import("../src/components/panel/AgendaCalendar");
 const {colombiaISO}=await import("../src/panel/model");
 const inicio=colombiaISO(todayColombia()+"T09:00");
 const row:Entry={id:"test-1",module:"agenda",org_id:null,org_name:null,assignee_id:null,assignee_name:null,area:"Contable",visibility:"Interno",data:{titulo:"Consulta de validación",inicio,estado:"Confirmada",modalidad:"Virtual",duracion:60,nombre:"Organización de prueba"},version:1,archived_at:null,created_at:inicio,updated_at:inicio};
 const readonly=renderToStaticMarkup(createElement(AgendaCalendar,{rows:[row],view:"month",onOpen:()=>{}}));
 assert.match(readonly,/Consulta de validación/);assert.match(readonly,/Confirmada/);assert.doesNotMatch(readonly,/Nueva reunión|Archivar reunión/);
 const writable=renderToStaticMarkup(createElement(AgendaCalendar,{rows:[row],view:"week",onOpen:()=>{},onCreate:()=>{},onArchive:()=>{}}));
 assert.match(writable,/Nueva reunión/);assert.match(writable,/Archivar reunión/);
});
