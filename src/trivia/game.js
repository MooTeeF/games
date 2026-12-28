/* Questions: "#id title" opens a category; "!" to "!!!!" mark harder ones; then question|right|wrong|wrong|wrong */
const cats=[], bank=[];
for(const raw of $('#deck').textContent.trim().split('\n')){
  const l=raw.trim(); if(!l)continue;
  if(l[0]==='#'){const i=l.indexOf(' ');cats.push({id:l.slice(1,i),name:l.slice(i+1)});continue}
  const lv=/^!*/.exec(l)[0].length,[q,...o]=l.slice(lv).split('|');
  if(o.length===4)bank.push({q,o,lv:lv+1,c:cats.at(-1).id});
}
const COL=['#c8102e','#00706b','#1459b8','#6b3a17','#b3167a','#4a6b00','#55309c','#b34700','#44546a','#7d6200','#0b6e99','#8f2fae','#5b1a33'];
const TN=['تیم انار','تیم نعنا','تیم آلبالو','تیم گردو'];
const SN=['انار','نعنا','پسته','گردو','زرشک','هلو','فندق','نبات','بادام','خرما','ریحان','گیلاس','لواشک'];
const DEF={mode:'team',team:3,solo:6,tn:TN,sn:SN,size:5,cats:[],pick:'rand',how:'four',turn:'hand',sec:20,level:'mix',lose:true,dbl:true,fin:true,anim:true,sound:true,music:'low'};
/* What was saved may be old or damaged: keep only values the game still knows */
const VALID={mode:['team','solo','one'],team:[2,3,4],size:[4,5,6],pick:['rand','own'],how:['four','open'],turn:['hand','turn'],sec:[15,20,30],level:['easy','mix','hard'],music:['off','low','high']};
const list=x=>Array.isArray(x)?x:[], texts=x=>list(x).filter(t=>typeof t==='string');
const cfg=(c=>{
  const r={};for(const k in DEF)r[k]=(VALID[k]?VALID[k].includes(c[k]):typeof c[k]===typeof DEF[k])?c[k]:DEF[k];
  for(const k of ['tn','sn'])r[k]=DEF[k].map((x,i)=>typeof c[k]?.[i]==='string'?c[k][i]:x);
  r.cats=texts(c.cats);r.solo=Math.max(2,Math.min(13,Math.round(r.solo)||DEF.solo));return r})(store.get('cfg')||{});
let mine=list(store.get('mine')).filter(m=>typeof m?.q==='string'&&texts(m.o).length===4), used=texts(store.get('used'));
const okGame=g=>{
  if(!g||![g.names,g.score,g.cats,g.cells].every(Array.isArray)||g.names.length!==g.n||g.score.length!==g.n||!g.score.every(Number.isFinite)||g.cells.length!==g.cats.length||!g.cells.every(Array.isArray))return false;
  if(/^(grid|end)$/.test(g.phase))return true;
  const q=g.q;if(!q||![q.o,q.cut,q.out].every(Array.isArray))return false;
  return g.phase==='answer'?q.who in g.names:/^(wager|fin|mark)$/.test(g.phase)?list(g.bet).length===g.n&&Array.isArray(g.hit):/^(ask|show)$/.test(g.phase);
};
let G=store.get('game'), view='home', tick=0, end=0, left=0, playing=false, lastBeep=0, sel=null, yes=0, no=0;
let extra=false, sure=false, screen='', since=-1e4; // settings opened; end-game tapped once; what is on screen and since when
if(!okGame(G))G=null;
@@LIPS@@
YES.push(...YAY);YES.sort(()=>Math.random()-.5);
const save=()=>store.set('game',G);
const pick=a=>a[Math.random()*a.length|0];
const mix=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const catList=()=>[...cats,...(mine.length>=5?[{id:'mine',name:'سؤال‌های خودمان'}]:[])];
const count=()=>cfg.mode==='one'?1:cfg.mode==='team'?cfg.team:cfg.solo;
/* Alone, you play against your own best score for the same length and difficulty */
const one=()=>G.n===1, best=()=>store.get('best')||{};
const chosen=()=>{const on=catList().filter(c=>cfg.cats.includes(c.id)).length;return{on,bad:cfg.pick==='own'&&on!==cfg.size}};
/* Question levels for the five rows, from 100 up to 500 */
const ROWS={easy:[1,1,2,2,3],mix:[2,3,4,4,5],hard:[3,4,4,5,5]};
/* A question nobody has seen yet; when a level runs out, one of those seen longest ago.
   "used" is in the order the questions were shown. */
