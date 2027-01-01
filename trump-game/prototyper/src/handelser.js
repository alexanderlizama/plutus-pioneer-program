// Prototyp 3: händelser. Platsen fyller skärmen, valen visar vem som gillar det, och bilden ändras av det man gör
{
const yta=q1('#yta'),W=KORT.REALITY,hog=()=>innerHeight>innerWidth?1:0;
// Bara utseendet står här. Texterna kommer från spelets egen fil, world.js. Ny händelse = en rad till
// b: [plats, natt, vad som finns där], ur platser.js. gillar: [vem, glad eller arg]
const V=[
 {id:'ban',flik:'Flygplatsen',start:{b:['flygplats',0,'vakt']},did:{b:['flygplats',1,'folk'],ord:'',ton:'dark'},own:{b:['ovala',0,'mapp'],ord:'Hm.'},skip:{b:['flygplats',0,'kram'],ord:'Dad!'},
  gillar:{did:[['väljare',1],['domare',0]],own:[['senator',1],['väljare',0]]}},
 {id:'lastnight',flik:'Sverige',start:{b:['arena',1,'']},did:{b:['sverige',1,'tv'],ord:'Vad?',ton:'dark'},own:{b:['sverige',0,'telefon'],ord:'Hej!'},skip:{b:['sverige',1,''],ord:'Zzz'},
  gillar:{did:[['väljare',1],['sweden',0]],own:[['sweden',1],['väljare',0]]}},
 {id:'syria',flik:'Syrien',start:{b:['lägesrum',1,'']},did:{b:['natthav',1,'']},own:{b:['fn',0,'']},skip:{b:['ovala',1,'']},gillar:null}];
// Vem det gäller, och om det är flera
const VEM={väljare:['Your voters',1],domare:['The courts',1],senator:['Senators',1],sweden:['Sweden',0]};
const gillar=(E,k)=>!E.gillar?'':`<span class="gi">${E.gillar[k].map(([v,g])=>{const[n,fl]=VEM[v];return `<span class="en"><i class="bk ${g?'g':'a'}"><img src="${PLATS3.porträtt(v,g?'happy':'angry')}" alt=""></i><em>${n}<span class="vb"> ${g?fl?'like it':'likes it':fl?'don’t':'doesn’t'}</span></em></span>`}).join('')}</span>`;
let nu=0,steg='val',gjort=null,upptagen=false;const E=()=>V[nu],D=()=>W.DEED.find(d=>d.id===E().id);
const bild=x=>`<div class="bild"><img src="${PLATS3.bild(x.b)}" alt="" draggable="false"></div>`;
const VAG='<svg class="vagen" viewBox="0 0 390 30" preserveAspectRatio="none" aria-hidden="true"><path class="sk" d="M0 14Q24 2 49 12T98 12 146 12 195 12 244 12 292 12 341 12 390 12V30H0z"/><path class="va" d="M0 20Q24 8 49 18T98 18 146 18 195 18 244 18 292 18 341 18 390 18V30H0z"/></svg>';
function rita(in1){const e=E(),d=D(),s=!!d.sol;gjort=null;steg='val';yta.className='vid '+(s?'sol':'');yta.innerHTML=`<div id="scen">${bild(e.start,s)}</div><div id="rub"><p>${new Date(REAL[d.real].date+'T12:00Z').toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}, week ${d.w}</p><h2 tabindex="-1">${esc(d.n)}</h2></div><div id="ord"></div><section id="ned">${VAG}<div id="inn"></div></section>`;inn(valen());if(in1&&!s){ror(q1('#scen .bild'),[{transform:'scale(1.12) translateX(6%)'},{transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.8,.3,1)'});ror(q1('#rub'),[{transform:'translateX(-80%)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.2,.4,1)'})}}
const inn=h=>{const i=q1('#inn');i.innerHTML=h;q1('#ned').scrollTop=0;if(!D().sol)[...i.children].forEach((c,n)=>ror(c,[{transform:'translateY(18px)',opacity:0},{transform:'none',opacity:1}],{duration:300,delay:n*55,fill:'backwards',easing:'ease-out'}))};
const valen=()=>{const d=D(),e=E();return `<p class="tx">${esc(d.t)}</p>${['did','own'].map(k=>`<button class="val v-${k}" data-v="${k}"><small>${k==='did'?'He did this':'Your own way'}</small><b>${esc(d[k].n)}</b>${d.sol?`<span class="rad">${esc(d[k].g)}. ${esc(d[k].b)}.</span>`:gillar(e,k)}</button>`).join('')}<button class="lat" data-v="skip">${d.sol?'Do nothing':'Let the week pass'}</button>`};
// --- Man väljer: bilden sveper bort, en ny kommer in, och världen säger något
async function valj(k){if(upptagen)return;upptagen=true;gjort=k;yta.classList.remove('vid');const e=E(),d=D(),x=e[k],s=!!d.sol,a=k==='skip'?{txt:d.skip}:d[k],sc=q1('#scen');
 const ny=document.createElement('div');ny.innerHTML=bild(x,s);const n=ny.firstChild,g=sc.firstChild;sc.append(n);yta.classList.toggle('mork',x.ton==='dark');
 if(s){await ror(n,[{opacity:0},{opacity:1}],{duration:900,fill:'backwards'})}
 else{ljud(k==='skip'?'paper':'stamp');fart(k==='own'?-1:1);ror(g,[{transform:'none'},{transform:`translateX(${k==='own'?100:-100}%)`}],{duration:300,easing:'cubic-bezier(.6,0,.8,.4)',fill:'forwards'});await ror(n,[{transform:`translateX(${k==='own'?-100:100}%)`},{transform:'translateX(0)'}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1.06)',fill:'backwards'});ordet(x.ord);if(k==='did')ljud('door')}
 g.remove();steg='ut';const r=q1('#rub p');r.textContent=s?'':k==='did'?'You did what he did':k==='own'?'You did it your own way':'You let it be';
 inn(`<p class="tx st">${esc(a.txt)}</p>${k==='skip'?'':`<ul class="fx"><li class="g">${ik('ok')}${esc(d[k].g)}.</li><li class="a">${ik('dn')}${esc(d[k].b)}.</li></ul>`}<button class="go" data-o="facit">What did he do?</button>`);upptagen=false;q1('#inn .go').focus({preventScroll:true})}
function ordet(t){if(!t)return;const o=q1('#ord');o.textContent=t;ror(o,[{transform:'rotate(-14deg) scale(.2)',opacity:0},{transform:'rotate(-7deg) scale(1.2)',opacity:1,offset:.4},{transform:'rotate(-7deg) scale(1)',opacity:1}],{duration:380,easing:'ease-out'});o.classList.add('syns')}
function fart(r){if(lugnt())return;const f=document.createElement('div');f.className='fart';f.innerHTML=Array.from({length:13},(_,i)=>`<i style="top:${i*7.7+Math.random()*4}%;height:${3+Math.random()*9}px"></i>`).join('');q1('#scen').append(f);ror(f,[{transform:`translateX(${r*110}%)`},{transform:`translateX(${-r*110}%)`}],{duration:520,easing:'linear'}).then(()=>f.remove())}
// --- Facit: urklippet ur tidningen
const datum=s=>new Date(s+'T12:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
function facit(){const d=D(),r=REAL[d.real],s=!!d.sol;steg='facit';inn(`<article class="klipp"><small>${datum(r.date)}</small><h3>${esc(d.real)}</h3><p>${esc(d.f)}</p><a href="${esc(r.url)}" target="_blank" rel="noopener">Read it at ${esc(r.pub)}</a>${s||gjort==='skip'?'':`<span class="stm ${gjort}">${gjort==='did'?'Same!':'Not you'}</span>`}</article>${s?'':`<p class="lit">${gjort==='did'?'You did the same thing. The world goes on like it did.':'You did something else. From here the world is a little different from the real one.'}</p>`}<button class="go" data-o="${svar()?'sen':'nasta'}">${svar()?'One week later':'Next event'}</button>`);
 if(!s){ljud('paper');ror(q1('.klipp'),[{transform:'translateY(120%) rotate(9deg)'},{transform:'translateY(0) rotate(-1.2deg)'}],{duration:420,easing:'cubic-bezier(.2,1.2,.4,1)'});const t=q1('.stm');if(t)ror(t,[{transform:'rotate(-24deg) scale(3)',opacity:0},{transform:'rotate(-9deg) scale(1)',opacity:1}],{duration:240,delay:430,fill:'backwards',easing:'ease-in'}).then(()=>ljud('stamp'))}q1('#inn .go').focus({preventScroll:true})}
// --- Det kommer tillbaka: svaret, om man gjorde som han
const svar=()=>{const l=gjort==='did'&&D().did.fx.later;return l?W.ANSWER[l[1]]:null};
function sen(){const a=svar(),x=a.by==='courts'?{b:['domstol',0,'']}:{b:['sverige',0,'brev']};q1('#scen').innerHTML=bild(x,0);yta.classList.remove('mork');q1('#ord').className='';q1('#rub p').textContent='One week later';q1('#rub h2').textContent=a.h;q1('#rub h2').className=a.h.length>22?'lng':'';steg='sen';ljud('door');ror(q1('#scen .bild'),[{transform:'translateY(-14%)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.1,.4,1)'});inn(`<p class="tx">${esc(a.d)}</p><p class="lit">This is because of what you did.${a.real?' It really happened, too.':''}</p><button class="go" data-o="nasta">Next event</button>`);q1('#rub h2').focus({preventScroll:true})}
yta.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||upptagen)return;if(b.dataset.v)return valj(b.dataset.v);const o=b.dataset.o;if(o==='facit')facit();else if(o==='sen')sen();else if(o==='nasta')byt((nu+1)%V.length)});
const byt=i=>{if(upptagen)return;nu=i;yta.classList.remove('mork');rita(1);qa('#prov button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i));q1('#rub h2').focus({preventScroll:true})};
let hg=hog();addEventListener('resize',()=>{if(hg!==hog()){hg=hog();if(steg==='val')rita()}});
provrad('händelser',V.map(v=>v.flik),0,byt);rita(1);window.__p={byt,valj}
}
