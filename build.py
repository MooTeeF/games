#!/usr/bin/env python3
"""Builds the pages in docs/ (GitHub Pages serves that folder) from src/. Run from the repository root: python3 build.py
docs/zoom.html and docs/packs/ are finished files that come from the zoom game's own source; they are not built here."""
import subprocess,shutil,os,re
run=lambda d:subprocess.run(['python3','build.py'],cwd=f'src/{d}',check=True)
for d in ('word','mime','trivia'):
    run(d);shutil.move(f'src/{d}/index.html',f'docs/{d}.html')
shutil.copy('docs/zoom.html','src/hub/zoom.html')  # the menu shows the zoom panel only when this file is beside it
run('hub');os.remove('src/hub/zoom.html')
s=open('src/hub/index.html',encoding='utf8').read();os.remove('src/hub/index.html')
URL='https://mooteef.github.io/games/'
HEAD='''<meta name="description" content="چهار بازی دورهمی با یک گوشی: لب‌گزه، ادا اطوار، حاضرجواب و ذره‌بین.">
<link rel="canonical" href="{URL}">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<meta property="og:title" content="شب‌نشینی"><meta property="og:description" content="چهار بازی دورهمی با یک گوشی"><meta property="og:type" content="website"><meta property="og:url" content="{URL}"><meta property="og:image" content="{URL}share.jpg"><meta name="twitter:card" content="summary_large_image">
'''.replace('{URL}',URL)
def once(a,b):
    global s
    assert s.count(a)==1,a;s=s.replace(a,b)
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
once('<style>',HEAD+'<style>')
open('docs/index.html','w',encoding='utf8').write(s)
