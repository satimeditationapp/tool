import {seasons} from './poetry.js';
// Original examples and exercises. The reference links are optional further reading.
const techniques=[
 ['Begin with a detail','Take one breath and listen. What sound is nearest? Try writing down the object that made it and exactly what it did.','“the kettle clicks off” gives the ear something to hear. Try replacing one word about a feeling with a detail you could see or touch.'],
 ['Make a cut · kire','A cut gives the reader a moment to pause. Japanese poets can use a cutting word, or kireji. In English, try a line break, a dash or a change in rhythm.','Read the example once with a pause after “first snow” and once straight through. Try moving the pause to a different line of your poem.'],
 ['Place two images together','Set two images side by side and notice how each changes the other. In the example, the broad quiet of falling snow meets the small sound of a loose tag.','Keep one image. Put something beside it from a different sense. Leave the connection for the reader to discover.'],
 ['Find a season word · kigo','A word can carry a whole season. A swallow or a cicada brings its own sounds, light and memories. A saijiki gathers seasonal words and examples.','Look for a sign of the season where you live. Try “grit on the bus floor” in place of “winter in the city.” What else could that detail suggest?'],
 ['Listen to the rhythm','The familiar Japanese pattern of 5, 7 and 5 counts sound units called on. English syllables work differently. Try three short lines in the shape of a single breath.','Read the poem aloud. Try a shorter version, then a longer middle line. Keep the rhythm that lets the images land. Syllable estimates are optional.'],
 ['Revise with fresh eyes','Save a version before revising. Take a short walk or sit for a minute, then read it again.','Try removing an adjective or a final explanation. Which version leaves the clearest impression?']
];
export function guide(){
 return `<div class="hk-learn"><div class="hk-sample"><span class="hk-verse">first snow—<br>the dog’s tag taps<br>the empty bowl</span></div>
 <p>Read the poem once. Where did you pause? What did you hear?</p>
 ${techniques.map(([t,a,b],i)=>`<details ${i===0?'open':''}><summary>${t}</summary><p>${a}</p><p class="small">${b}</p></details>`).join('')}
 <p class="small">Further reading online<br>
 <a href="https://www.hsa-haiku.org/hsa-definitions.html" rel="noreferrer" target="_blank">Haiku Society of America · Definitions</a><br>
 <a href="https://thehaikufoundation.org/some-thoughts-on-line-and-syllable-count-in-english-language-haiku/" rel="noreferrer" target="_blank">The Haiku Foundation · Lines and syllables</a></p></div>`;
}
const seasonsGuide={
 Spring:[['plum blossoms','cherry blossoms','spring haze','frog','swallow'],['river ice breaking','pussy willows','a robin on bare grass','the first open window'],'Where is the first patch of bare ground?'],
 Summer:[['cicada','firefly','hydrangea','evening shower','summer moon'],['long June light','poplar fluff','a sprinkler ticking','thunderheads over canola'],'Listen between two gusts of wind.'],
 Autumn:[['harvest moon','red leaves','persimmon','chrysanthemum','Milky Way'],['yellow aspens','geese over the river','a stubbled field','a jacket on the hook'],'Which sound has disappeared since summer?'],
 Winter:[['first snow','frost','cold wind','withered fields','narcissus'],['frost on shelter glass','snow under boots','a magpie on the railing','headlights in late morning'],'What sound do you make as you come in from the cold?'],
 'New Year':[['first sunrise','first dream','first calligraphy','New Year pine'],['a new wall calendar','tracks across fresh snow','a quiet rink','the first bus home'],'What familiar thing did you see for the first time this year?']
};
export function kigo(season,editing,index){
 const [classic,local,prompt]=seasonsGuide[season];
 const list=a=>`<div class="hk-words">${a.map(t=>editing?`<button data-hk="word:${t}">${t}</button>`:`<span>${t}</span>`).join('')}</div>`;
 return `<div class="hk-learn"><p>A <em>kigo</em> evokes a season. Japanese seasonal references often give the New Year its own section.</p>
  <div class="hk-seasons" role="group" aria-label="Choose a season">${seasons.map(s=>`<button data-hk="kigo:${s}" aria-pressed="${season===s}">${s}</button>`).join('')}</div>
  ${editing?`<p class="small">Tap a word to add it to ${index>=0?'line '+(index+1):'your fragment'}.</p>`:''}
  <h3>Japanese kigo</h3>${list(classic)}
  <h3>Prairie observations</h3>${list(local)}
  <p class="note">${prompt}</p>
  <a class="small" target="_blank" rel="noreferrer" href="https://yths.org/season-word-list/">Yuki Teikei Haiku Society · Season word list</a></div>`;
}
// Keep a common left margin and baseline spacing. Expand the canvas for unusually long lines.
export async function paint(canvas,lines,style){
 const willow=style==='Willow',night=style==='Night';
 const image=new Image();
 if(willow){image.src='./assets/willow.webp';await image.decode()}
 await document.fonts.load('60px Lora');
 const ctx=canvas.getContext('2d');
 ctx.font='60px Lora,Georgia,serif';
 const width=Math.max(1,...lines.map(t=>ctx.measureText(t).width));
 const limit=willow?830:1240;
 const scale=Math.min(1,limit/width);
 const font=Math.max(34,Math.floor(60*scale));
 canvas.width=Math.min(7000,Math.max(1536,1536+Math.ceil(width*font/60-limit)));
 canvas.height=1024;
 ctx.fillStyle=night?'#19231f':willow?'#faf3e7':'#faf9f2';
 ctx.fillRect(0,0,canvas.width,canvas.height);
 if(willow)ctx.drawImage(image,canvas.width-1536,0,1536,1024);
 const gap=font*1.75,fontFace=font+'px Lora,Georgia,serif';
 ctx.font=fontFace;ctx.textBaseline='middle';ctx.fillStyle=night?'#f0f0e7':'#25302b';
 const lineWidth=Math.max(...lines.map(t=>ctx.measureText(t).width));
 const x=willow?126:Math.max(115,(canvas.width-lineWidth)/2);
 const first=lines.findIndex(s=>s.trim()),last=lines.findLastIndex(s=>s.trim());
 const center=(first+last)/2;
 lines.forEach((line,i)=>ctx.fillText(line,x,512+(i-center)*gap,limit+canvas.width-1536));
}
