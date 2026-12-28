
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

