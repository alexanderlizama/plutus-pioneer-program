"""python3 bygg.py [figurer] [kort] [meny] [handelser] [match] : bygger bara de prototyper man ber om (utan namn: alla).
Varje prototyp är en egen liten fil. Bilder, figurer, ljud och regler lånas från ../prototype, så det som blir bra går att flytta in i spelet."""
import json,re,os,sys,base64
d=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(f'{d}/{p}',encoding='utf8').read();P='../prototype/'
NAMN={'figurer':'The people','kort':'Two cards','meny':'The menu','handelser':'Three events','match':'The matches'}
I3D={'figurer','kort','meny','handelser','match'}  # de som ritas i 3D
# Boken finns i menyn och i matchen. Matchen behöver dessutom regler, kortbilder och tidningen
BOK={'match':('match-regler','match-data','match-tidning','bok','karta3','kortbilder'),'meny':('match-data','bok')}
ev={e['title']:e for e in json.loads(R('../research/events.json'))};real={}
for m in re.finditer(r"real:(?:'([^']*)'|\"([^\"]*)\")",R(P+'kort/world.js')+R(P+'kort/rules.js')+R(P+'src/data.js').split('const EVENTS')[1]+R(P+'src/year.js')+R('src/match-data.js')):
    t=m.group(1) or m.group(2);e=ev[t];s=(e['sources'] or [{'publisher':'Wikipedia','url':e['via'][0]}])[0];real[t]={'date':e['date'],'summary':'','url':s['url'],'pub':s['publisher']}
font=lambda n,f,w:"@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(f'{d}/{P}src/fonts/{f}','rb').read()).decode())
fonts=font('Archivo','archivo.woff2','100 900')+font('Source Serif','serif.woff2','200 900')+font('Marker','marker.woff2','400')+font('Limelight','limelight.woff2','400')
# Bildernas egna rörelser: vinden, molnen, flaggorna, andningen
liv='\n'.join(l for l in R(P+'src/toon.css').split('\n') if re.match(r'^(\.scn|\.wnd|\.cld|\.fig \.br)',l))
S=''.join(R(f'{P}src/{x}.js')+'\n' for x in ('data','briefs','rules','leaders','tower','year','forces','plan','engine','worlds','life','golf','mapview','figures','faces','places','sites','look','show','scenes'))
bas='const MAP='+R(P+'src/map.json')+',WORLDS=null,USMAP='+R(P+'src/us.json')+',REAL='+json.dumps(real,ensure_ascii=False)+';\n'+S+'const moveInk=()=>"";\n'
for n in [a for a in sys.argv[1:] if a in NAMN] or NAMN:
    js=(R('src/lib/three-liten.js')+'\n' if n in I3D else '')+bas+R(P+'kort/world.js')+R(P+'kort/rules.js')+R('src/gemensam.js')+(R('src/tre.js') if n in I3D else '')+(R('src/platser.js') if n in('handelser','match') else '')+(''.join(R(f'src/{x}.js')+'\n' for x in BOK[n]) if n in BOK else '')+R(f'src/{n}.js')
    html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>The Greatest President: {NAMN[n]}</title>
<style>{fonts}{liv}{R('src/gemensam.css')}{R('src/bok.css') if n in BOK else ''}{R(f'src/{n}.css')}</style></head><body class="p-{n}"><div id="app"></div><script>{js.replace('</script','<'+chr(92)+'/script')}</script></body></html>'''
    open(f'{d}/prov-{n}.html','w',encoding='utf8').write(html);print(f'prov-{n}.html',len(html.encode())//1024,'kB')
