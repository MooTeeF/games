import re,sys
seen={};cat=None;n={};nm=lambda s:s.replace('\u200c','').replace(' ','')
for i,l in enumerate(open('cards.txt',encoding='utf8'),1):
  l=l.strip()
  if l[0]=='#':cat=l;n[cat]=0;continue
  w,f=l.lstrip('!').split('|');f=f.split(',');n[cat]+=1
  if len(f)!=5 or len(set(f))!=5:print(i,'count',l)
  if w in seen:print(i,'dup',w)
  seen[w]=1
  for x in f:
    if nm(x) in nm(w) or nm(w) in nm(x):print(i,'overlap',w,x)
print(n,sum(n.values()))
