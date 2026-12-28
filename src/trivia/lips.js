/* The mouth: o=1 is wide open, o=0 is biting its lip */
function lips(o,mood=0){
  const ut=62-34*o, dip=ut+15, ui=122-26*o, li=126+94*o, lo=li+58-6*o, c=128-30*mood;
  const xs=[[104,24],[132,30],[166,33],[201,33],[235,30],[265,24]];
  const teeth=xs.map(([x,w],i)=>{const h=[24,32,41,41,32,24][i],k=Math.abs(x+w/2-201)/200,y=ui+k*k*22-10;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${i<3?'#fff':'#f3e6e4'}"/>`}).join('');
  return `<path d="M28 ${c}C90 ${ui-8} 140 ${ui-8} 200 ${ui-8}S310 ${ui-8} 372 ${c}C320 ${li+14} 260 ${li+14} 200 ${li+14}S80 ${li+14} 28 ${c}Z" fill="#35082a" stroke="#35082a" stroke-width="7" stroke-linejoin="round"/>
<path d="M${200-86*o} ${li+10}C${200-70*o} ${li-52*o} ${200-14*o} ${li-46*o} 200 ${li-32*o}C${200+14*o} ${li-46*o} ${200+70*o} ${li-52*o} ${200+86*o} ${li+10}Z" fill="#ef5b74"/>
<path d="M22 ${c}C90 ${li+4} 140 ${li} 200 ${li}S310 ${li+4} 378 ${c}C330 ${lo-6} 270 ${lo+16} 200 ${lo+16}S70 ${lo-6} 22 ${c}Z" fill="#c8102e"/>
<path d="M378 ${c}C330 ${lo-6} 270 ${lo+16} 200 ${lo+16}C185 ${lo+16} 172 ${lo+16} 160 ${lo+14}C180 ${lo+8} 195 ${lo+2} 215 ${lo-3}C290 ${lo-8} 335 ${lo-40} 378 ${c}Z" fill="#94091f"/>
<path d="M126 ${li+22}Q165 ${li+31} 208 ${li+29}" fill="none" stroke="#ff8b97" stroke-width="9" stroke-linecap="round"/>
${teeth}
<path d="M22 ${c}C84 ${ut+34} 124 ${ut} 162 ${ut}C182 ${ut} 190 ${dip} 200 ${dip}S218 ${ut} 238 ${ut}C276 ${ut} 316 ${ut+34} 378 ${c}C310 ${ui} 255 ${ui} 200 ${ui}S90 ${ui} 22 ${c}Z" fill="#c8102e"/>
<path d="M200 ${dip}C210 ${dip} 218 ${ut} 238 ${ut}C276 ${ut} 316 ${ut+34} 378 ${c}C320 ${ui-6} 270 ${ut+34} 236 ${ut+28}C216 ${ut+25} 208 ${dip+16} 200 ${dip+14}Z" fill="#94091f"/>
<path d="M106 ${ut+30}Q132 ${ut+13} 158 ${ut+13}" fill="none" stroke="#ff8b97" stroke-width="8" stroke-linecap="round"/>`;
}

let ac;
function beep(f,d=.1,type='sine',v=.18){
  if(!cfg.sound)return;
  try{audio();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
    o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}
}
const buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
/* Keep the screen on during a game; the browser drops the lock itself when the page is hidden */
let lock=null, wake=false, asking=false;
async function awake(on){
  wake=on;
  if(!on){lock?.release().catch(()=>{});lock=null;return}
  if(asking||document.hidden||lock&&!lock.released)return;
  asking=true;try{lock=await navigator.wakeLock.request('screen')}catch{}
  asking=false;if(!wake)awake(false);
}

