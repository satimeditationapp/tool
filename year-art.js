import {count,number,timeText,shortDate,months} from './year.js';

// A small landscape drawn locally. The date and amount of practice set the
// outlines of the hills, so a saved print and its on-screen cover match.
const inks={
 morning:['#f9f1dd','#ffdaa9','#dc6949','#eab18d','#bf9476','#818865','#506b53','#243f39','#ffe8bd'],
 day:['#e9efe0','#fae9c4','#d87548','#e0cf9d','#b2bd95','#849b7f','#567864','#254f44','#faf4d5'],
 dusk:['#f8ddc8','#ffc0a2','#b73b2b','#e79980','#c8806e','#966c66','#694c52','#44343c','#ffe1cb'],
 moon:['#182e33','#466665','#ffdda0','#698581','#537376','#375859','#223e42','#11282c','#8eaaa1']
};
function rng(seed){
 let x=seed|0;
 return ()=>{x=(Math.imul(x,1664525)+1013904223)|0;return (x>>>0)/4294967296};
}
function gradient(ctx,y,h,from,to){
 const g=ctx.createLinearGradient(0,y,0,y+h);
 g.addColorStop(0,from);g.addColorStop(1,to);return g;
}
function disk(c,x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
}
export function panorama(c,x,y,width,height,style='day',seed=12,wide=false){
 const colors=inks[style],random=rng(38213+seed);
 const H=460,W=Math.max(435,H*width/height),sun=wide?W*.69:W*.62;
 c.save();c.translate(x,y);c.scale(width/W,height/H);
 c.beginPath();c.rect(0,0,W,H);c.clip();
 c.fillStyle=gradient(c,0,H*.73,colors[0],colors[1]);c.fillRect(0,0,W,H);
 if(style==='moon'){
  for(let i=0;i<54;i++){
   c.globalAlpha=.22+random()*.5;disk(c,random()*W,random()*220,random()*1.55,colors[2]);
  }c.globalAlpha=1;
 }
 const sunY=wide?171:151,sunR=wide?78:85;
 disk(c,sun,sunY,sunR,colors[2]);
 // Wisps of mist across the lower edge of the sun.
 for(let i=0;i<20;i++){
  c.globalAlpha=.10+random()*.35;c.fillStyle=colors[1];
  const xx=random()*W;
  c.beginPath();c.ellipse(xx,178+random()*110,random()*W*.27+13,random()*4,0,0,2*Math.PI);c.fill();
 }
 c.globalAlpha=1;
 function ridge(layer){
  const points=[],phase=random()*2;
  let drift=0;
  for(let a=0;a<=W+4;a+=3){
   const r=a/W;
   const v=Math.cos(r*5.9+phase+layer*.43)*36+Math.cos(r*14+phase+layer)*11+Math.sin(r*27+phase*3)*6;
   drift=drift*.88+random()*4.6-2.3;
   const top=184+layer*40+v+drift+34*Math.sin(r*3.1);
   points.push([a,top]);
  }
  c.fillStyle=gradient(c,170+35*layer,129,colors[3+layer],colors[1]);
  c.beginPath();c.moveTo(0,H);for(const [a,b] of points)c.lineTo(a,b);
  c.lineTo(W+3,H);c.closePath();c.fill();
 }
 for(let i=0;i<3;i++)ridge(i);
 const water=306;
 c.fillStyle=gradient(c,water,165,colors[1],colors[5]);
 c.fillRect(0,water,W,H-water+1);
 for(let i=0;i<250;i++){
  const yy=random()*(H-water),rays=i%3===0;
  const xx=rays?sun+(random()-.5)*(114+yy*.7):random()*W;
  c.globalAlpha=rays ? .22+random()*.45 : random()*.35;
  c.fillStyle=rays?colors[8]:[colors[6],colors[0]][i%2];
  c.fillRect(xx,water+yy,3+random()*(rays?79:42),.5+random()*1.8);
 }
 c.globalAlpha=1;
 function pine(xx,yy,h,tint){
  c.fillStyle=tint;c.fillRect(xx-h*.009,yy-h,Math.max(h*.018,.9),h+3);
  for(let t=0;t<13;t++){
   const tip=yy-h+t*h*.062,w=(t*.0105+.018)*h;
   c.beginPath();c.moveTo(xx,tip-3);
   for(const dir of [1,-1]){
    c.lineTo(xx+dir*w*(.6+random()*.5),tip+h*(.09+random()*.055));
    c.lineTo(xx,tip+h*.126);c.lineTo(xx,tip-3);
   }c.fill();
  }
 }
 function bank(side,y0,limit,shade,trees){
  c.save();if(side){c.translate(W,0);c.scale(-1,1)}
  const length=limit*W;
  c.fillStyle=colors[shade];c.beginPath();c.moveTo(-1,y0);
  let d=0;
  for(let a=0;a<length;a+=2){
   const r=a/length;
   d=d*.93+random()*3-1.5;
   const v=y0+Math.sin(r*1.55)*(373-y0)+Math.sin(r*6.28)*9+d;
   c.lineTo(a,v);
  }
  c.lineTo(length+5,378);c.lineTo(-4,shade===6?390:488);c.closePath();c.fill();
  if(trees){
   for(let i=0;i<65;i++){
    const r=random()*.9;
    pine(r*length,y0+Math.sin(r*1.55)*(373-y0)+Math.sin(r*6.28)*9+9,(1-r)*random()*82+7,colors[shade]);
   }
   for(const [q,ht] of [[.084,149],[.173,112],[.237,75],[.307,90]]){
    pine(q*length,y0+Math.sin(q*1.55)*(373-y0)+Math.sin(q*6.28)*9+8,ht,colors[shade]);
   }
  }
  c.restore();
 }
 bank(true,237,.31,6,false);
 bank(false,253,.46,6,false);
 bank(false,324,.35,7,true);
 // In the closest shore, reflection breaks up into short horizontal marks.
 c.fillStyle=colors[7];c.beginPath();
 c.moveTo(W+2,342);c.quadraticCurveTo(W*.88,373,W*.83,384);
 c.bezierCurveTo(W*.78,396,W*.61,410,W*.53,468);
 c.lineTo(W+2,468);c.fill();
 for(let i=0;i<60;i++){
  const px=W*.19+random()*W*.18,py=379+random()*54;
  c.globalAlpha=random()*.51;c.fillRect(px-(py-379)*1.5,py,random()*42,random()*2.5);
 }
 c.globalAlpha=1;
 for(const [dx,yy,size] of [[-175,99,17],[-230,117,12],[-140,70,10]]){
  const px=sun+dx;
  if(px<15)continue;
  c.beginPath();c.moveTo(px-size,yy-4);
  c.quadraticCurveTo(px-size*.23,yy-3,px,yy+4);c.quadraticCurveTo(px+size*.3,yy-5,px+size,yy-7);
  c.strokeStyle=colors[7];c.lineWidth=2.25;c.lineCap='round';c.stroke();
 }
 c.restore();
}
export function artSeed(f){return f.year+f.days*19+f.writing.entries*3}
export function coverArt(canvas,f,style,wide=false){
 const w=wide?1890:1080,h=wide?438:700;
 canvas.width=w;canvas.height=h;
 panorama(canvas.getContext('2d'),0,0,w,h,style,artSeed(f),wide);
}
export function periodArt(f){
 return ['morning','day','dusk','moon'][f.topPart.first]||'day';
}

