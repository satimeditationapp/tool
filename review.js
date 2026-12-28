import {icon,enso} from './icons.js';
import {localDay} from './core.js';
import {chapters,yearVerse,yearFacts,optionsFor,sampleYear,recordedYears,featuredYear,months,weekdays,periods,prettyDate,shortDate,number,count,timeText} from './year.js';
import {drawPoster,posterText,coverArt,periodArt} from './year-art.js';

const titles={empty:'Year in review',cover:'Your year',time:'Time in practice',practice:'Practices',rhythm:'Time of day',days:'Practice days',longest:'Longest session',poetry:'Haiku journal',verse:'A haiku for you',recap:'Your summary'};
const tone={empty:'day',cover:'day',time:'deep',practice:'peach',rhythm:'morning',days:'grass',longest:'midnight',poetry:'paper',verse:'paper',recap:'paper'};
const numeral=value=>`<h1 class="yr-metric${String(value).length>8?' compact':''}">${value}</h1>`;
const line=value=>`<p class="yr-copy">${value}</p>`;
const over=value=>`<div class="yr-tag">${value}</div>`;
const scene=style=>`<canvas class="yr-scene" aria-hidden="true" data-scene="${style}"></canvas>`;
const seal=`<span class="yr-seal">${enso}Sati</span>`;
const asOf=f=>f.partial?'Through '+prettyDate(f.until):'January to December';
const meter=(text,value,max,label)=>`<div class="yr-meter"><div><span>${text}</span><b>${label}</b></div>
 <span class="yr-track"><i style="--length:${100*value/max}%"></i></span></div>`;
const pairs=items=>`<dl class="yr-pairs">${items.map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl>`;
const daysLabel=f=>count(f.days,'practice day');
const sessionLabel=f=>count(f.sessions,'session');
const pluralEntries=n=>count(n,'journal entry','journal entries');

export function invitation(data,today,seasonal=false){
 if(seasonal&&!['01','12'].includes(today.slice(5,7)))return '';
 const years=recordedYears(data,today);
 const year=seasonal?featuredYear(years,today):years[0]||Number(today.slice(0,4));
 if(!year)return '';
 return `<a class="yr-launch${seasonal?' yr-compact':''}" href="#review-${year}">
  <canvas aria-hidden="true" data-landscape="${year}"></canvas>
  <span class="yr-launch-label">${seasonal?'Your '+year+' in review':'Year in review'}</span>
  <span class="yr-launch-action">${icon('play',16)}${seasonal?'Explore':years.length?'View '+year:'Preview'}</span>
 </a>`;
}
export function paintInvitation(container){
 const canvas=container.querySelector('[data-landscape]');
 if(canvas)coverArt(canvas,{year:+canvas.dataset.landscape,days:0,writing:{entries:0}},'morning',true);
}

