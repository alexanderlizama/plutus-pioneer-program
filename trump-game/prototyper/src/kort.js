// Prototyp 1: två kort man kan hålla i. Reglerna är spelets egna (KORT), bara bordet är nytt
{
const K=KORT,L=K.LAND,C=K.CARD,ORD=['ships','offer'],MAL=['greenland','mexico','panama'],nm=k=>COUNTRIES[k].n,sist=k=>({greenland:'Løkke',mexico:'Peña Nieto',panama:'Varela'}[k]);
K.setNames(Object.fromEntries(Object.keys(L).map(k=>[k,[nm(k),sist(k)||COUNTRIES[k].L]])));
// Allt som är eget för ett kort. Lägg till en rad här för att prova ett nytt
const UT={ships:{t:'scare',p:['sea','day'],who:'mattis',hm:'',ord:['GULP!','Oh no.','Gray!'],nej:'HA!',bak:['Frightens a country','Or stops something from abroad'],risk:'One more joins the alliance.',ty:'Mattis brings it'},
 offer:{t:'buy',p:['oval','day'],who:'priebus',hm:'happy',ord:['How much?','Hmm!','Go on…'],nej:'NO.',bak:['Buys a country','Or stops something from abroad'],risk:'Costs $2B a week to keep.',ty:'Priebus brings it'}};
// Färgfältets överkant visar sorten: taggar skrämmer, en sedelkant köper
const KANT={scare:'M0 26L14 8 26 24 42 4 56 22 72 6 86 25 104 3 118 22 134 7 150 25 166 5 182 22 200 6V150H0z',buy:'M0 18'+Array.from({length:10},(_,i)=>`a10 10 0 0 0 20 0`).join('')+'V150H0z'};
let S,v=1,vald=null,djarv=false,upptagen=false,lage=0,slut=false;
const hum=()=>{for(const k of MAL){const z=Math.random();S.land[k].mood=S.land[k].mad&&z<.5?'angry':z<.3?'scared':z<.55?'angry':'calm'}};
function nytt(){S=K.newGame(Math.floor(Math.random()*1e9));S.week=3;S.m=30;S.great=12;S.moves=[];S.news=null;S.boss=null;S.deck=[];S.disc=[];S.pick=S.lift=null;S.hand=ORD.map(k=>({i:S.nid++,k,up:0}));v=1;vald=null;slut=false;for(const k of MAL)S.land[k].tk=0;hum()}
const kort=k=>S.hand.find(c=>c.k===k),sort=k=>K.modes({k})[0],styrka=(k,l)=>K.power(S,kort(k),sort(k),l);
const kan=(k,l)=>!S.land[l].own&&K.canLand(S,kort(k),l);
// --- Kortet
function kortHTML(k){const c=kort(k),u=UT[k],w=K.why(S,c),n=styrka(k),b=K.bonus(S,c,sort(k)).map(x=>x[1]),pris=K.price(S,c);
 return `<button class="kort t-${u.t} ${vald===k?'vald':''} ${b.length?'glod':''} ${c.up?'upp':''} ${w?'fatt':''}" data-k="${k}" aria-pressed="${vald===k}" aria-label="${esc(C[k].n)}. Costs ${pris} billion. ${u.bak[0]}: ${n}.${b.length?' Stronger right now.':''}${w?' '+w:''}"><span class="vand"><span class="fram"><span class="bild">${plats(...u.p)}<i class="ljus"></i></span><span class="bar">${figure(u.who,u.hm,172,'',190)}</span><svg class="falt" viewBox="0 0 200 150" preserveAspectRatio="none" aria-hidden="true"><path d="${KANT[u.t]}"/></svg><span class="txt"><b>${esc(C[k].n)}</b><span class="kraft">${ik(u.t)}<em>${n}</em>${b.length?`<small>+${K.sum(K.bonus(S,c,sort(k)))}</small>`:''}</span></span><span class="pris">$${pris}</span>${c.up?'<span class="stj">+</span>':''}</span>
 <span class="bak"><b>${esc(C[k].n)}</b><span>${ik(u.t)}${u.bak[0]}: ${n}</span><span>${ik('w')}${u.bak[1]}: ${K.val(c,'w')}</span><span class="risk">${u.risk}</span><small>${u.ty}</small></span></span></button>`}
// --- Ledarna
const prickar=(l,k)=>{const x=S.land[l],h=sort(k),n=K.need(S,l,h);if(!x.seen[h])return'<span class="pr q">?</span>';const v=styrka(k,l)*(djarv?2:1);return `<span class="pr" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i class="${i<x.pr[h]?'pa':i<x.pr[h]+v?'snart':''}"></i>`).join('')}</span>`};
function status(l){const x=S.land[l];if(x.own)return'<small>Yours</small>';if(!vald){const h=['buy','scare'].filter(h=>x.pr[h]).sort((a,b)=>x.pr[b]-x.pr[a])[0];return h?`<small>${x.pr[h]} of ${K.need(S,l,h)}</small>`:''}const h=sort(vald);if(x.seen[h]&&!L[l][h])return`<small class="nej">${h==='buy'?'Never for sale':'Never afraid'}</small>`;if(!kan(vald,l))return'<small class="nej">Once a week</small>';return prickar(l,vald)}
const MOD={calm:'',angry:'angry',scared:'scared'};
function ledare(l){const x=S.land[l];return `<button class="led ${x.own?'mitt':''} ${vald&&!K.why(S,kort(vald))&&kan(vald,l)?'mal':vald?'dov':''}" data-l="${l}" aria-label="${nm(l)}, ${x.own?'yours':K.MOODS[x.mood]}"><span class="sol1"></span><span class="gub">${figure(l,x.own?'still':MOD[x.mood],300,'',224)}</span><span class="skylt"><b>${nm(l)}</b>${status(l)}</span>${x.own?'<span class="min">MINE</span>':''}</button>`}
// --- Bordet
const SKY=`<svg class="sky" viewBox="0 0 390 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path fill="#38a9ec" d="M0 0h390v420H0z"/><path fill="#5cc0f2" d="M0 90h390v330H0z"/><path fill="#8bdcf5" d="M0 180h390v240H0z"/><path fill="#b9eef4" d="M0 250h390v170H0z"/><circle cx="318" cy="74" r="62" fill="#fff" opacity=".18"/><circle cx="318" cy="74" r="44" fill="#fff" opacity=".22"/><circle cx="318" cy="74" r="28" fill="#fff6cf"/><g class="cld" fill="#fff"><path d="M28 92q2-20 22-18 8-18 28-8 20-8 24 10 18 0 16 16z"/><path d="M210 44q2-14 16-12 6-12 20-6 14-4 16 8 12 0 10 10z" opacity=".85"/></g><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path class="wnd" pathLength="100" d="M-10 140q80-30 150-4t150-24"/><path class="wnd" style="animation-delay:-3s" pathLength="100" d="M120 210q70-22 140 0t150-14"/></g></svg>`;
function rita(given){const e=q1('#yta');e.className=vald?'har':'';e.innerHTML=`<div id="bord">${SKY}<div id="led">${MAL.map(ledare).join('')}</div><svg class="hav" viewBox="0 0 390 70" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M0 20Q24 6 49 18T98 18 146 18 195 18 244 18 292 18 341 18 390 18V70H0z"/><path fill="#1f9fc9" d="M0 26Q24 12 49 24T98 24 146 24 195 24 244 24 292 24 341 24 390 24V70H0z"/></svg></div>
 <div id="topp"><span class="peng"><i>$</i><b>${Math.round(S.m)}</b></span><button id="nasta">Next week ${ik('next')}</button></div>
 <div id="sag" role="status"></div><div id="djarv" ${vald&&K.canDare(S)&&!K.why(S,kort(vald))?'':'hidden'}><button aria-pressed="${djarv}"><b>Double down</b><span>${djarv?'Twice as much, or it goes wrong.':'Or hold the card over somebody.'}</span></button></div>
 <div id="hand">${ORD.map(kortHTML).join('')}</div>`;sag(senast);if(given)qa('.kort').forEach((c,i)=>ror(c,[{translate:'0 130%',rotate:'14deg'},{translate:'0 0',rotate:'0deg'}],{duration:420,delay:given===1?i*90:0,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'}))}
let senast='';function sag(t){senast=t;const e=q1('#sag');if(e)e.innerHTML=t}
const tips=()=>sag(slut?'':`<b>Week ${v}.</b> Drag a card to one of them. Or tap the card, and then a face.`);
// --- Att dra
let D=null;const yta=q1('#yta');
const mitt=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
yta.addEventListener('pointerdown',e=>{const b=e.target.closest('.kort');if(!b||upptagen||e.button)return;D={b,k:b.dataset.k,x:e.clientX,y:e.clientY,lx:e.clientX,vx:0,id:e.pointerId,over:null}});
addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.drag){if(Math.hypot(dx,dy)<9)return;if(K.why(S,kort(D.k)))return fattig(D.b,D.k),D=null;D.drag=1;djarv=false;vald=D.k;yta.classList.add('har');qa('.led').forEach(x=>{const l=x.dataset.l,ok=kan(D.k,l);x.classList.toggle('mal',ok);x.classList.toggle('dov',!ok);x.querySelector('.skylt').innerHTML=`<b>${nm(l)}</b>${status(l)}`});D.b.classList.add('hall');q1('#djarv').hidden=true;ljud('paper')}
 D.vx=D.vx*.7+(e.clientX-D.lx)*.3;D.lx=e.clientX;D.b.style.transform=`translate(${dx}px,${dy}px) rotate(${Math.max(-16,Math.min(16,D.vx*1.6))}deg) scale(.86)`;
 const t=qa('.led').find(x=>{const r=x.getBoundingClientRect(),g=x.querySelector('.gub').getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>g.top-24&&e.clientY<r.bottom+46});const l=t&&t.classList.contains('mal')?t:null;if(l!==D.over){if(D.over)D.over.classList.remove('over','dubbel');clearTimeout(D.tid);D.dbl=0;D.b.classList.remove('dubbel');D.over=l;if(l){l.classList.add('over');ljud('tap');if(K.canDare(S))D.tid=setTimeout(()=>{if(!D||D.over!==l)return;D.dbl=1;l.classList.add('dubbel');D.b.classList.add('dubbel');ljud('stamp');navigator.vibrate&&navigator.vibrate(30);sag(`<b>Double down.</b> Twice as much, or ${sist(l.dataset.l)} joins the alliance.`)},950)}else tips()}});
const slapp=e=>{if(!D||e.pointerId!==D.id)return;const d=D;D=null;clearTimeout(d.tid);if(!d.drag)return;d.drag=0;klickat=performance.now();if(d.over&&e.type==='pointerup')return spela(d.k,d.over.dataset.l,d.dbl,d.b);d.b.classList.remove('hall','dubbel');d.b.style.transition='transform .34s cubic-bezier(.2,1.5,.4,1)';d.b.style.transform='';vald=null;setTimeout(()=>{if(!upptagen&&!D)rita()},lugnt()?1:340)};
addEventListener('pointerup',slapp);addEventListener('pointercancel',slapp);let klickat=-999;
const fattig=(b,k)=>{ror(b,[{translate:'0'},{translate:'-7px'},{translate:'7px'},{translate:'-4px'},{translate:'0'}],{duration:260});sag(`<b>${K.why(S,kort(k))}</b> You get $10B next week.`)};
// --- Att spela: kortet flyger, det smäller, ledaren svarar
async function spela(k,l,dubbel,b){if(upptagen)return;upptagen=true;const c=kort(k),u=UT[k],h=sort(k),mal=q1(`.led[data-l=${l}]`),fore=S.land[l].pr[h];b=b||q1(`.kort[data-k=${k}]`);
 const o=K.play(S,c.i,{land:l,dare:dubbel?1:0});if(!o){upptagen=false;vald=null;return rita()}
 S.hand=ORD.map(n=>[...S.hand,...S.disc].find(x=>x.k===n));S.disc=[];S.pick=null;
 const gub=mal.querySelector('.gub'),[tx,ty]=mitt(gub),[bx,by]=mitt(b),m0=b.style.transform||'translate(0px,0px)';
 q1('#djarv').hidden=true;b.classList.add('flyger');const M=/translate\(([-\d.]+)px, ?([-\d.]+)px\)/.exec(m0)||[0,0,0];
 if(dubbel){sag(`<b>${sist(l)} looks at you.</b>`);mal.classList.add('spand');b.style.opacity=.0;await vila(1100);b.style.opacity='';mal.classList.remove('spand')}
 await ror(b,[{transform:m0},{transform:`translate(${+M[1]+tx-bx}px,${+M[2]+ty-by}px) rotate(${h==='scare'?-14:10}deg) scale(.3)`}],{duration:230,easing:'cubic-bezier(.6,0,.9,.5)',fill:'forwards'});b.style.visibility='hidden';
 const fel=o.no||o.flop;small(mal,h,fel,fel?u.nej:u.ord[v%3]);ljud(fel?'door':o.take?'brass':'stamp');q1('.peng b').textContent=Math.round(S.m);ror(q1('.peng'),[{scale:'1.18'},{scale:'1'}],{duration:260});skaka(o.take||dubbel?9:fel?5:6);if(navigator.vibrate)navigator.vibrate(fel?[20,40,20]:35);
 gub.innerHTML=figure(l,fel?'angry':h==='scare'?'scared':'happy',300,'',224);ror(gub,[{transform:'scale(1.16,.84)'},{transform:'scale(.95,1.07)'},{transform:'none'}],{duration:330,easing:'ease-out'});
 mal.classList.remove('over','dubbel','mal');S.land[l].mood=fel?'angry':h==='scare'?'scared':'calm';
 const sk=mal.querySelector('.skylt');if(!fel&&!o.take){const n=K.need(S,l,h);sk.innerHTML=`<b>${nm(l)}</b><span class="pr">${Array.from({length:n},(_,i)=>`<i class="${i<fore?'pa':''}"></i>`).join('')}</span>`;const P=sk.querySelectorAll('.pr i');for(let i=fore;i<S.land[l].pr[h];i++){await vila(130);if(P[i]){P[i].className='pa';ror(P[i],[{scale:'2.2'},{scale:'1'}],{duration:200});ljud('tap')}}}
 const X=[];if(o.left>0)X.push(`${o.left} more and it is yours.`);if(o.why&&o.why.length)X.push(o.why[0]+'.');if(o.join)X.push(`${nm(o.join)} joins the alliance against you.`);
 sag(`${esc(o.txt)}${X.length?` <em>${esc(X.join(' '))}</em>`:''}`);
 if(o.take){S.land[l].mood='calm';mal.classList.add('mitt','tar');mal.insertAdjacentHTML('beforeend','<span class="min">MINE</span>');sk.innerHTML=`<b>${nm(l)}</b><small>Yours</small>`}
 await vila(o.take?900:420);vald=null;upptagen=false;
 if(S.lift){lyft=S.lift.slice();rita(2);return lyftval()}
 if(MAL.every(x=>S.land[x].own)){slut=true;rita();return klart()}rita(2);q1(`.kort[data-k=${k}]`).focus({preventScroll:true})}
// --- En våning till i tornet: ett av korten blir starkare
let lyft=null;function lyftval(){sag('<b>Your tower gets a new floor.</b> Tap the card that should get stronger.');yta.classList.add('lyft')}
function klart(){sag(`<b>All three, in ${v} week${v>1?'s':''}.</b> ${v<5?'They had just started to believe that you were joking.':'It took a while. You say that it was the plan.'}`);q1('#nasta').innerHTML='Play again';ljud('brass')}
// --- Smällen
function small(t,h,fel,ord){const r=t.querySelector('.gub').getBoundingClientRect(),y=yta.getBoundingClientRect(),e=document.createElement('div');e.className='small '+(fel?'s-fel':'s-'+h);e.style.left=r.left-y.left+r.width/2+'px';e.style.top=r.top-y.top+r.height*.3+'px';
 e.innerHTML=`<svg viewBox="-150 -150 300 300" aria-hidden="true">${Array.from({length:18},(_,i)=>{const a=i*20+(i%3)*5,l=92+(i*37%52);return `<path transform="rotate(${a})" d="M-4.500 -${l}L0 -46 4.500 -${l}z"/>`}).join('')}${h==='scare'&&!fel?'<path class="blx" d="M22-150L-26-30 2-34-16 64 40-58 10-54 52-150z"/>':''}</svg><b>${esc(ord)}</b>`;yta.append(e);
 ror(e.firstChild,[{transform:'scale(.3)',opacity:1},{transform:'scale(1)',opacity:1,offset:.45},{transform:'scale(1.25)',opacity:0}],{duration:420,easing:'ease-out',fill:'forwards'});ror(e.lastChild,[{transform:'translate(-50%,0) rotate(-16deg) scale(.2)'},{transform:'translate(-50%,-10px) rotate(-7deg) scale(1.18)',offset:.3},{transform:'translate(-50%,-10px) rotate(-7deg) scale(1)',offset:.45},{transform:'translate(-50%,-14px) rotate(-7deg) scale(1)',opacity:1,offset:.85},{transform:'translate(-50%,-26px) rotate(-7deg) scale(1)',opacity:0}],{duration:1150,fill:'forwards'}).then(()=>e.remove());
 if(h==='buy'&&!fel&&!lugnt())for(let i=0;i<14;i++){const s=document.createElement('i');s.className='sedel';e.append(s);const a=-Math.PI*(.1+.8*Math.random()),d=60+Math.random()*90;ror(s,[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${Math.random()*300}deg)`,offset:.4,easing:'ease-in'},{transform:`translate(${Math.cos(a)*d*1.3}px,${160+Math.random()*60}px) rotate(${Math.random()*700}deg)`,opacity:0}],{duration:900+Math.random()*300,easing:'ease-out',fill:'forwards'})}}
const skaka=n=>{if(!lugnt())ror(q1('#bord'),[1,-.8,.6,-.4,.2,0].map((f,i)=>({transform:`translate(${f*n}px,${(i%2?-1:1)*f*n*.5}px)`})),{duration:300})};
yta.addEventListener('click',e=>{if(upptagen||performance.now()-klickat<60)return;const b=e.target.closest('button');if(!b){if(vald){vald=null;djarv=false;rita()}return}
 if(b.id==='nasta'){if(slut){nytt();rita(1);return tips()}if(S.lift)return;v++;S.week++;S.m+=10;S.did={};S.n=0;djarv=false;vald=null;hum();ljud('paper');rita(1);return tips()}
 if(b.closest('#djarv')){djarv=!djarv;rita();return}
 if(b.dataset.k){const k=b.dataset.k;if(S.lift){K.doLift(S,kort(k).i);yta.classList.remove('lyft');ljud('brass');rita();const e=q1(`.kort[data-k=${k}]`);ror(e,[{scale:'1'},{scale:'1.14'},{scale:'1'}],{duration:480});sag(`<b>${esc(C[k].n)} is stronger now.</b> And it costs a little less.`);if(MAL.every(x=>S.land[x].own)){slut=true;klart()}return}
  if(vald===k){b.classList.toggle('vant');ljud('paper');return}vald=k;djarv=false;ljud('paper');rita();const w=K.why(S,kort(k));sag(w?`<b>${w}</b> You get $10B next week.`:`<b>Who?</b> Tap the card once more to turn it over.`);q1(`.kort[data-k=${k}]`).focus({preventScroll:true});return}
 if(b.dataset.l){const l=b.dataset.l;if(S.land[l].own)return sag(`<b>${nm(l)} is yours.</b> ${esc(L[l].got[S.land[l].own])}`);if(vald&&kan(vald,l)&&!K.why(S,kort(vald)))return spela(vald,l,djarv);return sag(`<b>${sist(l)} ${K.MOODS[S.land[l].mood]}.</b> ${esc(L[l].tip)}`)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&vald&&!upptagen){vald=null;rita();tips()}});
provrad('kort',['Vanligt','Starkare','Våning','Fattig'],0,i=>{if(upptagen)return;lage=i;nytt();if(i===1)S.did={by:[['mattis','x'],['priebus','x']]};if(i===2)S.hand.forEach(c=>c.up=1);if(i===3)S.m=2;rita(1);tips()});
window.__p={get s(){return S},rita,spela};nytt();rita(1);tips()
}