const pool=(c,lv)=>c==='mine'?mine:bank.filter(b=>b.c===c&&b.lv===lv);
function take(c,lv,not=[]){
  const free=pool(c,lv).filter(b=>!not.includes(b.q)),fresh=free.filter(b=>!used.includes(b.q));
  const b=pick(fresh.length?fresh:free.sort((x,y)=>used.indexOf(x.q)-used.indexOf(y.q)).slice(0,Math.max(1,free.length>>1)));
  not.push(b.q);const o=mix(b.o);return{q:b.q,o,a:o.indexOf(b.o[0])};
}
const seen=q=>{used=used.filter(u=>u!==q);used.push(q);store.set('used',used)};
const team=i=>`style="--team:${COL[i]}"`;
const per=(n,max=7)=>n<=max?n:Math.ceil(n/Math.ceil(n/max));
const strip=(chips,cls='')=>`<div class="strip ${G.n>4?'tight':''} ${cls}" style="--per:${innerWidth>innerHeight||innerWidth>700?per(G.n):per(G.n,5)}">${chips}</div>`;
const chip=(i,extra='')=>`<span>${esc(G.names[i])}</span><b>${sgn(G.score[i])}</b>${extra}`;
const isLeft=()=>G.cells.flat().some(Boolean);
const radio=(k,opts)=>`<div class="opts">${opts.map(([v,t])=>`<label><input type="radio" name="${k}" id="${k}-${v}" value="${v}" ${cfg[k]===v?'checked':''}><span>${t}</span></label>`).join('')}</div>`;
const box=(k,t)=>`<label><input type="checkbox" id="${k}" ${cfg[k]?'checked':''}><span>${t}</span></label>`;

