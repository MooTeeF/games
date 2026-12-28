/* More gags for the character, shared by the games. Each move is a function of a frame number, like the ones in scenes.js;
   it adds itself to F, its sound to SFX, and its line to one of the lists: FOUL, YES or SKIP. */
{
const at=(f,a,b)=>Math.max(0,Math.min(1,(f-a)/(b-a))), ease=t=>t*t*(3-2*t);
const REST=[-14,235], RESTR=[414,235];
const heart=(x,y,s,r=0)=>g(x,y,r,s,`<path d="M0 34C-46 4 -44 -30 -20 -32C-8 -33 -2 -24 0 -16C2 -24 8 -33 20 -32C44 -30 46 4 0 34Z" fill="#e8324a"/><path d="M-26 -12q2 -10 12 -11" stroke="#ff9aa5" stroke-width="6" fill="none" stroke-linecap="round"/>`);
const drop=(x,y,s=1)=>`<path d="M${x} ${y}q${12*s} ${18*s} 0 ${24*s}q${-12*s} ${-6*s} 0 ${-24*s}" fill="#1fa3c9"/>`;
const petal=(n,r,c)=>Array.from({length:n},(_,i)=>`<ellipse cx="0" cy="${-r}" rx="${r*.52}" ry="${r*.8}" fill="${c}" transform="rotate(${i*360/n})"/>`).join('');
const flower=(x,y,s,c)=>g(x,y,0,s,petal(6,26,c)+`<circle r="17" fill="#ffbe1a"/><path d="M0 -17a17 17 0 0 1 0 34z" fill="${G1}"/>`);
const glass=`<path d="M-26 -44C-26 -20 -14 -14 -14 0S-28 24 -24 40H24C28 24 14 14 14 0S26 -20 26 -44Z" fill="#fff" opacity=".55"/><path d="M-24 -28C-22 -16 -13 -12 -13 0S-25 22 -22 36H22C25 22 13 12 13 0S22 -16 24 -28Z" fill="#a3401a"/><path d="M-26 -44C-26 -20 -14 -14 -14 0S-28 24 -24 40H24C28 24 14 14 14 0S26 -20 26 -44Z" fill="none" stroke="#fff" stroke-width="5"/><ellipse cy="46" rx="44" ry="8" fill="#fff"/>`;
const hz=n=>220*2**(n/12);
const more={
 /* "khak be saram": both hands come down on the head and the dust rises */
 dust(f){const k=f%5,hit=k<2;return dude(f,{o:.9,sq:hit?.86:1,shut:hit?1:0,brow:1.5,py:-.5,tilt:f%10<5?-4:4,aL:hit?[128,-66]:[10,-120],aR:hit?[272,-66]:[390,-120]})
   +Array.from({length:7},(_,i)=>{const t=((f%5)/5+i*.37)%1;return `<circle cx="${200+(i-3)*46+jit(f,i,8)}" cy="${-40-t*90}" r="${10+t*20}" fill="#a8764a" opacity="${.75-t*.7}"/>`}).join('')},
 /* faints; a glass of sugar water comes to the rescue */
 faint(f){const a=ease(at(f,3,8));return dude(f,{o:f<4?.95:.35,shut:f<3?0:1,brow:1.3,tilt:-82*a,x:150*a,y:-150*a,aL:f<3?[112,30]:[-30,60],aR:f<3?[288,-40]:[430,60],kL:f>8&&f%6<2?26:0})
   +(f>7?[0,1,2].map(i=>g(-20+Math.cos(f*.6+i*2.1)*66,60+Math.sin(f*.6+i*2.1)*22,f*20,.95,P.star)).join(''):'')
   +(f>9?g(440-120*ease(at(f,9,14)),0,-12*at(f,13,16),1.35,glass.replace('#a3401a','#f7e3a1')+`<path d="M10 -70L-6 20" stroke="#b9b3bd" stroke-width="7" stroke-linecap="round"/>`):'')},
 /* zips itself shut */
 zip(f){const t=ease(at(f,3,11)),x=44+t*312;return dude(f,{o:f<3?.5:.02,px:f<12?t*2-1:f%4<2?1:-1,py:f<12?.7:0,brow:f<12?-.5:-1.4,shut:f===15||f===16?1:0,aL:REST,aR:f<12?[x+14,150]:RESTR,
   on:f<3?'':`<path d="M44 130H${x}" stroke="#b9b3bd" stroke-width="22"/><path d="M44 130H${x}" stroke="${INK}" stroke-width="22" stroke-dasharray="5 9"/><path d="M44 130H${x}" stroke="#e4e0e6" stroke-width="5"/>${g(x,130,0,1,`<rect x="-13" y="-17" width="26" height="34" rx="8" fill="${G1}"/><path d="M0 14v26" stroke="${G2}" stroke-width="11" stroke-linecap="round"/>`)}`})},
 /* pepper on the tongue, then fire */
 pepper(f){const fire=f>9;return dude(f,{o:1,px:fire?jit(f,9,1):.6,py:fire?-.4:-1,brow:fire?-1.6:-.6,x:fire?jit(f,4,10):0,shut:fire&&f%6<2?1:0,aL:fire?[-30,30+f%2*50]:REST,aR:fire?[430,30+(f+1)%2*50]:RESTR,
    on:fire?`<path d="M150 ${206}C${110+jit(f,1,14)} ${280} ${120} ${330} 200 ${392+jit(f,2,16)}C280 330 ${290+jit(f,3,14)} 280 250 206Z" fill="#ff7a1a"/><path d="M172 210C150 262 160 296 200 ${336+jit(f,5,14)}C240 296 250 262 228 210Z" fill="#ffd23e"/>`:''})
   +(fire?steam(20,40,f,4)+steam(380,40,f+4,4):g(280+(f%2)*14,-40+(f%2)*16,-132,1.25,`<path d="M-24 -34h48v64q0 14 -24 14t-24 -14z" fill="#fff"/><path d="M0 -34h24v64q0 14 -24 14z" fill="#e4e0e6"/><path d="M-26 -34q0 -30 26 -30t26 30z" fill="#c8102e"/><path d="M-12 -46h.1M0 -52h.1M12 -46h.1" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M0 -6q12 10 2 28q-12 -8 -2 -28" fill="#c8102e"/>`)
     +Array.from({length:9},(_,i)=>{const t=((f*.2+i/9)%1);return `<circle cx="${236-t*20+jit(f,i,24)}" cy="${0+t*180}" r="6" fill="#c8102e"/>`}).join(''))},
 /* soap: scrubs the teeth till it is all foam */
 soap(f){const n=Math.min(16,f);return dude(f,{o:.6,shut:f%8<3?1:0,brow:-1.1,aL:REST,aR:[200+(f%4<2?70:-70),150],tilt:f%4<2?3:-3,
    on:`<g transform="translate(${200+(f%4<2?60:-60)} 128)"><rect x="-46" y="-26" width="92" height="52" rx="22" fill="#ff9ec4"/><path d="M-22 0h44" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`})
   +Array.from({length:n},(_,i)=>{const t=((f*.06+i*.21)%1);return `<g transform="translate(${70+(i*97)%270+Math.sin(f*.5+i)*12} ${240-t*330})"><circle r="${12+i%4*7}" fill="#fff" opacity=".8"/><circle r="${12+i%4*7}" fill="none" stroke="#1fa3c9" stroke-width="4"/><path d="M-6 -7q3 -6 9 -6" stroke="#1fa3c9" stroke-width="4" fill="none" stroke-linecap="round"/></g>`}).join('')},
 /* "gol kashti": a flower grows out of the head */
 flower(f){const t=ease(at(f,2,9)),top=-60-t*66,c=['#ff5c8a','#fff','#8f5fe8'];return (f>10?seeds(f,10):'')+dude(f,{o:f<9?.3:.95,py:-1,brow:f<9?-.4:1.4,shut:f>11&&f%8<2?1:0,tilt:f>9?(f%4<2?5:-5):0,aL:f>9?[-30,40]:REST,aR:f>9?[430,40]:RESTR,
    on:t?`<path d="M200 -46Q${188+jit(f,6,4)} ${(top-46)/2} 200 ${top}" stroke="#2f8f3e" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M198 -64q-34 -6 -40 -34q34 0 40 34M202 -72q32 -8 36 -34q-32 2 -36 34" fill="#3fb054"/>${flower(200,top,.35+.95*t,c[0])}${f>9?flower(120,-52,.6,c[1])+flower(284,-52,.6,c[2]):''}`:''})},
 /* a big kiss, with hearts */
 kiss(f){const k=f%7,p=k>3;return dude(f,{o:p?.22:.5,sq:p?1.08:.96,x:p?14:0,shut:p?1:0,brow:1,aL:p?[90,70]:REST,aR:p?[430,90]:RESTR,on:`<circle cx="70" cy="92" r="22" fill="#ff8b97" opacity=".7"/><circle cx="330" cy="92" r="22" fill="#ff8b97" opacity=".7"/>`})
   +Array.from({length:7},(_,i)=>{const t=(f*.07+i/7)%1;return heart(250+t*190*Math.cos(i*1.7),90-t*220,.5+t*.75,Math.sin(f*.5+i)*18)}).join('')},
 /* banknotes rain down at the party */
 shabash(f){const s=f%4<2?1:-1,t=ease(at(f,2,7)),on=t===1,note=(x,y,r,k,c)=>g(x,y,r,k,`<rect x="-34" y="-18" width="68" height="36" rx="5" fill="${c}"/><rect x="-27" y="-12" width="54" height="24" rx="4" fill="none" stroke="#1d6b2f" stroke-width="4"/><circle r="8" fill="#1d6b2f"/>`);
   return Array.from({length:12},(_,i)=>note((i*151)%560-80,((i*83+f*30)%600)-160,Math.sin(f*.5+i)*40,1,i%2?'#7cc47f':'#fff')).join('')
   +dude(f,{o:on?.12:.8,tilt:s*6,x:s*24,sq:f%2?.94:1.03,px:0,py:on?.9:-1,shut:on&&f%8<3?1:0,brow:1.2,aL:s>0?[40,-60]:[-40,60],aR:s>0?[440,60]:[360,-60],kL:s>0?24:0,kR:s<0?24:0,
    on:note(200+Math.sin(f)*60*(1-t),-240+t*372,(1-t)*f*50-7,1.3+t*1.1,'#7cc47f')})},
 /* sunglasses drop into place */
 cool(f){const t=ease(at(f,0,7)),y=-190+t*212;return dude(f,{o:f<8?.6:.25,px:0,py:-t,brow:f<8?.6:-1,tilt:f>8?-7:0,aL:f>8?[90,250]:REST,aR:f>8?[330,-6]:RESTR,sq:f===7||f===8?.93:1,
    on:g(200,y,f<7?f*52:0,1,`<path d="M-108 -34H-4Q-6 34 -58 36T-108 -34ZM4 -34H108Q108 34 58 36T4 -34Z" fill="#120412"/><path d="M-108 -30H108" stroke="#120412" stroke-width="14" stroke-linecap="round"/><path d="M-88 -18l22 30M-66 -20l16 22M26 -18l22 30M48 -20l16 22" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${f>7?.85:.4}"/>`)})
   +(f>9&&f%4<2?g(330,-60,f*20,1.6,P.star):'')},
 /* plays a goblet drum */
 tonbak(f){const a=f%4<2;return dude(f,{o:.55+.3*(f%2),tilt:f%8<4?-4:4,shut:f%8<5?1:0,brow:1,aL:[a?128:96,a?236:176],aR:[a?304:272,a?176:236]})
   +g(200,318,f%8<4?-3:3,1,`<path d="M-92 -46C-88 20 -30 22 -30 50S-52 74 -52 82H52C52 74 30 78 30 50S88 20 92 -46Z" fill="#a8581e"/><path d="M0 -46H92C88 20 30 22 30 50S52 74 52 82H0Z" fill="#7a3a10"/><ellipse cy="-46" rx="92" ry="22" fill="#fff3dc"/><path d="M-70 -14H70" stroke="${G1}" stroke-width="8"/>`)
   +(a?`<path d="M96 236l-30 -18M92 262h-34" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`:`<path d="M304 236l30 -18M308 262h34" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`)},
 /* tea solves everything */
 tea(f){const s=f>5&&f<14;return dude(f,{o:s?.3:f>13?.75:.1,shut:s?1:0,brow:f>13?1:0,px:.6,aL:REST,aR:s?[292,140]:[350,190],sq:s&&f%2?1.03:1,on:g(s?262:350,s?110:150,s?-26:0,1.15,glass)})+(f>13?steam(200,20,f,3):s?'':steam(350,120,f,3))},
 /* sulks and turns its back on you */
 sulk(f){const t=ease(at(f,2,6));return dude(f,{o:.02,px:-1,py:-.6,brow:-1.7,tilt:-6*t,x:-20*t,aL:t>.5?[250,196]:REST,aR:t>.5?[150,204]:RESTR,kR:f>7&&f%4<2?16:0,shut:f>9&&f%10<3?1:0})
   +(f>6?g(372,-66,jit(f,3,3),1,`<path d="M-24 -30q24 30 0 60M24 -30q-24 30 0 60M-30 -24q30 24 60 0M-30 24q30 -24 60 0" fill="none" stroke="#c8102e" stroke-width="10" stroke-linecap="round"/>`):'')},
 /* nods off, with a bubble */
 snooze(f){const b=20+Math.abs(Math.sin(f*.28))*34;return dude(f,{o:.18+.12*Math.sin(f*.28),shut:1,tilt:10+Math.sin(f*.28)*4,aL:REST,aR:RESTR,on:`<circle cx="${230+b*.7}" cy="${66-b*.2}" r="${b}" fill="#b8ecfa" opacity=".85"/><path d="M${230+b*.4} ${66-b*.7}q${b*.2} -${b*.2} ${b*.5} -${b*.1}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`})
   +[0,1,2].map(i=>{const t=(f*.035+i/3)%1;return g(330+t*110,-10-t*130,-10+t*24,.6+t*.9,`<path d="M-18 -18H16L-18 18H18" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`)}).join('')},
 /* blows a gum bubble until it pops */
 gum(f){const k=f%26,r=k<18?6+k*5:0;return dude(f,{o:k<18?.12:.6,px:0,py:k<18?.9:0,brow:k>14&&k<18?-1.2:.5,shut:k===18||k===19?1:0,aL:k===18?[-30,60]:REST,aR:k===18?[430,60]:RESTR,on:k<18?`<circle cx="200" cy="${134+r*.35}" r="${r}" fill="#ff7fb2"/><path d="M${200-r*.55} ${134-r*.1}q${r*.1} -${r*.35} ${r*.45} -${r*.4}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`:k<23?`<path d="M120 116q30 -34 80 -20t84 16q22 40 -30 56q-50 22 -96 4q-60 -14 -38 -56" fill="#ff7fb2" opacity=".9"/>`:''})},
 /* skips on the spot */
 hop(f){const k=f%6,up=[0,22,34,22,0,0][k];return dude(f,{o:.7,y:-up,sq:k>3?.9:1.03,px:f%24<12?1:-1,brow:1,aL:[k<3?-30:-10,k<3?120:220],aR:[k<3?430:410,k<3?120:220],kL:f%12<6?0:up,kR:f%12<6?up:0,x:Math.sin(f*.26)*30})}
};
Object.assign(F,more);
FOUL.push(['dust','خاک به سرم!'],['faint','آب‌قند بیارین!'],['zip','زیپشو بکش!'],['pepper','فلفل بریزم؟'],['soap','با صابون بشور!']);
/* While it waits: its own routine first, then one of these, and so on */
const own=F.idle, bits=[['gum',52],['tea',26],['hop',48],['snooze',60],['tonbak',48],['kiss',28],['cool',26]];
const loop=[];bits.forEach(([id,n])=>loop.push(['',74],[id,n]));const total=loop.reduce((a,x)=>a+x[1],0);
let turn=0;
F.idle=f=>{let k=f%total,o=0;for(const [id,n] of loop){if(k<n)return id?F[id](k):own(o+k);k-=n;if(!id)o+=n}};
const clap=f=>fx((b,t)=>claps(b,t,.8,.24));
Object.assign(SFX,{
 dust:f=>f%5===0&&f<16&&fx((b,t)=>{DRUM.k(b,t);DRUM.t(b,t+.03);hiss(b,t,.2,1800,.2,1)}),
 faint:f=>f===3?fx((b,t)=>tone(b,t,880,.55,'triangle',.2,{to:160})):f===8?fx((b,t)=>{DRUM.k(b,t);DRUM.k(b,t+.09)}):f===14&&fx((b,t)=>[0,.12,.24,.36].forEach(d=>tone(b,t+d,2300,.08,'sine',.16))),
 zip:f=>f===3?fx((b,t)=>tone(b,t,300,.85,'sawtooth',.09,{to:1500})):f===12&&fx((b,t)=>DRUM.k(b,t)),
 pepper:f=>f<9?f%2||fx((b,t)=>hiss(b,t,.08,6000,.22,1)):f===10&&fx((b,t)=>{hiss(b,t,.9,900,.4,1);tone(b,t,420,.8,'sawtooth',.1,{to:900})}),
 soap:f=>f%2===0&&fx((b,t)=>{hiss(b,t,.09,f%4?3000:4200,.18,1);tone(b,t,500+Math.random()*500,.06,'sine',.12,{to:1200})}),
 flower:f=>f===2?fx((b,t)=>tone(b,t,260,.7,'triangle',.18,{to:900})):f===10&&fx((b,t)=>{kel(b,t,.9,.22);claps(b,t+.1,1,.24)}),
 kiss:f=>f%7===3&&fx((b,t)=>{hiss(b,t,.07,2600,.25,1);tone(b,t+.05,700,.12,'sine',.22,{to:1500})}),
 shabash:f=>f===0?fx((b,t)=>{kel(b,t,1,.22);claps(b,t,1.3,.26)}):f%4===0&&fx((b,t)=>{DRUM.k(b,t);DRUM.t(b,t+.11);DRUM.t(b,t+.22)}),
 cool:f=>f===7?fx((b,t)=>{DRUM.k(b,t);tone(b,t,hz(0),.35,'sawtooth',.08)}):f===10&&fx((b,t)=>[7,12,16].forEach((n,i)=>tone(b,t+i*.07,hz(n),.4,'triangle',.14))),
 tonbak:f=>f%4===0&&fx((b,t)=>{DRUM.k(b,t);DRUM.t(b,t+.14);DRUM.t(b,t+.24)}),
 tea:f=>f===6?fx((b,t)=>hiss(b,t,.6,2200,.18,1)):f===14&&fx((b,t)=>tone(b,t,420,.6,'sine',.18,{to:240})),
 sulk:f=>f===5&&fx((b,t)=>{tone(b,t,300,.16,'square',.08);tone(b,t+.2,230,.3,'square',.08,{to:180})}),
 snooze:f=>f%11===0&&fx((b,t)=>tone(b,t,110,.7,'sawtooth',.09,{to:170}))
});
}
const YAY=[['flower','گل کاشتی!'],['kiss','قربونت برم!'],['cool','کارت درسته!'],['shabash','شاباش شاباش، بذار رو لباش!'],['tonbak','بزن اون دستو!']];
const MEH=[['tea','بی‌خیال، چایی بخور!'],['sulk','اصلاً قهرم!'],['snooze','خوابت برد؟']];
/* A different order each time the page opens */
FOUL.sort(()=>Math.random()-.5);
