const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* The character: the mouth with eyes, arms, legs. Every scene is a function of a frame number. */
const INK='#35082a', G1='#f0a500', G2='#b87400';
const jit=(f,k,a)=>(((Math.sin((f+1)*12.9898+k*78.233)*43758.5453)%1+1)%1-.5)*2*a;
const g=(x,y,r,s,body)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
function dude(f,{o=.8,x=0,y=0,tilt=0,sq=1,px=0,py=0,shut=0,brow=0,aL=[-20,230],aR=[420,230],kL=0,kR=0,hat=P.beret,on='',must=0}={}){
  const d=(1-o)*88, eye=(cx,i)=>shut>i?`<circle cx="${cx}" cy="22" r="44" fill="#f5c9b0"/><path d="M${cx-34} 28Q${cx} 52 ${cx+34} 28" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`
    :`<circle cx="${cx}" cy="22" r="44" fill="#fff"/><path d="M${cx+10} -20a44 44 0 0 1 0 84a50 50 0 0 0 0-84" fill="#e9dcd9"/><circle cx="${cx+px*18}" cy="${26+py*16}" r="17" fill="${INK}"/><circle cx="${cx+px*18+6}" cy="${19+py*16}" r="5" fill="#fff"/>`;
  const br=(cx,m)=>`<path d="M${cx-40} ${-34-brow*m*13}Q${cx} ${-58-Math.abs(brow)*8} ${cx+40} ${-34+brow*m*13}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`;
  const arm=(sx,[hx,hy])=>`<path d="M${sx} 150Q${(sx+hx)/2+(sx<200?-30:30)} ${(150+hy)/2+20} ${hx} ${hy}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="21" fill="#fff"/><path d="M${hx-8} ${hy-14}v-16M${hx+3} ${hy-16}v-17M${hx+13} ${hy-11}v-13" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
  const leg=(lx,k,m)=>`<path d="M${lx} ${250-d}Q${lx+m*(12+k*.5)} ${320-k*.6} ${lx+m*4} ${372-k}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${lx+m*4-m*16} ${386-k}h${m*52}q${m*6} -20 ${-m*18} -22l${-m*32} -4z" fill="#0e7a9c"/>`;
  return `<ellipse cx="${200+x}" cy="394" rx="${150-y*-.2}" ry="11" fill="${INK}" opacity=".2"/>`+
  `<g transform="translate(${200+x+jit(f,1,2.5)} ${392+y+jit(f,2,2)}) rotate(${tilt+jit(f,3,1.3)}) scale(${2-sq} ${sq}) translate(-200 -392)">`+
  leg(150,kL,-1)+leg(250,kR,1)+
  `<g transform="translate(0 ${d})">${arm(48,[aL[0],aL[1]-d*.4])}${eye(146,0)}${eye(254,.5)}${br(146,1)}${br(254,-1)}${lips(o)}${must?`<path d="M200 62C170 40 120 52 92 88C130 80 165 96 200 78C235 96 270 80 308 88C280 52 230 40 200 62Z" fill="${INK}"/>`:''}${hat}${arm(352,[aR[0],aR[1]-d*.4])}${on}</g></g>`;
}
const P={
 beret:`<path d="M96 -48C70 -120 180 -146 262 -118C318 -98 322 -58 300 -46C240 -66 160 -66 96 -48Z" fill="#35082a"/><path d="M196 -128q4 -18 14 -22" stroke="#35082a" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M118 -76Q140 -112 196 -114" stroke="#7a3a68" stroke-width="8" stroke-linecap="round" fill="none"/>`,
 tape:`<g transform="rotate(-4 200 150)"><path d="M60 112l10 12l-10 12l10 12l-10 12l10 12l-10 12h280l-10 -12l10 -12l-10 -12l10 -12l-10 -12l10 -12z" fill="#b9b3bd"/><path d="M70 128h260" stroke="#e4e0e6" stroke-width="9"/></g>`,
 slipper:`<path d="M-66 0C-70 -34 -30 -40 0 -30S66 -40 72 -4S40 36 4 28S-62 36 -66 0Z" fill="#075a75"/><path d="M-60 -4C-62 -32 -28 -36 0 -27S62 -36 66 -6S38 28 4 21S-58 28 -60 -4Z" fill="#1fa3c9"/><path d="M0 -34C26 -44 52 -40 62 -24L58 22C40 34 18 32 4 26Q24 -4 0 -34Z" fill="#0b7fa3"/><path d="M22 -34v60M40 -36v62" stroke="#7fd6ec" stroke-width="5"/>`,
 melon:`<circle r="86" fill="#1d6b2f"/><path d="M-60 -60Q-30 0 -60 60M-22 -83Q6 0 -22 83M24 -83Q50 0 24 83M62 -58Q80 0 62 58" fill="none" stroke="#0d4119" stroke-width="13"/><path d="M-52 -46Q-30 -70 -4 -72" stroke="#7cc47f" stroke-width="8" fill="none" stroke-linecap="round"/>`,
 half:`<path d="M-86 0A86 86 0 0 0 86 0Z" fill="#1d6b2f"/><path d="M-76 0A76 76 0 0 0 76 0Z" fill="#fff"/><path d="M-68 0A68 68 0 0 0 68 0Z" fill="#e8324a"/><path d="M-40 14v10M-14 30v10M14 14v10M38 24v10M0 50v8" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
 aftabeh:`<path d="M52 24C104 20 92 -60 128 -78" fill="none" stroke="${G2}" stroke-width="17" stroke-linecap="round"/><path d="M-44 -34C-104 -44 -100 50 -46 42" fill="none" stroke="${G2}" stroke-width="13"/><path d="M-22 -82h44l-6 34c50 14 60 50 48 84c-8 24 -120 24 -128 0c-12 -34 -2 -70 48 -84z" fill="${G1}"/><path d="M8 -48c50 14 68 50 56 84c-4 14 -40 18 -60 18c40 -20 36 -70 4 -102z" fill="${G2}"/><ellipse cy="-84" rx="28" ry="9" fill="${G2}"/><circle cy="-98" r="9" fill="${G1}"/><path d="M-36 -8Q-46 14 -36 34" stroke="#ffe08a" stroke-width="9" fill="none" stroke-linecap="round"/>`,
 crown:`<path d="M130 -42L118 -118L160 -82L200 -136L240 -82L282 -118L270 -42Z" fill="${G1}"/><path d="M200 -136L240 -82L282 -118L270 -42H200Z" fill="${G2}"/><circle cx="200" cy="-66" r="11" fill="#c8102e"/><circle cx="160" cy="-62" r="8" fill="#0e7a9c"/><circle cx="240" cy="-62" r="8" fill="#0e7a9c"/>`,
 skewer:`<path d="M-150 0H150" stroke="#8d8790" stroke-width="7"/><path d="M-112 -20q14 -9 28 0t28 0t28 0t28 0t28 0t28 0v38q-14 9 -28 0t-28 0t-28 0t-28 0t-28 0t-28 0z" fill="#7a3413"/><path d="M-100 -14q14 -8 26 0m30 0q14 -8 26 0m30 0q14 -8 26 0" stroke="#b9622f" stroke-width="7" fill="none" stroke-linecap="round"/>`,
 star:`<path d="M0 -24L7 -8L24 -7L11 5L15 22L0 13L-15 22L-11 5L-24 -7L-7 -8Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
};
const seeds=(f,n=16)=>Array.from({length:n},(_,i)=>g((i*137)%520-60,((i*89+f*(26+i%5*5))%560)-120,i*40+f*20,1,`<path d="M0 -12Q14 6 0 12Q-14 6 0 -12Z" fill="${i%3?'#c8102e':i%2?'#00706b':'#fff'}"/>`)).join('');
const steam=(x,y,f,n=4)=>Array.from({length:n},(_,i)=>{const t=(f*.09+i/n)%1;return `<circle cx="${x+Math.sin(t*7+i)*20}" cy="${y-t*150}" r="${10+t*26}" fill="#fff" opacity="${.85-t*.8}"/>`}).join('');
const cat=(f,x)=>{const w=f%2?14:-14;return g(x,330,jit(f,5,2),1,`<path d="M88 -30C130 -40 116 -96 140 -${104+f%2*12}" fill="none" stroke="#e07b18" stroke-width="16" stroke-linecap="round"/><path d="M-50 20l${-w} 42M-26 24l${w} 38M52 24l${-w} 38M76 18l${w} 44" stroke="#c4650d" stroke-width="16" stroke-linecap="round"/><ellipse cx="14" cy="-8" rx="86" ry="38" fill="#e07b18"/><path d="M-6 -44q8 20 0 34M24 -46q8 20 0 34M54 -40q8 18 0 30" stroke="#a84f05" stroke-width="9" fill="none"/><path d="M-116 -92l12 34l30 -10zM-46 -92l-6 32l-30 -10z" fill="#c4650d"/><circle cx="-80" cy="-44" r="40" fill="#e07b18"/><circle cx="-94" cy="-52" r="7" fill="${INK}"/><circle cx="-66" cy="-52" r="7" fill="${INK}"/><path d="M-120 -38h-26M-120 -28h-24" stroke="${INK}" stroke-width="4"/><g transform="rotate(${-8+f%2*7} -96 -24)"><rect x="-152" y="-26" width="84" height="66" rx="9" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-150" y="-24" width="80" height="25" rx="6" fill="#c8102e"/><path d="M-134 14h48M-134 26h48" stroke="${INK}" stroke-width="5"/></g>`)};
const samovar=f=>{const s=f>5?jit(f,8,7):0;return g(200+s,240,s*.7,1.15,`<path d="M-62 128h124l-16 -26h-92z" fill="${G2}"/><path d="M-28 104h56v-20h-56z" fill="${G2}"/><path d="M-84 -34C-96 50 -52 88 0 88S96 50 84 -34Z" fill="${G1}"/><path d="M20 -34h64C96 50 52 88 0 88C40 60 40 10 20 -34Z" fill="${G2}"/><path d="M-92 -44h184v16h-184z" fill="${G2}"/><path d="M-84 -8c-40 -8 -40 34 -4 34M84 -8c40 -8 40 34 4 34" fill="none" stroke="${INK}" stroke-width="11"/><path d="M-44 -46h88l-14 -30h-60z" fill="${G1}"/><path d="M-34 -78h68q16 -46 -34 -50q-50 4 -34 50z" fill="#fff"/><path d="M34 -100q34 -4 30 -32" stroke="#fff" stroke-width="12" fill="none"/><circle cy="-134" r="8" fill="#c8102e"/><circle cx="-6" cy="-104" r="9" fill="#c8102e"/><path d="M-10 58h20v30h-20z" fill="${INK}"/><circle cx="-30" cy="14" r="17" fill="#fff"/><circle cx="26" cy="14" r="17" fill="#fff"/><circle cx="${-28+jit(f,6,5)}" cy="${16+jit(f,7,5)}" r="8" fill="${INK}"/><circle cx="${28+jit(f,9,5)}" cy="${16+jit(f,4,5)}" r="8" fill="${INK}"/><ellipse cx="-2" cy="44" rx="${f>5?20:8}" ry="${f>5?11:5}" fill="${INK}"/>`)+(f>4?steam(200,70,f,6)+steam(120,120,f+4,3)+steam(290,120,f+7,3):'')};
const F={
 /* the mime's repertoire: an invisible wall, an invisible rope, then a rest */
 wall(f){const s=Math.floor(f/4)%4,u=f%4<1?14:0;return dude(f,{o:.15,px:s%2?.8:-.8,py:-.2,brow:-.6,aL:[s<2?30:80,[40,150,40,120][s]-u],aR:[s<2?320:370,[150,40,120,40][s]-u],tilt:s%2?3:-3})},
 rope(f){const k=f%8,p=k<5?k/5:1-(k-5)/3;return dude(f,{o:.1+.3*p,tilt:-6-10*p,x:-24*p,px:1,brow:1,aL:[300-60*p,150],aR:[420-70*p,130],kR:k>5?20:0})},
 idle(f){const k=f%110;if(k<36)return F.wall(k);if(k<72)return F.rope(k-36);const b=k===84||k===85;return dude(f,{o:0,px:Math.round(Math.sin(f/9)*1.4),shut:b?1:0,aL:k>92?[-10,60+(f%2)*26]:[-14,235],aR:[414,235]})},
 hush(f){return dude(f,{o:0,px:Math.round(Math.sin(f/5)*1.3),brow:-.7,aL:[-14,235],aR:[212,118]})},
 eyes(f){return dude(f,{o:0,sq:f<2?.86:1,shut:1,aL:[112,30],aR:[288,30],tilt:f%4<2?3:-3})},
 tape(f){return f<5?dude(f,{o:f%2?.9:.4,aL:[-30,60],aR:[430,60],brow:.4}):dude(f,{o:0,sq:f<7?.8:1,on:P.tape,brow:-1.5,shut:f%6===0?1:0,px:f%4<2?1:-1,aL:[f%2?70:50,150],aR:[f%2?350:330,150],tilt:jit(f,8,5)})},
 time(f){const t=left/G.sec,p=left<=10;return dude(f,{o:t,px:p?jit(f,9,1.2):-.6,py:.3,brow:p?-1.4:0,aL:p?[70,10]:[-14,235],aR:p?[330,10]:[414,235],kL:p&&f%2?20:0,kR:p&&!(f%2)?20:0,
  on:p?`<path d="M20 ${-10+f%4*12}q12 18 0 24q-12 -6 0 -24M384 ${10+f%3*14}q12 18 0 24q-12 -6 0 -24" fill="#1fa3c9"/>`:''})},
 count(f){const k=f%9;return dude(f,{o:.25+k*.05,sq:k<2?.84:1,shut:1,aL:[112,30],aR:[288,30],y:k===3?-16:0})},
 dance(f){const s=f%4<2?1:-1;return seeds(f)+dude(f,{o:.95,tilt:s*9,y:f%2?-20:0,x:s*14,aL:s>0?[-30,20]:[-26,190],aR:s>0?[426,190]:[430,20],kL:s>0?36:0,kR:s<0?36:0,shut:1})},
 kebab(f){const e=f<4?0:(f-3)*34;return dude(f,{o:f<4?.9:f%2?.55:.15,px:.2,py:f<4?.7:0,shut:f>5?1:0,aL:[-14,235],aR:[Math.max(300,430-e*.5),175],on:f<11?`<g transform="translate(${Math.max(170,400-e)} ${150}) rotate(-6)"><svg x="-${Math.max(0,20)}" y="-60" width="400" height="120" viewBox="${-150+Math.min(230,e*.8)} -60 400 120">${P.skewer}</svg></g>`:`<path d="M170 180q30 14 60 0" stroke="#7a3413" stroke-width="8" fill="none"/>`})},
 wink(f){return dude(f,{o:.4,must:f>2,tilt:f>4?6:0,shut:f>5&&f<11?.4:0,px:.7,brow:f>4?1.2:0,aL:f>4?[60,90]:[-14,235],aR:[380,250],y:f===3?-22:0})},
 cat(f){return dude(f,{o:.6,px:f<7?.9:-.9,py:.9,brow:-.8})+cat(f,540-f*52)},
 shrug(f){const u=f>2&&f<12;return dude(f,{o:u?.12:.5,aL:u?[-30,70]:[-14,235],aR:u?[430,70]:[414,235],brow:u?-1.4:0,px:f%6<3?1:-1,sq:u?.95:1})},
 slipper(f){const hit=6;return f<hit?dude(f,{o:.9,px:1,py:-.6,brow:f>2?-1.5:0,aL:[-14,235],aR:f>3?[420,40]:[414,235]})+g(620-f*66,-70+f*32,f*95,1.25,P.slipper)
   :dude(f,{o:f<9?.05:0,sq:f<8?.55:f<10?1.12:1,tilt:f<8?-14:-5,x:f<8?-40:-14,shut:f<14?1:0,brow:-1.5,px:-.4,py:.8,aL:[70,40],aR:[330,190]})
    +(f<9?g(255,165,-24,1.25,P.slipper):g(300+(f-8)*8,Math.min(372,200+(f-8)*60),f<12?f*50:12,1.1,P.slipper))
    +[0,1,2,3].map(i=>g(200+Math.cos(f*.7+i*1.57)*150,20+Math.sin(f*.7+i*1.57)*34,f*20,1.1,P.star)).join('')},
 melon(f){const hit=6;return f<hit?dude(f,{o:.8,py:-1,brow:-1.3,aL:[60,0],aR:[340,0]})+g(200,-230+f*46,f*14,1,P.melon)
   :dude(f,{o:.05,sq:f<8?.5:f<10?1.08:.96,shut:f<13?1:0,brow:-1.2,px:f%4<2?1:-1,hat:f>7?g(200,-52,180,1.4,P.half):'',aL:[-30,120],aR:[430,120]})
    +(f<12?seeds(f+3,12):'')+g(20-(f-6)*2,374,-14,.62,P.half)+g(400,376,12,.55,P.half)},
 wash(f){const p=f>5&&f<16,t=Math.min(1,f/4);return dude(f,{o:p?1:f>=16?.05:.6,py:-.5,px:-.8,brow:p?-1.4:0,shut:p&&f%4<2?1:0,aL:p?[-30,110+f%2*40]:[-14,235],aR:p?[430,110+(f+1)%2*40]:[414,235]})
    +g(-40+30*t,-20,p?34:0,1,P.aftabeh)+(p?`<path d="M132 -34Q196 ${-10+f%2*8} 200 190" fill="none" stroke="#1fa3c9" stroke-width="26" stroke-linecap="round"/><path d="M140 -30Q200 ${-6+f%2*8} 203 180" fill="none" stroke="#b8ecfa" stroke-width="8" stroke-linecap="round" stroke-dasharray="26 18" stroke-dashoffset="${-f*16}"/>`+[0,1,2,3,4,5].map(i=>g(200+jit(f,i,150),200+jit(f,i+9,60),0,1,`<circle r="${8+i}" fill="#1fa3c9"/>`)).join(''):'')},
 esfand(f){const s=f%6<3?1:-1;return dude(f,{o:f<12?.3:0,shut:f>6?1:0,brow:-1,aL:[-14,235],aR:[330+s*26,-20],px:.8,py:-1,tilt:f>6?s*5:0,
    on:g(330+s*34,-70,0,1,`<path d="M-50 0h100q-6 40 -50 40t-50 -40z" fill="#8d8790"/><path d="M0 0h50q-6 40 -50 40q26 -14 0 -40z" fill="#5f5963"/><circle cx="-24" cy="-4" r="9" fill="#e8462a"/><circle cx="2" cy="-8" r="10" fill="#ffbe1a"/><circle cx="24" cy="-4" r="8" fill="#e8462a"/>`)+steam(330+s*34,-84,f,5)+steam(230,-40,f+5,4)})},
 samovar,
 win(f){const s=f%6<3?1:-1;return seeds(f,22)+dude(f,{o:.85+.15*(f%2),tilt:s*8,x:s*18,y:f%3===1?-26:0,shut:f%24<14?1:0,px:s,aL:s>0?[-20,0]:[60,250],aR:s>0?[340,250]:[420,0],kL:s>0?40:0,kR:s<0?40:0,hat:P.crown,must:1})}
};
const FOUL=[['tape','هیس! حرف نزن!'],['slipper','صدات دراومد!'],['wash','دهنتو آب بکش!'],['melon','ای وای، گفتی!'],['esfand','زبونتو نگه دار!']];
const frame=(id,f)=>`<svg viewBox="-110 -170 620 590" aria-hidden="true">${F[id](f)}</svg>`;
const still=id=>frame(id,fr);