/* Inside the page that holds all the games, offer the way back to it */
/* The menu page counts who won tonight */
const crown=()=>{const m=Math.max(...G.score),w=G.names.filter((_,i)=>G.score[i]===m);if(window.name==='hub'&&w.length===1&&!one())parent.postMessage({win:w[0]},'*')};
const HUB=window.name==='hub'?'<button class="hub" data-a="hub">همه‌ی بازی‌ها</button>':'';
const V={
home(){return `${HUB}<main class="home"><button class="mouth" data-a="poke" aria-label="حاضرجواب">${still('idle')}</button>
<h1>حاضرجواب</h1><p>با یک گوشی و چند تا دوست بازی کنید. یک سؤال انتخاب کنید، زودتر از بقیه دستتان را بالا ببرید و جواب بدهید! تنهایی هم می‌شود.</p>
<div class="row">${G&&G.phase!=='end'?`<button class="main bigbtn" data-a="resume">ادامه‌ی بازی</button><button data-a="go:setup">بازی تازه</button>`:`<button class="main bigbtn" data-a="go:setup">شروع بازی</button>${G?'<button data-a="resume">نتیجه‌ی بازی قبل</button>':''}`}
<button data-a="go:rules">قانون‌ها</button><button data-a="go:mine">سؤال‌های من</button></div></main>`},

rules(){return `<main>${head('قانون‌ها')}<ol class="rules">
<li>گروهی یا نفری بازی کنید. یک نفر گوشی را نگه می‌دارد و دکمه‌ها را می‌زند. اگر تنها هستید، «تک‌نفره» را بزنید و رکورد خودتان را بشکنید.</li>
<li>هر دندان یک سؤال است. هر چه امتیازش بیشتر، سؤالش سخت‌تر.</li>
<li>هر کس زودتر دستش را بالا برد، روی اسمش بزنید تا جواب بدهد.</li>
<li>برای ثبت جواب، دو بار روی گزینه بزنید.</li>
<li>جواب درست امتیاز می‌گیرد و سؤال بعدی را انتخاب می‌کند. جواب غلط همان‌قدر امتیاز کم می‌کند و بقیه می‌توانند سؤال را بدزدند.</li>
<li>پشت بعضی دندان‌ها «جفت‌شیش» است: امتیاز دو برابر می‌شود و فقط کسی که انتخابش کرده جواب می‌دهد.</li>
<li>سؤال آخر برای همه است: اول شرط می‌بندید، بعد جواب را روی کاغذ می‌نویسید.</li>
<li>اشتباه زدید؟ دکمه‌ی «برگرداندن» نتیجه‌ی آخرین جواب را پس می‌گیرد.</li></ol>
<button class="main bigbtn" data-a="go:setup">شروع بازی</button></main>`},

setup(){
  const t=cfg.mode==='team',solo=cfg.mode==='one',n=count(),list=catList(),{on,bad}=chosen();
  return `<main>${head('بازی تازه')}
<fieldset><legend>چطور بازی می‌کنید؟</legend>${radio('mode',[['team','گروهی'],['solo','نفری'],['one','تک‌نفره']])}</fieldset>
${solo?'':`<fieldset><legend>${t?'گروه‌ها':'بازیکن‌ها'}</legend>${t?radio('team',[[2,'۲ گروه'],[3,'۳ گروه'],[4,'۴ گروه']]):`<div class="step"><button data-a="more:1" aria-label="یکی بیشتر" ${n>12?'disabled':''}>+</button><span>${fa(n)} نفر</span><button data-a="more:-1" aria-label="یکی کمتر" ${n<3?'disabled':''}>−</button></div>`}
<div class="names" style="margin-top:12px">${cfg[t?'tn':'sn'].slice(0,n).map((x,i)=>`<input type="text" ${team(i)} id="name-${i}" maxlength="${t?18:12}" aria-label="اسم ${t?'گروه':'بازیکن'} ${fa(i+1)}" autocomplete="off" value="${esc(x)}">`).join('')}</div></fieldset>`}
<fieldset><legend>سؤال‌ها چقدر سخت باشند؟</legend>${radio('level',[['easy','آسان'],['mix','معمولی'],['hard','سخت']])}</fieldset>
${bad?`<p class="err" role="status">باید ${fa(cfg.size)} دسته انتخاب کنید. الان ${fa(on)} تا انتخاب شده.</p>`:''}
<button class="main bigbtn" data-a="start" ${bad?'disabled':''}>بزن بریم</button>
<details id="extra" ${extra||bad?'open':''}><summary>تنظیم‌های بیشتر</summary>
<fieldset><legend>چند تا سؤال؟</legend>${radio('size',[[4,'۲۰ سؤال'],[5,'۲۵ سؤال'],[6,'۳۰ سؤال']])}</fieldset>
<fieldset><legend>دسته‌ها</legend>${radio('pick',[['rand','شانسی'],['own','خودمان انتخاب می‌کنیم']])}
${cfg.pick==='own'?`<p style="margin-top:12px"><b>${fa(on)} از ${fa(cfg.size)} دسته</b></p><div class="opts" style="margin-top:8px">${list.map(c=>`<label><input type="checkbox" name="cats" id="cat-${c.id}" value="${c.id}" ${cfg.cats.includes(c.id)?'checked':''}><span>${c.name}</span></label>`).join('')}</div>`:''}</fieldset>
<fieldset><legend>جواب دادن</legend>${radio('how',[['four','چهارگزینه‌ای'],['open','بدون گزینه (سخت‌تر)']])}</fieldset>
${solo?'':`<fieldset><legend>اول کی جواب بدهد؟</legend>${radio('turn',[['hand','هر کس زودتر دستش را بالا برد'],['turn','نوبتی']])}</fieldset>`}
<fieldset><legend>وقت فکر کردن</legend>${radio('sec',[[15,'۱۵ ثانیه'],[20,'۲۰ ثانیه'],[30,'۳۰ ثانیه']])}</fieldset>
<fieldset><legend>آهنگ</legend>${radio('music',[['off','خاموش'],['low','آرام'],['high','بلند']])}</fieldset>
<fieldset><legend>چیزهای دیگر</legend><div class="opts">${box('lose','جواب غلط امتیاز کم کند')}${box('dbl','جفت‌شیش (دو برابر)')}${box('fin','سؤال آخر با شرط‌بندی')}${box('anim','انیمیشن‌های خنده‌دار')}${box('sound','صداهای بامزه')}</div></fieldset>
</details></main>`},

grid(){const k=isLeft();return `<main><div class="head"><button data-a="go:home">خانه</button><h2>${k?one()?'یک سؤال انتخاب کن!':`${esc(G.names[G.pick])}، انتخاب کن!`:'جدول تمام شد!'}</h2>${k?`<button data-a="finish">${sure?'مطمئنید؟':G.fin?'برویم سؤال آخر':'پایان بازی'}</button>`:`<button class="main" data-a="finish">${G.fin?'سؤال آخر':'نتیجه‌ی بازی'}</button>`}</div>
<div class="jaw" style="--c:${G.cats.length}">${G.cats.map(c=>`<div class="gum">${esc(c)}</div>`).join('')}${[0,1,2,3,4].map(r=>G.cats.map((c,i)=>G.cells[i][r]?`<button data-a="open:${i}-${r}" aria-label="${esc(c)}، ${fa((r+1)*100)}">${fa((r+1)*100)}</button>`:'<div class="hole"></div>').join('')).join('')}</div>
${strip(G.names.map((_,i)=>`<div class="pl ${i===G.pick&&k?'on':''}" ${team(i)}>${chip(i)}</div>`).join(''))}</main>`},

ask(){const q=G.q,p=G.phase,sh=p==='show'||p==='mark',live=p==='ask'||p==='answer'||p==='fin';
  const opt=(x,i)=>sh?`<div class="${i===q.a?'ok':q.cut.includes(i)?'cut':'dim'}">${esc(x)}</div>`:q.cut.includes(i)?`<div class="cut">${esc(x)}</div>`
    :p==='answer'?`<button data-a="opt:${i}" class="${sel===i?'sel':''}">${esc(x)}${sel===i?'<small>مطمئنی؟ دوباره بزن</small>':''}</button>`:`<div>${esc(x)}</div>`;
  const os=G.how==='four'?q.o.map(opt).join(''):sh||q.seen?`<div class="ans">${esc(q.o[q.a])}</div>`:p==='answer'?'<button class="show" data-a="see">جواب را نشان بده</button>':'';
  let act='';
  if(p==='ask')act=`<div class="head"><p>${q.out.length?'کی می‌خواهد سؤال را بدزدد؟':'کی زودتر دستش را بالا برد؟'}</p>${G.prev?'<button class="quiet" data-a="undo">برگرداندن</button>':''}</div>${strip(G.names.map((_,i)=>`<button class="pl" ${team(i)} data-a="who:${i}" ${q.out.includes(i)?'disabled':''}>${chip(i)}</button>`).join(''))}`;
  if(p==='answer')act=q.seen?`<div class="say" ${team(q.who)}>${one()?'درست گفتی؟':`${esc(G.names[q.who])} درست گفت؟`}</div><div class="row"><button class="goodb bigbtn" data-a="judge:1">درست</button><button class="badb bigbtn" data-a="judge:0">غلط</button></div>`
    :`<div class="say" ${team(q.who)}>${one()?'جوابت چیه؟':`${esc(G.names[q.who])}، جوابت چیه؟`}</div>${q.dbl||G.turn==='turn'&&!q.out.length?'':'<div class="row"><button class="quiet" data-a="unwho">اشتباه زدم</button></div>'}`;
  if(p==='show')act=`<div class="say" ${q.won!=null?team(q.won):'style="--team:var(--ink)"'}>${one()?q.won!=null?`${fa(q.val)} امتیاز!`:'این یکی نشد!':q.won!=null?`${esc(G.names[q.won])}، ${fa(q.val)} امتیاز!`:'کسی امتیاز نگرفت'}</div><div class="row">${G.prev&&!one()?'<button class="quiet" data-a="undo">برگرداندن</button>':''}<button class="main bigbtn" data-a="back">ادامه</button></div>`;
  if(p==='fin')act=`<div class="say" style="--team:var(--ink)">همه روی کاغذ بنویسید!</div><div class="row"><button class="bigbtn" data-a="stop">همه نوشتند</button></div>`;
  if(p==='mark')act=`<div class="head"><p>روی اسم هر کس که درست نوشته بزنید.</p><button class="main" data-a="tally">ثبت امتیازها</button></div>${strip(G.names.map((_,i)=>`<button class="pl ${G.hit.includes(i)?'yes':'off'}" aria-pressed="${G.hit.includes(i)}" ${team(i)} data-a="hit:${i}"><span>${esc(G.names[i])}</span><b>${G.hit.includes(i)?'✓':'✗'}</b></button>`).join(''))}`;
  return `<main><div class="clock"><div class="big" id="sec" role="timer">${live&&!q.seen?fa(Math.ceil(left)):''}</div><div id="lips">${still(sh?'idle':'time')}</div>
<div class="val">${esc(q.cat)}<br>${q.fin?'سؤال آخر':`${fa(q.val)} امتیاز`}</div>
${live&&!q.seen?`<div class="row">${p==='ask'?'<button data-a="none">هیچ‌کس نمی‌داند</button>':''}<button data-a="${playing?'pause':'unpause'}">${playing?'توقف':'ادامه'}</button></div>`:''}</div>
<div class="box"><div class="q ${q.q.length>44?'long xl':q.q.length>30?'long':''}">${esc(q.q)}</div>${os?`<div class="os ${q.o.some(x=>x.length>20)?'lo':''}">${os}</div>`:''}</div>
<div class="act">${act}</div></main>`},

wager(){return `<main><div><p>سؤال آخر از دسته‌ی</p><h2>${esc(G.q.cat)}</h2></div>
<p>${one()?'چقدر شرط می‌بندی؟ روی امتیازت بزن تا شرط عوض شود. درست بگویی همان را می‌گیری، غلط بگویی از دست می‌دهی.':'هر کس چقدر شرط می‌بندد؟ روی اسم بزنید تا شرطش عوض شود. درست بنویسد همان را می‌گیرد، غلط بنویسد از دست می‌دهد.'}</p>
${strip(G.names.map((_,i)=>`<button class="pl" ${team(i)} data-a="bet:${i}"><div>${chip(i)}</div><div><small>${['هیچی','نصف','همه'][G.bet[i]]}</small><small>${fa(stake(i))}</small></div></button>`).join(''))}
<button class="main bigbtn" data-a="last">سؤال را نشان بده</button></main>`},

end(){if(one()){const s=G.score[0],b=G.best??s;return `<main><div class="winner">${still('win')}</div><h2>${G.rec?'رکورد تازه!':s<b?'این بار نشد، دوباره!':'خسته نباشی!'}</h2>
<div class="strip" style="--per:1;--lper:1"><div class="pl" ${team(0)}><span>امتیاز تو</span><b>${sgn(s)}</b></div><div class="pl" ${team(1)}><span>رکورد تو</span><b>${sgn(b)}</b></div><p>${fa(G.right||0)} تا از ${fa(G.asked||0)} تا را درست گفتی!</p></div>
<div class="row"><button class="main bigbtn" data-a="start">یک بازی دیگر</button><button data-a="quit">صفحه‌ی اول</button></div></main>`}
const o=G.score.map((s,i)=>[s,i]).sort((a,b)=>b[0]-a[0]),w=o.filter(x=>x[0]===o[0][0]);
return `<main><div class="winner">${still('win')}</div><h2>${w.length>1?`${w.length>3?fa(w.length)+' نفر':w.map(x=>esc(G.names[x[1]])).join(' و ')} مساوی شدند!`:`${esc(G.names[w[0][1]])} برد!`}</h2>
<div class="strip ${G.n>8?'many':''}" style="--per:${G.n>4?2:1};--lper:${G.n>8?4:G.n>4?2:1}">${o.map(([s,i])=>`<div class="pl" ${team(i)}><span>${esc(G.names[i])}</span><b>${sgn(s)}</b></div>`).join('')}</div>
<div class="row"><button class="main bigbtn" data-a="start">یک بازی دیگر</button><button data-a="quit">صفحه‌ی اول</button></div></main>`},

mine(){return `<main>${head('سؤال‌های من')}<p>خاطره‌ها و شوخی‌های خودتان را سؤال کنید. با ۵ سؤال، دسته‌ی «سؤال‌های خودمان» به بازی اضافه می‌شود. سؤال‌ها فقط روی همین گوشی می‌مانند.</p>
<form id="add" class="names" style="grid-template-columns:1fr"><label>سؤال<input type="text" id="mq" maxlength="62" autocomplete="off" placeholder="مثلاً: عمو در عروسی چه رقصید؟"></label>
<label>جواب درست<input type="text" id="m0" maxlength="30" autocomplete="off"></label>
${[1,2,3].map(i=>`<label>جواب غلط ${fa(i)}<input type="text" id="m${i}" maxlength="30" autocomplete="off"></label>`).join('')}
<p class="err" id="merr" role="alert"></p><button class="main">افزودن سؤال</button></form>
${mine.length?`<p><b>${fa(mine.length)} سؤال دارید${mine.length<5?`، ${fa(5-mine.length)} تای دیگر لازم است`:''}.</b></p><ul class="list">${mine.map((m,i)=>`<li><span>${esc(m.q)}<small>${esc(m.o[0])}</small></span><button data-a="del:${i}" aria-label="حذف ${esc(m.q)}">حذف</button></li>`).join('')}</ul>`:''}</main>`}
};
const head=t=>`<div class="top"><h2>${t}</h2><button data-a="go:home">بازگشت</button></div>`;
const stake=i=>Math.round([0,.5,1][G.bet[i]]*Math.max(300,G.score[i])/50)*50;

