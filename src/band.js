/* The band: original dance tunes and Persian instruments, all synthesised here, no recordings. Shared by every game;
   each game's music.js picks its tunes (BOOK) and adds its own effects.
   A tune is bars of six (or eight) eighth-notes; numbers are scale steps (7 = an octave up), '.' lets the note ring, '-' is silence, a trailing ~ is a tremolo. */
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
Object.assign(TUNES,{
 strut:{bpm:236,root:220,scale:'shur',lead:'tar',also:'kamancheh',beat:'strut',
  a:['0 . 2 . 3 . 4 .','4 . 5 4 3 . 2 .','3 . 4 3 2 . 1 .','2 . 3 2 1 . 0 .'],b:['4 . 4 5 7 . 5 .','4 5 4 3 4 . . .','3 . 3 4 5 . 4 .','3 2 1 2 0 . . .'],bass:[0,3,3,0]},
 riddle:{bpm:290,root:261.63,scale:'homayoun',lead:'tar',also:'santur',beat:'soft',
  a:['0 . 1 2 . 3','4 . 3 4 . .','5 4 3 4 3 2','3 . 2 3 . .','4 3 2 3 2 1','2 . 1 2 . .','3 2 1 2 1 0','0 . . 0~ . .'],
  b:['4 . 4 7 . 6','5 . 4 5 . .','3 . 3 5 . 4','4 . . 4~ . .','4 . 3 2 . 3','3 . 2 1 . 2','2 1 0 1 0 -1','0 . . 0 . .'],bass:[0,0,3,3,0,0,-1,0]},
 peer:{bpm:246,root:293.66,scale:'shur',lead:'ney',also:'santur',beat:'soft',
  a:['0 . . 2 . 1','2 . 3 4 . .','4 . 5 4 3 2','3 . . 2 . .','2 . . 3 . 2','1 . 2 3 . .','3 2 1 2 1 0','0 . . . . .'],
  b:['4 . . 7 . 6','5 . 4 5 . .','5 . 4 3 . 4','4 . . . . .','3 . . 4 . 3','2 . 1 2 . .','2 1 0 1 0 -1','0 . . . . .'],bass:[0,0,3,0,0,3,-1,0]},
 play4:{bpm:360,root:261.63,scale:'shur',lead:'tar',also:'santur',beat:'full',
  a:['4 . 4 4 3 4','5 . 4 3 . .','3 . 3 3 2 3','4 . 3 2 . .','2 3 4 3 2 1','3 . 2 1 . .','1 2 3 2 1 0','0 . . 0 . .'],
  b:['7 . 7 6 5 6','7 . . 4 . .','6 . 6 5 4 5','6 . . 3 . .','5 . 5 4 3 4','4 3 2 1 . .','2 1 0 1 0 -1','0 . . 0~ . .'],bass:[0,0,3,3,0,0,-1,0]},
 play5:{bpm:370,root:293.66,scale:'mahur',lead:'santur',also:'kamancheh',beat:'full',
  a:['0 2 4 7 . 4','5 4 2 4 . .','0 2 4 5 . 4','3 2 1 2 . .','1 3 5 4 . 3','2 . 4 2 . 0','1 2 3 2 1 -1','0 . . 4 . .'],
  b:['7 . 9 8 7 8','7 6 5 4 . .','5 . 7 6 5 6','5 4 3 2 . .','4 . 5 4 3 2','3 . 4 3 2 1','2 4 2 1 0 -1','0 . . 0 . .'],bass:[0,0,0,4,3,0,4,0]},
 play6:{bpm:312,root:246.94,scale:'shur',lead:'neyanban',also:'tar',beat:'strut2',
  a:['0 . 0 1 2 . 1 .','2 . 3 2 1 . 0 .','0 . 0 1 2 . 3 .','4 . 3 2 1 . . .'],b:['4 . 4 5 4 . 3 .','2 3 4 3 2 . . .','3 . 3 4 3 . 2 .','1 2 1 -1 0 . . .'],bass:[0,0,0,3]}
});
const ALSO={home:'tar',ready:'daf',play1:'kamancheh',play2:'santur',play3:'santur',win:'santur'}; // who joins in on the repeats
for(const k in ALSO)TUNES[k].also=ALSO[k];
const BEAT={ // t: tom (low), k: tak (high), c: clap, j: daf rings, . rest
 soft:['t.k.tk','t.k.t.'],full:['t.kt.k','tkkt.k'],bandari:['t.ktkk','tkkt.k'],party:['t.ktkk','tkktkc'],strut:['t.k.tkk.','t.kkt.k.'],strut2:['t.kttkk.','t.kkt.kk']};
