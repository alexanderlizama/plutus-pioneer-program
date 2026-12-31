// Kartan: världen på papper med tuschklotter, och en inrikeskarta över USA och Washington
const PT=Object.fromEntries(MAP.map(x=>[x[0],x[2]]));Object.assign(PT,{Canada:[240,95],Russia:[670,75],France:[500,139],'United States of America':[238,158],Norway:[510,72]});
const ATMAP={yemen:'Yemen',afghanistan:'Afghanistan',syria:'Syria',saudi:'Saudi Arabia',qatar:'Qatar',france:'France'};
const placeXY=k=>k==='ocean'?[395,205]:PT[COUNTRIES[k]?COUNTRIES[k].map:ATMAP[k]];
const WORLD=[1000,520];
// Skolkartans färger: grannar får olika färg
const LANDCOL=['#f1c59b','#f3e196','#c3d9a0','#ecb4ae','#cdbfe0','#f7d3b8'];
const COL=(()=>{const o={};MAP.forEach(([n,,c])=>{const near=MAP.filter(m=>o[m[0]]!=null).map(m=>[Math.hypot(m[2][0]-c[0],(m[2][1]-c[1])*1.2),o[m[0]]]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);const free=LANDCOL.map((_,i)=>i).filter(i=>!near.includes(i));o[n]=free.length?free[n.length%free.length]:n.length%6});return o})();
// Tuschpennan
const wob=(a,i)=>a+Math.sin(i*12.9898)*1.4;
const ring=(x,y,rx,ry)=>{let d='';for(let i=0;i<=15;i++){const a=-2+i*.46,k=1+i*.008;d+=(i?'L':'M')+(x+Math.cos(a)*rx*k+wob(0,i)*.25).toFixed(1)+','+(y+Math.sin(a)*ry*k+wob(0,i+3)*.25).toFixed(1)}return `<path class="ink" pathLength="1" d="${d}"/>`};
const word=(x,y,t,s=10,r=-5,c='')=>`<text class="mk ${c}" x="${x}" y="${y}" font-size="${s}" transform="rotate(${r} ${x} ${y})">${t}</text>`;
const LAB={greenland:[0,0],canada:[-4,-4],mexico:[-4,3],panama:[-15,8],venezuela:[6,2],cuba:[14,-3],russia:[20,8],china:[0,2],nk:[-3,-8],iran:[0,2],germany:[4,3],uk:[-13,2],sweden:[-1,-6],australia:[0,4],israel:[-13,5],saudi:[0,5],turkey:[0,-1],egypt:[-5,8],ukraine:[2,0],france:[-1,3],poland:[2,-1],hungary:[1,2],brazil:[0,4],colombia:[3,4],argentina:[0,4],southafrica:[0,4]};
const SIZE={greenland:9,canada:12,russia:13,china:10,australia:11,mexico:7.5,iran:6.5,venezuela:5.5,panama:5.5,cuba:5.5,nk:5,germany:5,uk:5,sweden:5,israel:4,saudi:6.5,turkey:6,egypt:6,ukraine:5.5,france:5.5,poland:4.8,hungary:4,brazil:11,colombia:5.8,argentina:7,southafrica:6.2};
const SHORT={uk:'Britain',nk:'N. Korea',southafrica:'S. Africa'};
// Etikettgrupp: skalas upp vid utzoomning så att texten aldrig blir oläslig
const lg=(x,y,s,h)=>`<g class="lg" data-x="${x}" data-y="${y}" data-f="${s}" transform="translate(${x} ${y})">${h}</g>`;
const FOLDS=[250,500,750].map(x=>`<path d="M${x} -600V1200"/>`).join('')+[173,346].map(y=>`<path d="M-400 ${y}H1400"/>`).join('');
const COKE=[[60,330,3],[880,420,7],[430,300,12],[700,400,16]];
const COAST=MAP.map(m=>m[1]).join('');
// Klotter som är nytt sedan sist ritas framför ögonen på spelaren
const INK={seen:new Set(),fresh:0,on:false};
const inkNew=(key,h)=>{if(INK.seen.has(key))return h;if(!INK.on)return h;INK.fresh++;INK.seen.add(key);return `<g class="new" style="--d:${(INK.fresh-1)*.45}s">${h}</g>`};
const CART=`<g class="cart" pointer-events="none"><path d="M585 408h118v44h-118zM588 411h112v38h-112z"/><text x="644" y="426" font-size="9">The World</text><text x="644" y="438" font-size="6" class="sub">Political map, 2017</text><g transform="translate(112 360)"><circle r="17"/><path d="M0-22L3.500-3.500 22 0 3.500 3.500 0 22-3.500 3.500-22 0-3.500-3.500z" class="rose"/><path d="M0-22L3.500-3.500 0 0zM22 0L3.500 3.500 0 0zM0 22L-3.500 3.500 0 0zM-22 0L-3.500-3.500 0 0z" class="rose2"/><text y="-25" font-size="8">N</text></g></g>`+word(646,461,'my version',9,-3);
function worldSVG(S,sel){INK.fresh=0;
 const by=Object.fromEntries(Object.entries(COUNTRIES).map(([k,c])=>[c.map,k]));
 let g='';for(let x=-400;x<=1400;x+=62.5)g+=`M${x},-600V1200`;for(let y=-600;y<=1200;y+=62.5)g+=`M-400,${y}H1400`;
 let h=`<defs><pattern id="hx" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(48)"><path d="M0 0V5" stroke="#c4161c" stroke-width="1.7"/></pattern><pattern id="gx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><rect width="7" height="7" fill="#e3ab1c"/><path d="M0 0V7" stroke="#f6cf57" stroke-width="2.4"/></pattern></defs><path class="grid" d="${g}"/><path class="coast" d="${COAST}"/><g class="land">`;
 for(const[n,d]of MAP){const k=by[n],us=n==='United States of America';h+=`<path d="${d}" fill="${LANDCOL[COL[n]]}" data-n="${n}"${k===sel&&k?' class="sel"':''}/>`;const c=k&&S&&S.countries[k];if(us)h+=`<path d="${d}" fill="url(#gx)" pointer-events="none"/>`;else if(c&&c.owned)h+=`<path d="${d}" fill="url(#gx)" pointer-events="none"/>`;else if(c&&c.step)h+=`<path d="${d}" fill="url(#hx)" pointer-events="none" opacity="${.3+.17*c.step}"/>`}
 h+='</g><g class="print" pointer-events="none"><text x="395" y="188" font-size="11" class="sea">Atlantic Ocean</text><text x="95" y="255" font-size="12" class="sea">Pacific Ocean</text><text x="655" y="330" font-size="10" class="sea">Indian Ocean</text>';
 for(const k in COUNTRIES){const[x,y]=PT[COUNTRIES[k].map],l=LAB[k];h+=lg(x+l[0],y+l[1],SIZE[k],`<text data-p="${S&&(S.countries[k].step||S.countries[k].owned||S.countries[k].by)?30:0}" data-w="${(SHORT[k]||COUNTRIES[k].n).length}" font-size="${SIZE[k]}">${SHORT[k]||COUNTRIES[k].n}</text>`)}
 h+=`</g><g pointer-events="none">${word(238,158,'USA',21,-6)}${word(240,171,'(GREAT!)',10,-4)}<path class="ink" d="M205 175q30-6 66-3"/>`;
 h+=`</g>${CART}<g class="folds" pointer-events="none">${FOLDS}</g>`;if(S)for(const[x,y,w]of COKE)if(S.week>=w)h+=`<g class="coke" pointer-events="none"><circle cx="${x}" cy="${y}" r="15"/><circle cx="${x+1}" cy="${y-.6}" r="13.6"/></g>`;h+='<g pointer-events="none">';
 if(S){const buf={},used={},line=(k,t,s,r,c)=>{const p=placeXY(k),z=SIZE[k]||5,l=LAB[k]||[0,0],n=used[k]=(used[k]||0)+1;if(n>3)return;const f=Math.min(s||9,Math.max(5.2,z*.98));const b=buf[k]=buf[k]||{x:p[0]+l[0],y:p[1]+l[1],z,h:''};b.h+=inkNew(k+t,word(0,k==='ocean'?0:n*f*1.25+1+(S.countries[k]&&S.countries[k].step&&!S.countries[k].owned?z*.75:0),t,f,Math.sign(r)*2.5,c))};
  for(const k in S.countries){const c=S.countries[k],p=placeXY(k),z=SIZE[k],l=LAB[k],w=(SHORT[k]||COUNTRIES[k].n).length*z*.33;
   if(c.owned){h+=lg(p[0]+l[0],p[1]+l[1],z,inkNew(k+'x',`<path class="ink" pathLength="1" d="M${-w} ${-z*.2}l${w*2}-${z*.3}"/>`));line(k,'MINE',12,-6)}
   else{if(c.step)h+=lg(p[0]+l[0],p[1]+l[1],z,inkNew(k+'o',ring(0,-z*.3,w+z*.7,z*1.25)));if(c.step===2)line(k,'I want it',9,-5);if(c.step===3)line(k,'SOON',11,-7);if(c.step===4)line(k,'FRIDAY!!',11,-7,'red')}
   if(c.tariff&&!c.owned)line(k,c.tariff+'% tariff',8,4);if(c.goods&&!c.owned)line(k,'no '+COUNTRIES[k].good,7,3);if(c.deal&&!c.owned)line(k,'great deal',7,-3);if(c.base&&!c.owned)line(k,'my base',7,3);if(c.ally&&!COUNTRIES[k].ally)line(k,'my friend',7,-4);if(c.inf&&!c.owned)line(k,'TOP SECRET',7,6);if(c.by&&!c.owned)line(k,c.by==='china'?'made in China':c.by==='russia'?'Russian gas':'ask '+(SHORT[c.by]||COUNTRIES[c.by].n),7,-4,'blue');else if(c.plan>3&&!c.owned)line(k,'done!',7,-4,'blue')}
  if(S.flags.natoOut)h+=word(455,95,'NATO',9,-8)+`<path class="ink" d="M440 96l32-9M441 88l30 7"/>`;
  if(S.flags.wall)h+=inkNew('wall',`<path class="ink wall" pathLength="1" d="M189 190l5 5 4-3 5 6 4-3 5 5 4-3 5 6 4-2 4 6"/>`+word(181,201,'WALL',7,14));
  for(const m of S.marks){const q=SCRAWL[m];if(q){if(q[0]==='ocean')h+=word(395,212,q[1],17,q[2]);else if(!(S.countries[q[0]]&&S.countries[q[0]].owned))line(q[0],q[1],8,q[2])}}for(const k in buf)h+=lg(buf[k].x,buf[k].y,buf[k].z,buf[k].h);h+=life(S)}
 return h+'</g>'}