// Months are scaled to the number of days with at least one session.
function monthBars(f){
 const text=f.calendar.map((m,i)=>months[i]+' '+count(m.days,'day')).join(', ');
 return `<div class="yr-months" role="img" aria-label="Practice days by month. ${text}">${f.calendar.map((m,i)=>
   `<span class="${f.topMonth.tops.includes(i)?'peak':''}" title="${months[i]} · ${count(m.days,'practice day')}">
    <i style="--amount:${m.days/f.topMonth.max*100}%">${m.days?`<b>${m.days}</b>`:''}</i>${months[i][0]}</span>`).join('')}</div>`;
}
function displayYear(f){
 if(f.empty)return over('Year in review')+`<h1>Your ${f.year} begins here.</h1>`+
  line('Finish a session or write a haiku to start your review. You can also restore a Sati backup in Settings.')+
  scene('day')+`<p class="yr-aside">Your review uses records saved in this browser.</p>`;
 const on=asOf(f);
 return over(on)+`<h1>Your year<br>in ${f.sessions?'practice':'haiku'}</h1>`+
  scene('day')+`<p class="yr-lead">${f.sessions?sessionLabel(f)+' · '+daysLabel(f):pluralEntries(f.writing.entries)}</p>`+
  `<p class="yr-aside">Swipe or use the controls at your own pace.</p>`;
}
function timePage(f){
 const intro=f.sessions===1?`${f.longest.name} · ${prettyDate(f.longest.day)}`:`You made time for ${sessionLabel(f)} on ${count(f.days,'day')}.`;
 const context=f.shortCount?f.shortCount===f.sessions?'All of this time came from short mindfulness exercises.':
    `That includes ${timeText(f.shortTime)} from ${count(f.shortCount,'mindful moment')}.`:
    f.sessions>1?`An average session lasted ${timeText(Math.round(f.total/f.sessions))}.`:'There’s room to begin again with the next breath.';
 return over('Time in practice')+numeral(timeText(f.total))+line(intro)+
   `<div class="yr-rings" aria-hidden="true">${[0,1,2,3,4,5,6].map(i=>`<i style="--ring:${i}"></i>`).join('')}${icon('bowl',70)}</div>`+
   line(context);
}
function practicePage(f){
 const long=f.formal.length>0,ranking=long?f.formal:f.moments,first=ranking[0];
 const tie=ranking[1]?.seconds===first.seconds;
 const title=tie?'An even split':first.name;
 const text=tie?count(ranking.filter(p=>p.seconds===first.seconds).length,long?'practice':'exercise')+' tied for the most time.':
   `${timeText(first.seconds)} across ${count(first.visits,'session')}.`;
 const shown=ranking.slice(0,4);
 return over(long?'Most time in meditation':'Your mindful moments')+`<h1 class="yr-title">${title}</h1>`+line(text)+
   `<div class="yr-rank">${shown.map(p=>meter(p.name,p.seconds,first.seconds,timeText(p.seconds))).join('')}</div>`+
   (ranking.length>shown.length?line(`You explored ${count(ranking.length,long?'meditation':'exercise')} in all.`):'')+
   (long&&f.shortCount?`<p class="yr-aside">Short exercises count separately here.</p>`:'');
}
function rhythmPage(f){
 const top=f.topPart,period=periods[top.first];
 const title=top.unique?period+'s':'A changing rhythm';
 const words=top.unique?`${number(top.max)} of your ${sessionLabel(f)} began ${top.first===3?'at night':'in the '+period.toLowerCase()}.`:'You practised at different times of day.';
 const weekday=f.topDay.unique&&f.topDay.max>1?` You started the most sessions on ${weekdays[f.topDay.first]}s.`:'';
 return over('Your daily rhythm')+`<h1>${title}</h1>`+line(words+weekday)+
  scene(periodArt(f))+`<div class="yr-periods">${f.parts.map((n,i)=>`<div><b>${number(n)}</b><span>${periods[i]}</span></div>`).join('')}</div>`+
  `<p class="yr-aside">Session starts in your device’s local time.</p>`;
}
function daysPage(f){
 const best=f.best,top=f.topMonth;
 const text=top.unique?`Your most active month was ${months[top.first]}, with ${count(top.max,'practice day')}.`:
 `${count(top.tops.length,'month')} tied for the most practice days, with ${number(top.max)} each.`;
 const ending=`Your longest streak ran from ${shortDate(best.from)} to ${shortDate(best.to)}.`;
 const heading=best.days>1?count(best.days,'day')+' in a row':daysLabel(f);
 return over('Returning to practice')+`<h1 class="yr-title">${heading}</h1>`+
  (best.days>1?line(ending):line('Each day counted once, even when you practised several times.'))+
  monthBars(f)+line(text);
}
function longestPage(f){
 return over('Your longest session')+numeral(timeText(f.longest.seconds))+
   `<p class="yr-lead">${f.longest.name}</p>`+
   line(prettyDate(f.longest.day)+' · '+f.year)+scene('moon')+
   line('What do you remember about that day?');
}
function poetryPage(f){
 const w=f.writing;
 return over('Your haiku journal')+`<h1 class="yr-title">${pluralEntries(w.entries)}</h1>`+
   line(`You added to your journal on ${count(w.days,'day')} in ${f.year}.`)+
   `<div class="yr-willow" aria-hidden="true"></div>`+
   pairs([['Haiku started',number(w.poems)],['Now complete',number(w.complete)],['Fragments',number(w.fragments)]])+
   `<p class="yr-aside">Each poem counts once, however many times you revised it.</p>`;
}
function versePage(f){
 const {month,key,season,lines}=yearVerse(f);
 const peak=f.sessions?f.topMonth:f.topWriting;
 const why=peak.unique?'your most active month':'one of your most active months';
 const connection=months[month]+' was '+why+(f.sessions?' for practice.':' for writing.')+
  (key==='open'?'':' This verse reflects your time with '+(key==='satipatthana'?'Satipaṭṭhāna':f.formal[0].name.toLowerCase())+'.');
 return over('A haiku for you')+`<div class="yr-verse"><h1>${lines.join('<br>')}</h1><p>— Sati</p></div>`+
    scene(['morning','day','dusk','moon'][season])+
    `<p class="yr-aside">${connection}</p>`;
}
function recapPage(f){
 const w=f.writing;
 const stats=f.sessions?[['Practice time',timeText(f.total)],['Sessions',number(f.sessions)],['Practice days',number(f.days)],['Longest streak',count(f.best.days,'day')]]:
   [['Writing days',number(w.days)],['Haiku started',number(w.poems)],['Now complete',number(w.complete)],['Fragments',number(w.fragments)]];
 if(f.sessions&&f.formal.length&&f.formal[0].seconds!==f.formal[1]?.seconds)stats.push(['Most time',f.formal[0].name]);
 if(f.sessions&&w.entries)stats.push(['Journal entries',number(w.entries)]);
 return over(asOf(f))+`<h1 class="yr-title">${f.year} in review</h1>`+pairs(stats)+line('What would you like to carry into your next '+(f.sessions?'practice':'poem')+'?');
}
export function story(f,id){
 return ({empty:displayYear,cover:displayYear,time:timePage,practice:practicePage,rhythm:rhythmPage,days:daysPage,longest:longestPage,poetry:poetryPage,verse:versePage,recap:recapPage})[id](f);
}


