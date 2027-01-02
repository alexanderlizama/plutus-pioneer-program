"""python3 bygg.py [figurer] [kort] [meny] [handelser] [match] [spel] : bygger bara det man ber om (utan namn: allt).
spel är hela spelet: menyn och matcherna i en fil, spelet.html. De andra är prov av en del i taget.
Varje prototyp är en egen liten fil. Bilder, figurer, ljud och regler lånas från ../prototype, så det som blir bra går att flytta in i spelet."""
import json,re,os,sys,base64,subprocess
d=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(f'{d}/{p}',encoding='utf8').read();P='../prototype/'
NAMN={'figurer':'The people','kort':'Two cards','meny':'The menu','handelser':'Three events','match':'The matches','spel':'The game','kampanj':'2017 to 2021'}
I3D={'figurer','kort','meny','handelser','match','spel','kampanj'}  # de som ritas i 3D
# Boken finns i menyn och i matchen. Matchen behöver dessutom regler, kortbilder och tidningen
BOK={'match':('match-regler','match-data','match-tidning','bok','karta3','kortbilder'),'meny':('match-data','bok')}
BOK['spel']=BOK['match']
# Kampanjen 2017–2021: åren, motorn, reglerna, platserna, världen, rummet och matchens skärm
ÅR=[x for x in('ar-2017','ar-2018','ar-2019','ar-2020') if os.path.exists(f'{d}/src/{x}.js')]
BOK['kampanj']=('match-regler','match-data','karta3','kortbilder','motor','regioner',*ÅR,*[x for x in('handelser-2017','handelser-2018','handelser-2019','handelser-2020','handelser-2020b','ater-vader','ater-pengar','din-hemma','din-varlden') if os.path.exists(f'{d}/src/{x}.js')],'figurer-nya',*[x for x in('scener-vader','scener-langt') if os.path.exists(f'{d}/src/{x}.js')],'scener','motplatser','varld','ovala',*[x for x in('trosal',) if os.path.exists(f'{d}/src/{x}.js')],'duell',*[x for x in('kort-b1','kort-b2') if os.path.exists(f'{d}/src/{x}.js')],'kampanj-regler','kampanj-bok')
def inom(css,rot,egna):
    '''Sätter rot framför varje regel, så att menyns utseende inte läcker ut i spelet. egna: klasser som sitter på roten själv'''
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S);ut='';i=0
    def sel(s):
        d=0;L=[''];
        for c in s:
            d+=(c=='(')-(c==')')
            if c==',' and not d:L.append('')
            else:L[-1]+=c
        return ','.join(x.strip() if x.strip().startswith(rot) else rot+('' if re.match(egna,x.strip()) else ' ')+x.strip() for x in L)
    while i<len(css):
        j=css.find('{',i)
        if j<0:break
        h=css[i:j].strip();d=1;k=j+1
        while d:d+=(css[k]=='{')-(css[k]=='}');k+=1
        inne=css[j+1:k-1];ut+=h+'{'+(inom(inne,rot,egna) if h.startswith('@media') else inne)+'}' if h.startswith('@') else sel(h)+'{'+inne+'}';i=k
    return ut
ev={e['title']:e for e in json.loads(R('../research/events.json'))};real={}
for m in re.finditer(r"real:(?:'([^']*)'|\"([^\"]*)\")",R(P+'kort/world.js')+R(P+'kort/rules.js')+R(P+'src/data.js').split('const EVENTS')[1]+R(P+'src/year.js')+R('src/match-data.js')):
    t=m.group(1) or m.group(2);e=ev[t];s=(e['sources'] or [{'publisher':'Wikipedia','url':e['via'][0]}])[0];real[t]={'date':e['date'],'summary':'','url':s['url'],'pub':s['publisher']}
# Kampanjens händelser har egna källor: titeln slås upp i händelsebanken
if 'kampanj' in sys.argv[1:] or len(sys.argv)==1:
    js="const A={},gå=o=>{if(o&&typeof o==='object'){if(typeof o.real==='string')A[o.real]=1;for(const k in o)gå(o[k])}};for(const f of process.argv.slice(1))gå(require(f));console.log(JSON.stringify(Object.keys(A)))"
    for t in json.loads(subprocess.run(['node','-e',js,*[f'{d}/src/{x}.js' for x in [*ÅR,'ater-vader','ater-pengar'] if os.path.exists(f'{d}/src/{x}.js')]],capture_output=True,text=True,check=True).stdout):
        e=ev.get(t)
        if not e:print('saknas i händelsebanken:',t);continue
        s=(e['sources'] or [{'publisher':'Wikipedia','url':e['via'][0]}])[0];real[t]={'date':e['date'],'summary':'','url':s['url'],'pub':s['publisher']}
font=lambda n,f,w:"@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(f'{d}/{P}src/fonts/{f}','rb').read()).decode())
fonts=font('Archivo','archivo.woff2','100 900')+font('Source Serif','serif.woff2','200 900')+font('Marker','marker.woff2','400')+font('Limelight','limelight.woff2','400')
# Bildernas egna rörelser: vinden, molnen, flaggorna, andningen
liv='\n'.join(l for l in R(P+'src/toon.css').split('\n') if re.match(r'^(\.scn|\.wnd|\.cld|\.fig \.br)',l))
S=''.join(R(f'{P}src/{x}.js')+'\n' for x in ('data','briefs','rules','leaders','tower','year','forces','plan','engine','worlds','life','golf','mapview','figures','faces','places','sites','look','show','scenes'))
bas='const MAP='+R(P+'src/map.json')+',WORLDS=null,USMAP='+R(P+'src/us.json')+',REAL='+json.dumps(real,ensure_ascii=False)+';\n'+S+'const moveInk=()=>"";\n'
for n in [a for a in sys.argv[1:] if a in NAMN] or NAMN:
    js=(R('src/lib/three-liten.js')+'\n' if n in I3D else '')+bas+R(P+'kort/world.js')+R(P+'kort/rules.js')+R('src/gemensam.js')+(R('src/tre.js') if n in I3D else '')+(R('src/platser.js') if n in('handelser','match','spel','kampanj') else '')+(''.join(R(f'src/{x}.js')+'\n' for x in BOK[n]) if n in BOK else '')+('window.SPELLÄGE=1;window.KMENY=1;'+R('src/meny.js')+R('src/kampanj.js') if n=='kampanj' else R(f'src/{n}.js') if n!='spel' else 'window.SPELLÄGE=1;const laddaMatch=()=>{'+R('src/match.js')+'};\n'+R('src/meny.js')+R('src/spel.js'))
    css=R(f'src/{n}.css') if n!='spel' else R('src/match.css')
    if n=='kampanj':css=R('src/duell.css')+css
    if n in('meny','spel','kampanj'):css=('' if n=='meny' else css)+inom(R('src/meny.css'),'#meny',r'\.(e\d|forst)\b')
    fil='spelet.html' if n=='spel' else 'kampanj.html' if n=='kampanj' else f'prov-{n}.html'
    html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>The Greatness{'' if n in('spel','kampanj') else ': '+NAMN[n]}</title>
<style>{fonts}{liv}{R('src/gemensam.css')}{css}{R('src/bok.css') if n in BOK else ''}</style></head><body class="p-{n}"><div id="app"></div><script>{js.replace('</script','<'+chr(92)+'/script')}</script></body></html>'''
    open(f'{d}/{fil}','w',encoding='utf8').write(html);print(fil,len(html.encode())//1024,'kB')
