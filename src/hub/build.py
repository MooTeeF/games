# Assembles the menu page. Set ZOOM=True once zoom.html is beside it.
import base64,os,json
r=lambda f:open(f,encoding='utf8').read()
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
LINK='https://www.linkedin.com/in/mooteef/'  # the maker's profile address; empty shows the name without a link
NAME='Summer Kabiri'
BY='<bdi lang="en" dir="ltr">made by '+(f'<a href="{LINK}" target="_blank" rel="noopener">{NAME}</a>' if LINK else NAME)+' <span aria-hidden="true">❤️</span></bdi>'
ZOOM=os.path.exists('zoom.html')
G=[dict(id='word',name='لب‌گزه',say='کلمه‌ی ممنوع را نگو!',c='#ffbe1a'),dict(id='mime',name='ادا اطوار',say='پانتومیم، بدون یک کلمه حرف',c='#63cfd0'),
 dict(id='trivia',name='حاضرجواب',say='سؤال و جواب با جدول امتیاز',c='#b79cf2'),dict(id='zoom',name='ذره‌بین',say='از خیلی نزدیک ببین، حدس بزن چیه!' if ZOOM else 'به‌زودی',c='#a5d65a',soon=not ZOOM)]
d='A menu of Persian (Farsi) party games in one page: a forbidden-word game, a pantomime game, a quiz board game'+(' and a zoomed-in photo guessing game' if ZOOM else '')+'. Tap a coloured panel to open a game and come back with one button, or let the page choose a game for the size of the group. It counts the wins of the night. Four bright panels, each with a red cartoon mouth character, for a phone or a phone mirrored to a TV.'
s=r('hub.html').replace('@@DESC@@',d).replace('@@BY@@',BY).replace('@@F1@@',b('../../fonts/lalezar.woff2')).replace('@@F2@@',b('../../fonts/vazirmatn.woff2')).replace('@@FRAMES@@',r('frames.json')).replace('@@GAMES@@',','.join(json.dumps(g,ensure_ascii=False) for g in G))
open('index.html','w',encoding='utf8').write(s);print(len(s),'zoom',ZOOM)