function show(v,keep){
  if(v)view=v;
  const now=view+(view==='ask'?G.phase:'');if(now!==screen){screen=now;since=performance.now()}
  const y=scrollY;document.body.className=view+(view==='ask'&&playing&&left<=5?' low':'');awake(/grid|ask|wager|end/.test(view));
  app.innerHTML=V[view]();scrollTo(0,keep?y:0);tune();
}
/* One slow clock redraws whichever character is on screen: that is the stop-motion look */
let fr=0;
setInterval(()=>{
  if(document.hidden||calm||ov)return;fr++;
  const b=view==='home'?$('main.home .mouth'):view==='end'?$('.winner'):null;
  if(b)b.innerHTML=frame(view==='end'?'win':'idle',fr);
  const l=view==='ask'&&$('#lips');
  if(l&&(playing||G.phase==='show'||G.phase==='mark'))l.innerHTML=frame(playing?'time':'idle',fr);
},110);
/* Full-screen scene; the game clock is stopped meanwhile, a tap skips it */
let ov=null;
const TWICE=350; // a second tap this soon after the screen changed was meant for the old screen
function scene(id,say,n,done=()=>{}){
  if(!cfg.anim){done();return}
  const d=document.createElement('div');d.id='ov';d.innerHTML='<div></div><p class="big"></p>';d.lastChild.textContent=say;if(say.length>18)d.lastChild.classList.add('long');
  document.body.append(d);let f=0;const g=d.firstChild;
  const step=()=>{g.innerHTML=frame(id,calm?n-3:f);SFX[id]?.(f);if(++f>=n)fin()};
  const fin=()=>{if(ov!==d)return;clearInterval(t);ov=null;since=performance.now();d.remove();done();tune()};
  const born=performance.now();ov=d;music(null);const t=setInterval(step,110);step();d.onclick=()=>{if(performance.now()-born>TWICE)fin()};
}
function run(){
  if(document.hidden){playing=false;show('ask');return}
  playing=true;end=performance.now()+left*1000;lastBeep=99;show('ask');
  clearInterval(tick);tick=setInterval(()=>{
    G.left=left=Math.max(0,(end-performance.now())/1000);
    const s=Math.ceil(left);$('#sec').textContent=fa(s);
    document.body.classList.toggle('low',s<=5);
    if(s<=5&&s>0&&s<lastBeep){lastBeep=s;fx((b,t)=>{DRUM.k(b,t);tone(b,t,s<=2?990:660,.09,'triangle',.2)})}
    if(!left)timeUp();
  },100);
}
function halt(){playing=false;clearInterval(tick)}
function clockFor(s){left=G.left=G.lim=s}
function pause(){if(!playing)return;halt();G.left=left;save();show('ask')}
const ANSWER=12;
function timeUp(){
  halt();buzz([200,80,300]);
  if(G.phase==='answer')return judge(false,'وقتت تموم شد!');
  if(G.phase==='fin')return A.stop();
  reveal();scene('samovar','وقت تمومه!',20);if(!cfg.anim)beep(170,.3,'square',.12);
}
function reveal(){halt();sel=null;G.phase='show';save();show('ask')}
/* remember the state before a verdict, so a wrong tap can be taken back */
const mark=()=>{G.prev=null;G.prev=JSON.stringify({score:G.score,pick:G.pick,q:G.q})};
function judge(ok,say,cut){
  const q=G.q,w=q.who;halt();mark();sel=null;
  if(ok){
    G.score[w]+=q.val;q.won=w;G.right=(G.right||0)+1;if(G.turn==='hand')G.pick=w;const steal=q.out.length;reveal();
    fx(GOOD[yes%GOOD.length]);
    if(steal)scene('cat','دزدی موفق!',13);else{const [id,t]=YES[yes%YES.length];scene(id,t,15)}
    yes++;return}
  if(cut!=null)q.cut.push(cut);
  if(G.lose||q.fin)G.score[w]-=q.val;
  q.out.push(w);q.who=null;buzz(150);
  const [id,t]=FOUL[no++%FOUL.length];
  if(q.dbl||q.seen||q.out.length>=G.n||G.how==='four'&&q.cut.length>=3)reveal();
  else{G.phase='ask';clockFor(Math.max(8,Math.min(G.sec,q.rest||0)));save();show('ask');scene(id,say||t,18,run);if(!cfg.anim)beep(170,.3,'square',.12);return}
  scene(id,say||t,18);if(!cfg.anim)beep(170,.3,'square',.12);
}
function newGame(){
  const n=count(),t=cfg.mode==='team',names=n===1?['امتیاز تو']:cfg[t?'tn':'sn'].slice(0,n).map((x,i)=>x.trim()||(t?TN:SN)[i]);
  // by chance: your own questions always come along while five of them are still new, and stay out after that
  const own=mine.filter(m=>!used.includes(m.q)).length>=5?catList().slice(-1):[];
  const cs=mix(cfg.pick==='own'?catList().filter(c=>cfg.cats.includes(c.id)):[...own,...mix(cats).slice(0,cfg.size-own.length)]);
  G={n,names,score:names.map(()=>0),pick:Math.random()*n|0,cats:cs.map(c=>c.name),
    cells:cs.map(c=>{const not=[];return ROWS[cfg.level].map(lv=>take(c.id,lv,not))}),
    how:cfg.how,turn:n===1?'turn':cfg.turn,kind:`${cfg.size}-${cfg.level}-${cfg.how}`,right:0,asked:0,sec:cfg.sec,lim:cfg.sec,lose:cfg.lose,fin:cfg.fin,t:0,phase:'grid',q:null,prev:null};
  if(cfg.dbl){const spots=mix(cs.flatMap((_,c)=>[2,3,4].map(r=>[c,r]))),a=spots[0];for(const [c,r] of cs.length>4?[a,spots.find(s=>s[0]!==a[0])]:[a])G.cells[c][r].dbl=true}
  save();show('grid');scene('dice',n===1?'بزن بریم!':`${names[G.pick]} شروع می‌کنه!`,20);
}
function finale(){
  const id=pick(cats.filter(c=>!G.cats.includes(c.name))).id;
  G.q={...take(id,cfg.level==='easy'?3:5),cat:cats.find(c=>c.id===id).name,cut:[],out:[],fin:true};seen(G.q.q);
  G.bet=G.names.map(()=>1);G.hit=[];G.phase='wager';save();show('wager');
}
function finish(){
  if(one()&&G.phase!=='end'){const b=best(),k=G.kind;G.rec=G.score[0]>0&&b[k]!=null&&G.score[0]>b[k];G.best=Math.max(b[k]??G.score[0],G.score[0]);store.set('best',{...b,[k]:G.best})}
  G.phase='end';save();winFx();crown();show('end')}
