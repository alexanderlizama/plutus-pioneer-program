"""python3 prov3d.py UT.html src/fil.js … -- prov.js : en tom sida med T3, MÄN, PLATS3, MAP, kort och regler, sedan filerna och sist prov.js."""
import json,os,sys
d=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(p if os.path.isabs(p) else f'{d}/{p}',encoding='utf8').read()
a=sys.argv[1:];i=a.index('--');ut,filer,prov=a[0],a[1:i],a[i+1:]
P='../prototype/'
S=''.join(R(f'{P}src/{x}.js')+'\n' for x in ('data','briefs','rules','leaders','tower','year','forces','plan','engine','worlds','life','golf','mapview','figures','faces','places','sites','look','show','scenes'))
js=R('src/lib/three-liten.js')+'\nconst MAP='+R(P+'src/map.json')+',WORLDS=null,USMAP='+R(P+'src/us.json')+',REAL={};\n'+S+'const moveInk=()=>"";\n'+R(P+'kort/world.js')+R(P+'kort/rules.js')+R('src/gemensam.js')+R('src/tre.js')+R('src/platser.js')+''.join(R(f'src/{x}.js')+'\n' for x in('match-regler','match-data','karta3','kortbilder'))+'window.MÄN=MÄN;window.T3=T3;\n'+'\n'.join('try{'+"}catch(e){console.error(e)}\n".join([''])+'\n'+R(f)+'\n}finally{}' if 0 else R(f) for f in filer)+'\nconst host=document.getElementById("host");\n'+'\n'.join(R(f) for f in prov)
html='<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#cfe6f5}#host{position:fixed;inset:0}#host canvas{width:100%;height:100%;display:block}'+R('src/gemensam.css')+'</style></head><body><div id="app"></div><div id="host"></div><script>'+js.replace('</script','<\\/script')+'</script></body></html>'
open(ut,'w',encoding='utf8').write(html);print(ut,len(html)//1024,'kB')
