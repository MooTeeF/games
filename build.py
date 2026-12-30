#!/usr/bin/env python3
"""Builds the site from src/. Run from the repository root: python3 build.py
Persian pages go in the root and English ones in en/, which GitHub Pages serves as they are.
zoom.html, en/zoom.html and packs/ are finished files that come from the zoom game's own source; they are not built here."""
import subprocess,shutil,os,re,base64,glob
URL='https://mooteef.github.io/games/'
GAMES=('word','mime','trivia')
run=lambda d:subprocess.run(['python3','build.py'],cwd=f'src/{d}',check=True)
read=lambda p:open(p,encoding='utf8').read()
def write(p,s):open(p,'w',encoding='utf8').write(s)
def hub(zoom):  # the menu opens the zoom panel only when that page is beside it
    if os.path.exists(zoom):shutil.copy(zoom,'src/hub/zoom.html')
    run('hub')
    if os.path.exists('src/hub/zoom.html'):os.remove('src/hub/zoom.html')

for d in GAMES:run(d);shutil.copy(f'src/{d}/index.html',f'{d}.html')
hub('en/zoom.html');run('en')
os.makedirs('en',exist_ok=True)
for d in (*GAMES,'index'):shutil.move(f'src/en/out/{d}.html',f'en/{d}.html')
os.rmdir('src/en/out')
hub('zoom.html');shutil.move('src/hub/index.html','index.html')
for d in GAMES:os.remove(f'src/{d}/index.html')

# The two menus: what search engines and link previews read, and the button that changes the language
def menu(p,name,say,at,up,other,link):
    s=read(p)
    def once(a,b):
        nonlocal s
        assert s.count(a)==1,(p,a);s=s.replace(a,b)
    s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
    once('<style>',f'''<meta name="description" content="{say}">
<link rel="canonical" href="{URL}{at}">
<link rel="alternate" hreflang="fa" href="{URL}"><link rel="alternate" hreflang="en" href="{URL}en/">
<link rel="icon" href="{up}icon.svg" type="image/svg+xml">
<meta property="og:title" content="{name}"><meta property="og:description" content="{say}"><meta property="og:type" content="website"><meta property="og:url" content="{URL}{at}"><meta property="og:image" content="{URL}{at}share.jpg"><meta name="twitter:card" content="summary_large_image">
<style>
.tools a{{display:grid;place-content:center;min-height:44px;border:2px solid #fff;border-radius:14px;padding:4px 14px;font:700 16px/1.3 Vazirmatn,Tahoma,sans-serif;color:#fff;text-decoration:none}}.tools a:focus-visible{{outline:4px solid #ffbe1a;outline-offset:2px}}
''')
    s,n=re.subn(r'(<div class="tools">.*?)(</div>)',lambda m:m[1]+f'<a href="{link}" lang="{other[0]}" hreflang="{other[0]}">{other[1]}</a>'+m[2],s,count=1);assert n==1
    write(p,s)
menu('index.html','شب‌نشینی','چهار بازی دورهمی با یک گوشی: لب‌گزه، ادا اطوار، حاضرجواب و ذره‌بین.','','',('en','English'),'en/')
menu('en/index.html','Game Night','Four party games for one phone: forbidden words, charades, a quiz board and zoomed-in photos.','en/','../',('fa','فارسی'),'../')

# Every game embeds its two fonts so that it also works as a single file. On the site they are shared files instead,
# so a phone downloads them once and not five times.
for where,up,F in (('*.html','',('lalezar','vazirmatn')),('en/*.html','../',('lalezar-latin','vazirmatn-latin'))):
    data={k:'data:font/woff2;base64,'+base64.b64encode(open(f'fonts/{k}.woff2','rb').read()).decode() for k in F}
    for p in glob.glob(where):
        s=t=read(p)
        for k in F:s=s.replace(data[k],f'{up}fonts/{k}.woff2')
        if s!=t:write(p,s.replace('<style>',''.join(f'<link rel="preload" href="{up}fonts/{k}.woff2" as="font" type="font/woff2" crossorigin>\n' for k in F)+'<style>',1))

# Every page: its colour for the phone's own bars, the icon, and what "Add to Home Screen" needs to open the games full screen
for p in glob.glob('*.html')+glob.glob('en/*.html'):
    if p=='404.html' or 'rel="manifest"' in read(p):continue  # the zoom pages are not rebuilt, so they have theirs already
    s=read(p);up='../' if p[:3]=='en/' else '';m=re.search(r'--ground:(#[0-9a-f]{3,6})',s)
    head=f'<meta name="theme-color" content="{m[1] if m else "#35082a"}">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="{up}icon-180.png">\n<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">\n'
    if 'rel="icon"' not in s:head+=f'<link rel="icon" href="{up}icon.svg" type="image/svg+xml">\n'
    write(p,s.replace('<style>',head+'<style>',1))

