// Reglerna för matcherna: en kortmatch som förhandling, hot eller show på hemmaplan. Inga bilder här, bara regler.
// Fungerar både i sidan (MATCH) och i node (require) för att kunna räknas på.
(function(ut){
const KORT={
 // --- The Deal: byggs upp. Interest gör jobbet medan man väntar
 offer:{n:'Make an Offer',s:'deal',c:1,hit:6,t:'A number on a napkin. It is a big number.'},
 nod:{n:'Nod Slowly',s:'deal',c:1,skin:6,t:'You haven’t heard a word. It looks like thinking.'},
 napkin:{n:'Let Them Wonder',s:'deal',c:1,int:4,t:'You look at your watch. You aren’t wearing a watch.'},
 shake:{n:'A Very Long Handshake',s:'deal',c:2,hit:7,int:4,t:'You win when the other one lets go.'},
 smallprint:{n:'The Small Print',s:'deal',c:1,r:1,hit:5,draw:1,t:'Somewhere on page forty it says that they agree.'},
 channel:{n:'A Quiet Channel',s:'deal',c:0,r:1,int:2,t:'A man in a parking garage has a friend who has a friend.'},
 steak:{n:'A Steak, Well Done',s:'deal',c:1,r:1,skin:5,int:2,t:'With ketchup. Nobody can leave until you have finished.'},
 hotel:{n:'A Hotel on Top',s:'deal',c:2,r:1,hit:15,t:'First the letters. Then the building. Then the country under it.'},
 pen:{n:'A Gold Pen',s:'deal',c:0,r:1,en:1,draw:1,gone:1,t:'It doesn’t write. It isn’t for writing.'},
 door:{n:'Walk to the Door',s:'deal',c:1,r:2,skin:4,intx:2,t:'You stop at the door. You always stop at the door.'},
 final:{n:'Final Offer',s:'deal',c:1,r:2,cash:3,t:'It is the fourth final offer today.'},
 // --- The Threat: hårt direkt, men de blir argare för varje hot
 warn:{n:'Warn Them',s:'threat',c:1,hit:9,temper:1,t:'You say that something will happen. You don’t know what.'},
 stare:{n:'Look Very Serious',s:'threat',c:1,skin:7,t:'You have practiced it in the elevator.'},
 ships:{n:'Show Them the Ships',s:'threat',c:2,hit:17,temper:1,t:'They don’t have to do anything. They just have to be gray.'},
 table:{n:'Everything Is on the Table',s:'threat',c:1,fear:1,skin:3,t:'Nobody has ever seen what is on the table. It is quite a small table.'},
 quiet:{n:'Warn Them Quietly',s:'threat',c:1,r:1,hit:5,fear:1,t:'The general only says good morning. They move the meeting.'},
 tariff:{n:'Tariff Man',s:'threat',c:1,r:1,hit:13,temper:2,t:'The most beautiful word in the dictionary. You haven’t seen the others.'},
 sharpie:{n:'A Map With Your Name',s:'threat',c:1,r:1,hit:6,skin:5,t:'You drew it with a thick pen. The pen was the best part.'},
 kidding:{n:'Just Kidding',s:'threat',c:0,r:1,temper:-2,skin:3,t:'Nobody laughs, but they put down the phone.'},
 plan:{n:'There Is a Plan',s:'threat',c:0,r:1,skin:6,gone:1,t:'You can’t say what it is. Nobody has asked twice.'},
 turn:{n:'Good, Be Angry',s:'threat',c:1,r:2,mad:4,t:'The angrier they get, the easier they are to photograph.'},
 fury:{n:'Fire and Fury',s:'threat',c:3,r:2,hit:32,temper:3,gone:1,t:'You read it from a piece of paper. The paper was about something else.'},
 // --- The Show: många kort på en gång
 wave:{n:'Wave at the Back Row',s:'show',c:0,hit:3,t:'They can’t see you. They have a screen.'},
 fake:{n:'That Is Fake News',s:'show',c:1,skin:6,t:'You haven’t read it. That is how you know.'},
 posts:{n:'Three Posts Before Nine',s:'show',c:1,hit:2,x:3,t:'You are in bed. You have a phone.'},
 rally:{n:'A Big Rally',s:'show',c:2,per:4,t:'You promise something. They will remember it, because it is on a hat.'},
 caps:{n:'Caps Lock',s:'show',c:0,r:1,hit:6,ouch:2,t:'Nobody remembers how to turn it off.'},
 look:{n:'Look Over There',s:'show',c:0,r:1,draw:1,skin:2,t:'She points. Everybody looks. It is a lamp.'},
 facts:{n:'Alternative Facts',s:'show',c:1,r:1,skin:9,t:'She has other ones. They are in the car.'},
 brief:{n:'Press Briefing',s:'show',c:1,r:1,skin:5,draw:1,t:'He defends the worst thing that happened this week. He runs the last bit.'},
 hat:{n:'One More Hat',s:'show',c:0,r:1,en:1,draw:1,gone:1,t:'They have the hat. They buy the hat.'},
 crowd:{n:'The Biggest Crowd Ever',s:'show',c:1,r:2,per:2,sper:2,t:'You counted it yourself.'},
 again:{n:'Say It Again',s:'show',c:1,r:2,again:1,t:'You said it well the first time. You say that too.'},
 // --- Finns i alla lekar
 double:{n:'Double Down',s:'all',c:0,dbl:1,gone:1,t:'You are always sure. That is the whole method.'},
 memo:{n:'A Short Memo',s:'all',c:1,draw:2,skin:2,t:'One page. Your name is in every paragraph, so that you read it.'},
 // --- Länderna ger varsitt kort, till alla lekar
 canal:{n:'The Canal',s:'all',land:'panama',c:0,en:1,m:2,gone:1,t:'Every boat pays.'},
 big:{n:'Look How Big',s:'all',land:'greenland',c:1,hit:11,fear:1,t:'On the map it is larger than Africa. You bring the map.'},
 pay:{n:'They Will Pay',s:'all',land:'mexico',c:0,hit:5,m:3,gone:1,t:'They don’t, but the people at the back are singing.'},
 sorry:{n:'Sorry',s:'all',land:'canada',c:0,temper:-3,skin:5,gone:1,t:'They say it for you.'},
 // --- Skräp som motståndaren lägger i leken
 question:{n:'One More Question',s:'junk',c:1,gone:1,t:'It has four parts.'}};
const START={deal:['offer','offer','nod','nod','napkin','shake','double','memo'],threat:['warn','warn','stare','stare','ships','table','double','memo'],show:['wave','wave','fake','fake','posts','rally','double','memo']};
// Motståndarna. h: tar tålamod, x: gånger, g: ursäkter som skyddar deras nej, t: blir argare, q: lägger en fråga i leken, d: du får färre kort
const MOT={
 panama:{typ:'land',n:'Panama',vem:'panama',no:[64],pris:8,rule:'ignore',r:'Comes closer when you ignore him',rt:'A round when you don’t touch his No takes 8 off it.',card:'canal',
  m:[{h:7,t:'He smiles and nods'},{h:4,g:7,t:'He shows you the canal again'},{h:5,x:2,t:'China has sent flowers'}]},
 greenland:{typ:'land',n:'Greenland',vem:'greenland',no:[72],pris:12,rule:'slow',r:'One thing at a time',rt:'Only your first two cards against his No count each round.',card:'big',
  m:[{h:8,t:'“It is not for sale”'},{h:5,q:1,t:'He sends it in writing'},{h:11,t:'He says it slowly, twice'}]},
 mexico:{typ:'land',n:'Mexico',vem:'mexico',no:[66,86],pris:7,rule:'first',r:'Says no before you have finished',rt:'Your first card against his No each round only does half.',card:'pay',
  m:[{h:9,t:'“We will not pay”'},{g:7,tm:1,t:'He cancels the meeting'},{h:6,x:2,t:'He says it in two languages'},{h:13,t:'He hangs up'}]},
 canada:{typ:'land',n:'Canada',vem:'canada',no:[64,84],pris:9,rule:'grudge',r:'Never forgets a threat',rt:'Threats make him twice as angry, and he is still angry next time.',card:'sorry',
  m:[{h:6,g:5,t:'“Sorry, but no”'},{h:10,t:'He takes his jacket off'},{g:8,tm:1,t:'He calls everybody else'},{h:4,x:3,t:'A tariff on bourbon'}]},
 press:{typ:'hem',n:'The press',vem:'reporter',no:[74],rule:'notes',r:'They write everything down',rt:'From your fourth card each round, every card costs you 1 patience.',hot:{pat:10,t:'The press prints something. You lose 10 patience'},
  m:[{h:3,x:3,t:'Three questions at once'},{h:5,q:1,t:'A follow-up'},{h:11,t:'They read your own words out loud'}]},
 courts:{typ:'hem',n:'The courts',vem:'domare',no:[64],rule:'legal',r:'It has to be legal',rt:'You can’t play the same card twice in one round.',hot:{m:6,t:'The courts stop an order. It costs you $6B'},
  m:[{h:5,g:7,t:'She asks who wrote this'},{h:11,t:'She reads the law to you'},{h:5,d:1,t:'One of your papers is missing'}]},
 congress:{typ:'hem',n:'Congress',vem:'senator',no:[60],rule:'vote',r:'They want something first',rt:'Your first card each round costs 1 more.',hot:{m:6,t:'Congress says no to your budget. You lose $6B'},
  m:[{h:8,t:'He reads you a list'},{g:8,tm:1,t:'They take a break'},{h:13,t:'Three of them vote no'}]}};
const SORT={deal:{n:'The Deal',k:'Slow. It builds up.'},threat:{n:'The Threat',k:'Hard. They get angrier.'},show:{n:'The Show',k:'Many cards at once.'}};
const MAX=45,HAND=5,EN=3,VECKOR=8;
const rnd=s=>{s.r=(s.r+0x6D2B79F5)|0;let t=Math.imul(s.r^s.r>>>15,1|s.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const blanda=(s,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Ett starkare kort: samma kort, högre siffror
const kort=id=>{const k=id.replace('+',''),q=KORT[k];if(id===k)return q;const o={...q,n:q.n+'+',plus:1};if(o.hit)o.hit=o.x?o.hit+1:Math.ceil(o.hit*1.4);if(o.skin)o.skin=Math.ceil(o.skin*1.45);if(o.int)o.int+=2;if(o.per)o.per+=1;if(o.sper)o.sper+=1;if(o.cash)o.cash+=1;if(o.mad)o.mad+=2;if(o.draw&&!o.hit)o.draw+=1;if(o.m)o.m+=2;if(o.intx||o.again||o.dbl)o.c=Math.max(0,o.c-1);if(o.fear&&!o.hit)o.fear+=1;if(o.dbl)o.draw=1;return o};
// --- Kampanjen: åtta veckor på kartan
const HEM=['press','courts','congress','press','press','congress','courts','congress'];
const nytt=(seed,nyheter)=>({r:seed|0||1,week:1,money:24,pat:MAX,leks:{deal:START.deal.slice(),threat:START.threat.slice(),show:START.show.slice()},land:Object.fromEntries(Object.keys(MOT).filter(k=>MOT[k].typ==='land').map(k=>[k,{own:0,steg:0,arg:0,mad:0}])),ally:0,nyheter:nyheter||{},slut:0,vunna:0,förl:0});
const hemma=s=>HEM[(s.week-1)%HEM.length],ägda=s=>Object.keys(s.land).filter(k=>s.land[k].own);
// Köpta länder är billiga att behålla. Skrämda är dyra
const drift=s=>ägda(s).reduce((a,k)=>a+(s.land[k].hot?4:1),0);
const nyhet=(s,k)=>{const n=s.nyheter[s.week];return n&&n.who===k?n.no:0};
const nejet=(s,k)=>{const M=MOT[k],L=s.land[k],b=M.no[L?Math.min(L.steg,M.no.length-1):0];return Math.round(b*(1+.045*(s.week-1)))+(L?s.ally*4:0)+nyhet(s,k)};
const pris=(s,k,sort)=>sort==='deal'?MOT[k].pris:0;
// Pengar i förväg: varje påse gör deras nej lägre innan matchen börjar
const PÅSE={m:8,no:12,max:3};
// --- Matchen
function start(s,who,sort,val){const M=MOT[who],L=s.land[who],no=nejet(s,who);const g={who,sort,M,no,noMax:no,pat:s.pat,skydd:0,temper:(L?L.arg+Math.floor(s.ally/2):0),int:0,fear:0,skin:0,en:0,round:0,hand:[],drag:[],disc:[],borta:[],spelat:[],träff:0,dbl:0,dblDrag:0,färre:0,m:0,nr:0,slut:0,s,steg:Math.floor((s.week-1)/4)};
 if(val&&val.påsar){s.money-=val.påsar*PÅSE.m;g.no-=val.påsar*PÅSE.no}
 g.drag=blanda(s,s.leks[sort].map((id,i)=>({id,u:i})));if(val){if(val.no){g.no+=val.no;g.noMax=Math.max(g.noMax,g.no)}if(val.temper)g.temper+=val.temper;if(val.en)g.extra=val.en;if(val.färre)g.färre=val.färre}runda(g);return g}
const ta=(g,n)=>{const ut=[];for(let i=0;i<n;i++){if(!g.drag.length){if(!g.disc.length)break;g.drag=blanda(g.s,g.disc);g.disc=[]}if(g.hand.length>=9)break;const c=g.drag.pop();g.hand.push(c);ut.push(c)}return ut};
function runda(g){g.round++;g.skin=0;g.en=EN+(g.extra||0);g.extra=0;g.spelat=[];g.sist=null;g.träff=0;g.rört=0;ta(g,HAND-g.färre);g.färre=0}
const kost=(g,c)=>kort(c.id).c+(g.M.rule==='vote'&&!g.spelat.length?1:0);
const varför=(g,c)=>g.slut?'over':kost(g,c)>g.en?'energy':g.M.rule==='legal'&&g.spelat.some(x=>x.replace('+','')===c.id.replace('+',''))?'legal':c.id.startsWith('again')&&!g.sist?'again':'';
// Vad ett träffande kort faktiskt gör, med motståndarens regel inräknad
function slag(g,v){if(v<=0)return 0;if(g.M.rule==='slow'&&g.träff>=2)return 0;if(g.M.rule==='first'&&g.träff===0)v=Math.ceil(v/2);return v}
const värde=(g,q)=>{let v=(q.hit||0)*(q.x||1);if(q.per)v+=q.per*(g.spelat.length+1);if(q.cash)v+=q.cash*g.int;if(q.mad)v+=q.mad*g.temper;return v};
function verka(g,q,ut){let v=värde(g,q);if(v){const f=slag(g,v);g.träff++;g.rört=1;const a=Math.min(g.skydd,f);g.skydd-=a;g.no=Math.max(0,g.no-(f-a));ut.hit+=f-a;ut.stopp+=a;ut.halv=f<v}
 if(q.cash)g.int=0;if(q.skin)g.skin+=q.skin;if(q.sper)g.skin+=q.sper*(g.spelat.length+1);if(q.int)g.int+=q.int;if(q.intx)g.int*=q.intx;if(q.temper){const t=q.temper>0&&g.M.rule==='grudge'?q.temper*2:q.temper;g.temper=Math.max(0,g.temper+t);ut.temper+=t}if(q.fear)g.fear+=q.fear;if(q.en)g.en+=q.en;if(q.m)g.m+=q.m;if(q.ouch){g.pat=Math.max(1,g.pat-q.ouch)}if(q.draw)ut.nya.push(...ta(g,q.draw))}
function spela(g,c){if(varför(g,c))return null;const q=kort(c.id),ut={hit:0,stopp:0,temper:0,nya:[],q};g.en-=kost(g,c);g.hand=g.hand.filter(x=>x!==c);if(g.M.rule==='notes'&&g.spelat.length>=3){g.pat=Math.max(1,g.pat-1);ut.not=1}
 if(q.dbl){g.dbl=1;g.dblDrag=1;if(q.draw)ut.nya.push(...ta(g,q.draw))}else{const p=q.again?kort(g.sist):q,n=g.dbl?2:1;if(n===2){g.dbl=0;ut.dubbel=1}for(let i=0;i<n&&g.no>0;i++)verka(g,p,ut);if(!q.again)g.sist=c.id}
 g.spelat.push(c.id);(q.gone?g.borta:g.disc).push(c);if(g.no<=0)g.slut=1;return ut}
const kopia=g=>({...g,hand:g.hand.slice(),drag:g.drag.slice(),disc:g.disc.slice(),borta:g.borta.slice(),spelat:g.spelat.slice(),s:{...g.s}});
const prova=(g,c)=>{const h=kopia(g),ut=spela(h,h.hand.find(x=>x===c));return ut&&{g:h,ut}};
// Motståndarens nästa drag syns alltid
function avsikt(g){const d=g.M.m[g.nr%g.M.m.length],ut={...d,x:d.x||1};if(d.h){let h=d.h+g.temper+g.steg;if(g.fear)h=Math.ceil(h/2);if(g.dblDrag)h*=2;ut.h=h;ut.tot=h*ut.x}return ut}
function klar(g){const ut={int:0,nära:0,drag:null,tog:0};if(g.slut)return ut;
 if(g.M.rule==='ignore'&&!g.rört){ut.nära=Math.min(8,g.no);g.no-=ut.nära}if(g.int>0&&g.no>0){ut.int=Math.min(g.int,g.no);g.no-=ut.int;g.int--}
 g.disc.push(...g.hand);g.hand=[];if(g.no<=0){g.slut=1;return ut}
 const d=ut.drag=avsikt(g);g.skydd=0;if(d.tot){const t=Math.max(0,d.tot-g.skin);ut.tog=t;g.pat=Math.max(0,g.pat-t)}if(d.g)g.skydd=d.g;if(d.tm)g.temper+=d.tm;if(d.q)g.disc.push({id:'question',u:'q'+g.round});if(d.d)g.färre=d.d;
 if(g.fear)g.fear--;g.dblDrag=0;g.nr++;if(g.pat<=0){g.slut=-1;return ut}runda(g);return ut}
// --- Efter matchen
const PRYL=26;
function efter(s,g){const k=g.who,L=s.land[k],ut={vann:g.slut>0};s.money+=g.m;if(g.slut>0){s.pat=g.pat;s.vunna++;if(L){L.steg++;L.arg=g.M.rule==='grudge'?Math.min(4,Math.floor(g.temper/2)):0;if(g.sort==='threat'){L.hot=1;s.ally++;ut.ally=1}if(g.sort==='deal'){s.money-=MOT[k].pris;ut.pris=MOT[k].pris}if(L.steg>=MOT[k].no.length){L.own=1;ut.land=k;for(const l in s.leks)s.leks[l].push(MOT[k].card);ut.kort=MOT[k].card}else ut.halv=1}else{s.money+=12;ut.m=12;ut.hem=1;s.stopp=k;const A=[];for(const l in s.leks)s.leks[l].forEach((id,i)=>{if(!id.endsWith('+')&&!A.some(a=>a.id===id&&a.l===l))A.push({l,i,id})});ut.bättre=blanda(s,A).slice(0,3)}
  const P=Object.keys(KORT).filter(x=>KORT[x].s===g.sort&&KORT[x].r),val=[];while(val.length<3){const z=rnd(s)<.24+s.week*.02?2:1,q=blanda(s,P.filter(x=>KORT[x].r===z&&!val.includes(x)))[0];if(q)val.push(q)}ut.val=val}
 else{s.förl++;s.pat=14;s.money-=8;ut.m=-8;if(L){L.mad=1;s.ally++;ut.ally=1}}return ut}
const fåKort=(s,sort,id)=>{if(id)s.leks[sort].push(id)},golf=s=>{const f=s.pat;s.pat=Math.min(MAX,s.pat+24);return s.pat-f},starkare=(s,sort,i)=>{const L=s.leks[sort];if(!L[i].endsWith('+'))L[i]+='+'},vila=s=>{s.pat=Math.min(MAX,s.pat+PRYL)};
function fredag(s){const ut={},h=hemma(s),H=MOT[h].hot;if(s.stopp!==h){if(H.pat)s.pat=Math.max(5,s.pat-H.pat);if(H.m)s.money-=H.m;ut.hot=h}s.stopp=null;s.money+=8;s.money-=drift(s);ut.drift=drift(s);if(s.money<0){const a=ägda(s);if(a.length){const k=a[a.length-1];s.land[k].own=0;s.land[k].steg=MOT[k].no.length-1;for(const l in s.leks){const i=s.leks[l].indexOf(MOT[k].card);if(i>=0)s.leks[l].splice(i,1)}ut.fri=k}s.money=0}s.week++;if(s.week>VECKOR||ägda(s).length===Object.keys(s.land).length)s.slut=1;return ut}
const API={PÅSE,KORT,START,MOT,SORT,MAX,VECKOR,PRYL,kort,nytt,hemma,ägda,drift,nejet,pris,start,spela,varför,kost,värde,slag,avsikt,klar,efter,fåKort,starkare,vila,golf,fredag,rnd,kopia,prova,nyhet,HEM};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else ut.MATCH=API})(typeof window!=='undefined'?window:globalThis);
