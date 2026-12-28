/* The character's body, shared by the games: it takes a pose and draws it. The number of shapes is the same for every pose,
   so that act() below can draw the steps between two frames by moving every number part of the way.
   A game sets SKIN, SHOE, HAT, GLOVE, CUFF and HELD before this. mood: 1 smiles, -1 frowns; gL, gR: 1 closes that hand around something, 2 points the finger beside the thumb (never the middle one). */
const R1=v=>Math.round(v*10)/10, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/* One eye. Its lids are drawn, not clipped: s=1 is shut, tip leans the lid (angry or sad), bend<0 makes the happy ^ shape */
const eyeball=(cx,s,px,py,tip,bend,wide)=>{
  const U=Array.from({length:17},(_,i)=>-Math.cos(Math.PI*i/16)),r=44,up=[],lo=[],lash=[];
  const mid=-.92+s*1.2-wide*.2;
  for(const u of U){const c=r*Math.sqrt(1-u*u),w=r*(mid+tip*u*(1-s*.6))+bend*s*(26*(1-u*u)-9),e=clamp(w,-c,c),l=clamp(e+(r*1.02-e)*(1-s),e,c);up.push([cx+r*u,22+e]);lo.push([cx+r*u,22+l]);if(u*u<.97)lash.push([cx+r*u,22+e+(w-e)*s])}
  const P2=a=>a.map(([x,y])=>R1(x)+' '+R1(y)).join('L'),top=U.map(u=>[cx+(r+1)*u,22-(r+1)*Math.sqrt(1-u*u)]),bot=U.map(u=>[cx+(r+1)*u,22+(r+1)*Math.sqrt(1-u*u)]);
  const p=18-wide*3;
  return `<circle cx="${cx}" cy="22" r="43.5" fill="#fff"/><path d="M${cx+10} -20a43 43 0 0 1 0 84a50 50 0 0 0 0-84" fill="#e9dcd9"/><circle cx="${R1(cx+px*18)}" cy="${R1(26+py*16)}" r="${p}" fill="${INK}"/><circle cx="${R1(cx+px*18+6)}" cy="${R1(19+py*16)}" r="5.5" fill="#fff"/><circle cx="${R1(cx+px*18-6)}" cy="${R1(33+py*16)}" r="2.5" fill="#fff"/>`+
  `<path d="M${P2(top)}L${P2([...up].reverse())}Z" fill="${SKIN[0]}"/><path d="M${P2(bot)}L${P2([...lo].reverse())}Z" fill="${SKIN[1]}"/><path d="M${P2(lash)}" fill="none" stroke="${INK}" stroke-width="${R1(5+s*4)}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
/* A hand that points where the forearm points: open and spread when it is up, loose when it hangs, a fist when it grips */
const hand=(x,y,a,open,hold,m)=>{
  const grip=Math.min(hold,1), point=hold>1?24:0, len=(6+open*13)*(1-grip)+2,sp=8+open*20,c=GLOVE||SKIN[0],c2=GLOVE?'#e4dce6':SKIN[1];
  const fin=(t,l,ox)=>{const q=t*Math.PI/180;return `M${ox} -11L${R1(ox+Math.sin(q)*(l+6))} ${R1(-11-Math.cos(q)*(l+6))}`};
  return `<g transform="translate(${R1(x)} ${R1(y)}) rotate(${R1(a)})"><path d="M-13 23H13" stroke="${CUFF}" stroke-width="11" stroke-linecap="round"/>`+
  `<path d="${fin(m<0&&point?0:-sp,len-1+(m<0?point:0),-11)}${fin(0,len+3-point/6,0)}${fin(m>0&&point?0:sp,len-1+(m>0?point:0),11)}" stroke="${c}" stroke-width="11" stroke-linecap="round" fill="none"/>`+
  `<path d="M${m*12} 4L${R1(m*(20+open*7*(1-grip)))} ${R1(-3-open*7+grip*4)}" stroke="${c2}" stroke-width="11" stroke-linecap="round"/><ellipse rx="19" ry="18" fill="${c}"/><path d="M-9 9Q0 15 10 8" fill="none" stroke="${c2}" stroke-width="5" stroke-linecap="round"/></g>`;
};
function dude(f,{o=.8,x=0,y=0,tilt=0,sq=1,px=0,py=0,shut=0,brow=0,aL=[-20,230],aR=[420,230],kL=0,kR=0,hat=HAT(),on='',must=0,mad=0,mood=clamp(mad?-.7:brow*.7+(o>.6&&brow>-.5?.35:0),-1,1),gL=0,gR=0}={}){
  const d=(1-o)*88, wide=clamp(o-.7,0,.3)*3*(brow>=0?1:.4), blink=!shut&&f%43===29?1:0;
  /* brow: above 0 is lifted and glad, below 0 is worried; mad pulls the inner ends down */
  const lean=mad*1.5+clamp(brow,-1.7,0), lift=Math.max(0,brow)*9+wide*7;
  /* tight shut when angry, ^ ^ when happy, plain when asleep */
  const bend=mad?.2:brow>.4||o>.8&&brow>-.5?-1:brow<-1?.3:1, squint=mad*.3+clamp(mood-.6,0,.4)*.3;
  const eye=(cx,i,m)=>eyeball(cx,Math.max(clamp(shut>i?1:0),blink,squint),clamp(px,-1.2,1.2),clamp(py,-1.1,1.1),m*lean*.2,bend,wide);
  const br=(cx,m)=>{const a=-36-lift-lean*m*13,b=-36-lift+lean*m*13,c=-60-lift*1.3-Math.abs(lean)*5;const [l,r]=m>0?[4,9]:[9,4];
    return `<path d="M${cx-42} ${R1(a)}Q${cx} ${R1(c-l)} ${cx+42} ${R1(b)}Q${cx+44} ${R1(b+r)} ${cx+36} ${R1(b+r)}Q${cx} ${R1(c+20)} ${cx-36} ${R1(a+l)}Q${cx-44} ${R1(a+l)} ${cx-42} ${R1(a)}Z" fill="${INK}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`};
  const arm=(sx,[hx,hy],grip,m)=>{
    const ex=(sx+hx)/2+m*(28+clamp((200-hy)/200)*8),ey=(150+hy)/2+22, a=grip>1?-6:Math.atan2(hx-ex,-(hy-ey))*180/Math.PI, open=clamp((215-hy)/110,.2,1);
    return `<path d="M${sx} 150Q${R1(ex)} ${R1(ey)} ${R1(hx-Math.sin(a*Math.PI/180)*20)} ${R1(hy+Math.cos(a*Math.PI/180)*20)}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`+hand(hx,hy,a,open,grip,-m)};
  const leg=(lx,k,m)=>{const fx=lx+m*4,fy=386-k,bx=lx+m*(12+k*.5),by=320-k*.6;
    return `<path d="M${lx} ${R1(250-d)}Q${R1(bx)} ${R1(by)} ${fx} ${R1(fy-14)}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><g transform="translate(${fx} ${R1(fy)}) rotate(${R1(m*clamp(k*.7,0,28))}) scale(${m} 1)"><path d="M-9 -30H9M-9 -42H9" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-15 0V-22Q-4 -28 12 -22Q18 -13 34 -11Q46 -8 45 0Z" fill="${SHOE[0]}"/><path d="M-15 0V-22L-6 -25Q-6 -10 6 0Z" fill="${SHOE[1]}"/><path d="M-17 2H46" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M10 -19L17 -11M18 -17L24 -10" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`};
  const br8=1+Math.sin(f*.42)*.008, blush=clamp(mood*1.3-.3)*.55, sh=clamp(1+y/170,.45,1);
  return `<ellipse cx="${R1(200+x)}" cy="394" rx="${R1(150*sh)}" ry="${R1(11*sh)}" fill="${INK}" opacity=".2"/>`+
  `<g transform="translate(${R1(200+x+jit(f,1,1.2))} ${R1(392+y+jit(f,2,1))}) rotate(${R1(tilt+jit(f,3,.7))}) scale(${2-sq*br8} ${sq*br8}) translate(-200 -392)">`+
  leg(150,kL,-1)+leg(250,kR,1)+
  `<g transform="translate(0 ${R1(d)})">${arm(48,[aL[0],aL[1]-d*.4],gL,-1)}${eye(146,0,1)}${eye(254,.5,-1)}${br(146,1)}${br(254,-1)}<g fill="#ff6f86" opacity="${R1(blush)}"><ellipse cx="72" cy="88" rx="21" ry="14"/><ellipse cx="328" cy="88" rx="21" ry="14"/></g>${lips(o,mood)}${must?`<path d="M200 62C170 40 120 52 92 88C130 80 165 96 200 78C235 96 270 80 308 88C280 52 230 40 200 62Z" fill="${INK}"/>`:''}${hat}${HELD([aR[0],aR[1]-d*.4])}${arm(352,[aR[0],aR[1]-d*.4],gR||(HELD([0,0])?1:0),1)}${on}</g></g>`;
}
/* The drawing part of the way from a to b: every number moves, if both have the same shapes. A number that jumps far is a prop
   that starts again somewhere else, so it waits for the next frame. */
const NUM=/#[0-9a-f]{3,6}\b|-?\d*\.?\d+(?:e-?\d+)?/gi;
function between(a,b,t){
  if(a.replace(NUM,'~')!==b.replace(NUM,'~'))return a;
  const n=b.match(NUM);let i=0;
  return a.replace(NUM,m=>{const k=n[i++];if(k===m||m[0]==='#')return m;const d=k-m;return Math.abs(d)>170?m:String(R1((+m+d*t)*10)/10)});
}
/* Draws frame f now and two steps on the way to the next one, before the 110 ms clock comes round again */
function act(box,id,f){
  const a=frame(id,f);box.innerHTML=a;const now=box.firstChild;if(calm||!F[id])return;
  let b;for(const [ms,t] of [[37,.36],[74,.72]])setTimeout(()=>{if(box.firstChild!==now||!box.isConnected)return;b??=frame(id,f+1);const s=between(a,b,t);if(s!==a)now.innerHTML=s.slice(s.indexOf('>')+1,-6)},ms);
}
