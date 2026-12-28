import {makeReview,invitation,paintInvitation} from './review.js';
import {createHaiku} from './haiku.js';
import {icon as I,enso} from './icons.js';
import {practices,pauses,verses,lookup,historyItem,sources,prompts,cueFile,reflections} from './content.js';
import {localDay,dateOf,shift,clock,span,schedule,summary,period,displays,newConfig,newData,validConfig,isRetired,validStored,validDay,parseBackup,prepareRestore,restoreRecords,calendarFile,elapsed,limit,nextCue} from './core.js';
const $=s=>document.querySelector(s), main=$('#main'), sheet=$('#sheet'), bar=$('#bar');
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const plural=(n,str)=>n+' '+str+(n===1?'':'s');
const pretty=(day,opt={month:'long',day:'numeric',weekday:'long'})=>dateOf(day).toLocaleDateString('en-CA',opt);
const startOfWeek=day=>shift(day,-((dateOf(day).getDay()+6)%7));
const prefix='sati-v1:'+new URL('./',location.href).pathname+':', KEY=prefix+'journal', RUN=prefix+'run';
const themes=['System','Light','Dark'];
const routes={today:'Today',meditate:'Meditate',mindfulness:'Mindfulness',history:'History'};
const media=matchMedia('(prefers-color-scheme: dark)');
const say=(msg)=>{const line=$('#status');if(sheet.open){const info=$('#inlineStatus');if(info){info.hidden=false;info.textContent=msg;return}}line.textContent=msg;line.classList.add('shown');clearTimeout(say.id);say.id=setTimeout(()=>line.classList.remove('shown'),3300)};
const notice=msg=>{const el=$('#warning');el.hidden=!msg;el.textContent=msg};
let data=newData(), locked=false, recover=false;
try{
 const existing=localStorage.getItem(KEY);
 if(existing){try{data=parseBackup(existing)}catch{locked=true;notice('Sati could not open the saved data. The original is untouched. Save a copy in Settings before restoring a backup.')}}
 else localStorage.setItem(KEY,JSON.stringify(data));
}catch{notice('Device storage is unavailable. Save a backup before leaving.')}
function persist(next=data,replace=false){
 if(locked&&!replace)return false;
 try{localStorage.setItem(KEY,JSON.stringify(next));if(replace){locked=false;notice('')}return true}
 catch{notice('Changes could not be saved on this device. Export a backup before leaving.');return false}
}
function useTheme(){
 const dark=data.theme==='System'?media.matches:data.theme==='Dark';
 document.documentElement.dataset.theme=dark?'dark':'light';
 document.querySelector('[name="theme-color"]').content=dark?'#171c19':'#f9f9f5';
}
media.addEventListener?.('change',useTheme);useTheme();
let today=localDay(), current='today', tab='exercises', selected=today, stats='Week', statsDay=today;
let config={...data.last}, run=null, wake=null, installPrompt=null, cacheState='Preparing offline access…', modalBack=null, candidate=null;
const iconButton=(label,op,icon,size=21,extra='')=>`<button title="${label}" aria-label="${label}" class="icon-btn ${extra}" data-do="${op}">${I(icon,size)}</button>`;
const btn=(text,op,cl='sub',ico='')=>`<button class="btn ${cl}" data-do="${op}">${ico?I(ico,19):''}${text}</button>`;
const tag=(mark)=>`<span class="tag">${I(mark,23)}</span>`;
const chipRow=(items,selection,op)=>`<div class="chips">${items.map(s=>`<button aria-pressed="${s===selection}" data-do="${op}:${s}">${s}</button>`).join('')}</div>`;
function source(id){
 const {title,author,url,pages}=sources[id];
 const publication=url?`<a href="${url}" target="_blank" rel="noreferrer">${title}</a>`:`<cite>${title}</cite> · ${pages}`;
 return `<span class="practice-source">${author} · ${publication}</span>`;
}
const details=(head,text,op,mark='')=>`<button class="row" data-do="${op}">${mark?tag(mark):''}<span class="grow"><b>${head}</b>${text?`<small>${text}</small>`:''}</span>${I('next',17)}</button>`;
const toggle=(title,name,on)=>`<label class="toggle"><span>${title}</span><input type="checkbox" role="switch" data-field="${name}" ${on?'checked':''}></label>`;
const tune=(cfg)=>`<span>${I('clock',18)} ${cfg.minutes?cfg.minutes+' min':'Open-ended'}</span><i></i><span>${I(cfg.voice?'voice':'bowl',19)} ${cfg.voice?'Spoken prompts':cfg.opening||cfg.closing||cfg.interval?'Bells only':'Silent'}</span>`;
const haiku=createHaiku({state:()=>data.writing,commit:()=>persist(),canWrite:()=>!locked,dialog,closeSheet,say,safe,download});
let reviewOrigin=null;
const review=makeReview({main,getData:()=>data,download,close:(to)=>{
 const origin=reviewOrigin;
 if(!to&&origin&&window===window.top){window.history.back();return}
 const destination=to||(origin?origin.hash.slice(1)||'today':'history');
 window.history.replaceState(null,'','#'+destination);
 reviewOrigin=null;render();window.scrollTo(0,origin?.y||0);
 (main.querySelector('.yr-launch')||main).focus({preventScroll:true});
}});
const reviewHash=()=>/^#review(?:-(\d{4}))?$/.exec(location.hash);
function route(){
 let hash=location.hash.slice(1);
 if(hash==='haiku'){current='mindfulness';tab='haiku';return}
 if(tab==='haiku')tab='exercises';
 if(!Object.hasOwn(routes,hash))hash='today';
 current=hash;
}
function goto(to){
 if(run)return;
 closeSheet();
 if(current!==to)location.hash=to;
 else{render();window.scrollTo(0,0)}
}
window.addEventListener('hashchange',e=>{
 if(run)return;
 const back=reviewOrigin;
 if(reviewHash()&&e.oldURL&&['#today','#history',''].includes(new URL(e.oldURL).hash))
   reviewOrigin={hash:new URL(e.oldURL).hash,y:window.scrollY};
 if(!reviewHash())reviewOrigin=null;
 closeSheet();render();
 if(reviewHash())return;
 if(back&&location.hash===back.hash){
  window.scrollTo(0,back.y);
  main.querySelector('.yr-launch')?.focus({preventScroll:true});
 }else{window.scrollTo(0,0);main.focus({preventScroll:true})}
});
function header(){
 bar.innerHTML=`<div class="wrap bar"><a href="#today" class="brand" aria-label="Sati home">${enso}Sati</a>
 <nav aria-label="Main">${Object.entries(routes).map(([k,v])=>`<a href="#${k}" ${k===current?'aria-current="page"':''}>${I(k,21)}${v}</a>`).join('')}</nav>
 <div class="tools">${iconButton('Daily reminder','reminder','bell',22)}${iconButton('Settings','settings','settings',22)}</div></div>`;
}
function render(){
 if(run)return;
 if(today!==localDay()){if(selected===today)selected=localDay();if(statsDay===today)statsDay=localDay()}
 today=localDay();
 const reviewPath=reviewHash();
 if(reviewPath){
  bar.hidden=true;document.body.className='in-review';
  review.open(Number(reviewPath[1]));return;
 }
 review.leave();route();
 document.body.className='';bar.hidden=false;header();
 document.title='Sati · '+(tab==='haiku'?'Haiku':routes[current]);
 main.innerHTML=`<div class="wrap page">${({today:home,meditate:meditate,mindfulness:mindfulness,history:historyView})[current]()}</div>`;
 paintInvitation(main);
}
function dialog(title,inside,back=null,large=false){
 modalBack=back;
 sheet.className=large?'wide':'';
 sheet.innerHTML=`<div class="modal-head">${back?iconButton('Back','back','prev'):''}<h2 id="sheetTitle" tabindex="-1">${title}</h2>${iconButton('Close','close','x')}</div><div class="modal-body"><div id="inlineStatus" class="accent" role="status" hidden></div>${inside}</div>`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('#sheetTitle').focus({preventScroll:true});
}
function closeSheet(){
 if(lastPreview)stopSounds();if(sheet.open)sheet.close();modalBack=null;
}
function back(){if(modalBack){stopSounds();modalBack()}else closeSheet()}
sheet.addEventListener('cancel',e=>{e.preventDefault();back()});
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSheet()}});
function dailyConfig(){
 const p=schedule(data.first,today).practice,c={...data.last,practice:p.id};
 delete c.name;return c;
}
const sprig=`<svg viewBox="0 0 172 170" class="sprig" aria-hidden="true" fill="currentColor">
<g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M163 186Q145 100 52 41M137 126Q123 83 119 57M110 94Q69 79 44 80M151 157Q105 127 70 129" stroke-width="2"/><path d="M87 69Q77 57 78 18M133 118Q95 89 59 106M146 140Q149 114 160 79M61 80 31 69"/></g>
<path d="M66 51C42 44 30 36 20 12q31 7 46 39Zm14-13Q62 15 75 2q11 15 5 36ZM95 72Q75 39 100 18q7 21-5 54Zm-16 10Q52 91 35 87q17-14 44-5ZM53 77Q23 73 12 58q25-2 41 19Zm73 6q-23-29 0-58q11 34 0 58Zm-10 17q-32-19-31-39 26 5 31 39Zm11 13q-10-31 21-57-3 31-21 57Zm-20-14q-25 22-59 12 26-19 59-12Zm42 38q-9-38 17-57 4 26-17 57Zm-33 1q-39 8-63-16 32-2 63 16Zm30 15q-33 9-45-4 24-6 45 4Z"/></svg>`;
function shortRow(p){
 return `<button class="row moment" data-do="pauseGuide:${p.id}">${tag(p.mark)}<span class="grow">${p.title}</span><span class="duration">${p.minutes} min</span>${I('next',17)}</button>`;
}
function home(){
 const {practice:p,thought,key,short}=schedule(data.first,today);
 const cfg=dailyConfig(), reflection=p.thoughts[thought], logs=period(data.log,today,today);
 return `<div class="page-head"><h1>Today</h1><time datetime="${today}">${pretty(today)}</time>
 ${logs.total?`<button class="today-count" data-do="todayLog">${I('check',16)}${span(logs.total)} today</button>`:''}</div>
 <section class="hero">
 <div class="hero-main">
 <div class="kicker">${I('meditate',23)} Suggested practice</div>
 <h2>${p.title}</h2><div class="meta">${tune(cfg)}</div>
 <div class="actions">${btn('Begin practice','quick','primary','play')}${btn('Customize','custom','ghost','sliders')}</div>
 </div></section>
 ${invitation(data,today,true)}
 <div class="duo">
 <section class="card reflection">${sprig}<div class="section-head"><h2>${I('book',23)}Daily reflection</h2>${iconButton(data.saved.includes(key)?'Remove saved reflection':'Save reflection','saveThought:'+key,data.saved.includes(key)?'saved':'save',21)}</div>
 <p class="saying">${reflection[1]}</p>
 <button class="text-link" data-do="read:${key}">Read reflection ${I('next',15)}</button></section>
 <section class="card moments"><div class="section-head"><h2>Mindful moments</h2><button class="text-link" data-do="allPauses">View all</button></div><div class="rows">${short.map(shortRow).join('')}</div></section>
 </div>
 ${logs.total?`<section class="todays-log"><div class="section-head"><h2>Today’s sessions</h2><button class="text-link" data-do="todayLog">History</button></div>${logList(logs.rows)}</section>`:''}`;
}
function reflect(key){
 const {practice:p,text:t}=reflections[key],saved=data.saved.includes(key);
 dialog(t[0],`<p class="saying">${t[1]}</p><p>${t[2]}</p>
 <p class="small">${p?'A Sati reflection · '+p.title:'Saved from an earlier edition of Sati'}</p>
 <div class="actions">${p?btn('Explore practice','reflectGuide:'+p.id,'primary'):''}${btn(saved?'Saved':'Save','keep:'+key,'sub',saved?'saved':'save')}</div>`);
}
function meditate(){
 return `<div class="page-head"><h1>Meditate</h1></div>
 <div class="practice-layout"><div class="card library"><div class="section-head"><h2>Choose a practice</h2></div>
 <p class="practice-intro">In these four Theravāda practices, calm (samatha) and insight (vipassanā) develop together.</p>
 <div class="rows">${practices.map(p=>details(p.title,p.term+' · '+sources[p.id].author,'guide:'+p.id,p.mark)).join('')}</div></div>
 <aside><section class="card">
 <div class="section-head"><h2>${I('clock',22)}Meditation timer</h2></div>
 <h3 class="recent-title">${lookup(data.last.practice).title}</h3>
 <div class="meta">${tune(data.last)}</div>
 <div class="actions">${btn('Start','repeat','primary','play') }${btn('Customize','last','sub','sliders')}</div>
 </section>
 <section class="card"><div class="section-head"><h2>${I('save',21)}Presets</h2>${data.presets.length?iconButton('Create preset','createPreset','plus'):''}</div>
 ${data.presets.length?`<div class="rows">${data.presets.map((c,i)=>`<div class="preset">${details(safe(c.name),(isRetired(c)?'Choose a new practice':lookup(c.practice).title)+' · '+(c.minutes?c.minutes+' min':'Open-ended'),'preset:'+i)}${iconButton('Remove preset','delPreset:'+i,'trash',18)}</div>`).join('')}</div>`:`<p class="muted">Save a favourite practice, duration and bell settings for next time.</p>${btn('Create preset','createPreset','sub','plus')}`}
 </section></aside></div>`;
}
function guide(id,inline=false,returnTo=null){
 const previous=modalBack;
 const p=practices.find(item=>item.id===id);
 if(!p)return;
 const action=inline?btn('Back to settings','back','primary full'):btn('Set up meditation','setup:'+p.id,'primary full','sliders');
 dialog(p.title,`<div class="practice-guide">
  <div class="accent">${p.term} · ${sources[p.id].author}</div>
  <p>${p.about}</p>
  <ol role="list">${p.steps.map(([title,line],i)=>`<li><span class="step-number" aria-hidden="true">${i+1}</span><strong>${title}</strong> ${line}</li>`).join('')}</ol>
  <div class="note">${p.help}</div>
  <p class="small">${source(p.id)}</p>
 </div><div class="bottom">${action}</div>`,inline?()=>configure(config,previous):returnTo,true);
}
function pauseGuide(id){
 const p=lookup(id);
 dialog(p.title,`<div class="meta">${I('clock',18)} ${p.minutes} min · Mindful moment</div><p class="reading">${p.instruction}</p>
 <button class="text-link" data-do="pauseSource:${p.id}">${I('book',17)} ${lookup(p.practice).title} guide</button>
 <p class="small">Your usual opening bell, closing bell and display settings apply. A completed pause counts toward your practice history.</p>
 ${btn('Begin '+p.minutes+' min','startPause:'+id,'primary full','play')}`)
}
function mindfulness(){
 return `<div class="page-head"><h1>Mindfulness</h1></div>
 <div class="mind-tabs">${chipRow(['Exercises','Gāthās','Haiku','Saved'],({exercises:'Exercises',verses:'Gāthās',haiku:'Haiku',saved:'Saved'})[tab],'section')}</div>
 ${tab==='haiku'?haiku.view():tab==='exercises'?`<p class="intro">Choose a short practice for a pause in your day.</p><div class="tile-list">${pauses.map(p=>`<button class="card tile" data-do="pauseGuide:${p.id}">${tag(p.mark)}<h3>${p.title}</h3><span class="small">${p.minutes} min</span>${I('next',17)}</button>`).join('')}</div>`:
 tab==='verses'?`<p class="intro">Gāthās are short verses for everyday activities. Try saying a line silently with each breath.</p><div class="tile-list">${verses.map(([t,mark,verse])=>`<article class="card verse">${I(mark,24)}<h3>${t}</h3><p>${verse}</p></article>`).join('')}</div><p class="small">Sati’s original verses for everyday mindfulness.</p>`:
 data.saved.length?`<div class="tile-list saved-list">${data.saved.map(key=>{const t=reflections[key].text;return `<button class="card verse" data-do="read:${key}">${I('saved',19)}<h3>${t[0]}</h3><p>${t[1]}</p></button>`}).join('')}</div>`:`<div class="card empty">${I('save',30)}<h2>Saved reflections</h2><p>Use the bookmark on a daily reflection to keep it here.</p>${btn('Go to Today','home')}</div>`}`;
}

