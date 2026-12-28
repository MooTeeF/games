# English pages, run by ../../build.py while the built Persian pages are still in place: takes those pages, swaps every string by strings.tsv, the deck by cards/questions, and the fonts.
# Stops if a Persian letter is left over, so a new Persian string must get a line in strings.tsv first.
import re,base64,sys,os
R='..'
T=dict(l.rstrip('\n').split('\t') for l in open('strings.tsv',encoding='utf8') if l.strip())
KEYS=sorted(T,key=len,reverse=True);FA=re.compile(r'[\u0600-\u06ff]')
PAT=re.compile('|'.join(('(?<![\u0600-\u06ff\u200c])'+re.escape(k)+'(?![\u0600-\u06ff\u200c])') if FA.match(k[-1]) and FA.match(k[0]) and k not in '،؟' else re.escape(k) for k in KEYS))
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
G={'word':('word','labgaze.','bitelip.','word-en.txt',"A forbidden-word party game in English for two to four teams sharing one phone. Describe the word without saying five forbidden ones while a cartoon mouth slowly closes."),
 'mime':('mime','ada.','allhands.','mime-en.txt',"A charades party game in English for two to four teams sharing one phone. One person reads the card, acts it out, and the team guesses against the clock."),
 'trivia':('trivia','hazer.','quickwit.','trivia-en.txt',"A quiz board game in English for teams or up to thirteen players sharing one phone. Pick a category and a value, get your hand up first, answer, or steal."),
 'index':('hub','shab.','shab.',None,"A menu of four party games in English for one phone: a forbidden-word game, charades, a quiz board and a zoomed-in photo guessing game.")}
CSS='''
/* English: names and words run longer than the Persian ones */
main.home h1{font-size:clamp(48px,15vw,120px)}
@media(orientation:landscape) and (max-height:560px){main.home h1{font-size:min(9.5vw,23vh);line-height:1.05}.ready h2{font-size:min(9vw,18vh)}}
'''
def page(name):
    d,old,new,deck,desc=G[name];s=open(f'{R}/{d}/index.html',encoding='utf8').read()
    s=s.replace('lang="fa" dir="rtl"','lang="en" dir="ltr"')
    s=re.sub(r'(<meta name="claude:search" content=")[^"]*','\\g<1>'+desc,s)
    for f,e in (('lalezar','lalezar-latin'),('vazirmatn','vazirmatn-latin')):
        o=b(f'../../fonts/{f}.woff2');assert o in s,(name,f);s=s.replace(o,b(f'../../fonts/{e}.woff2'))
    s=s.replace("'fa-IR'","'en-US'").replace(f"'{old}'",f"'{new}'") if old!=new else s.replace("'fa-IR'","'en-US'")
    if deck: s=re.sub(r'(<script type="text/plain" id="deck">\n).*?(\n</script>)',lambda m:m[1]+'\0'+m[2],s,flags=re.S)
    s=PAT.sub(lambda m:T[m[0]],s).replace('«','“').replace('»','”')
    s=re.sub(r"\$\{fa\(([\w.]+)\)\} (point|Word|question|card)s?\b",lambda m:'${fa('+m[1]+')} '+m[2].lower()+'${'+m[1]+"===1?'':'s'}",s)  # 1 point, 2 points
    s=s.replace('</style>',CSS+'</style>',1)
    left=[l.strip()[:160] for l in s.split('\n') if FA.search(l)];assert not left,(name,left[:8])
    if deck: s=s.replace('\0',open(deck,encoding='utf8').read().strip())
    os.makedirs('out',exist_ok=True);open(f'out/{name}.html','w',encoding='utf8').write(s);print(name,len(s))
for n in sys.argv[1:] or G:page(n)
