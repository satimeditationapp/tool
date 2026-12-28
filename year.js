import {dayNumber, dateOf, localDay} from './core.js';
import {historyItem} from './content.js';
import {words} from './poetry.js';

export const months='January February March April May June July August September October November December'.split(' ');
export const periods=['Morning','Afternoon','Evening','Night'];
export const weekdays='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
export const number=n=>n.toLocaleString('en-CA');
export const count=(n,unit,plural=unit+'s')=>number(n)+' '+(n===1?unit:plural);
export const shortDate=day=>months[+day.slice(5,7)-1].slice(0,3)+' '+Number(day.slice(-2));
export const prettyDate=day=>months[+day.slice(5,7)-1]+' '+Number(day.slice(-2));
export const timeText=seconds=>{
 const h=Math.floor(seconds/3600),m=Math.floor(seconds/60)%60,s=seconds%60;
 return [h && number(h)+' h',m && m+' min',s && s+' s'].filter(Boolean).join(' ')||'0 min';
};
const newMonth=()=>({seconds:0,days:0});
const yearOf=day=>Number(day.slice(0,4));
const creation=e=>localDay(new Date(e.created));
const within=(date,through)=>/^\d{4}-\d{2}-\d{2}$/.test(date)&&date<=through;
const hasWords=e=>Boolean(words(e).trim());
export function recordedYears(data,through=localDay()){
 const years=new Set();
 for(const {day} of data.log)if(within(day,through))years.add(yearOf(day));
 for(const entry of data.writing.entries){
  const day=creation(entry);
  if(within(day,through)&&hasWords(entry))years.add(yearOf(day));
 }
 return [...years].sort((a,b)=>b-a);
}
export function featuredYear(years,day){
 const year=yearOf(day);
 if(day.slice(5,7)==='12'&&years.includes(year))return year;
 if(day.slice(5,7)==='01'&&years.includes(year-1))return year-1;
 return null;
}
export function optionsFor(data,day,requested){
 const years=recordedYears(data,day),now=yearOf(day);
 const choices=years.includes(now)?years:[now,...years];
 return {choices,year:choices.includes(requested)?requested:(featuredYear(years,day)??years[0]??now)};
}
export const daysInMonth=(year,i)=>new Date(year,i+1,0).getDate();
const peak=values=>{
 const max=Math.max(...values);
 const tops=values.flatMap((v,i)=>v===max&&v>0?[i]:[]);
 return {max,tops,first:tops[0],unique:tops.length===1};
};
const period=h=>h<5?3:h<12?0:h<17?1:h<21?2:3;

// Sessions retain the diary date saved on start. Journal records store creation
// timestamps only. Deliberately omit all personal text, IDs and metadata.
export function yearFacts(data,year,through=localDay()){
 const first=year+'-01-01',last=year+'-12-31',until=through<last?through:last;
 const calendar=Array.from({length:12},newMonth);
 const daily=new Set(),formal=new Map(),moments=new Map(),parts=[0,0,0,0],week=Array(7).fill(0);
 let total=0,sessions=0,shortCount=0,shortTime=0,longest=null;
 for(const {day,seconds,start,practice} of data.log){
  if(day<first||day>until)continue;
  const p=historyItem(practice);
  const group=p.instruction?moments:formal;
  if(p.instruction){shortCount++;shortTime+=seconds}
  if(!group.has(practice))group.set(practice,{key:practice,name:p.title,seconds:0,visits:0});
  const row=group.get(practice);
  row.seconds+=seconds;row.visits++;
  const month=calendar[Number(day.slice(5,7))-1];
  if(!daily.has(day))month.days++;
  month.seconds+=seconds;
  daily.add(day);
  parts[period(new Date(start).getHours())]++;week[dateOf(day).getDay()]++;
  total+=seconds;sessions++;
  if(!longest||seconds>longest.seconds||(seconds===longest.seconds&&day<longest.day))
    longest={day,seconds,name:p.title};
 }
 let streak=0,previous,from;
 const best={days:0,from:null,to:null};
 for(const date of [...daily].sort()){
  const n=dayNumber(date);
  if(n!==previous+1){streak=0;from=date}
  streak++;previous=n;
  if(streak>best.days)Object.assign(best,{days:streak,from,to:date});
 }
 const rank=rows=>[...rows.values()].sort((a,b)=>b.seconds-a.seconds||b.visits-a.visits||a.name.localeCompare(b.name,'en'));
 const writing={poems:0,fragments:0,complete:0,days:0,entries:0};
 const writingDates=new Set(),writingByMonth=Array(12).fill(0);
 for(const e of data.writing.entries){
  const day=creation(e);
  if(!within(day,until)||day<first||!hasWords(e))continue;
  if(!writingDates.has(day))writingByMonth[Number(day.slice(5,7))-1]++;
  writingDates.add(day);
  writing.entries++;
  if(e.kind==='fragment')writing.fragments++;
  else{writing.poems++;if(e.complete)writing.complete++}
 }
 writing.days=writingDates.size;
 return {year,until,partial:until<last,total,sessions,shortCount,shortTime,days:daily.size,
  calendar,best,longest,parts,week,writing,topWriting:peak(writingByMonth),formal:rank(formal),moments:rank(moments),
  topPart:peak(parts),topMonth:peak(calendar.map(m=>m.days)),topDay:peak(week),
  empty:!sessions&&!writing.entries};
}

