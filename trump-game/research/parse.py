import re,glob,json,os,sys
raw,out=sys.argv[1:3]
M={m:i+1 for i,m in enumerate("January February March April May June July August September October November December".split())}
def fld(t,k):
    m=re.search(r'\|\s*'+k+r'\s*=\s*((?:\[\[[^\]]*\]\]|[^|}])*)',t); return m and re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]|''",r'\1',m.group(1)).strip()
def clean(t):
    t=re.sub(r'<ref[^>]*?/>|<ref.*?</ref>|<!--.*?-->','',t,flags=re.S)
    t=re.sub(r'\[\[(?:File|Image):[^\[\]]*(?:\[\[[^\]]*\]\][^\[\]]*)*\]\]','',t)
    t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t)
    t=re.sub(r'\[https?://\S+ ([^\]]*)\]',r'\1',t)
    for _ in range(3): t=re.sub(r'\{\{(?:nowrap|lang\|\w+)\|([^{}]*)\}\}',r'\1',t); 
    for _ in range(3): t=re.sub(r'\{\{[^{}]*\}\}','',t)
    t=re.sub(r"<[^>]+>|'''?|&nbsp;",' ',t); return re.sub(r'\s+',' ',t).strip()
def srcs(it,named):
    src=[]
    for r in re.finditer(r'<ref\s+name\s*=\s*"?([^">/]+?)"?\s*/>|<ref[^>/]*>(.*?)</ref>',it,re.S):
        c=r.group(2) or named.get((r.group(1) or '').strip())
        if not c: continue
        u=fld(c,'url') or (re.search(r'https?://[^\s\]|}]+',c) or [None])[0]
        if u: src.append({"utgivare":fld(c,'website') or fld(c,'work') or fld(c,'newspaper') or fld(c,'publisher') or re.sub(r'https?://(www\.)?([^/]+).*',r'\2',u),"url":u})
    return src
ev=[];rep=[]
for f in sorted(glob.glob(raw+"/Timeline of the*.wiki")):
    s=open(f,encoding='utf8').read(); s=re.sub(r'(\n![^\n]*?(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day)[ ,]*(?:<br ?/?>)?[ ]*\n\s*(?=(?:%s) \d)'%'|'.join(M),r'\1 ',s); b=os.path.basename(f)[:-5]
    named={}
    for m in re.finditer(r'<ref\s+name\s*=\s*"?([^">/]+?)"?\s*>(.*?)</ref>',s,re.S): named[m.group(1).strip()]=m.group(2)
    y0=int(re.search(r'\((\d{4})',b).group(1)); n=0;days=0;empty=0
    parts=re.split(r'\n!\s*(?:scope\s*=\s*"?row"?[^|\n]*\|)?\s*(?=[^\n]*(?:%s)\s+\d)'%'|'.join(M),s)
    year=y0
    for i,p in enumerate(parts[1:]):
        hm=re.search(r'===+\s*(\w+) (\d{4})\s*===+',''.join(parts[:i+1])[-1:]) 
        d=re.match(r'[^\n]*?(%s)\s+(\d{1,2})'%'|'.join(M),p)
        if not d: continue
        mo,da=M[d.group(1)],int(d.group(2)); yr=y0+1 if 'January 2021' in b and mo==1 else y0
        days+=1; body=p[d.end():]; k=0
        body=re.split(r'\n\|\}|\n==',body)[0]
        for it in re.split(r'\n\s*\|?\s*\*+(?!\*)',body)[1:]:
            it=re.split(r'\n\|',it)[0]; tx=clean(it)
            if len(tx)<25: continue
            src=srcs(it,named)
            ev.append({"datum":f"{yr}-{mo:02}-{da:02}","text":tx,"kallor":src}); n+=1;k+=1
        empty+=k==0
    rep.append((b,days,empty,n))

for y in (2021,2022,2023,2024):
    s=open(f"{raw}/{y} in the United States.wiki",encoding='utf8').read()
    named={}
    for m in re.finditer(r'<ref\s+name\s*=\s*"?([^">/]+?)"?\s*>(.*?)</ref>',s,re.S): named[m.group(1).strip()]=m.group(2)
    s=re.split(r'\n==\s*Events\s*==',s)[1]; s=re.split(r'\n==[^=]',s)[0]; cur=None;n=0
    for l in s.split('\n'):
        if not l.startswith('*'): continue
        d=re.match(r'\*+\s*(?:\[\[)?(%s) (\d{1,2})'%'|'.join(M),l)
        if d: cur=f"{y}-{M[d.group(1)]:02}-{int(d.group(2)):02}"
        if cur is None or cur<'2021-01-21' or cur>'2025-01-19': continue
        tx=clean(l.lstrip('* ')); tx=re.sub(r'^(?:%s) \d+(?:\W+(?:\w+ )?\d+)?\s*[–:-]+\s*'%'|'.join(M),'',tx)
        if len(tx)<25: continue
        ev.append({"datum":cur,"text":tx,"kallor":srcs(l,named)}); n+=1
    rep.append((f"{y} in the United States",0,0,n))
ev.sort(key=lambda e:e['datum'])
for i,e in enumerate(ev): e['id']=f"R{i+1:05}"
json.dump(ev,open(out,'w'),ensure_ascii=False,indent=0)
for r in rep: print(*r[1:],r[0])
print(len(ev),'events;',sum(1 for e in ev if e['kallor']),'with source')
