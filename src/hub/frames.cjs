// Draws the still frames for the menu out of the finished pages and writes frames.json. Run after build.py, then build again:
//   NODE_PATH=<folder with playwright> node src/hub/frames.cjs
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'../..');
const WANT={word:['idle',[0,3,6,9,12,15,36,37,38,39]],mime:['wall',[0,2,4,6,8,10,12,14]],trivia:['think',[1,3,5,7,9,11,32,33,34,35]],zoom:['idle',[0,2,4,6,8,10]]};
(async()=>{const b=await chromium.launch(),out={};
for(const [k,[id,fs_]] of Object.entries(WANT)){const p=await b.newPage();
  const js=[...fs.readFileSync(`${root}/${k}.html`,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('function act('));
  await p.setContent(fs.readFileSync(`${root}/${k}.html`,'utf8').replace(/<script>[\s\S]*?<\/script>/g,''));
  out[k]=await p.evaluate(([js,id,L])=>(0,eval)(js.slice(0,js.lastIndexOf('}'))+`;[${L}].map(f=>F['${id}'](f).replace(/#[0-9a-f]{3,6}\\b|-?\\d*\\.\\d+/gi,m=>m[0]==='#'?m:Math.abs(m)<3?m.slice(0,5):String(Math.round(m))))}`),[js,id,fs_]);await p.close()}
fs.writeFileSync(__dirname+'/frames.json',JSON.stringify(out).replace(/</g,'\\u003c'));await b.close()})()