// Explicitly labelled example for a new diary. Never passed to storage or export.
export function sampleYear(year,through=localDay()){
 const log=[],entries=[];
 let seed=941;
 const random=()=>{seed=(Math.imul(48271,seed)+17)>>>0;return seed/4294967296};
 for(let i=0;i<12;i++){
  for(let d=1;d<=daysInMonth(year,i);d++){
   const date=new Date(year,i,d),day=localDay(date);
   if(day>through)continue;
   if(d===1||random()<(i===6 ? .78 : .36)){
    date.setHours(random()<.55?7:random()<.6?15:19,15);
    const practice=['breath','breath','breath','kindness','walking','satipatthana'][Math.floor(random()*6)];
    log.push({day,practice,start:date.getTime(),seconds:(practice==='breath'?20:10)*60});
    if(random()<.23)log.push({day,practice:'steps',start:date.setHours(18),seconds:120});
   }
   if((!i&&d===1)||random()<.07){
    const poem=random()<.7;
    entries.push({created:date.getTime(),kind:poem?'poem':'fragment',complete:poem&&random()<.65,lines:['sample','',''],text:'sample'});
   }
  }
 }
 return yearFacts({log,writing:{entries}},year,through);
}
export function chapters(f){
 if(f.empty)return ['empty'];
 const pages=['cover'];
 if(f.sessions){
  pages.push('time');
  if(f.sessions>1)pages.push('practice');
  if(f.sessions>1)pages.push('rhythm');
  if(f.days>1)pages.push('days');
  if(f.sessions>1)pages.push('longest');
 }
 if(f.writing.entries)pages.push('poetry');
 return pages.concat('verse','recap');
}

// Short original pieces for the review. Index by the seasons of the northern
// calendar. The selected verse has no access to the writer's lines or notes.
const poems={
 breath:[
  ['the window opens—','a breath of snowmelt','in the curtains'],
  ['summer dusk—','the screen door breathes','against its latch'],
  ['first cold morning—','my breath on the glass','clears from the edges'],
  ['winter platform—','each breath briefly','in the light']
 ],
 kindness:[
  ['spring rain—','a stranger tilts her umbrella','a little my way'],
  ['at the bus stop','we both move over—','a patch of shade'],
  ['harvest moon—','two pears left','on the doorstep'],
  ['after the snowfall','one set of shovel marks','between our doors']
 ],
 walking:[
  ['snowmelt—','a strip of sky','between my boots'],
  ['one more step—','the grasshopper lands','one more step away'],
  ['walking home—','the same dry leaf','passes me again'],
  ['the way back—','snow already softening','my footprints']
 ],
 satipatthana:[
  ['morning thaw—','the space between drips','grows smaller'],
  ['a passing cloud—','the warmth of the stone','under my palm'],
  ['the branch springs back—','one yellow leaf','still falling'],
  ['frost on the pane—','a fingertip opens','a little sky']
 ],
 open:[
  ['early spring—','a blade of grass','lifts the old leaves'],
  ['evening light—','a dragonfly rests','on its own shadow'],
  ['empty bench—','a maple leaf turns','in the wind'],
  ['fresh snow—','the hush after','the furnace stops']
 ]
};
export function yearVerse(f){
 const peak=f.sessions?f.topMonth:f.topWriting;
 const month=peak.first;
 const season=Math.floor(((month+10)%12)/3); // March is the first month of spring.
 const leader=f.formal[0];
 const key=leader&&leader.seconds!==f.formal[1]?.seconds&&Object.hasOwn(poems,leader.key)?leader.key:'open';
 return {month,key,season,lines:poems[key][season]};
}
