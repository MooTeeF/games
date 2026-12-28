const {chromium}=require('/opt/node-tools/node_modules/playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();const out={};const lips=fs.readFileSync('/root/triv/lips.js','utf8').match(/function lips[\s\S]*?\n}\n/)[0];
for(const [k,d,fn] of [['word','game','[0,3,6,9,12,15,36,37,38,39].map(f=>F.idle(f))'],['mime','mime','[0,2,4,6,8,10,12,14].map(f=>F.wall(f))'],['trivia','triv','[1,3,5,7,9,11,32,33,34,35].map(f=>F.think(f))'],['zoom','game','[0,1,2,3,4,5].map(f=>F.idle(f*2))']]){const p=await b.newPage();out[k]=await p.evaluate(`{var left=30,G={sec:60,lim:60},fr=0,ac,cfg={};${lips}${fs.readFileSync(`/root/${d}/scenes.js`,'utf8')};${fn}}`);await p.close()}
fs.writeFileSync('frames.json',JSON.stringify(out).replace(/</g,'\\u003c'));await b.close()})()
