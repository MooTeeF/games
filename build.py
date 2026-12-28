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