function logList(rows){
 return `<div class="rows">${rows.slice().sort((a,b)=>b.start-a.start).map(l=>`<div class="log row">${tag(historyItem(l.practice).mark)}
 <span class="grow"><b>${historyItem(l.practice).title}</b><small>${new Date(l.start).toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'})}</small></span><span class="duration">${span(l.seconds)}</span></div>`).join('')}</div>`;
}
function changeMonth(day,diff){
 const date=dateOf(day);date.setDate(1);date.setMonth(date.getMonth()+diff);return localDay(date)
}
function historyView(){
 const {streak,total}=summary(data.log,today), first=changeMonth(selected,0),end=shift(changeMonth(first,1),-1);
 const activeDays=new Set(data.log.map(l=>l.day)), entries=period(data.log,selected,selected);
 const days=[];
 for(let n=0;n<(dateOf(first).getDay()+6)%7;n++)days.push('<span></span>');
 for(let d=first;d<=end;d=shift(d,1)){
  const active=activeDays.has(d);
  days.push(`<button class="day ${active?'active':''} ${d===today?'now':''}" data-do="day:${d}" aria-label="${pretty(d)}${active?', practised':''}" aria-pressed="${d===selected}" ${d>today?'disabled':''}>${Number(d.slice(-2))}</button>`)
 }
 const s=stats==='Week'?startOfWeek(statsDay):changeMonth(statsDay,0),e=stats==='Week'?shift(s,6):shift(changeMonth(s,1),-1);
 const rangeLabel=stats==='Week'?pretty(s,{month:'short',day:'numeric'})+' – '+pretty(e,{month:'short',day:'numeric',year:'numeric'}):pretty(s,{month:'long',year:'numeric'});
 const group=period(data.log,s,e);
 return `<div class="page-head"><h1>History</h1><button class="text-link" data-do="todayLog">Today</button></div>
 <div class="summary"><div><span>Total practice</span><strong>${span(total)}</strong></div><div><span>Sessions</span><strong>${data.log.length}</strong></div><div><span>Current streak</span><strong>${plural(streak,'day')}</strong></div></div>
 ${invitation(data,today)}
 <div class="duo history">
 <div class="card"><div class="section-head"><h2>${pretty(first,{month:'long',year:'numeric'})}</h2>
 <div class="actions">${iconButton('Previous month','month:-1','prev',18)}${first===changeMonth(today,0)?disabledNext():iconButton('Next month','month:1','next',18)}</div></div>
 <div class="cal">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(w=>`<span>${w}</span>`).join('')}${days.join('')}</div><div class="key"><i></i> Practised</div>
 <div class="day-log"><h3>${selected===today?'Today':pretty(selected)}</h3>${entries.rows.length?logList(entries.rows):'<p class="muted">No sessions recorded for this day.</p>'}</div></div>
 <div class="card stats"><div class="section-head"><h2>Summary</h2>${chipRow(['Week','Month'],stats,'stat')}</div>
 <div class="section-head range">${iconButton('Previous period','range:-1','prev',18)}<b>${rangeLabel}</b>${e>=today?disabledNext():iconButton('Next period','range:1','next',18)}</div>
 <h2>${span(group.total)}</h2><p class="small">${plural(group.rows.length,'session')} · ${plural(group.days,'practice day')}</p>
 ${!group.total?`<p class="muted">After a session, you’ll see time by practice here.</p>${btn('Choose a practice','practices','sub','meditate')}`:`<div class="breakdown">${Object.entries(group.totals).sort((a,b)=>b[1]-a[1]).map(([id,n])=>`<div><div class="section-head"><b>${historyItem(id).title}</b><span>${span(n)}</span></div><progress aria-label="${historyItem(id).title}" value="${n}" max="${group.total}"></progress></div>`).join('')}</div>`}
 </div></div>`;
}
const disabledNext=()=>'<button disabled class="icon-btn" aria-label="No later period">'+I('next',18)+'</button>';
function choosePractice(recent,pid){
 const c={...recent,practice:pid,minutes:lookup(pid).minutes};
 if(c.interval>=c.minutes)c.interval=0;delete c.name;return c;
}
function configure(c,backto=null){
 const {name,...clean}=c;config={...clean};
 dialog('Session settings',`<form id="setup">
 <label class="field" for="practice">Practice<select id="practice">${practices.map(p=>`<option value="${p.id}" ${p.id===c.practice?'selected':''}>${p.title}</option>`).join('')}</select></label>
 <button type="button" class="text-link" data-do="instructions">${I('book',17)}Practice guide</button>
 <fieldset><legend>Duration</legend>
 <div class="options">${[5,10,15,20,30,0].map(m=>`<button type="button" data-do="duration:${m}" aria-pressed="${c.minutes===m}">${m||'Open'}</button>`).join('')}</div>
 <label id="minuteField" class="inline" ${c.minutes?'':'hidden'}>Minutes<input id="minutes" type="number" inputmode="numeric" min="1" max="1440" required value="${c.minutes||10}" ${c.minutes?'':'disabled'}></label>
 <p id="openHint" class="small" ${c.minutes?'hidden':''}>Open-ended sessions run until you finish them.</p></fieldset>
 <fieldset><legend>Sound</legend>
 <div class="section-head"><span>Bells</span><button type="button" class="text-link" data-do="testBell">${I('bowl',19)}Listen</button></div>
 ${toggle('Beginning bell','opening',c.opening)}${toggle('Ending bell','closing',c.closing)}
 ${toggle('Interval bells','interval',!!c.interval)}
 <label id="intervalField" class="inline" ${c.interval?'':'hidden'}>Every (minutes)<input type="number" inputmode="numeric" step="1" min="1" max="1440" id="interval" value="${c.interval||Math.max(1,Math.min(5,(c.minutes||6)-1))}" required ${c.interval?'':'disabled'}></label>
 <div class="section-head voice"><label for="voice">Spoken prompts</label><button type="button" class="text-link" data-do="testVoice">${I('voice',19)}Listen</button></div>
 <select id="voice">${[0,1,2,3,5,10,15].map(v=>`<option value="${v}" ${c.voice===v?'selected':''}>${v?'Every '+plural(v,'minute'):'Off'}</option>`).join('')}</select>
 <p class="small" id="cueNote"></p>
 <details class="transcript"><summary>Read the prompts</summary><div id="cueLines"></div></details></fieldset>
 <fieldset><legend>Meditation display</legend>
 <div class="options displays">${displays.map(d=>`<button type="button" data-do="display:${d}" aria-pressed="${c.display===d}">${d}</button>`).join('')}</div>
 <div class="small" id="displayNote"></div></fieldset>
 <div class="actions bottom"><button type="button" class="btn sub" data-do="savePreset">${I('save',18)}Save preset</button><button type="submit" class="btn primary">${I('play',17)}Begin</button></div></form>`,backto);
 syncSetup();
}
function syncSetup(){
 const interval=$('[data-field="interval"]').checked, open=$('#minutes').disabled;
 Object.assign(config,{practice:$('#practice').value,minutes:open?0:Number($('#minutes').value),interval:interval?Number($('#interval').value):0,opening:$('[data-field="opening"]').checked,closing:$('[data-field="closing"]').checked,voice:Number($('#voice').value)});
 $('#intervalField').hidden=!interval;$('#interval').disabled=!interval;
 $('#interval').setCustomValidity(interval&&config.minutes>0&&config.interval>=config.minutes?'Choose an interval shorter than the session, or turn off interval bells.':'');
 $('#minuteField').hidden=open;$('#openHint').hidden=!open;
 for(const b of document.querySelectorAll('[data-do^="duration:"]'))b.setAttribute('aria-pressed',String(Number(b.dataset.do.split(':')[1])===config.minutes&&(open||config.minutes>0)));
 for(const b of document.querySelectorAll('[data-do^="display:"]'))b.setAttribute('aria-pressed',String(b.dataset.do.split(':')[1]===config.display));
 $('#cueNote').textContent=config.voice&&!Number.isFinite(nextCue(config))?'Choose a duration of at least one minute.':config.voice?'First prompt at '+clock(nextCue(config))+' into your session. Three recorded prompts repeat in order. Prompts shift slightly to leave space for bells.':'No spoken guidance. You can preview a cue before deciding.';
 $('#cueLines').innerHTML=prompts[config.practice].map(line=>`<p>“${safe(line)}”</p>`).join('');
 $('#displayNote').textContent=({'Timer':open?'Shows elapsed time.':'Shows the countdown.','Progress':open?'No numbers. The ring completes one circle each minute.':'A ring fills as you sit. No countdown.','Ensō':'A still ink circle with the clock hidden.','Blank':'The screen goes dark. Tap anywhere to show the controls.'})[config.display];
}
function chooseReplacement(index){
 const preset=data.presets[index];
 if(!preset||!isRetired(preset))return;
 dialog('Choose a practice',`<p>The practice saved with “${safe(preset.name)}” has been retired. Choose a new one to keep this preset’s duration, bell, voice and display settings.</p>
 <div class="rows">${practices.map(p=>details(p.title,p.term,'reassign:'+index+':'+p.id,p.mark)).join('')}</div>`);
}
sheet.addEventListener('input',e=>{if(e.target.closest('#setup'))syncSetup()});
const savedPreset=(name)=>data.presets.findIndex(c=>c.name.trim().toLowerCase()===name.trim().toLowerCase());
function savePreset(){
 if(!$('#setup').reportValidity()||!validConfig(config))return;
 stopSounds();
 dialog('Save preset',`<form id="presetForm"><label class="field">Preset name<input maxlength="45" required type="text" id="presetName" placeholder="Morning sit" autocomplete="off"></label><p class="small">${lookup(config.practice).title} · ${config.minutes?config.minutes+' min':'Open-ended'} </p><div class="actions">${btn('Cancel','back','sub').replace('<button','<button type="button"')}<button type="submit" class="btn primary">Save preset</button></div></form>`,()=>configure(config));
}
function saveNamed(name,index){
 const c={...config,name};
 if(index===-1)data.presets.push(c);else data.presets[index]=c;
 persist();render();configure(config);say('Preset saved.');
}
function settings(){
 dialog('Settings',`<h3>Appearance</h3>${chipRow(themes,data.theme,'theme')}
 <div class="block">${toggle('Keep screen awake during practice','awake',data.awake)}
 <p class="small">${'wakeLock' in navigator?'Keep Sati visible for reliable timing and audio. Battery settings may override this option.':'Screen wake is unavailable in this browser. Adjust your screen timeout before you sit.'}</p></div>
 <div class="rows">${details('Daily reminder','Set up a repeat alert on your phone','reminder','bell')}
 ${details('Install Sati','Use the app offline on this device','install','meditate')}
 ${details('Backup and restore',plural(data.log.length,'session')+' · '+plural(data.presets.length,'preset')+' · '+journalCount(data),'backup','save')}
 ${details('Practice sources','Theravāda guides, reflections and audio','about','book')}</div>
 <p class="small" id="cacheText">${cacheState}</p>`)
}
const journalCount=d=>d.writing.entries.length+' journal '+(d.writing.entries.length===1?'entry':'entries');
function backup(){
 dialog('Backup and restore',`<p>History, presets, saved reflections, your haiku journal and settings live in this browser on this device. Clearing site data can remove them.</p>
 <div class="note">${plural(data.log.length,'session')} · ${plural(data.presets.length,'preset')} · ${plural(data.saved.length,'saved reflection')} · ${journalCount(data)}</div>
 <p>Keep your JSON backup somewhere private. Anyone with the file can read it.</p>
 <div class="stack">${btn(locked?'Download original data':'Download backup','export','primary full') }${btn('Choose backup to restore','import','sub full')}</div>
 <input type="file" accept="application/json,.json" id="importFile" hidden><p id="fileError" class="error" role="alert"></p>
 <p class="small">Restore replaces the current records after you confirm. Phone alarms and calendar events stay on your device.</p>`,settings);
}
function reminder(){
 dialog('Daily reminder',`<p>Choose a local time for a daily invitation to sit. Your phone can remind you even when Sati is closed.</p>
 <form id="remindForm"><label class="inline">Reminder time<input type="time" required id="remindTime" value="${data.reminder}"></label>
 <button type="submit" class="btn primary full">Download calendar reminder</button></form>
 <div id="reminderResult" role="status"></div>
 <p class="small">Open the .ics file in a compatible calendar, save the repeating event and check its alert. Changing or deleting an imported reminder happens in your calendar.</p>
 <div class="note"><b>Prefer a phone alarm?</b><br>In Clock, set an alarm for <span id="alarmTime">${timeText(data.reminder)}</span>, select every day and label it “Meditate”. This also works if your calendar can’t import files.</div>`)
}
function timeText(t){const d=new Date();d.setHours(...t.split(':').map(Number));return d.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'})}
function install(){
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 dialog('Install Sati',`<div class="note" id="cacheText">${cacheState}</div>
 ${installed?'<p>Sati is running as an installed app.</p>':`<p>Open this page in your phone’s browser.</p>${installPrompt?btn('Install app','prompt','primary full'):''}<h3>Android</h3><p>In Chrome, open the menu and choose <b>Add to Home screen</b>, then <b>Install</b> if offered.</p><h3>iPhone</h3><p>In Safari, use <b>Share</b>, then <b>Add to Home Screen</b>. Open it as a web app.</p>`}
 <p class="small">Open the installed app once online. Wait until Settings shows “Ready offline” before disconnecting. If you switch to a new address or browser, use a backup to bring your history with you.</p>`,settings)
}
function about(){
 dialog('Practice sources',`<p>These short guides adapt the teachings below. Calm (samatha) supports seeing clearly (vipassanā), and seeing change helps the mind let go.</p>
 <div class="source-list">${practices.map(p=>`<div><b>${p.title}</b><br>${source(p.id)}</div>`).join('')}</div>
 <p class="small">The page numbers refer to the PDF editions. The walking article opens online. You can read all four guides offline.</p>
 <h3>About the audio</h3><p>Sati’s bell and spoken reminders are AI-generated. Each practice has three optional prompts, written for Sati. The recordings work offline.</p>
 <p class="small">The reflections, short exercises and everyday verses are original writing. Sati 1.3 · Lora and DM Sans use the SIL Open Font License.</p>`,settings,true);
}
function download(content,name,type){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type}));
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
sheet.addEventListener('change',async e=>{
 const f=e.target;
 if(f.id==='remindTime'&&f.value)$('#alarmTime').textContent=timeText(f.value);
 if(f.id==='practice')stopSounds();
 if(f.dataset.field==='awake'){data.awake=f.checked;persist()}
 if(f.id==='importFile'&&f.files[0]){
  try{
   const file=f.files[0];if(file.size>15*1024*1024)throw Error();
   const next=prepareRestore(await file.text());
   if(!f.isConnected||!sheet.open)return;
   candidate=next;
   const {records,keepWriting:legacy}=next;
   dialog('Restore this backup?',`<p>This backup contains ${plural(records.log.length,'session')}, ${plural(records.presets.length,'preset')}, ${plural(records.saved.length,'saved reflection')}${legacy?'':' and '+journalCount(records)}.</p><p>${legacy?'This earlier backup will replace meditation records and settings. Your current haiku journal will stay on this device.':'Restoring replaces all current records on this device, including your haiku journal, earlier versions and settings.'}</p><div class="actions">${btn('Cancel','back')}${btn('Replace and restore','restore','primary')}</div>`,backup);
  }catch{if($('#fileError'))$('#fileError').textContent='This file could not be read as a Sati backup. Nothing was changed.';f.value=''}
 }
});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
window.addEventListener('appinstalled',()=>{installPrompt=null;say('Sati installed.')});

