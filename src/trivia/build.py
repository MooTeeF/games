# Assembles index.html from css_base.css + new.css + land.css, game.js + device.js (sounds, buzz, screen lock) + scenes.js + the shared body, band and moves + music.js, q.txt and the fonts
import base64
r=lambda f:open(f,encoding='utf8').read()
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
css=r('css_base.css').replace('@@NEW@@',r('new.css'))+r('land.css')
css=css.replace('@@F1@@',b('../../fonts/lalezar.woff2')).replace('@@F2@@',b('../../fonts/vazirmatn.woff2'))
js=r('game.js').replace('@@PARTS@@',r('device.js')+r('scenes.js')+r('../body.js')+r('../band.js')+r('music.js')+r('../moves.js'))
n=sum('|' in l for l in r('q.txt').split('\n'))
s=f'''<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<title>حاضرجواب</title>
<meta name="claude:search" content="A Persian (Farsi) quiz board game for two to four teams or up to thirteen players sharing one phone. Pick a category and a value, raise a hand first, answer one of four choices. {n} questions on Iranian history, literature, food, film, music, customs, proverbs, sport, childhood nostalgia and general knowledge. Lilac page with a red cartoon mouth wearing a graduation cap; the board is a mouth whose teeth are the questions. Double-six bonus cells, stealing, and a last question with bets. Fits a sideways phone mirrored to a TV.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
{css}</style>
</head>
<body>
<div id="app"></div>
<script type="text/plain" id="deck">
{r('q.txt').strip()}
</script>
<script>
{{
const $=s=>document.querySelector(s), app=$('#app');
const fa=n=>Number(n).toLocaleString('fa-IR',{{useGrouping:false}});
const sgn=n=>(n<0?'−':'')+fa(Math.abs(n));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={{get(k){{try{{return JSON.parse(localStorage.getItem('hazer.'+k))}}catch{{return null}}}},set(k,v){{try{{localStorage.setItem('hazer.'+k,JSON.stringify(v))}}catch{{}}}}}};
{js}}}
</script>
</body>
</html>
'''
open('index.html','w',encoding='utf8').write(s);print(n,len(s))