const FILL={6:'tkkkkk',8:'t.k.kkkk'}; // the drummer's run at the end of a phrase
const S={song:null,step:0,at:0,on:0,bus:null,out:null,fast:1};
function audio(){
  ac??=new AudioContext();
  if(ac.state!=='running'&&!document.hidden&&!(typeof away!=='undefined'&&away))ac.resume(); // iOS also has 'interrupted'
  if(!S.out){
    S.out=ac.createDynamicsCompressor();S.out.threshold.value=-14;S.out.ratio.value=5;S.out.connect(ac.destination);
    // a small room, so the instruments do not sound pasted on
    const n=ac.sampleRate*.9|0,r=ac.createBuffer(2,n,ac.sampleRate);
    for(let c=0;c<2;c++){const x=r.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=.45*((Math.random()*2-1)*(1-i/n)**3.2-l);x[i]=l}}
    S.room=ac.createConvolver();S.room.buffer=r;S.room.connect(S.out);
  }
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
/* Drum hits are worked out once and replayed: a phone has better things to do than build the same thump hundreds of times */
const HITS={ // seconds, then the sound at time t (N gives noise through a simple band: brightness 0 to 1)
 t:[.3,(t,N)=>.62*Math.sin(2*Math.PI*(72*t+100*.055*(1-Math.exp(-t/.055))))*Math.exp(-t/.075)+.12*Math.sin(2*Math.PI*330*t)*Math.exp(-t/.02)+.3*N(.25)*Math.exp(-t/.008)],
 k:[.12,(t,N)=>.6*N(.7)*Math.exp(-t/.011)+.17*Math.sin(2*Math.PI*560*t)*Math.exp(-t/.018)+.07*Math.sin(2*Math.PI*1180*t)*Math.exp(-t/.01)],
 c:[.2,(t,N)=>.55*N(.45)*(t<.012?Math.exp(-t/.004):t<.026?Math.exp(-(t-.012)/.005):Math.exp(-(t-.026)/.03))],
 j:[.16,(t,N)=>.16*N(1)*(Math.exp(-t/.02)+(t>.018?.7*Math.exp(-(t-.018)/.035):0))]
};
const drums={};
function drum(k){
  if(drums[k])return drums[k];
  const [d,f]=HITS[k],R=ac.sampleRate,n=R*d|0,buf=ac.createBuffer(1,n,R),x=buf.getChannelData(0);let lo=0,slow=0;
  const N=b=>{const w=Math.random()*2-1;lo+=(.12+.88*b)*(w-lo);slow+=(.02+.5*b)*(lo-slow);return lo-slow};
  for(let i=0;i<n;i++)x[i]=f(i/R,N)*Math.min(1,i/20,(n-i)/200);
  return drums[k]=buf;
}
const DRUM=Object.fromEntries(Object.keys(HITS).map(k=>[k,(b,t,v=1)=>{
  const s=ac.createBufferSource(),e=ac.createGain();s.buffer=drum(k);s.playbackRate.value=.97+Math.random()*.06;e.gain.value=v;s.connect(e).connect(b);s.start(t);
}]));
/* A plucked or struck string (Karplus-Strong): a short noise that runs round a loop as long as one wave and loses its edge.
   Each pitch is worked out once and kept. */
const strings=new Map();
function string(kind,f){
  const key=kind+f.toFixed(1);if(strings.has(key))return strings.get(key);
  const P={santur:{d:1.5,keep:.9968,soft:.32,hit:.16,twin:1.0022,mix:.55},tar:{d:.85,keep:.991,soft:.5,hit:.27,twin:1.0014,mix:.4},oud:{d:.7,keep:.985,soft:.62,hit:.22,twin:1,mix:0}}[kind];
  const R=ac.sampleRate,n=R*P.d|0,buf=ac.createBuffer(1,n,R),out=buf.getChannelData(0);
  for(const [g,w] of [[f,1],[f*P.twin,P.mix]]){
    if(!w)continue;
    const len=R/g-P.soft,L=Math.ceil(len)+1,z=new Float32Array(L),hit=Math.max(1,len*P.hit|0);let l=0,peak=0;
    const noise=Float32Array.from({length:L},()=>l+=.62*(Math.random()*2-1-l));
    for(let i=0;i<L;i++){z[i]=noise[i]-noise[(i+hit)%L];peak=Math.max(peak,Math.abs(z[i]))}
    let last=0;
    for(let i=0,p=0;i<n;i++,p=(p+1)%L){
      const at=(p-len+2*L)%L,a=at|0,q=at-a,x=z[a]*(1-q)+z[(a+1)%L]*q,y=P.keep*((1-P.soft)*x+P.soft*last);last=x;
      z[p]=y;out[i]+=y/peak*w*Math.min(1,(n-i)/(R*.08));
    }
  }
  strings.set(key,buf);return buf;
}
function pluck(to,t,kind,f,v,d){
  const s=ac.createBufferSource(),e=ac.createGain();s.buffer=string(kind,f);e.gain.setValueAtTime(v,t);
  const end=Math.min(s.buffer.duration,d?d+.25:9);if(d){e.gain.setValueAtTime(v,t+d);e.gain.linearRampToValueAtTime(.0001,t+end)}
  s.connect(e).connect(to);s.start(t);s.stop(t+end);
}
const LEAD={
 santur:(b,t,f,d,v=1)=>{pluck(b,t,'santur',f*2,.42*v);tone(b,t,f*6.01,.05,'sine',.05*v)},
 tar:(b,t,f,d,v=1)=>{pluck(b,t,'tar',f,.62*v,Math.max(d,.2));hiss(b,t,.012,2400,.12*v)},
 neyanban:(b,t,f,d,v=1)=>{tone(b,t,f,d*1.05+.05,'sawtooth',.12*v,{lp:2100,a:.012,vib:[6.5,f*.007]});tone(b,t,f*1.006,d+.05,'square',.045*v,{lp:1500,a:.012})},
 ney:(b,t,f,d,v=1)=>{tone(b,t,f,d*1.1+.12,'sine',.3*v,{a:.05,vib:[5,f*.006]});tone(b,t,f*2.001,d+.1,'triangle',.05*v,{a:.06,lp:2200});hiss(b,t,d*.8+.05,f*3,.05*v,1.2)},
 kamancheh:(b,t,f,d,v=1)=>{tone(b,t,f,d*1.05+.1,'sawtooth',.13*v,{lp:1500,a:.035,vib:[5.6,f*.008]});tone(b,t,f*2.003,d+.08,'triangle',.035*v,{a:.04})},
 daf:(b,t,f,d,v=1)=>{pluck(b,t,'oud',f/2,.7*v,Math.max(d,.2));DRUM.j(b,t,v)}
};
const hz=(T,n)=>{const s=SCALE[T.scale],o=Math.floor(n/7);return T.root*2**(o+s[n-o*7]/1200)};
/* One tune goes round as A A' B B': the second time through each part another instrument joins and the drums open up,
   so nothing is heard twice in the same way for a while. */
