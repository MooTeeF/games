import base64
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
s=open('src.html',encoding='utf8').read()
s=s.replace('@@JS@@',open('scenes.js',encoding='utf8').read()+open('../body.js',encoding='utf8').read())
s=s.replace('@@MUSIC@@',open('../band.js',encoding='utf8').read()+open('music.js',encoding='utf8').read()+open('../moves.js',encoding='utf8').read())
s=s.replace('@@F1@@',b('../../fonts/lalezar.woff2')).replace('@@F2@@',b('../../fonts/vazirmatn.woff2')).replace('@@DECK@@',open('cards.txt',encoding='utf8').read().strip())
open('index.html','w',encoding='utf8').write(s);print(len(s))
