/* This game's tunes, and its effects. The instruments and the tunes themselves are in ../band.js */
const BOOK={home:'strut',play:['play6','play2','play4','play3']};
/* Which tune belongs to what is on screen */
const wanted=()=>ov?null:view==='play'?(playing?BOOK.play[G.t%BOOK.play.length]:null):view==='ready'||view==='peek'?'ready':view==='board'&&G?.done?'win':BOOK.home;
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