// The export uses only these aggregates, never excerpts or individual dates.
export function printLines(f){
 const w=f.writing;
 if(!f.sessions)return [
  [number(w.entries),'Journal entries'],
  [number(w.days),'Writing days'],
  [number(w.poems),'Haiku started'],
  [number(w.fragments),'Fragments']
 ];
 const lines=[[timeText(f.total),'Practice time'],[number(f.days),'Practice days'],[number(f.sessions),'Sessions']];
 if(f.formal.length&&f.formal[0].seconds!==f.formal[1]?.seconds)
  lines.push([f.formal[0].name,'Top meditation']);
 else if(f.best.days>1)lines.push([count(f.best.days,'day'),'Longest streak']);
 else if(f.topMonth.unique)lines.push([months[f.topMonth.first],'Most practice days']);
 else lines.push([timeText(f.longest.seconds),'Longest session']);
 return lines;
}
export function posterText(f){
 return [String(f.year)+(f.partial?' through '+shortDate(f.until):''),f.sessions?'My year in practice':'My year in haiku',...printLines(f).map(([v,l])=>l+' '+v),
  ...(f.sessions&&f.writing.entries?[count(f.writing.entries,'journal entry','journal entries')]:[])].join('. ');
}
export function drawPoster(canvas,f){
 canvas.width=1080;canvas.height=1350;
 const c=canvas.getContext('2d'),green='#1f3c33',tan='#f8f4e9',mid='#496454';
 c.fillStyle=tan;c.fillRect(0,0,1080,1350);
 function label(t,x,y,size,font='DM',color=green,maxWidth=940,align='left'){
  c.textAlign=align;c.fillStyle=color;c.textBaseline='middle';
  let px=size;
  do{c.font=(font==='DM'?'600 ':'')+px+'px '+font+(font==='Lora'?',Georgia,serif':',sans-serif');px--}
  while(c.measureText(t).width>maxWidth&&px>28);
  c.fillText(t,x,y,maxWidth);
 }
 label('Sati',72,86,57,'Lora');
 const yearLabel=f.partial?f.year+'  ·  Through '+shortDate(f.until):String(f.year);
 label(yearLabel,1008,86,35,'DM',mid,700,'right');
 label(f.sessions?'My year in practice':'My year in haiku',72,213,102,'Lora');
 panorama(c,0,316,1080,479,'day',artSeed(f));
 const rows=printLines(f);
 for(let i=0;i<4;i++){
  const [value,name]=rows[i],left=i%2===0;
  const px=left?72:561,top=894+Math.floor(i/2)*181;
  label(name,px,top,34,'DM',mid,429);
  if(value==='Mindfulness of breathing'){
   label('Mindfulness',px,top+61,48,'Lora',green,437);
   label('of breathing',px,top+111,48,'Lora',green,437);
  }else label(value,px,top+79,66,'Lora',green,437);
 }
 c.fillStyle='#c7d2c4';c.fillRect(72,1220,936,2);
 if(f.sessions&&f.writing.entries)label(count(f.writing.entries,'journal entry','journal entries'),72,1285,32,'DM',mid);
 else label('Year in review',72,1285,32,'DM',mid);
 // Show only relative monthly activity, with no individual dates.
 const high=Math.max(1,...f.calendar.map(m=>m.days));
 if(f.days)f.calendar.forEach((m,i)=>{
  const h=4+m.days/high*47;
  c.fillStyle=m.days?'#426b51':'#bfbfb1';c.fillRect(656+i*30,1305-h,18,h);
 });
 else disk(c,972,1281,25,'#ca6845');
}