// Decode local recordings after a user gesture. A single output avoids overlapping prompts.
let context, playing, soundGeneration=0, soundBuffers=new Map(), lastPreview='';
function enableAudio(){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return false;
 try{if(!context)context=new Audio();if(context.state!=='running')context.resume().catch(()=>{});return true}catch{return false}
}
function cachedAudio(name){
 if(!soundBuffers.has(name)){
  const promise=fetch('./audio/'+name+'.mp3').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(a=>context.decodeAudioData(a));
  soundBuffers.set(name,promise);promise.catch(()=>soundBuffers.delete(name))
 }
 return soundBuffers.get(name)
}
function stopSounds(){
 soundGeneration++;lastPreview='';
 if(playing){
  const {gain,node}=playing,t=context.currentTime;
  try{gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(0,t,.022);node.stop(t+.12)}catch{}
  playing=null;
 }
 for(const b of document.querySelectorAll('.previewing')){b.classList.remove('previewing');b.innerHTML=b.dataset.original}
}
async function play(name,volume=1,trigger=null){
 const stop=trigger&&lastPreview===name;stopSounds();if(stop)return;
 const gen=soundGeneration;
 try{
  if(!enableAudio())throw Error();
  if(trigger){lastPreview=name;trigger.dataset.original=trigger.innerHTML;trigger.classList.add('previewing');trigger.innerHTML=I('stop',16)+'Stop'}
  const buffer=await cachedAudio(name);if(gen!==soundGeneration)return;
  if(context.state!=='running')await Promise.race([context.resume(),new Promise(resolve=>setTimeout(resolve,1200))]);
  if(gen!==soundGeneration)return;
  if(context.state!=='running')throw Error();
  const node=context.createBufferSource(),gain=context.createGain();
  gain.gain.value=volume;node.buffer=buffer;node.connect(gain);gain.connect(context.destination);
  playing={node,gain};node.onended=()=>{node.disconnect();gain.disconnect();if(gen===soundGeneration){playing=null;stopSounds()}};node.start();
 }catch{if(gen===soundGeneration){stopSounds();if(sheet.open){let p=$('#cueNote');if(p)p.textContent='Audio could not play. Check offline access and try again.'}else say('Audio unavailable. Check media settings and offline access.')}}
}
let holding=false;
async function keepAwake(){
 if(holding||!run||!data.awake||run.since===null||!navigator.wakeLock||document.hidden||wake)return;
 holding=true;
 try{
 const lock=await navigator.wakeLock.request('screen');
 if(!run||run.since===null||document.hidden){await lock.release();return}
 wake=lock;lock.addEventListener('release',()=>{if(wake===lock)wake=null})
 }catch{if(run)say('Screen wake unavailable. Check your screen timeout.')}
 finally{holding=false}
}
function letSleep(){let l=wake;wake=null;if(l)l.release().catch(()=>{})}
function stash(){
 try{if(run)sessionStorage.setItem(RUN,JSON.stringify(run));else sessionStorage.removeItem(RUN)}catch{}
}
function rememberSetup(c){
 const {name,...cfg}=c;
 if(validConfig(cfg)){data.last={...cfg};persist()}
}
function begin(c){
 if(!validConfig(c,true)||run)return;
 closeSheet();stopSounds();
 const at=Date.now();
 run={id:String(at)+'-'+Math.random().toString(36).slice(2),config:{...c},start:at,day:localDay(),base:0,since:at,next:nextCue(c),bell:0,cues:0};
 if(c.opening||c.closing||c.interval||c.voice){
  if(enableAudio()){
   if(c.opening||c.closing||c.interval)cachedAudio('bell');
   if(c.voice)prompts[c.practice].forEach((_,i)=>cachedAudio(cueFile(c.practice,i)));
  }
 }
 rememberSetup(c);stash();sessionView();keepAwake();
 if(c.opening)play('bell',.72);
}
let ticker,hideTimer;
function sessionView(){
 clearInterval(ticker);clearTimeout(hideTimer);
 const c=run.config,p=lookup(c.practice),blank=c.display==='Blank',paused=run.since===null;
 document.title='Sati · In practice';bar.hidden=true;document.body.className='in-session'+(blank?' dark-room':'');
 const showTime=c.display==='Timer';
 main.innerHTML=`<section class="session ${blank?'blank':''}" aria-label="Meditation in progress">
 <div class="session-head"><span class="kicker">${paused?'Paused':p.instruction?'Mindful moment':'Meditation'}</span><h1>${p.title}</h1></div>
 <div class="dial">${showTime?'<div id="time" role="timer"></div>':c.display==='Progress'?`<svg class="progress" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="50" pathLength="100"/><circle id="arc" cx="55" cy="55" r="50" pathLength="100" stroke-dasharray="100"/></svg>`:c.display==='Ensō'?enso:`<button class="touch" data-do="show" aria-label="Show session controls"></button>`}</div>
 <div class="session-actions">${blank?'<span class="small">Tap anywhere to show the controls</span>':''}
 <div class="actions">${btn(paused?'Resume':'Pause','toggleSession','primary',paused?'play':'pause') }${btn('Finish','finish','sub','stop')}</div>
 <div class="actions bottom-tools">${btn('Display','displays','ghost','eye')}${!p.instruction?btn(c.voice?'Voice on':'Voice off','voiceToggle','ghost','voice'):''}</div>
 </div></section>`;
 window.scrollTo(0,0);main.focus({preventScroll:true});reveal();tick();
 if(run)ticker=setInterval(tick,250);
}
function reveal(){
 clearTimeout(hideTimer);
 const s=$('.session.blank');if(!s)return;
 s.classList.remove('quiet');
 if(run?.since!==null&&!sheet.open)hideTimer=setTimeout(()=>s.classList.add('quiet'),4200);
}
document.addEventListener('pointerdown',()=>{if(run)reveal()});
document.addEventListener('keydown',e=>{if(run&&!sheet.open){reveal();if(e.key==='Escape'){e.preventDefault();askFinish()}}});
function tick(){
 if(!run)return;
 const ms=elapsed(run),len=limit(run),s=ms/1000,c=run.config;
 if(ms>=len){complete(Math.floor(len/1000));return}
 const timer=$('#time');if(timer)timer.textContent=clock(Number.isFinite(len)?Math.ceil((len-ms)/1000):Math.floor(s));
 const arc=$('#arc');if(arc)arc.style.strokeDashoffset=100*(1-(Number.isFinite(len)?ms/len:(s%60)/60));
 if(run.since===null)return;
 if(c.interval){
  const gap=c.interval*60,n=Math.floor(s/gap);
  if(n>run.bell){
   run.bell=n;if(s-gap*n<3)play('bell',.46);stash()
  }
 }
 if(c.voice&&s>=run.next){
  if(s-run.next<3)play(cueFile(c.practice,run.cues++),.94);
  run.next=nextCue(c,s);stash();
 }
}
function pauseRun(){
 if(run.since===null)return;
 run.base=elapsed(run);run.since=null;
 letSleep();stopSounds();stash()
}
function resumeRun(){
 if(!run||run.since!==null)return;
 enableAudio();run.since=Date.now();stash();keepAwake();
}
function askFinish(){
 const wasRunning=run.since!==null;
 pauseRun();sessionView();if(!run)return;
 const seconds=Math.floor(run.base/1000);
 dialog('Finish practice?',`<p>${lookup(run.config.practice).title} · ${span(seconds)}</p><div class="stack">
 ${seconds?btn('Finish and save','confirmFinish','primary full'):''}${btn('Return to practice','close','sub full') }${btn('Discard session','discard','ghost danger full')}</div>`);
 sheet.addEventListener('close',()=>{if(run&&wasRunning&&run.since===null){resumeRun();sessionView()}},{once:true});
}
function endRun(){
 const r=run;run=null;clearInterval(ticker);clearTimeout(hideTimer);letSleep();stopSounds();closeSheet();stash();render();window.scrollTo(0,0);
 return r;
}
function complete(seconds){
 if(!run)return;
 const r=endRun(),c=r.config;
 if(c.closing)play('bell',.72);
 if(!seconds)return;
 const done={practice:c.practice,seconds,day:r.day,start:r.start,id:r.id};
 if(!data.log.some(l=>l.id===done.id))data.log.push(done);
 const ok=persist();render();
 dialog('Practice complete',`<div class="complete">${enso}<h3>${historyItem(c.practice).title}</h3><p>${span(seconds)} · ${pretty(done.day)}</p>
 <p class="small">${ok?'Saved to your practice history.':'Session is in memory only. Export a backup before leaving.'}</p>
 <div class="stack">${btn('Done','close','primary full') }${btn('View history','viewLog:'+r.day,'ghost full')}</div></div>`);
}
function restoreRun(){
 let r;try{r=JSON.parse(sessionStorage.getItem(RUN))}catch{return}
 if(!r||typeof r.start!=='number'||!(validConfig(r.config,true)||validStored(r.config))||!validDay(r.day)||typeof r.id!=='string'||!Number.isFinite(r.start)||!(r.since===null||Number.isFinite(r.since))||!Number.isFinite(r.base)||data.log.some(l=>l.id===r.id))return;
 const taken=Math.min(elapsed(r),limit(r));r.base=taken;r.since=null;r.next=nextCue(r.config,taken/1000);
 recover=r;
 const retired=isRetired(r.config);
 dialog('Interrupted practice',`<p>${historyItem(r.config.practice).title} · ${span(Math.floor(taken/1000))}</p><p class="small">${retired?'This practice has been retired. You can still save the time you spent on it.':'The timer includes time away while running. Paused time is excluded.'}</p><div class="stack">${!retired&&taken<limit(r)?btn('Resume','recover','primary full'):''}${taken>=1000?btn('Save to history','saveRecovered','sub full'):''}${btn('Discard','forget','ghost full')}</div>`);
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(run)stash();return}
 if(run){tick();keepAwake();if(context?.state==='suspended')context.resume().catch(()=>{})}
 else if(today!==localDay()&&!sheet.open)render()
});
window.addEventListener('pagehide',()=>{if(run)stash();letSleep()});
window.addEventListener('pageshow',()=>{if(run)keepAwake()});
setInterval(()=>{if(!run&&!sheet.open&&today!==localDay())render()},30000);