// --- USA. Sju byggnader i Washington, fem orter på landkartan
const DC={news:[105,92],wh:[300,86],polls:[495,92],justice:[105,232],capitol:[300,232],court:[495,232],pentagon:[190,372]};
const GUARDAT={press:'news',elections:'polls',justice:'justice',congress:'capitol',courts:'court',military:'pentagon'};
const DCNAME={wh:'White House',news:'The press',polls:'Elections',justice:'Justice & FBI',capitol:'Congress',court:'Courts',pentagon:'Pentagon'};
const USOFF=['maralago','border','heartland','seattle','nyc'];
function usLayout(wide){return wide?{vb:[1240,620],us:[20,70,.62],dc:[640,80]}:{vb:[600,840],us:[8,2,.6],dc:[0,372]}}
function usXY(k,wide){const L=usLayout(wide);if(DC[k])return[L.dc[0]+DC[k][0],L.dc[1]+DC[k][1]-34];const p=USMAP.pt[k];return p&&[L.us[0]+p[0]*L.us[2],L.us[1]+p[1]*L.us[2]]}
function building(k,hp,gild){const W=k==='wh'?`color-mix(in srgb,#e0a91c ${Math.round(gild*100)}%,#fffdf6)`:'#fffdf6',D='#8f8a80',cols=(x,y,n,w,h)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*w}" y="${y}" width="${w*.42}" height="${h}" fill="${D}"/>`).join('');
 const b={wh:`<path d="M-56 0V-32H56V0z" fill="${W}"/><path d="M-22 0V-44H22V0z" fill="${W}"/><path d="M-26-42L0-58 26-42z" fill="${W}"/>${cols(-18,-38,5,8.5,36)}${[-48,-36,30,42].map(x=>`<path d="M${x}-24h7v12h-7z" fill="${D}"/>`).join('')}<path d="M0-58v-18h15l-4 5 4 5H0" fill="#c4161c"/>`,
  capitol:`<path d="M-58 0V-24H58V0z" fill="${W}"/><path d="M-22 0V-32H22V0z" fill="${W}"/><path d="M-17-32a17 22 0 0134 0z" fill="${W}"/><path d="M-3-54h6v-10h-6z" fill="${W}"/>${cols(-54,-19,6,6,17)}${cols(22,-19,6,6,17)}${cols(-16,-27,5,7,25)}`,
  court:`<path d="M-44-34L0-56 44-34z" fill="${W}"/><path d="M-40-34H40V-6H-40z" fill="${W}"/>${cols(-34,-31,7,10.500,24)}<path d="M-46-6h92v6h-92z" fill="${W}"/>`,
  justice:`<path d="M-42 0V-46H42V0z" fill="${W}"/>${[-34,-18,-2,14,28].map(x=>[-40,-26,-12].map(y=>`<path d="M${x}${y}h7v8h-7z" fill="${D}"/>`).join('')).join('')}`,
  pentagon:`<path d="M0-56L48-28 30 2H-30L-48-28z" fill="${W}"/><path d="M0-40L30-24 19-7H-19L-30-24z" fill="${D}"/><path d="M0-31L18-21 12-12H-12L-18-21z" fill="#bcd49a"/>`,
  news:`<path d="M-36 0V-52H20V0z" fill="${W}"/><path d="M20 0V-34H40V0z" fill="${W}"/>${[-40,-28,-16].map(y=>`<path d="M-29 ${y}h42v5h-42z" fill="${D}"/>`).join('')}<path d="M30-34v-26M22-54l16-8M23-46l14-7" stroke="#1b1a1f" stroke-width="2.4" fill="none"/>`,
  polls:`<path d="M-32 0V-34H32V0z" fill="${W}"/><path d="M-37-34h74v7h-74z" fill="${W}"/><path d="M-13-31h26" stroke="#1b1a1f" stroke-width="3"/><path d="M-10-33l4-22 20 4-3 18z" fill="${W}"/><path d="M-1-46l4 5 7-9" stroke="#c4161c" stroke-width="2.6" fill="none"/>`}[k];
 const brk=hp<60,cr=hp<85;return `<g class="bld ${brk?'broken':''}"><g ${brk?'transform="rotate(-9) translate(0 5)"':''}>${b}${cr?'<path d="M-8-44l7 12-6 9 9 12-4 11" class="crack"/>':''}${brk?'<path d="M22-36l-7 12 8 8-6 14M-30-30l8 10-5 9" class="crack"/>':''}</g></g>`}