// A single review stays in memory until the reader returns to the app.
export function makeReview({main,getData,download,close}){
 let active=false,page=0,pages=[],choices=[],facts=null,demo=false,preview=false,drag=null,file=null;
 const find=s=>main.querySelector(s);
 function release(){
  if(file?.url)URL.revokeObjectURL(file.url);
  file=null;
 }
 function present(year,example=false){
  const today=localDay();
  const opts=optionsFor(getData(),today,year);
  choices=opts.choices;
  facts=example?sampleYear(opts.year,opts.year+'-12-31'):yearFacts(getData(),opts.year,today);
  active=true;demo=example;preview=false;page=0;pages=chapters(facts);
  draw();
 }
 function move(step){
  if(!active||preview||step<0||step>=pages.length||page===step)return;
  page=step;draw();
 }
 const button=(op,label,style='')=>`<button type="button" data-review="${op}" class="yr-btn ${style}">${label}</button>`;
 function footer(id){
  if(preview)return button('return','Back','plain')+button('download',icon('download',18)+' Save PNG','download')+`<span id="yr-share"></span>`;
  if(id==='empty')return button('history','History','plain')+button('example','View example');
  if(id==='recap')return button('previous','Back','plain')+(demo?button('return-demo','My review'):button('image',icon('image',18)+' Save or share'))+
   `<button type="button" class="yr-replay" data-review="replay" aria-label="Replay review" title="Replay review">${icon('history',23)}</button>`;
  return page?button('previous','Back','plain')+`<span class="yr-count">${page+1} / ${pages.length}</span>`+button('next','Next'):
     button('summary','Summary','plain')+button('next',icon('play',17)+' Begin review');
 }
 function draw(){
  const id=pages[page],label=preview?'Save or share':titles[id];
  const y=facts.year;
  document.title=`Sati · ${demo?'Example · ':''}${y} in review`;
  release();drag=null;
  const year=choices.length>1&&!preview&&!demo?
   `<select id="yr-choice" aria-label="Review year">${choices.map(n=>`<option${n===y?' selected':''}>${n}</option>`).join('')}</select>`:`<span class="yr-year">${y}</span>`;
  const content=preview?`<h1 class="yr-share-head">Save or share</h1>
    <div class="yr-print"><canvas id="yr-poster" role="img" aria-label="${posterText(facts)}"></canvas></div>
    <p class="yr-aside" id="yr-status" role="status">Preparing your image…</p>`:story(facts,id);
  const action=demo?button('return-demo','End example','sample-end'):'';
  main.innerHTML=`<div class="yr-stage"><section aria-label="${demo?'Example ':''}${y} year in review" class="yr-panel ${preview?'yr-paper':'yr-'+tone[id]} yr-page-${preview?'poster':id}">
    <header class="yr-controls">${seal}${action}${year}
     <button type="button" data-review="close" class="yr-close" title="Close review" aria-label="Close review">${icon('x',23)}</button></header>
    ${pages.length>1&&!preview?`<div class="yr-progress" aria-hidden="true">${pages.map((_,i)=>`<span class="${i<=page?'lit':''}"></span>`).join('')}</div>`:''}
    <div class="yr-scroll" tabindex="-1" role="group" aria-label="${preview||facts.empty?'':(page+1)+' of '+pages.length+' · '}${label}">
    ${demo?'<b class="yr-example">Example data</b>':''}
    <div class="yr-story">${content}</div></div>
    <footer class="yr-footer">${footer(id)}</footer>
   </section></div>`;
  find('.yr-scroll').focus({preventScroll:true});
  const scene=find('canvas[data-scene]');
  if(scene)coverArt(scene,facts,scene.dataset.scene);
  if(preview){
   find('.download').disabled=true;
   prepare(find('#yr-poster'),facts);
  }
 }
 async function prepare(canvas,source){
  const status=find('#yr-status');
  try{
   await Promise.allSettled([document.fonts?.load('72px Lora'),document.fonts?.load('600 36px DM')]);
   if(!canvas.isConnected)return;
   drawPoster(canvas,source);
   const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
   if(!canvas.isConnected)return;
   if(!png)throw Error('No PNG');
   const name=`Sati-${source.year}-in-review.png`;
   file={name,png,url:URL.createObjectURL(png)};
   // A real image also supports press-and-hold saving in mobile browsers.
   const image=new Image();
   image.alt=posterText(source);
   image.onload=()=>{if(canvas.isConnected)canvas.replaceWith(image)};
   image.src=file.url;
   find('.download').disabled=false;
   status.textContent='Only this image is shared. Your journal text stays private.';
   if(typeof File==='function'&&navigator.share&&navigator.canShare){
    const candidate=new File([png],name,{type:'image/png'});
    try{
     if(navigator.canShare({files:[candidate]})){
      file.upload=candidate;
      find('#yr-share').innerHTML=button('share',icon('share',17)+' Share');
      find('.download').classList.add('plain');
     }
    }catch{}
   }
  }catch{
   if(!canvas.isConnected)return;
   status.textContent='The image could not be prepared. Go back and try again.';
   find('.yr-print').hidden=true;
  }
 }
 async function share(){
  if(!preview||!file?.upload||demo)return;
  const status=find('#yr-status'),button=find('[data-review="share"]');
  button.disabled=true;
  try{await navigator.share({files:[file.upload],title:'My '+facts.year+' in review'})}
  catch(err){if(err.name!=='AbortError')status.textContent='Sharing is unavailable here. Save the PNG to share it yourself.'}
  finally{button.disabled=false}
 }
 main.addEventListener('click',event=>{
  if(!active)return;
  const action=event.target.closest('button[data-review]')?.dataset.review;
  switch(action){
   case 'next':move(page+1);break;
   case 'previous':move(page-1);break;
   case 'replay':move(0);break;
   case 'summary':move(pages.length-1);break;
   case 'close':close();break;
   case 'history':close('history');break;
   case 'example':present(facts.year,true);break;
   case 'return-demo':present(facts.year);break;
   case 'image':if(!demo&&!facts.empty){preview=true;draw()}break;
   case 'return':preview=false;draw();break;
   case 'download':if(preview&&!demo&&file)download(file.png,file.name,'image/png');break;
   case 'share':share();break;
  }
 });
 main.addEventListener('change',e=>{
  if(!active||e.target.id!=='yr-choice')return;
  const next=+e.target.value;if(!choices.includes(next))return;
  history.replaceState(history.state,'','#review-'+next);
  present(next);
 });
 window.addEventListener('keydown',e=>{
  if(!active||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('select')||document.querySelector('dialog[open]'))return;
  if(e.key==='Escape'){
   e.preventDefault();
   if(preview){preview=false;draw()}else if(demo)present(facts.year);else close();
   return;
  }
  if(preview)return;
  const go={ArrowRight:page+1,ArrowLeft:page-1,Home:0,End:pages.length-1};
  if(Object.hasOwn(go,e.key)){e.preventDefault();move(go[e.key])}
 });
 main.addEventListener('pointerdown',e=>{
  if(!active||preview||!e.isPrimary||e.button!==0||!e.target.closest('.yr-scroll')){drag=null;return}
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  e.target.setPointerCapture?.(e.pointerId);
 });
 main.addEventListener('pointercancel',()=>{drag=null});
 main.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;drag=null;
  if(Math.abs(x)>44&&Math.abs(x)>Math.abs(y)*1.5)move(page+(x<0?1:-1));
 });
 return {open:present,leave(){active=false;release();drag=facts=null;preview=demo=false}};
}
