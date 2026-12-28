// Draws the site's icon from the word game's character: icon.svg for browser tabs, and PNGs for a phone's home screen.
//   NODE_PATH=<folder with playwright> node src/hub/icon.cjs      (after build.py)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'../..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();
const html=fs.readFileSync(root+'/word.html','utf8'),js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('function act('));
await p.setContent(html.replace(/<script>[\s\S]*?<\/script>/g,''));
const dude=await p.evaluate(js=>(0,eval)(js.slice(0,js.lastIndexOf('}'))+`;dude(4,{o:.85,px:.5,py:-.2,brow:.6,aL:[-36,70],aR:[414,235]}).replace(/-?\\d*\\.\\d+/g,m=>Math.abs(m)<3?m.slice(0,5):String(Math.round(m)))}`),js);
const svg=r=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -190 620 620"><rect x="-110" y="-190" width="620" height="620" rx="${r}" fill="#ffbe1a"/>${dude}</svg>`;
fs.writeFileSync(root+'/icon.svg',svg(120));
for(const n of [180,192,512]){await p.setViewportSize({width:n,height:n});await p.setContent(`<body style="margin:0">${svg(0).replace('<svg ','<svg style="display:block;width:100%" ')}`);await p.screenshot({path:`${root}/icon-${n}.png`})}
await b.close()})()