sheet.addEventListener('submit',e=>{
 e.preventDefault();
 switch(e.target.id){
 case 'setup':syncSetup();if(validConfig(config))begin(config);break;
 case 'presetForm':{
   const name=$('#presetName').value.trim();if(!name){$('#presetName').value='';$('#presetName').reportValidity();return}
   const idx=savedPreset(name);
   if(idx<0)saveNamed(name,-1);
   else dialog('Replace preset?',`<p>Update “${safe(name)}” with these settings?</p><div class="actions">${btn('Cancel','back')}${btn('Replace','replacePreset:'+idx,'primary')}</div>`,()=>configure(config));
   break}
 case 'remindForm':{
   data.reminder=$('#remindTime').value;persist();
   const url=new URL('./',location.href).href;
   download(calendarFile(data.reminder,new Date(),url),'Sati-daily.ics','text/calendar;charset=utf-8');
   $('#reminderResult').innerHTML='<p class="accent">Next, open the downloaded file in your calendar to turn on the reminder.</p>';break}
 }
});
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-do]');if(!button)return;
 const [op,arg]=button.dataset.do.split(':'),i=Number(arg);
 switch(op){
  case 'close':closeSheet();reveal();break;
  case 'back':back();break;
  case 'settings':settings();break;
  case 'home':goto('today');break;
  case 'practices':goto('meditate');break;
  case 'reminder':reminder();break;
  case 'allPauses':tab='exercises';goto('mindfulness');break;
  case 'quick':begin(dailyConfig());break;
  case 'custom':configure(dailyConfig());break;
  case 'read':reflect(i);break;
  case 'saveThought':case 'keep':{
   const was=data.saved.includes(i);
   data.saved=was?data.saved.filter(t=>t!==i):[i,...data.saved];persist();render();
   if(op==='keep')reflect(i);else say(was?'Removed from saved reflections.':'Saved in Mindfulness.');
   break}
  case 'guide':case 'reflectGuide':guide(arg);break;
  case 'pauseGuide':pauseGuide(arg);break;
  case 'pauseSource':guide(lookup(arg).practice,false,()=>pauseGuide(arg));break;
  case 'startPause':begin({...data.last,practice:arg,minutes:lookup(arg).minutes,interval:0,voice:0});break;
  case 'setup':configure(choosePractice(data.last,arg),()=>guide(arg));break;
  case 'repeat':begin(data.last);break;
  case 'createPreset':case 'last':configure(data.last);break;
  case 'preset':if(isRetired(data.presets[i]))chooseReplacement(i);else configure(data.presets[i]);break;
  case 'reassign':{
   const original=data.presets[i],practice=button.dataset.do.split(':')[2];
   if(!isRetired(original)||!practices.some(p=>p.id===practice))break;
   const revised={...original,practice};
   data.presets[i]=revised;
   if(!persist()){data.presets[i]=original;say('Could not update this preset. Check device storage.');break}
   render();configure(revised);say('Preset updated.');break;
  }
  case 'delPreset':dialog('Remove preset?',`<p>Remove “${safe(data.presets[i].name)}” from your presets?</p><div class="actions">${btn('Cancel','close')}${btn('Remove','confirmDelete:'+i,'primary')}</div>`);break;
  case 'confirmDelete':data.presets.splice(i,1);persist();closeSheet();render();break;
  case 'savePreset':savePreset();break;
  case 'replacePreset':saveNamed(data.presets[i].name,i);break;
  case 'instructions':stopSounds();if($('#setup').reportValidity())guide(config.practice,true);break;
  case 'testVoice':play(cueFile(config.practice),.94,button);break;
  case 'testBell':play('bell',.72,button);break;
  case 'duration':$('#minutes').disabled=!i;if(i)$('#minutes').value=i;syncSetup();break;
  case 'display':config.display=arg;syncSetup();break;
  case 'section':
   if(arg==='Haiku'){location.hash='haiku';break}
   tab=({'Exercises':'exercises','Gāthās':'verses','Saved':'saved'})[arg];
   if(location.hash==='#haiku')location.hash='mindfulness';else render();break;
  case 'theme':data.theme=arg;useTheme();persist();for(const b of sheet.querySelectorAll('.chips button'))b.setAttribute('aria-pressed',b===button?'true':'false');break;
  case 'install':install();break;
  case 'prompt':if(installPrompt){installPrompt.prompt();installPrompt=null;install()}break;
  case 'backup':backup();break;
  case 'about':about();break;
  case 'export':download(locked?localStorage.getItem(KEY):JSON.stringify(data),'Sati-'+localDay()+'.json','application/json');break;
  case 'import':$('#importFile').click();break;
  case 'restore':{
   const next=candidate&&restoreRecords(candidate,data);
   if(next&&persist(next,true)){
    data=next;candidate=null;useTheme();closeSheet();selected=statsDay=localDay();render();say('Backup restored.');
   }else{closeSheet();say('Could not restore. Current records kept.')}
   break;
  }
  case 'todayLog':case 'viewLog':selected=statsDay=arg||localDay();goto('history');break;
  case 'day':selected=statsDay=arg;render();break;
  case 'month':selected=statsDay=changeMonth(selected,i);render();break;
  case 'range':statsDay=stats==='Week'?shift(startOfWeek(statsDay),7*i):changeMonth(statsDay,i);render();break;
  case 'stat':stats=arg;statsDay=selected;render();break;
  case 'show':reveal();break;
  case 'toggleSession':if(run.since===null)resumeRun();else pauseRun();sessionView();break;
  case 'finish':askFinish();break;
  case 'confirmFinish':complete(Math.floor(elapsed(run)/1000));break;
  case 'discard':endRun();say('Session discarded.');break;
  case 'displays':dialog('Meditation display',`${chipRow(displays,run.config.display,'during')}<p class="small">Only the timer shows numbers. Tap the blank screen to bring the controls back.</p>`);break;
  case 'during':sheet.close();run.config.display=arg;stash();sessionView();break;
  case 'voiceToggle':{
    run.config.voice=run.config.voice?0:(data.last.voice||3);
    run.next=nextCue(run.config,elapsed(run)/1000);
    if(run.config.voice)enableAudio();else stopSounds();
    stash();sessionView();if(run)say(run.config.voice?'Voice on · every '+plural(run.config.voice,'minute'):'Voice off');break}
  case 'recover':if(!recover||!validConfig(recover.config,true))break;closeSheet();run=recover;resumeRun();sessionView();break;
  case 'saveRecovered':run=recover;complete(Math.floor(run.base/1000));break;
  case 'forget':stash();closeSheet();break;
 }
});
sheet.addEventListener('close',()=>{if(!sheet.open)reveal()});
window.addEventListener('storage',ev=>{
 if(ev.key===KEY&&ev.newValue&&!locked){
 try{data=parseBackup(ev.newValue);useTheme();if(!run&&!sheet.open)render()}catch{}
 }
});
function updateOffline(state){cacheState=state;if($('#cacheText'))$('#cacheText').textContent=state}
async function setupOffline(){
 const unsupported='Offline access unavailable. Use a regular browser on HTTPS.';
 if(!('serviceWorker' in navigator)){updateOffline(unsupported);return}
 try{
 const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
 const timer=setTimeout(()=>updateOffline('Still preparing offline access. Reopen online if needed.'),30000);
 function status(){
  if(registration.waiting){clearTimeout(timer);updateOffline('Update ready. Close all Sati windows and reopen to apply.');return}
  if(registration.active?.state==='activated'){clearTimeout(timer);updateOffline('Ready offline · Guides, haiku, year in review, bell and voice included.')}
 }
 registration.addEventListener('updatefound',()=>registration.installing?.addEventListener('statechange',status));
 registration.installing?.addEventListener('statechange',status);
 status();await navigator.serviceWorker.ready;status();
 }catch{updateOffline(unsupported)}
}
render();restoreRun();setupOffline();
