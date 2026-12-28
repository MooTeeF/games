import re,sys
f,k=sys.argv[1:];seen={};n={};c='';h=0
for i,l in enumerate(open(f,encoding='utf8'),1):
    l=l.strip()
    if not l: continue
    if l[0]=='#':c=l;n[c]=0;continue
    b=len(l)-len(l.lstrip('!'));h+=b>0;p=l.lstrip('!').split('|');n[c]+=1
    w=p[0].lower()
    if w in seen:print(i,'dup',l)
    seen[w]=1
    if k=='word':
        x=p[1].split(',')
        if len(x)!=5 or len(set(x))!=5:print(i,'count',l)
        for y in x:
            for t in re.findall(r"[a-z]{4,}",y.lower()):
                if t in w or any(v in t for v in re.findall(r"[a-z]{4,}",w)):print(i,'overlap',l,'<-',y)
    if k=='q':
        if len(p)!=5 or len({v.lower() for v in p})!=5:print(i,'count',l)
        if len(p[0])>66:print(i,'long q',len(p[0]),p[0])
        if any(len(v)>24 for v in p[1:]):print(i,'long a',l)
print(n,sum(n.values()),'hard',h)
