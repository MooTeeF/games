/* Music and sound effects, all synthesised here: original 6/8 dance tunes, no recordings.
   A tune is bars of six eighth-notes; numbers are scale steps (7 = an octave up), '.' lets the note ring, '-' is silence, a trailing ~ is a tremolo. */
const SCALE={ // cents above the tonic; 150 is the Persian quarter-tone (koron)
 shur:[0,150,300,500,700,800,1000], mahur:[0,200,400,500,700,900,1100], homayoun:[0,150,400,500,700,800,1000]};
const TUNES={
 home:{bpm:300,root:293.66,scale:'mahur',lead:'santur',beat:'soft',
  a:['4 . 4 5 4 3','2 . 3 4 . .','3 . 3 4 3 2','1 . 2 3 . .','2 . 2 3 2 1','0 . 1 2 . 4','3 2 1 2 1 0','0 . . 4 . .'],
  b:['7 . 7 8 7 6','5 . 6 7 . .','6 . 6 7 6 5','4 . 5 6 . .','5 . 5 6 5 4','3 . 4 5 . .','4 3 2 3 2 1','0 . . 0~ . .'],bass:[0,0,3,4,0,0,4,0]},
 ready:{bpm:330,root:293.66,scale:'shur',lead:'daf',beat:'full',a:['- - - - - -','0 . . 0 1 2','- - - - - -','3 2 1 0 . .'],b:['- - - - - -','4 . . 4 3 2','- - - - - -','3 2 1 0 . .'],bass:[0,0,0,0]},
 play1:{bpm:350,root:293.66,scale:'shur',lead:'santur',beat:'full',
  a:['0 . 1 2 . 1','0 . 1 2 . .','2 . 3 4 . 3','2 . 1 2 . .','4 . 3 2 . 3','2 . 1 0 . 1','2 1 0 1 0 -1','0 . . 0 . .'],
  b:['4 . 4 5 . 4','3 . 4 5 . .','4 . 4 5 4 3','2 . 3 4 . .','3 . 3 4 3 2','1 . 2 3 . .','2 1 0 1 0 -1','0 . . 0~ . .'],bass:[0,0,3,0,3,0,-1,0]},
 play2:{bpm:380,root:261.63,scale:'mahur',lead:'neyanban',beat:'bandari',
  a:['4 4 5 4 . 2','4 4 5 4 . .','3 3 4 3 . 1','3 3 4 3 . .','2 2 3 2 . 0','2 2 3 2 . 4','3 2 1 2 1 0','0 . 0 0 . .'],
  b:['7 . 5 7 . 5','7 6 5 4 . .','5 . 3 5 . 3','5 4 3 2 . .','4 . 2 4 . 2','4 3 2 1 . .','1 2 3 2 1 0','0 . 0 0 . .'],bass:[0,0,3,3,0,0,4,0]},
 play3:{bpm:340,root:293.66,scale:'homayoun',lead:'tar',beat:'full',
  a:['0 . 0 1 . 2','3 . 2 1 . 0','0 . 0 1 . 2','3 . . 4 . .','5 . 4 3 . 4','3 . 2 1 . 2','3 2 1 2 1 0','0 . . 0 . .'],
  b:['4 4 4 5 4 3','4 . . 4 . .','3 3 3 4 3 2','3 . . 3 . .','2 2 2 3 2 1','2 . . 2 . .','1 2 3 2 1 0','0 . . 0~ . .'],bass:[0,0,0,3,3,0,-1,0]},
 win:{bpm:400,root:293.66,scale:'mahur',lead:'neyanban',beat:'party',
  a:['7 . 7 8 . 7','6 . 7 8 . .','7 . 6 5 . 4','5 . 6 7 . .','5 . 5 6 . 5','4 . 5 6 . .','4 5 4 3 2 1','0 . 4 7 . .'],
  b:['9 . 9 9 8 7','8 . 8 8 7 6','7 . 7 7 6 5','6 . 6 6 5 4','5 . 5 5 4 3','4 . 4 4 3 2','3 4 3 2 1 0','0 . 4 7 . .'],bass:[0,4,0,0,3,3,4,0]}
};
const BEAT={ // t: tom (low), k: tak (high), c: clap, j: daf rings, . rest
 soft:['t.k.tk','t.k.t.'],full:['t.kt.k','tkkt.k'],bandari:['t.ktkk','tkkt.k'],party:['t.ktkk','tkktkc']};