const A={
  hub(){away=true;music(null);ac?.suspend();parent.postMessage('hub','*')},
  go(v){show(v)},
  poke(){scene(...pick([...FOUL,...YES]),18)},
  resume(){if(/ask|answer|fin|show|mark/.test(G.phase)){left=G.left??G.sec;playing=false;show('ask')}else show(G.phase)},
  start(){if(chosen().bad)show('setup');else newGame()},
  more(d){cfg.solo=Math.max(2,Math.min(13,cfg.solo+ +d));store.set('cfg',cfg);show(null,true)},
  open(k){const [c,r]=k.split('-').map(Number),x=G.cells[c][r];if(!x)return;G.cells[c][r]=null;seen(x.q);G.asked=(G.asked||0)+1;
    G.q={...x,cat:G.cats[c],val:(r+1)*100*(x.dbl?2:1),cut:[],out:[],who:null,won:null};G.prev=null;sel=null;
    if(x.dbl||G.turn==='turn'){G.phase='answer';G.q.who=G.pick;clockFor(G.sec)}else{G.phase='ask';clockFor(G.sec)}
    save();if(x.dbl){show('ask');scene('dice','جفت‌شیش!',22,run)}else{fx((b,t)=>run6(b,t,[4,7],.08,'tar'));run()}},
  who(i){if(G.phase!=='ask')return;halt();G.q.who=+i;G.q.rest=left;G.phase='answer';clockFor(ANSWER);sel=null;save();fx((b,t)=>{DRUM.t(b,t);run6(b,t,[7,9],.07)});run()},
  unwho(){halt();G.q.who=null;sel=null;G.phase='ask';clockFor(Math.max(3,G.q.rest||G.sec));save();run()},
  opt(i){i=+i;if(G.phase!=='answer')return;if(!playing){run()}if(sel!==i){sel=i;beep(520,.08);show(null,true);return}
    if(i===G.q.a)judge(true);else judge(false,null,i)},
  see(){halt();G.q.seen=true;save();show()},
  judge(v){judge(v==='1')},
  none(){reveal()},
  back(){G.t++;if(G.q.fin)return finish();if(G.turn==='turn')G.pick=(G.pick+1)%G.n;G.prev=null;G.q=null;G.phase='grid';save();show('grid')},
  undo(){if(!G.prev)return;halt();const p=JSON.parse(G.prev);Object.assign(G,p,{prev:null});sel=null;G.phase='answer';clockFor(ANSWER);save();playing=false;show('ask')},
  pause,unpause(){run()},
  finish(){if(isLeft()&&!sure){sure=true;show(null,true);return}if(G.fin)finale();else finish()},
  bet(i){G.bet[i]=(G.bet[i]+1)%3;save();show(null,true)},
  last(){if(one()){Object.assign(G.q,{who:0,won:null,val:stake(0)});G.asked=(G.asked||0)+1;G.phase='answer';clockFor(40);G.t++;save();run();return}G.phase='fin';clockFor(40);G.t++;save();run()},
  stop(){halt();G.phase='mark';save();show('ask');scene('samovar','قلم‌ها پایین!',18)},
  hit(i){i=+i;G.hit=G.hit.includes(i)?G.hit.filter(x=>x!==i):[...G.hit,i];save();show(null,true)},
  tally(){const s=G.names.map((_,i)=>stake(i));s.forEach((x,i)=>G.score[i]+=G.hit.includes(i)?x:-x);finish()},
  quit(){G=null;store.set('game',null);show('home')},
  del(i){mine.splice(i,1);store.set('mine',mine);show(null,true)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||performance.now()-since<TWICE)return;const i=b.dataset.a.indexOf(':'),[a,v]=i<0?[b.dataset.a]:[b.dataset.a.slice(0,i),b.dataset.a.slice(i+1)];if(a!=='finish'&&sure){sure=false;if(view==='grid')show(null,true)}A[a](v);if(view!=='grid')sure=false});
