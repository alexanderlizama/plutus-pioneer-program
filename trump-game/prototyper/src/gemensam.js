// Små hjälpare som alla prototyper delar
const q1=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IKON={buy:'M12 3v18M17 7q-5-4-9 0t4 5 4 5-9 0',scare:'M13 2L5 13h6l-2 9 9-12h-6z',w:'M12 3a9 9 0 110 18 9 9 0 010-18M3 12h18M12 3q-5 9 0 18M12 3q5 9 0 18',up:'M12 20V5M5 12l7-7 7 7',dn:'M12 4v15M5 12l7 7 7-7',turn:'M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5',x:'M5 5l14 14M19 5L5 19',ok:'M4 13l5 5L20 6',next:'M9 5l7 7-7 7',star:'M12 2l3 7 7 .6-5.300 4.700 1.600 7.200L12 17.700 5.700 21.500l1.600-7.200L2 9.600 9 9z'};
const ik=k=>`<svg class="ic i-${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[k]}"/></svg>`;
const lugnt=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('lugn');
const vila=ms=>new Promise(r=>setTimeout(r,lugnt()?Math.min(ms,60):ms)),ror=(e,k,o)=>{if(lugnt())o={...o,duration:1,delay:0};const a=e.animate(k,o);return a.finished.catch(()=>{})};
const ljud=n=>{try{snd.play(n)}catch(e){}};addEventListener('pointerdown',()=>{try{snd.start()}catch(e){}},{capture:true});
const plats=(p,l='day',q='',x={})=>sceneSVG({p,l,nl:1,q,e:0,...x},'scn');
const provrad=(namn,val,nu,f)=>{const e=document.createElement('div');e.id='prov';e.innerHTML=`<b>Prov: ${namn}</b>`+val.map((v,i)=>`<button data-p="${i}" aria-pressed="${i===nu}">${v}</button>`).join('');e.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;e.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));f(+b.dataset.p)};q1('#app').prepend(e)};
q1('#app').innerHTML='<div id="yta"></div>';
