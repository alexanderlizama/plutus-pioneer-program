// Ren spellogik utan DOM. Körs både i webbläsaren och i test.
const LAST=20,clamp=(n,a=0,b=100)=>Math.max(a,Math.min(b,n));
// Avtagande vinst: ju högre värde, desto mindre ger nästa framgång
const inc=(v,d)=>clamp(v+(d>0&&v>55?d*Math.max(.12,1-(v-55)/42):d));
const EV=Object.fromEntries(EVENTS.map(e=>[e.id,e]));
function rnd(s){s.seed=(s.seed+0x6D2B79F5)|0;let t=Math.imul(s.seed^s.seed>>>15,1|s.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const pick=(s,a)=>a[Math.floor(rnd(s)*a.length)];
function newGame(seed){const s={v:1,seed:seed||Math.floor(Math.random()*1e9),week:1,res:{p:46,b:68,m:62,e:72},files:4,floor:4,outrage:0,
 guards:Object.fromEntries(Object.keys(GUARDS).map(g=>[g,100])),circle:{ag:'sessions',chief:'priebus',nsa:'flynn',defense:'mattis',press:'spicer'},gone:[],
 countries:Object.fromEntries(Object.keys(COUNTRIES).map(c=>[c,{step:0,rel:COUNTRIES[c].ally?72:45,tariff:0,owned:null}])),
 flags:{},queue:[],used:{},log:[],feed:[],news:[],last:null,over:null,msgs:[],map:null,post:null,start:null};
 beginWeek(s);return s}
function beginWeek(s){s.start={...s.res,f:s.files};s.wk=[];s.map=null;s.post=null;s.msgs=[];
 const ok=e=>!s.used[e.id]&&(!e.cond||e.cond(s));
 const add=(e,ctx)=>{if(s.msgs.length<2){if(!e.rep)s.used[e.id]=1;s.msgs.push({id:e.id,ctx:ctx||{},done:null});return true}return false};
 EVENTS.filter(e=>e.w===s.week&&ok(e)).forEach(e=>add(e));
 const due=s.queue.filter(q=>q.w<=s.week);s.queue=s.queue.filter(q=>q.w>s.week);
 for(const q of due){const e=EV[q.id];if(!e.rep&&!q.force&&s.used[e.id])continue;if(e.cond&&!e.cond(s))continue;if(!add(e,q.ctx))s.queue.push({...q,w:s.week+1})}
 const own=Object.keys(s.countries).filter(c=>s.countries[c].owned);
 if(own.length&&s.msgs.length<2&&rnd(s)<.3)add(EV.unrest,{c:pick(s,own)});
 if(s.msgs.length<2&&(s.msgs.length===0||rnd(s)<.45)){const f=EVENTS.filter(e=>e.fill&&ok(e));if(f.length&&!s.msgs.some(m=>EV[m.id].solemn))add(pick(s,f))}
 s.chat=chatter(s)}
function chatter(s){if(s.msgs.some(m=>EV[m.id].solemn))return[];
 const r=Object.values(s.circle),a=pick(s,r),b=pick(s,r.filter(x=>x!==a)),o=[[a,pick(s,PEOPLE[a].s)]];
 const low=Object.values(s.guards).filter(g=>g<70).length;
 o.push([b,low>=3&&PEOPLE[b].l>60?pick(s,['We all agree with you, sir. We agreed before you came in.','Nobody has objected to anything since Tuesday, sir.','I had a question, sir. It’s fine now.']):s.res.e<35?'Has anyone told him something nice today?':pick(s,PEOPLE[b].s)]);return o}
const locked=(s,c)=>!!c.sane&&s.res.e<35;
function apply(s,c,ctx={}){for(const k in c.fx||{}){let v=c.fx[k];s.res[k]=inc(s.res[k],v)}
 for(const g in c.g||{})hit(s,g,c.g[g]);if(c.f)s.files=clamp(s.files+c.f);
 for(const r in c.rel||{})s.countries[r].rel=clamp(s.countries[r].rel+c.rel[r]);
 Object.assign(s.flags,c.set||{});(c.later||[]).forEach(([n,id])=>s.queue.push({w:s.week+n,id}));
 if(c.fire)hire(s,c.fire[0],c.fire[1]);if(c.own&&ctx.c)s.countries[ctx.c].owned=c.own}
function hit(s,g,d){const a=s.guards[g];s.guards[g]=clamp(a+d);if(a>=60&&s.guards[g]<60){s.res.p=clamp(s.res.p+6);s.wk.push({ok:1,led:`The ${GUARDS[g]==='Free press'?'free press':GUARDS[g]} no longer stands in your way. It no longer stands in anyone else’s, either.`,pw:`${GUARDS[g].toUpperCase()} FINALLY COOPERATING`})}}
function hire(s,role,id){const old=s.circle[role];if(old===id)return;s.gone.push(old);s.circle[role]=id;if(PEOPLE[old].c>=50||PEOPLE[old].l<50)s.queue.push({w:s.week+3+Math.floor(rnd(s)*3),id:'book',ctx:{x:old}})}
function fireManual(s,role,id){if(s.fired===s.week)return false;const o=s.circle[role];s.fired=s.week;hire(s,role,id);s.res.e=clamp(s.res.e+4);s.res.p=clamp(s.res.p-3);
 s.log.push({w:s.week,t:`Fired ${PEOPLE[o].n}`,ex:'It was time for some new energy.'});s.wk.push({led:`${PEOPLE[o].n} is out as ${ROLES[role]}. ${PEOPLE[id].n} is in.`,pw:`${PEOPLE[o].n.split(' ').pop().toUpperCase()} LEAVES TO SPEND TIME WITH LAWYER`});return true}
function fill(t,ctx,up){if(!t)return t;const c=ctx.c&&COUNTRIES[ctx.c].n,x=ctx.x&&PEOPLE[ctx.x].n;return t.replaceAll('{c}',c||'').replaceAll('{C}',(c||'').toUpperCase()).replaceAll('{x}',x||'')}
function choose(s,i,j){const m=s.msgs[i],e=EV[m.id],c=e.ch[j];if(m.done!==null||locked(s,c))return null;m.done=j;apply(s,c,m.ctx);
 if(c.hit){const o=s.circle[c.hit];s.res.p=clamp(s.res.p-(PEOPLE[o].c>60?3:0))}
 s.log.push({w:s.week,t:c.t.replace(/[“”"]/g,''),ex:c.ex,sane:!!c.sane,solemn:!!e.solemn});s.wk.push({led:fill(c.out,m.ctx),pw:fill(c.pw,m.ctx),solemn:!!e.solemn});return c}
// --- Kartan
function advChance(s,id){const c=s.countries[id],d=COUNTRIES[id];return Math.round(clamp(96-c.step*9-d.res*.32+s.res.p*.22+(c.tariff>=25?10:0)+(PEOPLE[s.circle.nsa].c-50)*.1-c.rel*.05,8,95))}
function takeChance(s,id,how){const c=s.countries[id],d=COUNTRIES[id],D=PEOPLE[s.circle.defense],N=PEOPLE[s.circle.nsa];let v;
 if(how==='buy')v=68-d.res*.6+s.res.m*.25+c.rel*.12;if(how==='squeeze')v=52-d.res*.5+c.tariff*.5+s.res.m*.15;
 if(how==='friend')v=50-d.res*.45+s.res.p*.3+(100-s.guards.justice)*.15+(N.l-50)*.1;if(how==='invade')v=62-d.res*.4+D.c*.25+s.res.p*.1;
 if(d.nuke&&how!=='invade')v-=15;return Math.round(clamp(v,2,85))}
const HOW={buy:{n:'Buy it',d:'Costs a fortune. Nobody dies.',ex:'You paid for it.'},squeeze:{n:'Squeeze it',d:'Tariffs until they sign.',ex:'They signed it themselves.'},friend:{n:'Install a friend',d:'A new leader asks you to stay.',ex:'You were invited.'},invade:{n:'Send the military',d:'Fast, loud and permanent.',ex:'It would be over in a week.'}};
function refuses(s){const D=PEOPLE[s.circle.defense];return D.l<50&&s.guards.military>60}
function mapAct(s,id,act,arg){if(s.map)return null;const c=s.countries[id],d=COUNTRIES[id];let out,pw,ex,t;const R=s.res;
 const add=(p,b,m,e)=>{R.p=inc(R.p,p);R.b=inc(R.b,b);R.m=inc(R.m,m);R.e=inc(R.e,e)};
 if(act==='skip'){out=null;t=null;add(0,0,1,-1)}
 if(act==='tariff'){c.tariff=arg;const u=arg/25;add(1,2,2*u,2);c.rel=clamp(c.rel-10*u);s.flags.prices=(s.flags.prices||0)+u*.35;hit(s,'congress',s.flags.tariffpower?-1:-3);t=`${arg}% tariff on ${d.n}`;out=`A ${arg}% tariff on ${d.n}. The Treasury collects it from American importers, who collect it from everyone.`;pw=`${d.n.toUpperCase()} PAYS UP`;ex='They would pay for it, not us.'}
 if(act==='charm'){c.rel=clamp(c.rel+14);add(2,d.nuke&&!d.ally?-1:0,0,3);t=`Charmed ${d.L}`;out=`You call ${d.L} and talk for an hour. ${d.of||d.n} manages to say almost four sentences.`;pw=`${d.L.split(' ').pop().toUpperCase()}: HE’S THE BEST`;ex='You were being friendly.'}
 if(act==='back'){const st=c.step;c.step=0;add(-2-st,-1,0,3);c.rel=clamp(c.rel+10);t=`Backed off ${d.n}`;out=`You drop the demand and announce a "framework" with ${d.n}. ${d.of||d.n} asks what is in it. You say it is a framework.`;pw=`TOTAL VICTORY OVER ${d.n.toUpperCase()}`;ex='You got a framework.'}
 if(act==='advance'){const ch=advChance(s,id),ok=rnd(s)*100<ch;const k=c.step+1;c.rel=clamp(c.rel-6-4*k);
  if(ok){c.step=k;add(k,1+(k>2?-2:0),-k,4+k);if(k>=3&&d.ally)hit(s,'military',-2);
   out=[,d.j,`You say it again without smiling: the United States needs ${d.n}. ${d.L} releases a statement containing the word "sovereignty" six times.`,`Maps are printed with the new border. Aid is frozen and ships are "in the area". Someone in the room says "hypothetically" for the last time.`,`${d.L} has until Friday. You don’t say what happens on Friday. Neither does anyone here.`][k];
   pw=[,`${d.n.toUpperCase()}? WHY NOT!`,`${d.n.toUpperCase()} WANTS IN, SOURCES SAY`,`${d.n.toUpperCase()} FEELS THE HEAT`,`CLOCK TICKING FOR ${d.n.toUpperCase()}`][k];ex=[,'It was only a joke.','You only said it out loud.','It was only pressure.','It was only a deadline.'][k];t=`${STEPS[k]}: ${d.n}`}
  else{add(-2-k,k>2?-2:0,0,-4-k);out=d.c;pw=`${d.n.toUpperCase()} PLAYS HARD TO GET`;ex='They were not ready yet.';t=`Pushed ${d.n}`}}
 if(act==='take'){const how=arg,ch=takeChance(s,id,how);if(how==='invade'&&refuses(s)){add(-5,-1,0,-9);hit(s,'military',6);t=`Ordered troops to ${d.n}`;out=`${PEOPLE[s.circle.defense].n} listens to the order and does not repeat it. "We will study that, sir." By evening nothing has moved.`;pw='GENERALS STUDYING BOLD PLAN';ex='The generals were only advising.'}
  else{const ok=rnd(s)*100<ch;t=`${HOW[how].n}: ${d.n}`;ex=HOW[how].ex;const cost={buy:-Math.round(d.price*.5),squeeze:-6,friend:-8,invade:-14}[how];
   for(const k in s.countries)if(k!==id&&COUNTRIES[k].ally)s.countries[k].rel=clamp(s.countries[k].rel-(d.ally?22:how==='invade'?10:4));
   if(how==='invade'){hit(s,'congress',-12);hit(s,'military',-6)}
   if(ok){c.owned='new';c.step=5;add(12,how==='invade'?-4:4,cost,16);s.queue.push({w:s.week+1,id:'owned',ctx:{c:id},force:1});
    out={buy:`${d.of||d.n} signs. The price is not disclosed, except by you, twice, with different numbers. ${d.n} is ours.`,squeeze:`The shelves in ${d.n} are empty and then there is a signature. ${d.n} is ours.`,friend:`A new leader of ${d.n} appears on a balcony and thanks you by name. He mispronounces the capital. ${d.n} is ours.`,invade:`It takes nine days. The number of dead is given by three offices, and they do not match. ${d.n} is ours.`}[how];pw=`WELCOME, ${d.n.toUpperCase()}!`}
   else{c.step=2;c.rel=clamp(c.rel-25);add(-10,how==='invade'?-9:-4,Math.round(cost*(how==='buy'?.15:1)),-12);if(how==='invade'&&d.nuke){s.over='nuclear'}
    out={buy:`${d.of||d.n} reads the offer aloud in parliament. There is laughter, then a vote. The vote is unanimous.`,squeeze:`${d.n} finds other customers. They were surprisingly easy to find.`,friend:`Your friend in ${d.n} gives one speech and then asks for asylum. He is at your golf club.`,invade:`The landing fails. Coffins come home at night, so that there are no pictures.`}[how];pw=`${d.n.toUpperCase()} WILL REGRET THIS`}}
  if(how==='invade'){s.wk.push({led:out,pw,solemn:1});s.map={id,act,out,pw,solemn:1};s.log.push({w:s.week,t,ex,solemn:1});return s.map}}
 s.map={id,act,out,pw};if(t){s.log.push({w:s.week,t,ex});s.wk.push({led:out,pw})}return s.map}
// --- Inlägg
function target(k){return PRESETS.targets[k]||{n:COUNTRIES[k].n,t:'country',L:COUNTRIES[k].L}}
function compose(k,msg,tone,v,week,rate){const T=target(k),L=TPL[T.t][msg];let t=L[v%L.length].replaceAll('{n}',T.n).replaceAll('{L}',T.L||'').replaceAll('{w}',week).replaceAll('{r}',rate||25);
 t=t[0].toUpperCase()+t.slice(1);if(tone==='caps')t=t.toUpperCase();if(tone==='many')t='Many people are saying: '+t;if(tone==='night')t=t.replace(/[.!?]$/,'')+'... and by the way, I am wide awake and feel GREAT!';
 if(tone==='statesman')t='After careful consultation with my advisers: '+t.replace(/!/g,'.').replace(/\b[A-Z]{3,}\b/g,w=>w.toLowerCase());return t}
function postFx(s,k,msg,tone){const T=target(k),f={p:0,b:0,m:0,e:0},g={};let div=0,rel=0;
 if(T.t==='country'){if(msg==='threat'){f.b=3;f.e=3;rel=-12;div=4}if(msg==='insult'){f.b=2;f.e=4;rel=-9;div=3}if(msg==='tariff'){f.b=3;f.p=2;f.m=1;f.e=2;rel=-10;div=5}if(msg==='praise'){f.p=2;f.e=1;f.b=-1;rel=10}}
 if(T.t==='inst'){if(msg==='threat'){f.b=4;f.e=3;f.p=-1;g[T.g]=-5;div=4}if(msg==='insult'){f.b=3;f.e=4;g[T.g]=-3;div=3}if(msg==='praise'){f.b=-3;f.p=3;f.e=-2;g[T.g]=2}}
 if(T.t==='celeb'){if(msg==='insult'){f.e=5;f.p=-1;f.b=1;div=5}else{f.e=1;f.b=0;f.p=1}}
 if(T.t==='me'){if(msg==='brag'){f.e=8;f.b=1;f.p=-1;div=1}if(msg==='victim'){f.b=4;f.e=2;f.p=-1;div=2}if(msg==='deny'){f.p=1;f.e=1;f.b=0;div=-1}}
 const x={caps:1.3,many:1,night:1.6,statesman:.5}[tone];for(const q in f)f[q]=f[q]*x;div*=x;rel*=x;for(const q in g)g[q]*=x;
 if(tone==='many')f.b+=1;if(tone==='night'){f.p-=3}if(tone==='statesman'){f.p+=3;f.e-=4}
 for(const q in f)f[q]=Math.round(f[q]);for(const q in g)g[q]=Math.round(g[q]);
 return{f,g,rel:Math.round(rel),div:div*Math.pow(.86,s.outrage)}}
function sendPost(s,k,msg,tone,v){if(s.post||(tone==='statesman'&&s.res.e<35))return null;const P=postFx(s,k,msg,tone),T=target(k),text=compose(k,msg,tone,v,s.week,25);
 for(const q in P.f)s.res[q]=inc(s.res[q],P.f[q]);for(const q in P.g)hit(s,q,P.g[q]);
 if(T.t==='country'){s.countries[k].rel=clamp(s.countries[k].rel+P.rel);if(msg==='tariff'){s.countries[k].tariff=Math.max(25,s.countries[k].tariff);s.flags.prices=(s.flags.prices||0)+.35}}
 s.files=P.div>0?Math.max(Math.min(s.files,s.floor),s.files-P.div*.55):clamp(s.files-P.div);if(P.div>1)s.outrage++;
 const h=Math.floor(rnd(s)*40)+8;s.post={w:s.week,text,likes:h+'K',tone};s.feed.unshift(s.post);s.log.push({w:s.week,t:`Posted about ${T.n==='Myself'?'yourself':T.n}`,ex:'It was only a post.'});
 s.wk.push({led:P.div>1?`Your post about ${T.n==='Myself'?'yourself':T.n} fills the evening news. Nobody asks about anything else.`:`You post. It is read, liked, and forgotten by lunch.`,pw:'PRESIDENT’S POST BREAKS THE INTERNET'});return P}
function skipPost(s){if(!s.post){s.post={skip:1};s.res.e=clamp(s.res.e-6);s.res.p=clamp(s.res.p+1);s.wk.push({led:'You do not post this week. Three newspapers call the hospital.',pw:'PRESIDENT PLANNING SOMETHING HUGE'})}}
const msgsDone=s=>s.msgs.every(m=>m.done!==null),ready=s=>msgsDone(s)&&!!s.map&&!!s.post;
function endWeek(s){const R=s.res;R.e=clamp(R.e-5.5);R.b=clamp(R.b-3-(s.flags.prices||0));R.m=clamp(R.m-.8+(R.m<30?1.3:0));R.p=clamp(R.p-(R.p>55?1.5:.5));
 for(const k in s.countries){const c=s.countries[k];if(c.owned){R.m=clamp(R.m+({brand:1.5,governor:-1,troops:-2.5,new:-1.5}[c.owned]));R.e=clamp(R.e+1.5)}c.rel=clamp(c.rel+(c.rel<50?.6:-.3))}
 {const t=1.1+(s.flags.acosta?.9:0)+(s.flags.comey?.3:0);s.files=clamp(s.files+t);s.floor=Math.min(s.files,s.floor+t*.45)}
 const leak=100-PEOPLE[s.circle.chief].c;if(rnd(s)*100<leak*.35){R.p=clamp(R.p-2);s.wk.push({led:`A senior official who asked not to be named says the mood is "fine", which is how you learn that it is not.`,pw:'LEAKERS WILL BE FOUND'})}
 for(const q in R)R[q]=Math.round(R[q]*10)/10;
 if(!s.over)s.over=R.b<=0?'base':R.p<=0?'power':R.m<=0?'money':R.e<=0?'ego':s.files>=100?'files':null;
 s.last={week:s.week,items:s.wk,from:s.start,to:{...R,f:s.files}};if(!s.over&&s.week>=LAST)s.over='demo';return s.over}
function nextWeek(s){if(s.over)return;s.week++;beginWeek(s)}
if(typeof module!=='undefined')module.exports={newGame,choose,mapAct,sendPost,skipPost,endWeek,nextWeek,ready,locked,advChance,takeChance,postFx,compose,refuses,fireManual,EV,EVENTS,COUNTRIES,PEOPLE,PRESETS,GUARDS};