document.addEventListener('toggle',e=>{if(e.target.id==='extra')extra=e.target.open},true);
document.addEventListener('change',e=>{
  const t=e.target;if(view!=='setup')return;
  if(t.type==='radio')cfg[t.name]=/^(team|size|sec)$/.test(t.name)?+t.value:t.value;
  else if(t.name==='cats')cfg.cats=t.checked?[...cfg.cats,t.value]:cfg.cats.filter(c=>c!==t.value);
  else if(t.type==='checkbox')cfg[t.id]=t.checked;
  else return;
  store.set('cfg',cfg);if(t.name==='music')music(null);show(null,true);document.getElementById(t.id)?.focus({preventScroll:true});
});
document.addEventListener('input',e=>{const m=/^name-(\d+)$/.exec(e.target.id);if(m){cfg[cfg.mode==='team'?'tn':'sn'][m[1]]=e.target.value;store.set('cfg',cfg)}});
document.addEventListener('submit',e=>{
  e.preventDefault();
  const q=$('#mq').value.trim(),o=[0,1,2,3].map(i=>$('#m'+i).value.trim());
  const err=!q?'اول سؤال را بنویسید.':o.some(x=>!x)?'یک جواب درست و سه جواب غلط لازم است.':new Set(o).size<4?'دو تا از جواب‌ها یکی است.':[...bank,...mine].some(b=>b.q===q)?'این سؤال از قبل هست.':'';
  if(err){$('#merr').textContent=err;return}
  mine.unshift({q,o});store.set('mine',mine);show(null,true);$('#mq').focus();
});
document.addEventListener('keydown',e=>{if(ov){if(!e.repeat)ov.click();e.preventDefault()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else awake(/grid|ask|wager|end/.test(view))});
addEventListener('pagehide',pause);
addEventListener('resize',()=>{if(/grid|ask|wager/.test(view))show(null,true)});

/* A new version of the page reloads it: carry the open screen and the running game over */
const boot=d=>{if(d?.view){if(okGame(d.G))G=d.G;view=d.view;if(view==='ask')left=G?.left??0}if(!G&&/grid|ask|wager|end/.test(view))view='home';show()};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>{if(playing)G.left=left;return{G,view}});
hot?.ready?hot.ready(boot):boot(hot?.data);
