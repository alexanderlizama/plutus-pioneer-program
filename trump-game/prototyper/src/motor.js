// Matchens regler i kampanjen. En match är ett vanligt objekt (g) utan länkar, så den går att spara när som helst.
// Korten och deras två uppgraderingar lånas från match-regler.js. Reglerna för drag, troféer och delar står i KONTRAKT.md
(function(ut){
const K=typeof module!=='undefined'&&module.exports?require('./match-regler.js'):ut.MATCH,{KORT,kort,bas,typ,är,PLATS}=K;
const MAX=45,HAND=5,EN=3,SENT=6,T={sentNo:12,sentPat:4,hårt:.06,ORDNING:6,STABIL:12,LAGOM:20,TYST:8,KRAM:8,SENAT:10,SENATNO:8,JAJA:6,SPEGEL:2,KLOCKA:4,ARG:3,GLAD:2,SÅRAD:2,ONT:10,IGNORE:8,paus:6};
const rnd=g=>{g.r=(g.r+0x6D2B79F5)|0;let t=Math.imul(g.r^g.r>>>15,1|g.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const blanda=(g,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(g)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LEKNAMN={deal:'The Deal',threat:'The War',show:'The Press'},tak=g=>g.tak||MAX;
const M=g=>g.delar[g.del],G=(g,k)=>g.ger[k]||0,P=g=>g.pl?PLATS[g.pl]:{},regel=(g,k)=>M(g).rule===k,skräp=c=>KORT[bas(c.id)].s==='junk';
// o: {id, typ:'land|hem|rival|strid', delar:[{n,vem,en,hon,no,rule,r,rt,m,vänd}], sort, lek:[id], pat, ger:{}, med:[id], pl, mod, r, känslor, extra:{en,kort,int,no,temper,skin,fear}}
function start(o){const e=o.extra||{},g={id:o.id,typ:o.typ,sort:o.sort,delar:o.delar,del:0,no:0,noMax:0,pat:o.pat,tak:o.tak||MAX,skydd:0,temper:0,int:0,fear:e.fear||0,skin:0,en:0,round:0,dr:0,hand:[],drag:[],disc:[],lagda:[],borta:[],bord:[],med:null,reserv:[],spelat:[],arkiv:[],sist:null,träff:0,kortat:0,tagit:0,rört:0,iRad:0,dbl:0,dblDrag:0,färre:0,m:0,nr:0,slut:0,hum:'',fast:0,känslor:o.känslor?1:0,gratis:0,läckt:null,spar:null,hj:null,laddar:null,vänt:0,erbjud:null,stopp:0,räknat:0,skydd1:0,ger:o.ger||{},pl:o.pl||null,mod:o.mod||1,r:o.r|0||1,låst:o.låst||[],logg:{}};
 g.drag=blanda(g,o.lek.map((id,i)=>({id,u:'k'+i})));const med=(o.med||[]).map((id,i)=>({c:{id,u:'r'+i,råd:1},hp:KORT[id].hp,max:KORT[id].hp}));g.med=med.shift()||null;g.reserv=med;g.extra=e;ställ(g);g.temper+=e.temper||0;g.int=(e.int||0)+G(g,'int1');g.gratis=G(g,'första');if(P(g).hum){g.hum=P(g).hum;g.fast=g.känslor=1}runda(g);if(G(g,'lugn'))g.temper=0;g.skin+=(e.skin||0)+G(g,'skin1');return g}
// En del av matchen ställs upp: sitt eget Nej, sina egna drag
function ställ(g){const m=M(g),p=P(g);let no=m.no+(g.del?0:(g.extra.no||0))+G(g,'no')+(g.typ==='land'?G(g,'noland'):g.typ==='hem'||g.typ==='strid'?G(g,'nohem'):0)+G(g,g.id)+(p.no||0);g.no=g.noMax=Math.max(15,Math.round(no));g.skydd=p.g||0;g.temper=(m.arg||0)+(m.rule==='tronen'?3:0);g.fear=g.del?0:g.fear;g.int=g.del?Math.floor(g.int/2):0;g.nr=m.från||0;g.vänt=0;g.hj=g.laddar=null;g.arkiv=[];g.dr=0;g.halva=Math.floor(g.no/2)}
const alla=g=>[...g.hand,...g.drag,...g.disc,...g.lagda,...g.borta],skräpAntal=g=>alla(g).filter(skräp).length;
// Ett av två kort att låna när motståndaren byter läge: ett ur leken man har, ett ur en annan
function låna(g){const har=new Set([...alla(g),...g.bord,...(g.med?[g.med.c]:[])].map(c=>bas(c.id))),f=egen=>Object.keys(KORT).filter(x=>{const q=KORT[x];return q.r&&(egen?q.s===g.sort||q.s==='all':q.s!==g.sort&&q.s!=='all')&&!q.vem&&!har.has(x)&&!g.låst.includes(typ(q))});g.erbjud=[blanda(g,f(1))[0],blanda(g,f(0))[0]].filter(Boolean)}
const lånar=(g,id)=>{if(!g.erbjud||!g.erbjud.includes(id))return 0;g.hand.push({id,u:'l'+g.round+'-'+g.del});g.erbjud=null;return 1};
function halvtid(g){const v=M(g).vänd;if(!v||g.vänt||g.slut||g.no>g.halva||g.no<=0)return 0;g.vänt=1;g.laddar=null;if(v.g)g.skydd+=v.g;if(v.tm)argare(g,v.tm);for(let i=0;i<(v.q||0);i++)g.disc.push({id:'question',u:'v'+i+g.round});if(v.d)g.färre=Math.max(g.färre,v.d);låna(g);return 1}
function noll(g){if(g.no>0||g.slut)return halvtid(g);if(g.del<g.delar.length-1){g.del++;ställ(g);g.bytt=1;g.pat=Math.min(tak(g),g.pat+T.paus);låna(g)}else{g.no=0;g.slut=1}return 1}
function argare(g,t){if(t>0){if(P(g).lugn)return 0;if(regel(g,'grudge')&&g.verkar)t*=2}const f=g.temper,tak=G(g,'argtak')||99;g.temper=Math.min(Math.max(tak,regel(g,'tronen')?3:0),Math.max(regel(g,'tronen')?3:0,f+t));return g.temper-f}
function drick(g,n){/* tar av Nej, ursäkterna först */const a=Math.min(g.skydd,n);g.skydd-=a;const b=Math.min(g.no,n-a);g.no-=b;g.tagit+=b;g.rört=1;if(g.laddar){g.laddar.tagit+=b;if(g.laddar.tagit>=g.laddar.bryt){g.laddar=null;g.bröt=1;g.nr++}}return[b,a]}
const ta=(g,n)=>{const ut=[];for(let i=0;i<n;i++){if(!g.drag.length){if(!g.disc.length)break;g.drag=blanda(g,g.disc);g.disc=[]}if(g.hand.length>=9)break;const c=g.drag.pop();g.hand.push(c);ut.push(c);if(skräp(c)&&G(g,'skräp')&&g.no>0&&!g.slut){const[b]=drick(g,G(g,'skräp'));g.logg.skräp=(g.logg.skräp||0)+b}}return ut};
function jobb(g,c){const j=kort(c.id).jämt||{},u={id:c.id,hit:0,stopp:0,nya:0};if(j.hit&&g.no>0)[u.hit,u.stopp]=drick(g,j.hit);if(j.skin){g.skin+=j.skin;u.skin=j.skin}if(j.int){g.int+=j.int;u.int=j.int}if(j.temper)u.temper=argare(g,j.temper);if(j.draw)u.nya=ta(g,j.draw).length;if(g.no<=0)noll(g);else halvtid(g);return u}
function runda(g){g.round++;g.dr++;g.bytt=g.bröt=0;const m=M(g),p=P(g),ett=g.round===1;if(!ett&&p.pat)g.pat=Math.max(1,g.pat-p.pat);if(!(G(g,'behåll')&&!ett))g.skin=0;g.en=Math.max(1,EN+G(g,'en')+(p.en||0)+(ett?(g.extra.en||0)+G(g,'en1'):0));g.spelat=[];g.sist=null;g.träff=g.kortat=g.tagit=g.rört=g.iRad=0;g.verkar=0;
 if(m.rule==='avgift')g.m-=1;if(m.rule==='ordning')g.skydd=Math.max(g.skydd,T.ORDNING);if(m.rule==='växer')g.skydd+=Math.min(12,3*g.dr);if(g.hj)g.skydd+=g.hj.g||0;
 ta(g,Math.max(2,HAND+G(g,'kort')+(p.kort||0)+(ett?(g.extra.kort||0)+G(g,'kort1'):0)+(g.hum==='sårad'?1:0)-g.färre));g.färre=0;
 const V=[];for(const c of[...g.bord,...(g.med?[g.med.c]:[])])if(kort(c.id).jämt&&!g.slut)V.push(jobb(g,c));if(!g.slut&&g.no<=0)noll(g);
 const val=g.hand.filter(c=>c.u!==g.sparat);g.läckt=(m.rule==='leak'||m.rule==='håller')&&val.length?val[Math.floor(rnd(g)*val.length)].u:null;g.spar=null;return V}
const kost=(g,c)=>g.gratis?0:kort(c.id).c+(regel(g,'vote')&&!g.spelat.length?1:0)+(regel(g,'leak')&&c.u===g.läckt?1:0);
// Varför ett kort inte går att spela just nu. Tomt: det går
const varför=(g,c)=>g.slut?'over':g.erbjud?'choose':kost(g,c)>g.en?'energy':regel(g,'fyra')&&g.spelat.length>=4?'four':regel(g,'legal')&&g.spelat.some(x=>bas(x)===bas(c.id))?'legal':regel(g,'håller')&&c.u===g.läckt&&g.spelat.length<2?'held':c.id.startsWith('again')&&!g.sist?'again':'';
function slag(g,v,id){if(v<=0)return 0;const q=kort(id);if(regel(g,'noll')&&q&&!q.c)return 0;if(regel(g,'arkiv')&&g.arkiv.includes(bas(id)))v=Math.ceil(v/2);if(regel(g,'slow')&&g.träff>=2)return 0;if(regel(g,'first')&&g.träff===0)v=Math.ceil(v/2);if(regel(g,'två')&&g.iRad)v=Math.ceil(v/2);if(regel(g,'stabil'))v=Math.min(v,T.STABIL);if(regel(g,'lagom'))v=Math.min(v,Math.max(0,T.LAGOM-g.kortat)+g.skydd);return v}
const lika=g=>g.spelat.filter(id=>är(kort(id),'hit')).length;
const gäller=(g,q)=>q.lik?lika(g)>0:typeof q.om==='number'?g.spelat.length>=q.om-1:!!q.om&&!!g.sist&&är(kort(g.sist),q.om);
const form=(g,q)=>{if(!q.om||!gäller(g,q))return q;const o={...q};for(const k in q.mer)o[k]=(o[k]||0)+q.mer[k];return o};
const ärHit=q=>är(q,'hit')||!!q.sk;
const värde=(g,q)=>{let v=(q.hit||0)*(q.x||1);if(q.lik)v+=q.lik*lika(g);if(q.per)v+=q.per*(g.spelat.length+1);if(q.cash)v+=q.cash*g.int;if(q.mad)v+=q.mad*g.temper;if(q.sk)v+=q.sk*skräpAntal(g);if(q.del)v+=Math.ceil(g.no/q.del)+g.skydd;const p=P(g);if(v>0)v=Math.max(1,v+(g.hum==='arg'?T.ARG:g.hum==='sårad'?-T.SÅRAD:0)+(p.mer||0)+(p.sen&&g.spelat.length>=3?p.sen:0)+G(g,'mer')+G(g,g.sort)+(q.c===0?G(g,'noll'):q.c===1?G(g,'ett'):0));return v};
const skyddar=(g,q)=>{const v=(q.skin||0)+(q.sper||0)*(g.spelat.length+1);return v?Math.max(1,v+(g.hum==='glad'?T.GLAD:0)+(P(g).skin||0)+G(g,'skinm')):0},intr=(g,q)=>q.int?q.int+(g.hum==='glad'?1:0):0;
function verka(g,q,u,id){const v=värde(g,q);if(v){const f=slag(g,v,id);g.träff++;const[b,a]=drick(g,f);g.kortat+=b;u.hit+=b;u.stopp+=a;u.halv=f<v}
 const sk=skyddar(g,q);g.skin+=sk;u.skin+=sk;if(sk&&regel(g,'spegel')){g.skydd+=T.SPEGEL;u.spegel=T.SPEGEL}const i=intr(g,q);g.int+=i;u.int+=i;if(q.intx)g.int*=q.intx;if(q.temper){g.verkar=1;u.temper+=argare(g,q.temper);g.verkar=0}if(q.fear)g.fear+=q.fear;if(q.en)g.en+=q.en;if(q.m)g.m+=q.m;if(q.ouch)g.pat=Math.max(1,g.pat-q.ouch);if(q.läk){const f=g.pat;g.pat=Math.min(tak(g),f+q.läk);u.läkt=g.pat-f}if(q.stopp)g.stopp=1;if(q.ny){g.lagda.push(...g.hand);g.hand=[];u.om=1;u.nya.push(...ta(g,q.ny))}if(q.draw)u.nya.push(...ta(g,q.draw))}
function spela(g,c){if(varför(g,c))return null;c=g.hand.find(x=>x.u===c.u);if(!c)return null;const q=kort(c.id),u={id:c.id,hit:0,stopp:0,skin:0,int:0,temper:0,nya:[],kost:kost(g,c)},först=!g.spelat.length,del=g.del;g.en-=u.kost;g.gratis=0;g.räknat++;if(g.sparat===c.u)g.sparat=null;if(g.spar===c.u)g.spar=null;g.hand=g.hand.filter(x=>x!==c);if(regel(g,'notes')&&g.spelat.length>=3){g.pat=Math.max(1,g.pat-1);u.not=1}
 if(q.dbl){g.dbl=1;g.dblDrag=q.snäll?0:1;if(q.draw)u.nya.push(...ta(g,q.draw))}else{if(q.again)verka(g,{...q,again:0},u,c.id);const p=form(g,q.again?kort(g.sist):q),fem=G(g,'femte')&&g.räknat%5===0&&!q.stay&&!q.vem,n=(g.dbl?2:1)*(fem?2:1);if(g.dbl)g.dbl=0;if(n>1)u.dubbel=n;for(let i=0;i<n&&g.no>0&&!g.slut;i++)verka(g,p,u,q.again?g.sist:c.id);/* räntan går åt först när hela kortet är klart, också när det räknas två gånger */if(p.cash&&!p.spar)g.int=0;if(!q.again)g.sist=c.id}
 g.iRad=ärHit(q)?1:0;
 if(q.vem){if(g.med)(g.med.c.råd?g.borta:g.lagda).push(g.med.c);g.med={c,hp:q.hp,max:q.hp}}else if(q.stay)g.bord.push(c);else if(regel(g,'köper')&&först){g.borta.push(c);u.köpt=1}else(q.gone?g.borta:g.lagda).push(c);
 g.spelat.push(c.id);if(!g.arkiv.includes(bas(c.id)))g.arkiv.push(bas(c.id));if(regel(g,'jaja')&&g.spelat.length%3===0&&g.no>0){g.skydd+=T.JAJA;u.jaja=T.JAJA}
 noll(g);if((q.vem||q.stay)&&q.jämt&&g.del===del&&!g.slut){u.jobb=jobb(g,c);if(u.jobb.nya)u.nya.push(...g.hand.slice(-u.jobb.nya))}
 if(q.hum&&g.känslor&&!g.fast&&g.hum!==q.hum)g.hum=u.hum=q.hum;u.bytt=g.del!==del;return u}
// Ett kort i innerfickan: det stannar på handen till nästa runda
const gömma=(g,c)=>{g.spar=g.spar===c.u?null:c.u;return g.spar};
const kopia=g=>{const h={...g};for(const k of['hand','drag','disc','lagda','borta','bord','spelat','arkiv','reserv'])h[k]=g[k].slice();h.med=g.med&&{...g.med};h.hj=g.hj&&{...g.hj};h.laddar=g.laddar&&{...g.laddar};h.logg={...g.logg};h.erbjud=g.erbjud&&g.erbjud.slice();return h};
const prova=(g,c)=>{const h=kopia(g),u=spela(h,c);return u&&{g:h,u}};
const draget=g=>{const L=g.vänt>1&&M(g).vänd?M(g).vänd.m:M(g).m;return L[g.nr%L.length]};
// Motståndarens nästa drag. tot: allt det kostar innan skyddet
function avsikt(g,alltid){const m=M(g),vem=m.hon?'She':m.en?'He':'They';if(g.stopp)return{stopp:1,x:1,t:`${vem} ${m.hon||m.en?'says':'say'} something, but you can’t hear it`};if(regel(g,'hemlig')&&g.spelat.length<2&&!alltid)return{dold:1,x:1,t:'You can’t see what is coming'};
 const hård=h=>{h=Math.max(1,Math.round(h*g.mod*(1+T.hårt*Math.max(0,g.round-3)*0))+(P(g).h||0))+g.temper+(regel(g,'eko')?Math.floor(g.tagit/6):0)+(regel(g,'klocka')&&g.dr>=4?T.KLOCKA:0);return h},kanske=h=>{if(g.fear)h=Math.ceil(h/2);if(g.dblDrag)h*=2;return h};
 let u;if(g.laddar){const L=g.laddar;if(L.kvar>1)return{laddar:L.kvar,bryt:L.bryt-L.tagit,slag:kanske(Math.round(L.h*g.mod)),x:1,t:L.t};u={x:1,t:L.t,h:kanske(Math.round(L.h*g.mod)),smäll:1,bryt:L.bryt-L.tagit};u.tot=u.h}else{const d=draget(g);u={...d,x:d.x||1};if(d.l)return{...u,börjar:d.l.n,slag:Math.round(d.l.h*g.mod),bryt:d.l.bryt};if(d.h){let h=hård(d.h)+(g.hum==='arg'?Math.ceil(T.ARG/u.x):0);u.h=kanske(h);u.tot=u.h*u.x}}
 if(g.hj&&g.hj.h){u.hjh=kanske(g.hj.h);u.tot=(u.tot||0)+u.hjh}return u}
const förlust=g=>Math.max(0,(avsikt(g,1).tot||0)-g.skin-(g.med?g.med.hp:0));
// Rundan är slut: ränta, regler, motståndarens drag, nästa runda
function klar(g){const u={int:0,tog:0,varje:[]};if(g.slut||g.erbjud)return u;const no0=g.no;
 if(regel(g,'ignore')&&!g.rört){u.nära=Math.min(T.IGNORE,g.no);g.no-=u.nära}if(g.int>0&&g.no>0){u.int=Math.min(g.int,g.no);g.no-=u.int;if(!g.bord.some(c=>kort(c.id).keep))g.int--}if(regel(g,'tyst')&&g.en>0&&g.no>0){u.tyst=Math.min(T.TYST*g.en,g.no);g.no-=u.tyst}
 // Det som tar av sig självt räknas också när man ska stoppa något stort
 const av=(u.nära||0)+u.int+(u.tyst||0);if(g.laddar&&av){g.laddar.tagit+=av;if(g.laddar.tagit>=g.laddar.bryt){g.laddar=null;g.nr++;u.bröt=1}}
 if(g.no>0){if(regel(g,'neka')&&g.tagit>0){u.åter=Math.floor(g.tagit/4);g.no+=u.åter}if(regel(g,'kram')&&g.skin<=0){u.kram=T.KRAM;g.no+=T.KRAM}if(regel(g,'senat')&&g.tagit+u.int<T.SENAT){u.senat=T.SENATNO;g.no+=T.SENATNO}}
 const spar=g.hand.filter(c=>c.u===g.spar);g.disc.push(...g.lagda,...g.hand.filter(c=>c.u!==g.spar));g.hand=spar;g.lagda=[];g.sparat=spar.length?spar[0].u:null;
 const del=g.del;if(g.no<=0)noll(g);if(g.slut)return u;if(g.del!==del){u.ny=1;u.varje=runda(g);return u}
 const d=u.drag=avsikt(g,1);if(!d.laddar||1)g.skydd=0;const L=g.laddar;
 if(d.tot){let t=Math.max(0,d.tot-g.skin);g.skin=Math.max(0,g.skin-d.tot);if(t&&g.med){const a=Math.min(t,g.med.hp);u.medtog=a;t-=a;g.med.hp-=a;if(!g.med.hp){u.hem=g.med.c.id;g.borta.push(g.med.c);g.med=g.reserv.shift()||null}}u.tog=t;g.pat=Math.max(0,g.pat-t);if(t>=T.ONT&&g.känslor&&!g.fast&&g.hum!=='sårad')g.hum=u.hum='sårad'}
 if(d.stopp){/* draget händer inte alls: det kommer inte tillbaka nästa runda */g.laddar=null;g.nr++}else{if(L){if(L.kvar>1)L.kvar--;else{g.laddar=null;g.nr++}}else{const m=draget(g);if(m.g)g.skydd+=m.g;if(m.tm)argare(g,m.tm);if(m.q)for(let i=0;i<m.q;i++)g.disc.push({id:'question',u:'q'+g.round+i});if(m.d)g.färre=m.d;if(m.no){g.no+=m.no;g.noMax=Math.max(g.noMax,g.no)}if(m.st){const H=g.drag.length?g.drag:g.disc,i=Math.floor(rnd(g)*H.length);if(H.length){const c=H.splice(i,1)[0];g.borta.push(c);u.stal=c.id}}if(m.hj)g.hj={...m.hj,kvar:m.hj.r+1};if(m.l)g.laddar={kvar:m.l.n,h:m.l.h,bryt:m.l.bryt,t:m.l.t,tagit:0};else g.nr++}}
 if(g.hj&&--g.hj.kvar<=0){u.hjgick=g.hj.n;g.hj=null}
 if(g.fear)g.fear--;g.dblDrag=0;g.stopp=0;if(g.vänt===1){g.vänt=2;g.nr=0}if(g.pat<=0){g.slut=-1;return u}
 if(g.no!==no0)halvtid(g);/* räntan kan ta halva: då byter de läge efter sitt drag, inte mitt i det */
 const sent=SENT+(P(g).sent||0)+G(g,'sent');if(g.dr>=sent){u.sent=g.dr===sent?1:2;u.sentNo=Math.min(g.no,T.sentNo);g.no-=u.sentNo;/* de kan också tröttna helt: annars kunde en match med bara block hålla på för alltid */if(g.no<=0){u.trött=1;const f=g.del;noll(g);if(g.slut)return u;if(g.del!==f)u.ny=1}else{halvtid(g);g.pat=Math.max(1,g.pat-T.sentPat)}}
 u.varje=runda(g);return u}
// En enkel spelare som provar varje kort och tar det bästa. Används bara när spelet räknas på
function bot(g,slump=0){let vakt=0;while(!g.slut&&g.round<40){if(g.erbjud){lånar(g,g.erbjud[0]);continue}let bäst=null,bv=slump?-2:.5;for(const c of g.hand){const p=prova(g,c);if(!p)continue;const q=kort(c.id),h=p.g;if(q.s==='junk'&&g.en<2)continue;if(h.slut>0||h.del>g.del){bäst=c;bv=1e9;break}let v=(g.no-h.no)+.35*(g.skydd-h.skydd)+1.15*(Math.min(förlust(g),999)-förlust(h))+2.6*(h.int-g.int)+2.2*Math.max(0,h.hand.length-g.hand.length+1)+4*(h.en-g.en+kost(g,c))-1.6*(h.temper-g.temper)+.5*(h.m-g.m)+(h.pat-g.pat);if(q.stay)v+=9;if(q.vem)v+=8;if(q.dbl)v+=4;if(q.cash&&g.int<4)v-=8;v/=Math.max(.7,kost(g,c));if(slump)v*=.4+rnd(g)*1.2;if(v>bv){bv=v;bäst=c}}if(bäst){spela(g,bäst);if(++vakt>600)break;continue}const k=g.hand.filter(c=>kort(c.id).s!=='junk').sort((a,b)=>kort(b.id).c-kort(a.id).c)[0];if(k&&!slump)g.spar=k.u;klar(g)}return g}
const API={start,spela,varför,kost,värde,skyddar,slag,avsikt,klar,förlust,prova,kopia,lånar,gömma,M,draget,form,gäller,skräpAntal,bot,rnd,blanda,tak,LEKNAMN,MAX,HAND,EN,SENT,T,PLATS};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else ut.MOTOR=API})(typeof window!=='undefined'?window:globalThis);
