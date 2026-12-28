// Everything in this module works without an account or a network connection.
export const seasons=['Spring','Summer','Autumn','Winter','New Year'];
export const emptyWriting=()=>({counter:false,entries:[]});
export const fields=['location','weather','season','notes'];
export const blank=(kind,id,now=Date.now())=>({
 id,kind,created:now,updated:now,favourite:false,complete:false,
 lines:['','',''],text:'',location:'',weather:'',season:'',notes:'',versions:[]
});
export const words=e=>e.kind==='fragment'?e.text:e.lines.join('\n');
export const hasContent=e=>Boolean([words(e),...fields.map(k=>e[k])].join('').trim());
export const category=e=>e.kind==='fragment'?'Fragments':e.complete?'Completed':'Drafts';
export const label=e=>e.kind==='fragment'?'Fragment':e.complete?'Completed':'Draft';
export function snapshot(e){
 const {updated,lines,text,location,weather,season,notes,complete}=e;
 return {updated,lines:[...lines],text,location,weather,season,notes,complete};
}
export const same=(a,b)=>Boolean(a&&b)&&[...fields,'complete','text'].every(k=>a[k]===b[k])&&a.lines.every((s,i)=>s===b.lines[i]);
// Snapshot once per editing session, and whenever the writer asks to keep a version.
export function remember(e){
 if(!hasContent(e)||same(e,e.versions[0]))return false;
 e.versions.unshift(snapshot(e));return true;
}
export function restoreVersion(e,index,at=Date.now()){
 const v=e.versions[index];
 if(!v||same(v,e))return false;
 remember(e);
 Object.assign(e,snapshot(v),{updated:at});return true;
}
export const asLines=str=>{
 const [a='',b='',...rest]=str.replace(/\r\n?/g,'\n').split('\n');
 return [a,b,rest.join(' ')];
};
export function fromFragment(e,id,now=Date.now()){
 const poem=blank('poem',id,now);
 for(const k of fields)poem[k]=e[k];
 poem.lines=asLines(e.text);
 return poem;
}
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
export function findEntries(entries,{group='All',season='',star=false,q=''}={}){
 const tokens=fold(q).trim().split(/\s+/).filter(Boolean);
 return entries.filter(e=>{
  if((group!=='All'&&category(e)!==group)||(star&&!e.favourite)||(season&&e.season!==season))return false;
  if(!tokens.length)return true;
  const hay=fold([words(e),...fields.map(k=>e[k])].join(' '));
  return tokens.every(t=>hay.includes(t));
 }).sort((a,b)=>b.created-a.created||b.updated-a.updated);
}
const time=n=>Number.isSafeInteger(n)&&n>=0&&n<=8640000000000000;
export function parseWriting(w){
 const ids=new Set(),bad=()=>{throw new Error('Invalid haiku journal')};
 if(!w||typeof w.counter!=='boolean'||!Array.isArray(w.entries))bad();
 function check(e,fragment){
  if(!e||!time(e.updated)||typeof e.complete!=='boolean'||typeof e.text!=='string'||!Array.isArray(e.lines)||e.lines.length!==3||
    !e.lines.every(t=>typeof t==='string'&&!/[\r\n]/.test(t))||!fields.every(k=>typeof e[k]==='string')||
    (e.season&&!seasons.includes(e.season))||(fragment?(e.complete||e.lines.some(Boolean)):e.text!==''))bad();
  return snapshot(e);
 }
 const entries=w.entries.map(e=>{
  if(!e||typeof e.id!=='string'||!/^[a-zA-Z0-9-]{1,90}$/.test(e.id)||ids.has(e.id)||!time(e.created)||
    !['poem','fragment'].includes(e.kind)||typeof e.favourite!=='boolean'||!Array.isArray(e.versions))bad();
  ids.add(e.id);const fragment=e.kind==='fragment';
  return {id:e.id,kind:e.kind,created:e.created,favourite:e.favourite,...check(e,fragment),versions:e.versions.map(v=>check(v,fragment))};
 });
 return {counter:w.counter,entries};
}

// English pronunciation varies. This is a lightweight aid for reading a line aloud.
const special=new Map();
for(const [n,list] of [
 [1,'air are been blue breath breathe cough cold eye eyes hours hour fire fires friend friends grass heart hearts ice leaves life light lights love moon night nights one once our rain rise said says sky snow some through time two use voice warm were white wind winds world you your'],
 [2,'again autumn beauty beneath blossom blossoms broken cattail cattails cherry children city colour colours coming cricket crickets evening every falling flower flowers forest haiku hazy heaven heavy higher icy into kigo listen maple morning mountain mountains ocean poem poems quiet raindrop raindrops rhythm river robin robins silence silent slowly summer swallow swallows toward water magpie magpies willow window windows winter yellow'],
 [3,'beautiful butterfly butterflies canada cicada cicadas edmonton everything firefly fireflies yesterday poetry quietly different family memories icicle icicles'],
 [4,'canadian impermanence meditation']
])for(const word of list.toLowerCase().split(' '))special.set(word,n);
function countWord(w){
 if(special.has(w))return special.get(w);
 if(w.length<3)return 1;
 let x=w.replace(/^y/,'').replace(/qu(?=[aeiou])/g,'q').replace(/([aeiou])y(?=[aeiou])/g,'$1j');
 if(/[^td]ed$/.test(x))x=x.slice(0,-2);
 else if(/[^sxz]es$/.test(x)&&!/(?:[cs]h|[cg]|[^aeiou]l)es$/.test(x))x=x.slice(0,-2);
 else if(/[^aeiouy]e$/.test(x)&&!/[^aeiouy]le$/.test(x))x=x.slice(0,-1);
 let n=(x.match(/[aeiouy]+/g)||[]).length;
 n+=(x.match(/ia|io(?!n)|ua|eo/g)||[]).length;
 return Math.max(1,n);
}
export function estimate(line){
 const tokens=fold(line).replace(/[’']/g,'').match(/[a-z]+/g)||[];
 return tokens.reduce((sum,w)=>sum+countWord(w),0);
}
