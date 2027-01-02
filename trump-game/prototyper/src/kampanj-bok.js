// Boken i kampanjen: allt man har mött, med vad han gjorde på riktigt och länken till källan. Samma gränssnitt som bok.js
const BOK=(()=>{const N='tgp-bok2',läs=()=>{try{return JSON.parse(localStorage.getItem(N))||{}}catch(e){return{}}};let B=läs(),nya=0,år=0;
const ALLT=()=>Object.values(KAMP.data().h),datum=d=>new Date(d+'T12:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}),källor=e=>[].concat(e.källa||REAL[e.real]||[]),punkt=s=>s.replace(/[.”]*$/,'')+'.';
const lägg=(id,i=-1)=>{nya+=B[id]===undefined?1:0;B[id]=i;try{localStorage.setItem(N,JSON.stringify(B))}catch(e){}};
const länkar=e=>källor(e).map(q=>`<a href="${esc(q.url)}" target="_blank" rel="noopener">Read it at ${esc(q.pub)}</a>`).join('');
const rad=e=>{const i=B[e.id];return `<details class="bokr"><summary><b>${esc(e.h)}</b><small>${datum(e.d)}</small></summary>${i>=0&&e.val[i]?`<p><i>You</i> ${esc(punkt(e.val[i].t))}</p>`:''}<p><i>He</i> ${esc(e.f)}</p>${länkar(e)}</details>`};
const sida=()=>{const A=ALLT(),L=A.filter(e=>B[e.id]!==undefined).sort((a,b)=>a.d<b.d?-1:1),Y=[...new Set(L.map(e=>e.d.slice(0,4)))];return `<h2>The book</h2><p class="lit">${L.length?`This is what he really did. You have met ${L.length} of ${A.length}.`:'This is where you can read what he really did. It is empty now. Play a month, and come back.'}</p>${Y.map(y=>`<h3>${y}</h3>${L.filter(e=>e.d.startsWith(y)).map(rad).join('')}`).join('')}`};
return{lägg,sida,länkar,get nya(){return nya},läst(){nya=0},get antal(){return Object.keys(B).length},har:id=>B[id]!==undefined}})();
