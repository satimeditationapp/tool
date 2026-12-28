import {parseWriting,emptyWriting} from './poetry.js';
import {practices,pauses,lookup,historyItem,reflections,reflectionKey} from './content.js';
export const pad=n=>String(n).padStart(2,'0');
export const localDay=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
export const dateOf=day=>new Date(day+'T12:00:00');
export const dayNumber=day=>Math.floor(Date.parse(day+'T00:00:00Z')/86400000);
export const shift=(day,n)=>{const d=dateOf(day);d.setDate(d.getDate()+n);return localDay(d)};
export const validDay=d=>typeof d==='string' && /^\d{4}-\d\d-\d\d$/.test(d)&&localDay(dateOf(d))===d;
export const clock=sec=>[...(sec>=3600?[Math.floor(sec/3600)]:[]),pad(Math.floor(sec/60)%60),pad(Math.floor(sec%60))].join(':');
export function span(sec){
 const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;
 return [h?h+' h':'',m?m+' min':'',(!h && s)?s+' s':''].filter(Boolean).join(' ')||'0 min';
}
export function schedule(first,today=localDay()){
 const age=Math.max(0,dayNumber(today)-dayNumber(first));
 const practice=practices[age%practices.length];
 const thought=Math.floor(age/practices.length)%practice.thoughts.length;
 return {practice,thought,key:reflectionKey(practice,thought),short:[0,1,2].map(offset=>pauses[(Math.floor(age/3)*3+((age+offset)%3))%pauses.length])};
}
export function summary(log,today=localDay()){
 const days=new Set(log.map(x=>x.day));let at=days.has(today)?today:shift(today,-1),streak=0;
 while(days.has(at)){streak++;at=shift(at,-1)}
 return {streak,days:days.size,total:log.reduce((s,l)=>s+l.seconds,0)};
}
export function period(log,start,end){
 const rows=log.filter(l=>l.day>=start&&l.day<=end);
 const totals={};for(const l of rows)totals[l.practice]=(totals[l.practice]||0)+l.seconds;
 return {rows,totals,days:new Set(rows.map(l=>l.day)).size,total:rows.reduce((s,l)=>s+l.seconds,0)};
}
export const displays=['Timer','Progress','Ensō','Blank'];
export const newConfig=(id='breath')=>({practice:id,minutes:lookup(id).minutes,opening:true,closing:true,interval:0,voice:0,display:'Timer'});
export const newData=()=>({format:'sati/3',writing:emptyWriting(),first:localDay(),theme:'System',awake:true,reminder:'08:00',last:newConfig(),log:[],presets:[],saved:[]});
const range=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
export function validConfig(c,short=false){
 return c&&Boolean((short?[...practices,...pauses]:practices).find(p=>p.id===c.practice))&&range(c.minutes,0,1440)&&typeof c.opening==='boolean'&&typeof c.closing==='boolean'&&range(c.interval,0,1440)&&(!c.interval||!c.minutes||c.interval<c.minutes)&&[0,1,2,3,5,10,15].includes(c.voice)&&displays.includes(c.display)&&(!c.voice||practices.some(p=>p.id===c.practice));
}
const clean=c=>({practice:c.practice,minutes:c.minutes,opening:c.opening,closing:c.closing,voice:c.voice,interval:c.interval,display:c.display});
// Legacy timers retain all their options. Retired practices are never startable.
export const isRetired=c=>!!historyItem(c?.practice)?.retired;
export const savedConfig=c=>isRetired(c)?{...c,practice:'breath'}:c;
export const validStored=c=>validConfig(savedConfig(c));
export function parseBackup(raw){
 const bad=()=>{throw new Error('Choose a valid Sati backup. Your current records are unchanged.')};
 let p;try{p=JSON.parse(raw)}catch{bad()}
 if(!p||!['sati/1','sati/2','sati/3'].includes(p.format)||!validDay(p.first)||!['Light','Dark','System'].includes(p.theme)||typeof p.awake!=='boolean'||typeof p.reminder!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(p.reminder)||!validStored(p.last))bad();
 if(!Array.isArray(p.log)||!Array.isArray(p.presets)||!Array.isArray(p.saved))bad();
 let ids=new Set(),names=new Set();
 let log=p.log.map(l=>{
   if(!l||typeof l.id!=='string'||!/^[a-zA-Z0-9-]{1,90}$/.test(l.id)||ids.has(l.id)||!validDay(l.day)||!range(l.start,0,8640000000000000)||!range(l.seconds,1,31536000)||!historyItem(l.practice))bad();
   ids.add(l.id);return {id:l.id,practice:l.practice,day:l.day,start:l.start,seconds:l.seconds};
 });
 const presets=p.presets.map(c=>{
  if(!validStored(c)||typeof c.name!=='string'||!c.name.trim()||c.name.length>45||names.has(c.name))bad();
  names.add(c.name);return {...clean(c),name:c.name}
 });
 if(!p.saved.every(n=>range(n,0,p.format==='sati/3'?reflections.length-1:26)))bad();
 const writing=p.format==='sati/1'&&!('writing' in p)?emptyWriting():parseWriting(p.writing);
 return {format:'sati/3',writing,first:p.first,theme:p.theme,awake:p.awake,reminder:p.reminder,log,presets,saved:[...new Set(p.saved)],last:clean(savedConfig(p.last))};
}
// A meditation-only file predates the haiku journal. Preserve writing on restore.
export function prepareRestore(raw){
 const records=parseBackup(raw);
 const source=JSON.parse(raw);
 return {records,keepWriting:source.format==='sati/1'&&!('writing' in source)};
}
export const restoreRecords=(candidate,current)=>candidate.keepWriting?{...candidate.records,writing:current.writing}:candidate.records;
// Floating local times keep the daily invitation at the chosen clock time.
export function calendarFile(time,now=new Date(),url=''){
 const start=dateOf(localDay(now)),[h,m]=time.split(':').map(Number);start.setHours(h,m,0,0);
 if(start<=now)start.setDate(start.getDate()+1);
 const stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const dt=localDay(start).replaceAll('-','')+'T'+pad(h)+pad(m)+'00';
 const rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sati//Practice//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:sati-'+stamp+'@meditation.local','DTSTAMP:'+stamp,'DTSTART:'+dt,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Meditate with Sati','TRANSP:TRANSPARENT','DESCRIPTION:Take a moment for your daily practice.'+(url?' '+url:''),'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:Time for meditation','END:VALARM','END:VEVENT','END:VCALENDAR',''];
 return rows.map(l=>l.replace(/(.{72})(?=.)/g,'$1\r\n ')).join('\r\n');
}
export const elapsed=(r,at=Date.now())=>r.base+(r.since===null?0:Math.max(0,at-r.since));
export const limit=r=>r.config.minutes?r.config.minutes*60000:Infinity;
// Schedule prompts halfway into each interval, rolling them away from any bell.
export function nextCue(c,from=0){
 if(!c.voice)return Infinity;
 const period=c.voice*60, length=c.minutes?c.minutes*60:Infinity;
 let at=Math.min(period/2,Math.max(17,length/2));
 const step=Math.max(0,Math.floor((from-at)/period));at+=step*period;
 for(let n=0;n<3;n++,at+=period){
  let actual=at;
  if(c.interval){
   const dist=c.interval*60;
   const closest=Math.round(at/dist)*dist;
   if(closest>0&&Math.abs(at-closest)<17)actual=closest+18;
  }
  if(actual>=length-11)return Infinity;
  if(actual>from)return actual;
 }
 return Infinity;
}
