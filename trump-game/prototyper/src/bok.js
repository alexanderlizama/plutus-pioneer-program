// Boken: allt man har mött, med vad han gjorde på riktigt och länken till källan. Den ligger i menyn och avbryter aldrig spelet
// Den sparas mellan spelen. Går det inte att spara (privat läge) finns den kvar tills sidan stängs
const BOK=(()=>{const N='tgp-bok',läs=()=>{try{return JSON.parse(localStorage.getItem(N))||{}}catch(e){return{}}};let B=läs(),nya=0;
const ALLT=()=>[...HEMMA,...LAND,...TYST],datum=d=>new Date(d+'T12:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}),källor=e=>[].concat(e.källa||REAL[e.real]),punkt=s=>s.replace(/[.”]*$/,'')+'.';
// i: valet man gjorde, -1 för de tysta korten
const lägg=(id,i=-1)=>{nya+=B[id]===undefined?1:0;B[id]=i;try{localStorage.setItem(N,JSON.stringify(B))}catch(e){}};
const rad=(e,öppen)=>{const i=B[e.id],tyst=!e.v;return `<details class="bokr" ${öppen?'open':''}><summary><b>${esc(e.h)}</b><small>${datum(e.d)}</small></summary>${tyst?`<p>${esc(e.p)}</p><p>${esc(e.han)}</p>`:`${i>=0?`<p><i>You</i> ${esc(punkt(e.v[i].t))}</p>`:''}<p><i>He</i> ${esc(e.f)}${e.slut?' '+esc(e.slut):''}</p>`}${källor(e).map(q=>`<a href="${esc(q.url)}" target="_blank" rel="noopener">Read it at ${esc(q.pub)}</a>`).join('')}</details>`};
// ex: exempel att visa i menyprovet när boken är tom
const sida=ex=>{const B0=B;if(ex&&!Object.keys(B).length)B=ex;const ut=sidan();B=B0;return ut};
const sidan=()=>{const A=ALLT(),L=A.filter(e=>B[e.id]!==undefined).sort((a,b)=>a.d<b.d?-1:1);return `<h2>The book</h2><p class="lit">${L.length?`This is what he really did. You have met ${L.length} of ${A.length}.`:'This is where you can read what he really did. It is empty now. Play a week, and come back.'}</p>${L.map(e=>rad(e,L.length===1)).join('')}`};
return{lägg,sida,get nya(){return nya},läst(){nya=0},get antal(){return Object.keys(B).length},har:id=>B[id]!==undefined}})();
