"""python3 build.py : bygger index.html av src/ och research/events.json"""
import json,re,os
d=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(f'{d}/{p}',encoding='utf8').read()
data=R('src/data.js');ev={e['title']:e for e in json.loads(R('../research/events.json'))}
real={}
for m in re.finditer(r"real:(?:'([^']*)'|\"([^\"]*)\")",data.split('const EVENTS')[1]):
    t=m.group(1) or m.group(2);e=ev[t];s=(e['sources'] or [{'publisher':'Wikipedia','url':e['via'][0]}])[0]
    real[t]={'date':e['date'],'summary':e['summary'],'url':s['url'],'pub':s['publisher']}
js='const MAP='+R('src/map.json')+';const REAL='+json.dumps(real,ensure_ascii=False)+';\n'+data+R('src/engine.js')+R('src/ui.js')
open(f'{d}/index.html','w',encoding='utf8').write(R('src/shell.html').replace('/*CSS*/',R('src/style.css')).replace('/*JS*/',js.replace('</script','<\\/script')))
print(len(real),'verkliga kort,',os.path.getsize(f'{d}/index.html')//1024,'kB')