const S={song:null,step:0,at:0,on:0,bus:null,out:null,fast:1};
function audio(){
  ac??=new AudioContext();
  if(ac.state!=='running'&&!document.hidden)ac.resume(); // iOS also has 'interrupted'
  if(!S.out){S.out=ac.createDynamicsCompressor();S.out.threshold.value=-14;S.out.ratio.value=5;S.out.connect(ac.destination)}
  return ac;
}
/* one enveloped oscillator: the building block of every instrument */
function tone(to,t,f,d,type,v,{to:f2,a=.004,lp,vib}={}){
  const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  if(vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+d+.05)}
  e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(v,t+a);e.gain.exponentialRampToValueAtTime(.0005,t+d);
  let n=o;if(lp){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=lp;o.connect(q);n=q}
  n.connect(e).connect(to);o.start(t);o.stop(t+d+.05);
}
let NB;
function hiss(to,t,d,hz,v,q=1){
  if(!NB){NB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=NB.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}
  const s=ac.createBufferSource(),b=ac.createBiquadFilter(),e=ac.createGain();s.buffer=NB;s.loop=true;b.type='bandpass';b.frequency.value=hz;b.Q.value=q;
  e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(b).connect(e).connect(to);s.start(t,Math.random()*.8);s.stop(t+d+.02);
}
const DRUM={
 t:(b,t)=>{tone(b,t,150,.2,'sine',.75,{to:62});hiss(b,t,.03,500,.3)},
 k:(b,t)=>{hiss(b,t,.05,2600,.45,1.5);tone(b,t,420,.05,'triangle',.16,{to:300})},
 c:(b,t)=>{for(const d of [0,.012,.026])hiss(b,t+d,.09,1500,.5,1.2)},
 j:(b,t)=>hiss(b,t,.12,7500,.16,2)
};
const LEAD={
 santur:(b,t,f,d)=>{tone(b,t,f*2,.7,'triangle',.2);tone(b,t,f*2.003,.5,'sine',.13);tone(b,t,f*4,.18,'sine',.06)},
 tar:(b,t,f,d)=>{tone(b,t,f,.38,'sawtooth',.2,{lp:2300});tone(b,t+.008,f*1.004,.3,'sawtooth',.1,{lp:1700})},
 neyanban:(b,t,f,d)=>{tone(b,t,f,d*1.05+.05,'sawtooth',.13,{lp:2100,a:.012,vib:[6.5,f*.007]});tone(b,t,f*1.006,d+.05,'square',.05,{lp:1500,a:.012})},
 daf:(b,t,f,d)=>{tone(b,t,f/2,.34,'sawtooth',.26,{lp:1300});DRUM.j(b,t)}
};
const hz=(T,n)=>{const s=SCALE[T.scale],o=Math.floor(n/7);return T.root*2**(o+s[n-o*7]/1200)};
function stepAt(b,T,i,t,len){
  const n=T.a.length,bar=Math.floor(i/6)%(n*4),k=i%6,part=bar<n*2?T.a:T.b,row=part[bar%n].split(' '),x=row[k];
  if(x!=='.'&&x!=='-'){
    let d=1;while(row[k+d]==='.')d++;
    const f=hz(T,parseInt(x));
    if(x.endsWith('~'))for(let j=0;j<d*3;j++)LEAD[T.lead](b,t+j*len/3,f,len/3);else LEAD[T.lead](b,t,f,d*len);
  }
  if(k%3===0){const f=hz(T,T.bass[bar%T.bass.length])/4;tone(b,t,k?f*1.5:f,len*2.2,'triangle',k?.24:.36,{lp:700})}
  const g=BEAT[T.beat],h=g[bar%g.length][k];if(DRUM[h])DRUM[h](b,t);
  if(T.beat!=='soft'&&k%3===2)DRUM.j(b,t);
  if(T.beat==='party'&&k===3)DRUM.c(b,t);
}
const LOUD={off:0,low:.2,high:.42};
function music(name){
  if(!LOUD[cfg.music])name=null;
  if(S.song===name)return;
  S.song=name;
  if(S.bus){const b=S.bus;S.bus=null;try{b.gain.setTargetAtTime(0,ac.currentTime,.05);setTimeout(()=>b.disconnect(),500)}catch{}}
  if(!name||!ac)return;
  try{audio();S.bus=ac.createGain();S.bus.gain.value=LOUD[cfg.music]*(name==='win'?1.25:1);S.bus.connect(S.out);S.step=0;S.at=ac.currentTime+.08}catch{}
}
/* Which tune belongs to what is on screen */
const wanted=()=>ov?null:view==='play'?(playing?'play'+(G.t%3+1):null):view==='ready'||view==='peek'?'ready':view==='board'&&G?.done?'win':'home';
const tune=()=>{if(ac)music(wanted())};
setInterval(()=>{
  if(!S.bus||!S.song||ac.state!=='running')return;
  const T=TUNES[S.song];S.fast=view==='play'&&left<=10?1.3:1;
  if(S.at<ac.currentTime-.3)S.at=ac.currentTime+.05;
  while(S.at<ac.currentTime+.22){const len=60/T.bpm/S.fast;stepAt(S.bus,T,S.step++,S.at,len);S.at+=len}
},50);
document.addEventListener('pointerdown',()=>{try{audio();setTimeout(tune,0)}catch{}},true);
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else ac.resume()});

