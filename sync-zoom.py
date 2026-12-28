#!/usr/bin/env python3
"""Puts the newest src/body.js and src/moves.js into the finished zoom pages, which come from another source."""
import re,json
body=open('src/body.js',encoding='utf8').read();moves=open('src/moves.js',encoding='utf8').read()
T=dict(l.rstrip('\n').split('\t') for l in open('src/en/strings.tsv',encoding='utf8') if l.strip())
for p in ('zoom.html','en/zoom.html'):
    s=open(p,encoding='utf8').read()
    m=moves if p[0]!='e' else re.sub(r"'([^']*[\u0600-\u06ff][^']*)'",lambda x:json.dumps(T[x[1]],ensure_ascii=False),moves)
    for new,first,last in ((body,"/* The character's body, shared","}\n"),(m,"/* More gags for the character","FOUL.sort(()=>Math.random()-.5);\n")):
        a=s.index(first);z=s.index('/* The magnifier while',a) if new is body else s.index(last,a)+len(last)
        s=s[:a]+new+s[z:]
    open(p,'w',encoding='utf8').write(s)
