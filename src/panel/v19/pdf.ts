import {logoBase64,logoWidth,logoHeight} from "./brand";
import {currency,percent,reportTitles,type Report} from "./finance";
const str=(v:string)=>"("+v.replace(/[–—]/g,"-").replace(/[^\x20-\x7e\xa0-\xff]/g,"?").replace(/([\\()])/g,"\\$1")+")";
function wrap(v:string,max:number){const parts:string[]=[];while(v.length>max){let cut=v.lastIndexOf(" ",max);if(cut<max/2)cut=max;parts.push(v.slice(0,cut));v=v.slice(cut).trimStart();}parts.push(v);return parts;}
export function reportPdf(report:Report, company:string,status:string,reference:string):Buffer{
 const objs:Buffer[]=[];const add=(x:string|Buffer)=>{objs.push(typeof x==="string"?Buffer.from(x,"latin1"):x);return objs.length;};
 const root=add(""),pages=add(""),font=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),bold=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
 const logo=Buffer.from(logoBase64,"base64"),img=add(Buffer.concat([Buffer.from(`<< /Type /XObject /Subtype /Image /Width ${logoWidth} /Height ${logoHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logo.length} >>\nstream\n`),logo,Buffer.from("\nendstream")]));
 const positions=report.kind==="cartera"?[42,196,292,374,507]:[42,340];const limits=report.kind==="cartera"?[26,16,14,22,10]:[48,30];
 const height=(r:string[])=>15+(Math.max(...r.map((v,j)=>wrap(v,limits[j]).length))-1)*10;
 const chunks:string[][][]=[[]];let space=638-report.metrics.length*19-23-31-85;
 for(const row of report.details){const h=height(row);if(h>space){chunks.push([]);space=638-31-85;}chunks[chunks.length-1].push(row);space-=h;}
 const pageIds:number[]=[];
 for(const [index,rows] of chunks.entries()){const cmd:string[]=[];const text=(x:number,y:number,v:string,size=10,b=false,color="0.03 0.21 0.34")=>cmd.push(`${color} rg BT /${b?"FB":"F"} ${size} Tf 1 0 0 1 ${x} ${y} Tm ${str(v)} Tj ET`);const rect=(x:number,y:number,w:number,h:number,c:string)=>cmd.push(`${c} rg ${x} ${y} ${w} ${h} re f`);
 rect(0,746,595,96,"0.92 0.96 0.98");cmd.push("q 47 0 0 47 36 769 cm /Logo Do Q");text(96,801,"THOMAS",17,true);text(180,801,"SANTOYA",17,true,"0 0.54 0.73");text(96,782,"CONTADORES PÚBLICOS S.A.S.",10);text(36,721,reportTitles[report.kind],19,true);wrap(company,69).slice(0,2).forEach((v,i)=>text(36,700-i*12,v,10,true));text(36,674,(report.periodStart?report.periodStart+" a ":"Corte: ")+report.cutoff+"   |   COP   |   "+status,10);text(36,659,"Referencia: "+reference.slice(0,8).toUpperCase(),9);
 let y=638;
 if(index===0){const height=report.metrics.length*19+15;rect(36,y-height,523,height,"0.94 0.97 0.99");for(const m of report.metrics){text(46,y-17,m.label,10,true);text(260,y-17,currency(m.value),10);if(m.percent!==undefined){rect(411,y-17,53,4,"0.80 0.88 0.92");rect(411,y-17,53*Math.max(0,Math.min(1,m.percent)),4,"0 0.54 0.73");text(475,y-17,percent(m.percent),10,true);}y-=19;}y-=23;}
 
 rect(36,y-16,523,23,"0.03 0.21 0.34");report.headers.forEach((v,i)=>text(positions[i],y-8,v,9,true,"1 1 1"));y-=31;
 rows.forEach((row,i)=>{const h=height(row);if(i%2===0)rect(36,y-h+11,523,h,"0.95 0.97 0.98");row.forEach((v,j)=>wrap(v,limits[j]).forEach((line,k)=>text(positions[j],y-10*k,line,8)));y-=h;});
 // First-page detail rows are restricted by the metrics height, so content never reaches footer.
 rect(36,57,523,1,"0.73 0.82 0.87");text(36,42,"Documento de gestión elaborado con datos suministrados por la entidad.",8);text(36,29,"No sustituye estados certificados, dictaminados ni las notas requeridas.",8);text(479,42,`Página ${index+1}/${chunks.length}`,8); 
 const body=Buffer.from(cmd.join("\n"),"latin1");const stream=add(Buffer.concat([Buffer.from(`<< /Length ${body.length} >>\nstream\n`),body,Buffer.from("\nendstream")]));pageIds.push(add(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F ${font} 0 R /FB ${bold} 0 R >> /XObject << /Logo ${img} 0 R >> >> /Contents ${stream} 0 R >>`));}
 objs[root-1]=Buffer.from(`<< /Type /Catalog /Pages ${pages} 0 R >>`);objs[pages-1]=Buffer.from(`<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map(p=>p+" 0 R").join(" ")}] >>`);
 let size=0;const buffers:Buffer[]=[];const push=(b:Buffer|string)=>{const a=typeof b==="string"?Buffer.from(b,"latin1"):b;size+=a.length;buffers.push(a);};push("%PDF-1.4\n%âãÏÓ\n");const offsets=[0];objs.forEach((o,i)=>{offsets.push(size);push(`${i+1} 0 obj\n`);push(o);push("\nendobj\n");});const cross=size;push(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(x=>String(x).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${offsets.length} /Root ${root} 0 R >>\nstartxref\n${cross}\n%%EOF\n`);return Buffer.concat(buffers);
}