/* Effects */
const fx=f=>{if(!cfg.sound||document.hidden)return;try{audio();f(S.out,ac.currentTime+.01)}catch{}};
const run6=(b,t,ns,gap,ins='santur')=>ns.forEach((n,i)=>LEAD[ins](b,t+i*gap,hz(TUNES.win,n),gap));
/* kel: the wedding ululation, a fast wobble between two high notes */
const kel=(b,t,d=.9,v=.27)=>{for(let i=0;i<d*15;i++)tone(b,t+i/15,i%2?1180:980,.075,'sawtooth',v*Math.min(1,(i+2)/5),{lp:3200,a:.01})};
const claps=(b,t,d,v=.3)=>{for(let i=0;i<d*26;i++)hiss(b,t+Math.random()*d,.06,1100+Math.random()*1100,v*(.4+Math.random()*.6),1.3)};
const GOOD=[(b,t)=>run6(b,t,[4,7,9,11],.06),(b,t)=>kel(b,t,.75),(b,t)=>{[0,.13,.26].forEach(d=>DRUM.c(b,t+d));run6(b,t,[7,9,11],.13)},(b,t)=>run6(b,t,[2,4,7],.07,'neyanban'),(b,t)=>{claps(b,t,.7,.32);run6(b,t,[7,11],.1)}];
const SKIP=[(b,t)=>{tone(b,t,620,.16,'sawtooth',.28,{to:900,lp:1700,a:.03});tone(b,t+.16,900,.34,'sawtooth',.3,{to:480,lp:1500})}, // cat
 (b,t)=>[330,311,294,262].forEach((f,i)=>tone(b,t+i*.15,f,i===3?.5:.15,'sawtooth',.28,{lp:900,a:.02,vib:i===3?[6,9]:0})), // trombone
 (b,t)=>tone(b,t,1500,.45,'sine',.32,{to:380})];
const FOULFX={
 slipper:f=>f===0?fx((b,t)=>tone(b,t,1500,.62,'sine',.14,{to:500})):f===6?fx((b,t)=>{hiss(b,t,.22,1300,1.3,.7);tone(b,t,190,.3,'square',.2,{to:55,lp:900});[0,1,2,3].forEach(i=>tone(b,t+.25+i*.13,1300+i%2*330,.13,'sine',.08))}):f===12&&fx((b,t)=>tone(b,t,140,.35,'sine',.3,{to:310})),
 melon:f=>f===0?fx((b,t)=>tone(b,t,1900,.64,'sine',.14,{to:260})):f===6?fx((b,t)=>{hiss(b,t,.35,420,1.5,.6);tone(b,t,120,.4,'sine',.6,{to:42});for(let i=0;i<9;i++)tone(b,t+.15+i*.05,300+Math.random()*700,.06,'sine',.09,{to:150})}):f===13&&fx((b,t)=>[330,262].forEach((x,i)=>tone(b,t+i*.2,x,.28,'sawtooth',.12,{lp:900}))),
 wash:f=>f===5?fx((b,t)=>{for(let i=0;i<26;i++){tone(b,t+i*.045,350+Math.random()*650,.07,'sine',.12,{to:900+Math.random()*500})}hiss(b,t,1.25,1700,.35,.6)}):f===17&&fx((b,t)=>tone(b,t,200,.3,'square',.1,{to:90,lp:700})),
 esfand:f=>f===0?fx((b,t)=>{for(let i=0;i<34;i++)hiss(b,t+Math.random()*1.8,.025,2500+Math.random()*3000,.5,2);run6(b,t+.2,[0,1,0,-1,0],.16,'tar')}):0
};
const SFX={...FOULFX,
 eyes:f=>f%5===0&&fx((b,t)=>{DRUM.t(b,t);DRUM.k(b,t+.14);tone(b,t,f>9?880:587,.18,'triangle',.25)}),
 tape:f=>f===0?fx((b,t)=>{for(let i=0;i<9;i++)tone(b,t+i*.055,240+Math.random()*260,.07,'sawtooth',.16,{lp:1200})}):f===5&&fx((b,t)=>{hiss(b,t,.3,3200,1.1,.7);tone(b,t+.3,160,.5,'sawtooth',.14,{lp:420,vib:[7,18]})}),
 count:f=>f%9===0&&fx((b,t)=>{DRUM.t(b,t);DRUM.k(b,t+.16);DRUM.k(b,t+.32);LEAD.santur(b,t,hz(TUNES.play1,f/9*2),.3);if(f===18)[.48,.6,.72,.84].forEach(d=>DRUM.k(b,t+d))}),
 samovar:f=>f===0?fx((b,t)=>{for(let i=0;i<14;i++)tone(b,t+i*.045,180+Math.random()*160,.06,'sine',.18,{to:420})}):f===6&&fx((b,t)=>{tone(b,t,900,1.35,'triangle',.17,{to:2300,a:.1,vib:[9,40]});hiss(b,t,1.4,3800,.3,1);[0,.5,1].forEach(d=>DRUM.t(b,t+d))})
};
const winFx=()=>fx((b,t)=>{kel(b,t,1.3,.24);claps(b,t+.3,2.4,.3)});
