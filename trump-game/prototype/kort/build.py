"""python3 kort/build.py : bygger kort.html, provversionen med en hand kort. Återanvänder kartan och bilderna i ../src"""
import json,re,os,base64
d=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(f'{d}/{p}',encoding='utf8').read()
ev={e['title']:e for e in json.loads(R('../../research/events.json'))};real={}
for m in re.finditer(r"real:(?:'([^']*)'|\"([^\"]*)\")",R('world.js')+R('rules.js')+R('../src/data.js').split('const EVENTS')[1]+R('../src/year.js')):
    t=m.group(1) or m.group(2);e=ev[t];s=(e['sources'] or [{'publisher':'Wikipedia','url':e['via'][0]}])[0];real[t]={'date':e['date'],'summary':'','url':s['url'],'pub':s['publisher']}
font=lambda n,f,w:"@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(f'{d}/../src/fonts/{f}','rb').read()).decode())
css=font('Archivo','archivo.woff2','100 900')+font('Source Serif','serif.woff2','200 900')+font('Marker','marker.woff2','400')+font('Limelight','limelight.woff2','400')+R('../src/style.css')+R('../src/toon.css')+R('kort.css')
S=lambda *n:''.join(R(f'../src/{x}.js')+'\n' for x in n)
js='const MAP='+R('../src/map.json')+',WORLDS=null,USMAP='+R('../src/us.json')+',REAL='+json.dumps(real,ensure_ascii=False)+';\n'+S('data','briefs','rules','leaders','tower','year','forces','plan','engine','worlds','life','golf','mapview','figures','faces','places','sites','look','show','scenes')+'const moveInk=()=>"";\n'+R('world.js')+R('rules.js')+R('ui.js')
open(f'{d}/../kort.html','w',encoding='utf8').write(R('shell.html').replace('/*CSS*/',css).replace('/*JS*/',js.replace('</script','<\\/script')))
print('kort.html',os.path.getsize(f'{d}/../kort.html')//1024,'kB')
