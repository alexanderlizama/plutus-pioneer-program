// Det hela spelet: menyn, matcherna och det som sparas. Menyn visas direkt. Spelet bakom byggs medan man läser
{
const N='tgp-spel',N2='tgp-arv',N3='tgp-lugn',läs=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},skriv=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
// Går det inte att spara (privat läge) finns spelet kvar så länge sidan är öppen
let nu=läs(N),arv=läs(N2)||{},klar=0;if(nu&&(nu.v!==1||!nu.s))nu=null;
if(läs(N3))document.body.classList.add('lugn');
// Båda världarna ritas på samma duk. Spelet tar den när det byggs, så menyn får tillbaka den direkt
const bygg=()=>{if(!klar){klar=1;laddaMatch();MENY.åter()}};
const TAL=['No countries','One country','Two countries','Three countries','Four countries','Five countries','Six countries','Seven countries','Eight countries','Nine countries'];
function hem(){const s=nu&&nu.s,n=s?Object.values(s.land).filter(x=>x.own).length:0,slut=nu&&nu.steg==='slut',d=s&&(slut?'It is over. See how it went':s.week>=12?'The last week':`Week ${s.week} of 12`);
 const i=s?(n>=4||s.nivå>=5||Object.keys(s.seger||{}).length?2:1):arv.vann?3:0;if(klar)SPELET.W3.S.stopp();q1('#yta').inert=true;q1('#yta').style.visibility='hidden';
 MENY.visa(i,{spar:s?{d:d+(s.real?'. The Real One':''),w:slut?'It is over':s.week>=12?'The last week':`Week ${s.week}`,n:n?TAL[n]||n+' countries':''}:null,arv:arv.namn||'',bäst:arv.real?`Your best is ${arv.real[0]} of ${arv.real[1]}.`:''})}
const öppna=f=>{bygg();MENY.stäng();q1('#yta').inert=false;q1('#yta').style.visibility='';SPELET.W3.S.hit();SPELET.W3.S.start();f()};
window.SPEL={på:true,hem,rör(){skriv(N3,document.body.classList.contains('lugn')?1:null)},
 // Samma text hela vägen: det som läses tillbaka är precis det som skulle ha legat i webbläsaren
 skriv(o){nu=JSON.parse(JSON.stringify(o));skriv(N,nu)},
 nytt(real){nu=null;skriv(N,null);öppna(()=>SPELET.ny({arv:arv.kort||undefined,real}))},
 fort(){const o=JSON.parse(JSON.stringify(nu));öppna(()=>{try{SPELET.läs(o)}catch(e){console.error(e);SPEL.nytt(false)}})},
 slut(r){const b=arv.real;arv={kort:r.kort,namn:r.namn||'',vann:r.seger.length>0||r.störst,real:r.real&&(!b||r.real[0]/Math.max(1,r.real[1])>b[0]/Math.max(1,b[1]))?r.real:b||null};skriv(N2,arv);nu=null;skriv(N,null);hem()}};
document.addEventListener('visibilitychange',()=>{try{snd.sleep(document.hidden)}catch(e){}});
hem();setTimeout(bygg,1400);window.__s={get nu(){return nu},get arv(){return arv},bygg,/* för kontrollen: som om man kom hit första gången */noll(){nu=null;arv={};for(const k of[N,N2,N3])skriv(k,null);document.body.classList.remove('lugn');hem()}}
}
