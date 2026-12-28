import {icon as I} from './icons.js';
import {localDay} from './core.js';
import {seasons,blank,words,label,hasContent,remember,restoreVersion,fromFragment,estimate,findEntries,same} from './poetry.js';
import {guide,kigo,paint} from './haiku-art.js';

const $=s=>document.querySelector(s);
const id=()=>crypto.randomUUID?.()||'h-'+Date.now()+'-'+Math.random().toString(36).slice(2);
const date=(t,showTime=false)=>new Date(t).toLocaleString('en-CA',{month:'short',day:'numeric',year:'numeric',
 ...(showTime?{hour:'numeric',minute:'2-digit',second:'2-digit'}:{})});
const options=(selected,title)=>['',...seasons].map(s=>`<option value="${s}" ${s===selected?'selected':''}>${s||title}</option>`).join('');
const hk=(action,title,mark='',cls='text-link',props='')=>`<button type="button" class="${cls}" data-hk="${action}" ${props}>${mark?I(mark,18):''}${title}</button>`;
const fresh=()=>({q:'',group:'All',star:false,season:''});
const references=()=>`<div class="hk-links">${hk('guide','Writing guide','book')}${hk('kigo','Season words','mindfulness')}</div>`;
const starButton=(e,editable=false)=>hk('star:'+e.id,'',e.favourite?'saved':'save','icon-btn hk-star',
 `title="${e.favourite?'Remove from favourites':'Add to favourites'}" aria-label="${e.favourite?'Remove from favourites':'Add to favourites'}" aria-pressed="${e.favourite}" ${editable?'data-needs="entry"':''}`);
const groups=['All','Drafts','Completed','Fragments'];

