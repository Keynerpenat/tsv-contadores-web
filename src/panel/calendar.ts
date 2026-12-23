import {colombiaLocal,type Entry} from "./model";

export type CalendarView="month"|"week";
export const dateKey=(d:Date)=>d.toISOString().slice(0,10);
export const parseDay=(day:string)=>new Date(day+"T12:00:00Z");
export const todayColombia=(now=new Date())=>colombiaLocal(now.toISOString()).slice(0,10);
export const moveDays=(day:string,n:number)=>{const d=parseDay(day);d.setUTCDate(d.getUTCDate()+n);return dateKey(d)};
export function movePeriod(day:string,view:CalendarView,n:number){
 if(view==="week")return moveDays(day,n*7);
 const d=parseDay(day);d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);return dateKey(d);
}
export function calendarDays(day:string,view:CalendarView):string[]{
 const d=parseDay(day);
 if(view==="month")d.setUTCDate(1);
 const first=moveDays(dateKey(d),-((d.getUTCDay()+6)%7));
 let length=7;
 if(view==="month"){const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();length=Math.ceil((((d.getUTCDay()+6)%7)+last)/7)*7;}
 return Array.from({length},(_,i)=>moveDays(first,i));
}
export function groupMeetings(rows:Entry[]):Map<string,Entry[]> {
 const result=new Map<string,Entry[]>();
 for(const row of rows){const local=colombiaLocal(String(row.data.inicio??""));if(!local)continue;const day=local.slice(0,10);const items=result.get(day)||[];items.push(row);result.set(day,items);}
 for(const items of result.values())items.sort((a,b)=>colombiaLocal(String(a.data.inicio)).localeCompare(colombiaLocal(String(b.data.inicio)))||a.id.localeCompare(b.id));
 return result;
}
export function meetingTone(state:unknown){
 switch(state){case "Confirmada":return "confirmed";case "Solicitada":return "requested";case "Reprogramada":return "rescheduled";case "Realizada":return "completed";case "Cancelada":return "cancelled";default:return "other";}
}
export function calendarPeriodLabel(day:string,view:CalendarView){
 const fmt=new Intl.DateTimeFormat("es-CO",{month:"long",year:"numeric",timeZone:"UTC"});
 if(view==="month")return fmt.format(parseDay(day));
 const dates=calendarDays(day,"week");const f=new Intl.DateTimeFormat("es-CO",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
 return f.format(parseDay(dates[0]))+" – "+f.format(parseDay(dates[6]));
}
