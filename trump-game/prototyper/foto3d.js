// node foto3d.js SIDA.html BILD.png 390x844 [väntan ms] [js att köra före bilden] : öppnar sidan, skriver ut fel och tar en bild
const{chromium}=require('playwright'),path=require('path');
(async()=>{const[,,sida,bild,mått='390x844',vänta='1800',js]=process.argv,[w,h]=mått.split('x').map(Number);
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 const fel=[];p.on('pageerror',e=>fel.push(String(e.stack||e).slice(0,600)));p.on('console',m=>{if(m.type()==='error')fel.push(m.text().slice(0,400));else if(m.text().startsWith('>'))console.log(m.text())});
 await p.goto('file://'+path.resolve(sida),{timeout:60000});await p.waitForTimeout(+vänta);if(js){const r=await p.evaluate(js);if(r!==undefined)console.log(JSON.stringify(r));await p.waitForTimeout(700)}
 await p.screenshot({path:bild});await b.close();console.log(fel.length?'FEL: '+fel.slice(0,6).join('\n'):'inga fel');process.exit(fel.length?1:0)})();