export function createHaiku({state,commit,canWrite,dialog,closeSheet,say,safe,download}){
 const sheet=$('#sheet');
 let filter=fresh(),active=null,checkpoint=false,dirty=false,failed=false,infoOpen=false,focusLine=0,latestEdit=0;
 const entry=key=>state().entries.find(e=>e.id===key);
 const poemText=e=>safe(words(e).trim()||e.notes.trim()||'Untitled '+label(e).toLowerCase());
 const details=e=>[e.location,e.weather,e.season].filter(t=>t.trim()).map(safe).join(' · ');
 const recorded=()=>active&&entry(active.id);
 function card(e){
  return `<article class="card hk-entry">
    <button class="hk-open" data-hk="open:${e.id}">
     <span class="hk-date"><time datetime="${localDay(new Date(e.created))}">${date(e.created)}</time> <span>·</span> ${label(e)}</span>
     <span class="hk-verse">${poemText(e)}</span>
     ${details(e)?`<small>${details(e)}</small>`:''}
    </button>${starButton(e)}
   </article>`;
 }
 function results(){
  const found=findEntries(state().entries,filter);
  return `<span class="hk-sr" role="status">${found.length} ${found.length===1?'entry':'entries'}</span>`+
   (found.length?`<div class="hk-grid">${found.map(card).join('')}</div>`:
    `<div class="hk-none"><p>No entries match these filters.</p>${hk('clear','Clear filters')}</div>`);
 }
 function journal(){
  if(!state().entries.length)return `<div class="hk-intro">
   ${[['guide','book','Writing guide','Try a cut, pair two images or listen for the rhythm of a line.'],['kigo','mindfulness','Season words','Explore Japanese kigo and signs of the seasons on the prairies.']].map(([op,mark,head,body])=>`<button data-hk="${op}" class="card hk-ref"><span class="tag">${I(mark,24)}</span><span><strong>${head}</strong><small>${body}</small></span></button>`).join('')}
   </div><p class="small hk-foot">Your poems and fragments will appear here. Sati saves them on this device.</p>`;
  return `<div class="hk-toolbar">
    <div class="hk-groups" role="group" aria-label="Journal entries">${groups.map(g=>hk('group:'+g,g,'','',`aria-pressed="${g===filter.group}"`)).join('')}</div>
    ${references()}</div>
   <div class="hk-find">
    <label class="hk-search">${I('search',18)}<input type="search" id="hk-query" aria-label="Search journal" placeholder="Search your journal" value="${safe(filter.q)}"></label>
    <select id="hk-season" aria-label="Filter by season">${options(filter.season,'All seasons')}</select>
    ${hk('favourites','Favourites',filter.star?'saved':'save','btn sub',`aria-pressed="${filter.star}"`)}
   </div>
   <div id="hk-results">${results()}</div>`;
 }
 function view(){
  return `<section aria-label="Haiku journal" class="hk">
    <div class="hk-banner"><div>
      <h2>Haiku journal</h2><p>What caught your attention today?</p>
      <div class="actions">${hk('new','Write haiku','pen','btn primary')+hk('fragment','Capture fragment','plus','btn sub')}</div>
    </div></div>
    <div id="hk-journal">${journal()}</div>
   </section>`;
 }
 function refresh(){
  if($('#hk-journal'))$('#hk-journal').innerHTML=journal();
 }
 function updateResults(){if($('#hk-results'))$('#hk-results').innerHTML=results()}
 function save(){
  dirty=true;failed=!commit();
  if(failed)say('Device storage is unavailable or full. Download a backup in Settings before leaving.');
  return !failed;
 }
 sheet.addEventListener('close',()=>{
  if(sheet.open)return;
  cleanEmpty();
  active=null;
  if(dirty){refresh();dirty=false}
 });
 function newEditor(e){
  if(!canWrite()){say('Please recover your saved data in Settings before writing.');return}
  active=e;checkpoint=!!recorded();infoOpen=false;focusLine=0;latestEdit=0;editor();
 }
 function editor(){
  const e=active,fragment=e.kind==='fragment';
  const controls=fragment?`<textarea id="hk-fragment" autocomplete="off" class="hk-fragment" aria-label="Observation or fragment" rows="4" data-part="text" placeholder="A sound, a colour, a few words…">${safe(e.text)}</textarea>`:
   `<div class="hk-lines">${e.lines.map((s,i)=>`<label><input id="hk-line-${i}" data-part="${i}" aria-label="Line ${i+1}" enterkeyhint="${i===2?'done':'next'}" placeholder="${['First line','Second line','Third line'][i]}" autocomplete="off" autocapitalize="off" autocorrect="off" value="${safe(s)}"><output for="hk-line-${i}" aria-label="Estimated syllables for line ${i+1}"></output></label>`).join('')}</div>
   <label class="toggle hk-count">Syllable estimates <input type="checkbox" role="switch" id="hk-counter" ${state().counter?'checked':''}></label>
   <small id="hk-estimate-note">Based on English spelling. Read aloud to check the rhythm.</small>`;
  const meta=`<details class="hk-info" ${infoOpen?'open':''}>
   <summary>Details &amp; notes</summary>
   <div class="hk-fields">
    <label>Location<input data-part="location" autocomplete="off" value="${safe(e.location)}"></label>
    <label>Weather<input data-part="weather" autocomplete="off" value="${safe(e.weather)}"></label>
    <label>Season<select data-part="season">${options(e.season,'Unspecified')}</select></label>
    <label>Inspiration<textarea rows="3" data-part="notes" placeholder="What brought this moment to mind?">${safe(e.notes)}</textarea></label>
   </div></details>`;
  dialog(fragment?'Capture fragment':e.complete?'Completed haiku':recorded()?'Haiku draft':'Write haiku',
   `<div class="hk-edit">
     <div class="hk-top"><span id="hk-status" class="small" role="status"></span>${starButton(e,true)}</div>
     ${controls}
     ${references()}${meta}
     <div class="hk-extras">${hk('versions','Versions','history','text-link','data-needs="entry"')}
      ${fragment?'':hk('export','Export image','image','text-link','data-needs="words"')}
      ${hk('delete','','trash','icon-btn','data-needs="entry" title="Delete" aria-label="Delete"')}</div>
     <div class="actions">${hk('done','Done','','btn sub')}
      ${fragment?hk('use','Start haiku','pen','btn primary','data-needs="words"'):
       hk('finish',e.complete?'Reopen draft':'Mark complete',e.complete?'pen':'check','btn primary','data-needs="words"')}</div>
    </div>`,null,true);
  $('.hk-info').ontoggle=ev=>{if(ev.target.isConnected)infoOpen=ev.target.open};
  sync();
 }
 function sync(){
  if(!active||!$('.hk-edit'))return;
  const e=active,stored=recorded();
  const status=$('#hk-status');
  const msg=failed?'Unsaved · Download a backup before leaving':stored?'Saved on this device':'Saves as you write';
  if(status.textContent!==msg)status.textContent=msg;
  status.classList.toggle('error',failed);
  for(const b of sheet.querySelectorAll('[data-needs]'))b.disabled=!(b.dataset.needs==='entry'?stored:words(e).trim());
  if(e.kind==='fragment')return;
  $('#hk-estimate-note').hidden=!state().counter;
  sheet.querySelectorAll('.hk-lines output').forEach((o,i)=>{
   o.hidden=!state().counter;
   if(!o.hidden)o.textContent=estimate(e.lines[i]);
  });
 }
 // If another tab changed the same poem, give these edits a separate draft.
 function reconcile(){
  const saved=recorded();
  if(saved===active||(!saved&&!checkpoint&&!latestEdit))return;
  if(saved&&same(active,saved)&&JSON.stringify(active.versions)===JSON.stringify(saved.versions)){
   active=saved;return;
  }
  active={...active,id:id(),created:Date.now(),complete:false,favourite:false};
  checkpoint=false;latestEdit=0;
  say('This entry changed in another window. Your edits will go into a separate draft.');
  const star=$('.hk-edit .hk-star');if(star)star.outerHTML=starButton(active,true);
 }
 function change(edit){
  reconcile();
  const now=Date.now();
  if(checkpoint||(latestEdit&&now-latestEdit>120000))remember(active);
  checkpoint=false;
  edit(active);
  if(!recorded()){
   if(!hasContent(active)){sync();return}
   state().entries.unshift(active);
   filter=fresh();
  }
  latestEdit=active.updated=now;
  save();sync();
 }
 document.addEventListener('input',ev=>{
  const f=ev.target;
  if(f.id==='hk-query'){filter.q=f.value;updateResults();return}
  if(f.id==='hk-season'){filter.season=f.value;updateResults();return}
  if(f.id==='hk-counter'){state().counter=f.checked;save();sync();return}
  if(!active||!f.matches('.hk-edit [data-part]'))return;
  const k=f.dataset.part;
  if(!failed&&$('#inlineStatus'))$('#inlineStatus').hidden=true;
  change(e=>{if(/^[012]$/.test(k))e.lines[+k]=f.value;else e[k]=f.value});
 });
 sheet.addEventListener('focusin',ev=>{
  if(ev.target.matches('.hk-lines input'))focusLine=+ev.target.dataset.part;
 });
 sheet.addEventListener('keydown',ev=>{
  if(ev.key!=='Enter'||ev.isComposing||!ev.target.matches('.hk-lines input'))return;
  ev.preventDefault();
  const next=$('#hk-line-'+(+ev.target.dataset.part+1));
  if(next)next.focus();else ev.target.blur();
 });
 sheet.addEventListener('paste',ev=>{
  const f=ev.target,clip=ev.clipboardData?.getData('text/plain');
  if(!active||!f.matches('.hk-lines input')||!clip||!/[\r\n]/.test(clip))return;
  ev.preventDefault();
  const i=+f.dataset.part,lines=clip.replace(/\r\n?/g,'\n').replace(/\n+$/,'').split('\n');
  const count=Math.min(lines.length,3-i);
  if(active.lines.slice(i+1,i+count).some(t=>t.trim())){
   say('The next line is already in use. Paste one line at a time or start a new haiku.');return;
  }
  const parts=lines.slice(0,count-1).concat(lines.slice(count-1).join(' '));
  parts[0]=f.value.slice(0,f.selectionStart)+parts[0];
  parts[count-1]+=f.value.slice(f.selectionEnd);
  change(e=>parts.forEach((s,j)=>{e.lines[i+j]=s;$('#hk-line-'+(i+j)).value=s}));
  $('#hk-line-'+(i+count-1)).focus();
 });

 function versions(){
  const e=active;
  dialog('Revision history',`<div class="hk-versions">
   <p class="small">Sati keeps the previous version when you reopen and edit an entry. You can also save one before trying a change.</p>
   <div class="hk-copies">${hk('keep','Save version','plus','btn sub',same(e,e.versions[0])||!hasContent(e)?'disabled':'')}
    ${e.kind==='poem'&&hasContent(e)?hk('copy','Copy to new draft','','btn sub'):''}</div>
   <h3>Current</h3><div class="hk-verse">${poemText(e)}</div>
   ${e.versions.map((v,i)=>`<section><div class="inline"><small>${date(v.updated,true)} · ${label({...v,kind:e.kind})}</small>${same(v,e)?'<small>Current</small>':hk('restore:'+i,'Restore')}</div>
    <div class="hk-verse">${poemText({...v,kind:e.kind})}</div>
    ${details(v)?`<small>${details(v)}</small>`:''}${v.notes?`<p class="small">${safe(v.notes)}</p>`:''}</section>`).join('')}
   </div>`,editor,true);
 }
 function seasonal(s=active?.season||'Spring'){
  dialog('Season words',kigo(s,!!active,active?.kind==='poem'?focusLine:-1),active?editor:null,true);
 }
 function addWord(word){
  const i=focusLine,isPoem=active.kind==='poem';
  change(e=>{
   if(isPoem)e.lines[i]=[e.lines[i],word].filter(Boolean).join(' ');
   else e.text=[e.text,word].filter(Boolean).join(' ');
  });
  editor();
  const f=$(isPoem?'#hk-line-'+i:'#hk-fragment');
  f.focus();f.setSelectionRange(f.value.length,f.value.length);
 }
 function showGuide(){dialog('Writing guide',guide(),active?editor:null,true)}
 function exportImage(style='Willow'){
  const e=active;
  dialog('Export image',`<div class="hk-export">
   <canvas width="1536" height="1024" role="img" aria-label="${safe(words(e))}"></canvas>
   <div class="chips" role="group" aria-label="Paper style">${['Willow','Paper','Night'].map(s=>hk('style:'+s,s,'','',`aria-pressed="${s===style}"`)).join('')}</div>
   <p class="small">The image includes only your poem. Your notes, location and other details stay in the journal.</p>
   ${hk('download','Download PNG','download','btn primary full','disabled')}</div>`,editor,true);
  const canvas=$('.hk-export canvas'),button=$('[data-hk="download"]');
  paint(canvas,e.lines,style).then(()=>{
   if(!sheet.open||!canvas.isConnected)return;
   canvas.toBlob(blob=>{
    if(!sheet.open||!canvas.isConnected)return;
    if(!blob){say('Could not make this image. Try another paper style.');return}
    const picture=new Image(),url=URL.createObjectURL(blob);
    picture.alt=words(e);picture.src=url;
    picture.onload=()=>{if(canvas.isConnected)canvas.replaceWith(picture)};
    const release=()=>{URL.revokeObjectURL(url);sheet.removeEventListener('close',release)};
    sheet.addEventListener('close',release,{once:true});
    button.disabled=false;
    button.onclick=()=>download(blob,'Haiku-'+localDay(new Date(e.created))+'-'+e.id.slice(0,6)+'.png','image/png');
   },'image/png');
  }).catch(()=>{if(canvas.isConnected)say('The image could not load. Try a different paper style.')});
 }
 function cleanEmpty(){
  const e=active;
  if(e&&recorded()===e&&!hasContent(e)&&!e.versions.length){
   state().entries=state().entries.filter(o=>o!==e);save();
  }
 }
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-hk]');if(!b)return;
  const [op,arg]=b.dataset.hk.split(':');
  switch(op){
   case 'new':newEditor(blank('poem',id()));break;
   case 'fragment':newEditor(blank('fragment',id()));break;
   case 'open':if(entry(arg))newEditor(entry(arg));else refresh();break;
   case 'guide':showGuide();break;
   case 'kigo':seasonal(arg);break;
   case 'word':addWord(arg);break;
   case 'star':{
    const e=entry(arg);if(!e){refresh();break}
    e.favourite=!e.favourite;save();
    if(active){active.favourite=e.favourite;b.outerHTML=starButton(active,true);sync()}
    else updateResults();
    break;
   }
   case 'group':
    filter.group=arg;
    for(const btn of $('.hk-groups').querySelectorAll('button'))btn.setAttribute('aria-pressed',btn===b);
    updateResults();break;
   case 'favourites':
    filter.star=!filter.star;b.setAttribute('aria-pressed',filter.star);
    b.querySelector('svg').outerHTML=I(filter.star?'saved':'save',18);
    updateResults();break;
   case 'clear':filter=fresh();refresh();break;
   case 'use':{
    const e=fromFragment(active,id());newEditor(e);change(()=>{});editor();
    if(!failed)say('Your original fragment is still in the journal.');break;
   }
   case 'finish':{
    change(e=>{e.complete=!e.complete});
    if(failed){editor();break}
    filter=fresh();const complete=active.complete;
    closeSheet();say(complete?'Haiku completed.':'Moved to drafts.');break;
   }
   case 'done':closeSheet();break;
   case 'versions':versions();break;
   case 'copy':{
    const e={...active,id:id(),created:Date.now(),updated:Date.now(),lines:[...active.lines],favourite:false,complete:false,versions:[]};
    newEditor(e);change(()=>{});editor();
    if(!failed)say('New draft created. The original is still in your journal.');break;
   }
   case 'keep':
    reconcile();
    if(remember(active)){
     if(!recorded())state().entries.unshift(active);
     checkpoint=false;const ok=save();editor();
     if(ok)say('Version saved. You can keep writing.');
    }else editor();
    break;
   case 'restore':{
    const v=active.versions[Number(arg)];
    if(v)dialog('Restore this version?',`<div class="hk-verse">${poemText({...v,kind:active.kind})}</div>
      <p>Your current writing will stay in revision history.</p><div class="actions">${hk('versions','Cancel','','btn sub')+hk('apply:'+arg,'Restore','','btn primary')}</div>`,versions);
    break;
   }
   case 'apply':
    reconcile();
    if(restoreVersion(active,Number(arg))){
     if(!recorded())state().entries.unshift(active);
     checkpoint=true;const ok=save();editor();if(ok)say('Version restored.');
    }else editor();
    break;
   case 'delete':
    dialog(active.kind==='fragment'?'Delete fragment?':'Delete haiku?',`<div class="hk-verse">${poemText(active)}</div><p>This will remove the entry and all its versions from this device.</p>
      <div class="actions">${hk('return','Cancel','','btn sub')+hk('remove','Delete','trash','btn sub danger')}</div>`,editor);break;
   case 'remove':{
    const e=recorded();
    if(!e||!same(e,active)){closeSheet();refresh();say('The entry changed in another window. Please check it again.');break}
    const before=state().entries;
    state().entries=before.filter(o=>o!==e);
    if(!save()){state().entries=before;break}
    if(!state().entries.length)filter=fresh();
    closeSheet();say('Entry deleted.');break;
   }
   case 'return':editor();break;
   case 'export':exportImage();break;
   case 'style':exportImage(arg);break;
  }
 });
 return {view};
}