function stepAt(b,T,i,t,len){
  const L=T.a[0].split(' ').length,H=L/2,n=T.a.length,all=Math.floor(i/L),bar=all%(n*4),k=i%L,round=Math.floor(all/(n*4)),part=bar<n*2?T.a:T.b,row=part[bar%n].split(' '),x=row[k];
  const again=bar%(n*2)>=n,strong=k===0?1:k%H===0?.88:.72,late=t+Math.random()*.006,first=all<n;
  if(x!=='.'&&x!=='-'){
    let d=1;while(row[k+d]==='.')d++;
    const f=hz(T,parseInt(x)),lead=round%2&&again?T.also:T.lead,mate=round%2&&again?T.lead:T.also;
    if(x.endsWith('~'))for(let j=0;j<d*3;j++)LEAD[lead](b,t+j*len/3,f,len/3,.55+.45*j/(d*3));
    else{
      if(d>2&&(again||round)&&bar%2)LEAD[lead](b,t,hz(T,parseInt(x)+1),len*.3,.45); // a quick note from above before a long one
      LEAD[lead](b,d>2&&(again||round)&&bar%2?t+len*.3:late,f,d*len,strong);
      if(again&&mate!==lead)LEAD[mate](b,late+.004,mate==='kamancheh'||mate==='daf'?f:f/2,d*len,.42*strong);
    }
  }
  const low=hz(T,T.bass[bar%T.bass.length])/4;
  if(k%H===0)pluck(b,t,'oud',low*(k?1.5:1)*2,k?.42:.6,len*H*.8);if(k===0)tone(b,t,low*2,len*2,'sine',.2);
  // the off-beat strum
  if(!first&&T.beat!=='soft'&&k%H===H-1)for(const [j,m] of [2,3,4].entries())pluck(b,t+j*.009,'tar',low*m,.1,len*.6);
  if(!first&&T.beat==='soft'&&k===H+1)for(const [j,m] of [4,6].entries())pluck(b,t+j*.012,'santur',low*m,.07);
  const g=BEAT[T.beat],end=bar%n===n-1&&!first,h=(end?FILL[L]:g[bar%g.length])[k];if(DRUM[h])DRUM[h](b,late,(T.beat==='soft'?.62:.85)*(end?.6+.4*k/L:strong));
  if(T.beat!=='soft'&&k%H===H-1)DRUM.j(b,t);if(again&&T.beat!=='soft'&&k%2)DRUM.j(b,t,.5);
  if(T.beat==='party'&&k===3)DRUM.c(b,t);if(again&&/bandari|strut/.test(T.beat)&&k===H)DRUM.c(b,t,.45);
  if(S.fast>1)hiss(b,t,.03,k%2?5200:7000,.2,2); // the clock is nearly out
}
const LOUD={off:0,low:.2,high:.42};
function music(name){
  if(!LOUD[cfg.music])name=null;
  if(S.song===name)return;
  S.song=name;
  if(S.bus){const b=S.bus;S.bus=null;try{b.gain.setTargetAtTime(0,ac.currentTime,.09);setTimeout(()=>b.disconnect(),700)}catch{}}
  if(!name||!ac)return;
  try{audio();S.bus=ac.createGain();S.bus.gain.value=LOUD[cfg.music]*GAIN*(name==='win'?1.25:1);S.bus.connect(S.out);const w=ac.createGain();w.gain.value=.5;S.bus.connect(w).connect(S.room);S.step=0;S.at=ac.currentTime+.08}catch{}
}
const GAIN=1.2; // set by measuring: as loud as the earlier version