# What search engines and link previews read on each game's own page, the list of pages for search engines,
# and a description of the site as a set of games.
import json
SAY={'word':('لب‌گزه، بازی کلمه‌های ممنوع','بازی دورهمی فارسی با یک گوشی: کلمه را برای هم‌تیمی‌ات توضیح بده، بدون گفتن پنج کلمه‌ی ممنوع. رایگان، بدون نصب و ثبت‌نام.',
  'Bite Your Tongue, a forbidden-words party game','Describe the word to your team without saying the five forbidden words. A free party game for one phone, with nothing to install.'),
 'mime':('ادا اطوار، پانتومیم فارسی','پانتومیم دورهمی با صدها کارت فارسی، از فیلم و شغل تا ضرب‌المثل. با یک گوشی، رایگان و بدون نصب.',
  'All Hands, a charades party game','Charades with hundreds of cards for one phone: read the card, act it out, and your team guesses against the clock. Free, nothing to install.'),
 'trivia':('حاضرجواب، مسابقه‌ی سؤال و جواب','مسابقه‌ی اطلاعات عمومی فارسی با جدول امتیاز، گروهی یا تک‌نفره: تاریخ، ادبیات، سینما، غذا و ایران. رایگان و بدون نصب.',
  'Quick Wit, a quiz board party game','A quiz board for teams or one player: pick a category and a value, answer first, and lose points when you are wrong. Free, in the browser.'),
 'zoom':('ذره‌بین، حدس زدن عکس از خیلی نزدیک','عکس از خیلی خیلی نزدیک شروع می‌شود و کم‌کم عقب می‌رود؛ هر کس زودتر بگوید چیست برنده است. بازی دورهمی رایگان با یک گوشی.',
  'Close Up, guess the zoomed-in photo','A photo starts extremely close and slowly pulls back. Name it first to win. A free party game for one phone, in the browser.')}
for g,(ft,fd,et,ed) in SAY.items():
    for p,at,t,d,name in ((f'{g}.html','',ft,fd,'شب‌نشینی'),(f'en/{g}.html','en/',et,ed,'Game Night')):
        s=read(p)
        if 'name="description"' in s:continue
        u=f'{URL}{at}{g}.html'
        write(p,s.replace('<style>',f'''<meta name="description" content="{d}">
<link rel="canonical" href="{u}">
<link rel="alternate" hreflang="fa" href="{URL}{g}.html"><link rel="alternate" hreflang="en" href="{URL}en/{g}.html">
<meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:type" content="website"><meta property="og:url" content="{u}"><meta property="og:image" content="{URL}{at}share.jpg"><meta property="og:site_name" content="{name}"><meta name="twitter:card" content="summary_large_image">
<style>''',1))
for p,at,name,d,lang in (('index.html','','شب‌نشینی','چهار بازی دورهمی با یک گوشی: لب‌گزه، ادا اطوار، حاضرجواب و ذره‌بین.','fa'),('en/index.html','en/','Game Night','Four party games for one phone: forbidden words, charades, a quiz board and zoomed-in photos.','en')):
    s=read(p)
    if 'application/ld+json' in s:continue
    ld={'@context':'https://schema.org','@type':'VideoGame','name':name,'description':d,'url':URL+at,'image':f'{URL}{at}share.jpg','inLanguage':lang,
        'genre':['Party game','Word game','Trivia'],'gamePlatform':'Web browser','applicationCategory':'Game','operatingSystem':'Any','isAccessibleForFree':True,
        'numberOfPlayers':{'@type':'QuantitativeValue','minValue':1,'maxValue':13},'offers':{'@type':'Offer','price':'0','priceCurrency':'USD'},
        'author':{'@type':'Person','name':'Summer Kabiri'},'license':'https://opensource.org/license/mit','codeRepository':'https://github.com/MooTeeF/games'}
    write(p,s.replace('<style>','<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>\n<style>',1))
pages=['']+[f'{g}.html' for g in SAY]
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+''.join(
    f'<url><loc>{URL}{at}{g}</loc><xhtml:link rel="alternate" hreflang="fa" href="{URL}{g}"/><xhtml:link rel="alternate" hreflang="en" href="{URL}en/{g}"/></url>\n' for at in ('','en/') for g in pages)+f'<url><loc>{URL}bazi-dorehami.html</loc></url>\n</urlset>\n')

# Visitor counting (Google Analytics, Summer's personal property "Game Night"). It counts page views,
# taps on "Start a game" and taps on the menu's "Send to friends" button. No names, no card or score data.
GA='G-SHB41X32RZ'
TAG=f'''<script async src="https://www.googletagmanager.com/gtag/js?id={GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','{GA}');
addEventListener('click',e=>{{const b=e.target.closest&&e.target.closest('[data-a="go:setup"],[data-a="go:how"],#share');if(!b)return;
gtag('event',b.id==='share'?'share':'game_start',{{game:(location.pathname.split('/').pop()||'index.html').replace('.html',''),language:document.documentElement.lang}})}},true);</script>
'''
import glob
for p in sorted(glob.glob('*.html')+glob.glob('en/*.html')):
    s=read(p)
    if GA in s or '</head>' not in s:
        if GA not in s:print('no head in',p)
        continue
    write(p,s.replace('</head>',TAG+'</head>',1))

# The invite panel on both menus: a QR code and the short address, so guests watching the TV can open the game themselves.
import segno,io
for p,u in (('index.html',URL),('en/index.html',URL+'en/')):
    s=read(p)
    if '<!--QR-->' not in s:continue
    o=io.BytesIO();segno.make(u,error='m').save(o,kind='svg',border=1,dark='#35082a',xmldecl=False,svgns=True,nl=False,omitsize=True)
    write(p,s.replace('<!--QR-->',o.getvalue().decode()).replace('<!--ADDR-->',u.replace('https://','').rstrip('/')))