// Folk i parken, staketet runt Vita huset och till sist statyn
function dcLife(S,bh){const b=brokenOf(S).length,e=S.era||0,n=e>2?0:Math.min(7,(S.week===1?5:0)+b*3+(S.res.b<45?2:0));let h=n?`<g transform="translate(300 292) scale(2.500)">${signs(0,0,n,!calm())}</g>`:'';if(e>1)h+=`<g transform="translate(${e>2?300:345} ${e>2?338:316})">${statueG(e>2?1.150:.8)}</g>`;if(b)h+=`<path d="M222 87H378${Array.from({length:20},(_,i)=>`M${224+i*8} 82v11`).join('')}" stroke="#17120f" stroke-width="2" fill="none"/>`;return h}
function usSVG(S,wide){const L=usLayout(wide),[ux,uy,uk]=L.us,P=k=>usXY(k,wide),dc=P('capitol'),src=USMAP.pt.dc,sx=ux+src[0]*uk,sy=uy+src[1]*uk;
 let h=`<g transform="translate(${ux} ${uy}) scale(${uk})"><path d="${USMAP.land}" class="usl"/><path d="${USMAP.states}" class="ust"/></g>`;
 const bx=L.dc[0]+14,by=L.dc[1]+4,bw=572,bh=wide?410:404;
 h+=`<path class="ink" d="${wide?`M${sx+8} ${sy-6}L${bx} ${by+10}M${sx+8} ${sy+6}L${bx} ${by+bh-10}`:`M${sx-8} ${sy+8}L${bx+12} ${by}M${sx+6} ${sy+8}L${bx+bw-12} ${by}`}"/>`+ring(sx,sy,9,8);
 h+=`<g transform="translate(${L.dc[0]} ${L.dc[1]})"><path d="M14 4H586V${4+bh}H14z" class="town"/><path d="M14 ${bh-70}C70 ${bh-104} 96 300 44 262Q24 248 14 252z" class="river"/><path d="M14 122H586M14 268H586M202 4V${4+bh}M398 4V${4+bh}M202 122L14 4M398 122L586 4M202 268L60 ${4+bh}M398 268L586 ${4+bh}" class="road"/><path d="M212 276H388V300H212z" class="park"/>${[[222,288],[240,286],[360,286],[378,288],[30,30],[570,150],[560,300],[40,150],[395,330],[340,350]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-1 0h2v8h-2z" fill="#7a5a3a"/><circle cy="-3" r="7" fill="#8fb573"/><circle cx="3" cy="-5" r="4" fill="#a5c98a"/></g>`).join('')}<path d="M14 4H586V${4+bh}H14z" class="frame"/>${dcLife(S,bh)}<text x="425" y="${bh-10}" class="town-t" text-anchor="end">Washington, D.C.</text>`;
 for(const k in DC){const[x,y]=DC[k],g=Object.keys(GUARDAT).find(g=>GUARDAT[g]===k),hp=g?S.guards[g]:100;
  h+=`<g transform="translate(${x} ${y})" data-b="${k}" class="hit"><path d="M-84-70H84V38H-84z" fill="transparent"/>${building(k,hp,Math.max(0,Math.min(1,(S.res.p-40)/50)))}<text y="17" class="bn">${DCNAME[k]}</text>${g?`<path d="M-34 23H34v6H-34z" fill="#0002"/><path d="M-34 23h${(hp*.68).toFixed(1)}v6H-34z" fill="${hp<60?'#c4161c':hp<85?'#d98a12':'#2f7d4f'}"/>`:''}${hp<60?`<g transform="translate(0 -4)"><path d="M-15-60H15V-12L0-18-15-12z" fill="#c4161c" stroke="#17120f" stroke-width="1.500"/><g transform="translate(-12 -55) scale(.375)">${trumpG('gold')}</g></g>`+word(46,-52,'FIXED!',15,-14):k==='wh'?word(52,-48,'ME',15,8):''}</g>`}
 h+='</g>';{const n=P('nyc'),c=S.sk.length;h+=`<g class="twr" role="button" aria-label="Trump Tower" transform="translate(${n[0]+(wide?26:20)} ${n[1]+4})" data-b="tower"><path d="M-26-74H26V22H-26z" fill="transparent"/><path d="M-8 0V${-14-c*3}H8V0z" fill="${c>8?'#f0c23a':c>3?'#e6c469':'#f4f1e6'}" stroke="#17120f" stroke-width="1.500"/>${Array.from({length:c+2},(_,i)=>`<path d="M-5 ${-5-i*3}h10" stroke="#17120f" stroke-width=".8"/>`).join('')}<path d="M0 ${-14-c*3}v-8" stroke="#17120f" stroke-width="1.500"/></g>`}h+=cityMarks(S,P);const m=P('maralago'),b=P('border');h+=word(m[0]-78,m[1]+8,'my place',15,-4);if(S.flags.wall)h+=`<path class="ink wall" d="M${b[0]-88} ${b[1]-14}l9 6 7-5 9 8 8-5 9 9 9-5 9 8 9-4 9 9 9-3 9 11 9 1"/>`+word(b[0]-44,b[1]+22,'WALL',17,10);
 return h}
