"""python3 build.py : bygger index.html av src/ och research/events.json"""
import json,re,os,base64
d=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(f'{d}/{p}',encoding='utf8').read()
data=R('src/data.js');ev={e['title']:e for e in json.loads(R('../research/events.json'))}
real={}
for m in re.finditer(r"real:(?:'([^']*)'|\"([^\"]*)\")",data.split('const EVENTS')[1]+R('src/year.js')):
    t=m.group(1) or m.group(2);e=ev[t];s=(e['sources'] or [{'publisher':'Wikipedia','url':e['via'][0]}])[0]
    real[t]={'date':e['date'],'summary':e['summary'],'url':s['url'],'pub':s['publisher']}
font=lambda n,f,w:"@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(f'{d}/src/fonts/{f}','rb').read()).decode())
css=font('Archivo','archivo.woff2','100 900')+font('Source Serif','serif.woff2','200 900')+font('Marker','marker.woff2','400')+font('Limelight','limelight.woff2','400')+R('src/style.css')+R('src/toon.css')
js='const MAP='+R('src/map.json')+',WORLDS='+(R('src/worlds.json') if os.path.exists(f'{d}/src/worlds.json') else 'null')+',USMAP='+R('src/us.json')+',REAL='+json.dumps(real,ensure_ascii=False)+';\n'+data+R('src/briefs.js')+R('src/rules.js')+R('src/leaders.js')+R('src/tower.js')+R('src/year.js')+R('src/forces.js')+R('src/plan.js')+R('src/engine.js')+R('src/worlds.js')+R('src/life.js')+R('src/golf.js')+R('src/mapview.js')+R('src/figures.js')+R('src/faces.js')+R('src/places.js')+R('src/sites.js')+R('src/look.js')+R('src/show.js')+R('src/scenes.js')+R('src/desk.js')+R('src/ui.js').replace('boot();\n}',R('src/planui.js')+'boot();\n}')
open(f'{d}/index.html','w',encoding='utf8').write(R('src/shell.html').replace('/*CSS*/',css).replace('/*JS*/',js.replace('</script','<\\/script')))
print(len(real),'verkliga kort,',os.path.getsize(f'{d}/index.html')//1024,'kB')
