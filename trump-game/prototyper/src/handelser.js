// Prototyp 3: händelser. Platsen fyller skärmen, valen visar vem som gillar det, och bilden ändras av det man gör
{
const yta=q1('#yta'),W=KORT.REALITY,hog=()=>innerHeight>innerWidth?1:0;
// Bara utseendet står här. Texterna kommer från spelets egen fil, world.js. Ny händelse = en rad till
// b: [plats, natt, vad som finns där], ur platser.js. gillar: [vem, glad eller arg]
const V=[
 {id:'ban',flik:'Flygplatsen',start:{b:['flygplats',0,'vakt']},did:{b:['flygplats',1,'folk'],ord:'',ton:'dark'},own:{b:['ovala',0,'mapp'],ord:'Hm.'},tre:{b:['flygplats',1,''],ord:'Hello?',n:'Close the American airports too',g:'Nobody can say that it isn’t fair',dåligt:'You can’t fly to Florida',txt:'Nothing lands, and nothing leaves. A pilot asks if he can go home. Nobody knows where that is any more.'},
  gillar:{did:[['väljare',1],['domare',0]],own:[['senator',1],['väljare',0]],tre:[['väljare',0],['senator',0]]}},
 {id:'lastnight',flik:'Sverige',start:{b:['arena',1,'']},did:{b:['sverige',1,'tv'],ord:'Vad?',ton:'dark'},own:{b:['sverige',0,'telefon'],ord:'Hej!'},tre:{b:['sverige',0,'brev'],ord:'Hej?',n:'Say that Sweden isn’t a real country',g:'The rally wants to know more',dåligt:'Sweden sends you a map',txt:'The map is very polite. Somebody has put a small flag on it, so that you can find the place.'},
  gillar:{did:[['väljare',1],['sweden',0]],own:[['sweden',1],['väljare',0]],tre:[['väljare',1],['senator',0]]}},
 {id:'syria',flik:'Syrien',start:{b:['lägesrum',1,'']},did:{b:['natthav',1,'']},own:{b:['fn',0,'']},tre:{b:['ovala',1,''],n:'Do nothing',g:'No American is in danger',dåligt:'Nobody has been stopped from doing it again'},gillar:null}];
// Vem det gäller, och om det är flera
const VEM={väljare:['Your voters',1],domare:['The courts',1],senator:['Senators',1],sweden:['Sweden',0]};
const gillar=(E,k)=>!E.gillar?'':`<span class="gi">${E.gillar[k].map(([v,g])=>{const[n,fl]=VEM[v];return `<span class="en"><i class="bk ${g?'g':'a'}"><img src="${PLATS3.porträtt(v,g?'happy':'angry')}" alt=""></i><em>${n}<span class="vb"> ${g?fl?'like it':'likes it':fl?'don’t':'doesn’t'}</span></em></span>`}).join('')}</span>`;
let nu=0,steg='val',gjort=null,upptagen=false;const E=()=>V[nu],D=()=>{const d=W.DEED.find(d=>d.id===E().id);return{...d,tre:{txt:d.skip,...E().tre,b:E().tre.dåligt}}};
// Tre vägar i slumpad ordning och utan etikett. Vad han gjorde står i boken, i menyn
let ordn=[];const blanda=()=>{ordn=['did','own','tre'];for(let i=2;i;i--){const j=Math.floor(Math.random()*(i+1));[ordn[i],ordn[j]]=[ordn[j],ordn[i]]}};
const bild=x=>`<div class="bild"><img src="${PLATS3.bild(x.b)}" alt="" draggable="false"></div>`;
const VAG='<svg class="vagen" viewBox="0 0 390 30" preserveAspectRatio="none" aria-hidden="true"><path class="sk" d="M0 14Q24 2 49 12T98 12 146 12 195 12 244 12 292 12 341 12 390 12V30H0z"/><path class="va" d="M0 20Q24 8 49 18T98 18 146 18 195 18 244 18 292 18 341 18 390 18V30H0z"/></svg>';
function rita(in1){const e=E(),d=D(),s=!!d.sol;gjort=null;steg='val';if(in1)blanda();yta.className='vid '+(s?'sol':'');yta.innerHTML=`<div id="scen">${bild(e.start,s)}</div><div id="rub"><p>${new Date(REAL[d.real].date+'T12:00Z').toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}, week ${d.w}</p><h2 tabindex="-1">${esc(d.n)}</h2></div><div id="ord"></div><section id="ned">${VAG}<div id="inn"></div></section>`;inn(valen());if(in1&&!s){ror(q1('#scen .bild'),[{transform:'scale(1.12) translateX(6%)'},{transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.8,.3,1)'});ror(q1('#rub'),[{transform:'translateX(-80%)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.2,.4,1)'})}}
const inn=h=>{const i=q1('#inn');i.innerHTML=h;q1('#ned').scrollTop=0;if(!D().sol)[...i.children].forEach((c,n)=>ror(c,[{transform:'translateY(18px)',opacity:0},{transform:'none',opacity:1}],{duration:300,delay:n*55,fill:'backwards',easing:'ease-out'}))};
const valen=()=>{const d=D(),e=E();return `<p class="tx">${esc(d.t)}</p>${ordn.map(k=>`<button class="val" data-v="${k}"><b>${esc(d[k].n)}</b>${d.sol?`<span class="rad">${esc(d[k].g)}. ${esc(d[k].b)}.</span>`:gillar(e,k)}</button>`).join('')}`};
// --- Man väljer: bilden sveper bort, en ny kommer in, och världen säger något
async function valj(k){if(upptagen)return;upptagen=true;gjort=k;yta.classList.remove('vid');const e=E(),d=D(),x=e[k],s=!!d.sol,a=d[k],i=ordn.indexOf(k)?-1:1,sc=q1('#scen');
 const ny=document.createElement('div');ny.innerHTML=bild(x,s);const n=ny.firstChild,g=sc.firstChild;sc.append(n);yta.classList.toggle('mork',x.ton==='dark');
 if(s){await ror(n,[{opacity:0},{opacity:1}],{duration:900,fill:'backwards'})}
 else{ljud('stamp');fart(i);ror(g,[{transform:'none'},{transform:`translateX(${i*-100}%)`}],{duration:300,easing:'cubic-bezier(.6,0,.8,.4)',fill:'forwards'});await ror(n,[{transform:`translateX(${i*100}%)`},{transform:'translateX(0)'}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1.06)',fill:'backwards'});ordet(x.ord)}
 g.remove();steg='ut';const r=q1('#rub p');r.textContent=s?'':'You decided';
 inn(`<p class="tx st">${esc(a.txt)}</p><ul class="fx"><li class="g">${ik('ok')}${esc(a.g)}.</li><li class="a">${ik('dn')}${esc(a.b)}.</li></ul><button class="go" data-o="${svar()?'sen':'nasta'}">${svar()?'One week later':'Next event'}</button>`);upptagen=false;q1('#inn .go').focus({preventScroll:true})}
function ordet(t){if(!t)return;const o=q1('#ord');o.textContent=t;ror(o,[{transform:'rotate(-14deg) scale(.2)',opacity:0},{transform:'rotate(-7deg) scale(1.2)',opacity:1,offset:.4},{transform:'rotate(-7deg) scale(1)',opacity:1}],{duration:380,easing:'ease-out'});o.classList.add('syns')}
function fart(r){if(lugnt())return;const f=document.createElement('div');f.className='fart';f.innerHTML=Array.from({length:13},(_,i)=>`<i style="top:${i*7.7+Math.random()*4}%;height:${3+Math.random()*9}px"></i>`).join('');q1('#scen').append(f);ror(f,[{transform:`translateX(${r*110}%)`},{transform:`translateX(${-r*110}%)`}],{duration:520,easing:'linear'}).then(()=>f.remove())}
// --- Det kommer tillbaka: svaret, om man gjorde som han
const svar=()=>{const l=gjort==='did'&&D().did.fx.later;return l?W.ANSWER[l[1]]:null};
function sen(){const a=svar(),x=a.by==='courts'?{b:['domstol',0,'']}:{b:['sverige',0,'brev']};q1('#scen').innerHTML=bild(x,0);yta.classList.remove('mork');q1('#ord').className='';q1('#rub p').textContent='One week later';q1('#rub h2').textContent=a.h;q1('#rub h2').className=a.h.length>22?'lng':'';steg='sen';ljud('door');ror(q1('#scen .bild'),[{transform:'translateY(-14%)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.1,.4,1)'});inn(`<p class="tx">${esc(a.d)}</p><p class="lit">This is because of what you did.</p><button class="go" data-o="nasta">Next event</button>`);q1('#rub h2').focus({preventScroll:true})}
yta.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||upptagen)return;if(b.dataset.v)return valj(b.dataset.v);const o=b.dataset.o;if(o==='sen')sen();else if(o==='nasta')byt((nu+1)%V.length)});
const byt=i=>{if(upptagen)return;nu=i;yta.classList.remove('mork');rita(1);qa('#prov button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i));q1('#rub h2').focus({preventScroll:true})};
let hg=hog();addEventListener('resize',()=>{if(hg!==hog()){hg=hog();if(steg==='val')rita()}});
provrad('händelser',V.map(v=>v.flik),0,byt);rita(1);window.__p={byt,valj}
}
