// Ren spellogik utan DOM. Körs både i webbläsaren och i test.
const LAST=20,clamp=(n,a=0,b=100)=>Math.max(a,Math.min(b,n));
// Avtagande vinst: ju högre värde, desto mindre ger nästa framgång
const inc=(v,d)=>clamp(v+(d>0&&v>55?d*Math.max(.12,1-(v-55)/42):d));
EVENTS.forEach(e=>{const b=BRIEF[e.id];Object.assign(e,{title:b.title,at:b.at,what:b.what,why:b.why,say:b.say,did:b.did==null?null:[].concat(b.did)});e.ch.forEach((c,i)=>{[c.t,c.exp,c.risk]=b.ch[i]})});
const EV=Object.fromEntries(EVENTS.map(e=>[e.id,e]));
function rnd(s){s.seed=(s.seed+0x6D2B79F5)|0;let t=Math.imul(s.seed^s.seed>>>15,1|s.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const pick=(s,a)=>a[Math.floor(rnd(s)*a.length)];
function newGame(seed){const s={v:1,seed:seed||Math.floor(Math.random()*1e9),week:1,res:{p:46,b:68,m:62,e:72},files:4,floor:4,outrage:0,
 guards:Object.fromEntries(Object.keys(GUARDS).map(g=>[g,100])),circle:{ag:'sessions',chief:'priebus',nsa:'flynn',defense:'mattis',press:'spicer'},gone:[],
 countries:Object.fromEntries(Object.keys(COUNTRIES).map(c=>[c,{step:0,rel:COUNTRIES[c].ally?72:45,tariff:0,owned:null,ally:COUNTRIES[c].ally||0,inf:0,heat:0,base:0}])),
 marks:[],flags:{},queue:[],used:{},log:[],feed:[],news:[],last:null,over:null,msgs:[],map:null,post:null,start:null};
 beginWeek(s);return s}
function beginWeek(s){s.start={...s.res,f:s.files};s.wk=[];s.map=null;s.post=null;s.msgs=[];
 const ok=e=>!s.used[e.id]&&(!e.cond||e.cond(s));
 const add=(e,ctx)=>{if(s.msgs.length<2){if(!e.rep)s.used[e.id]=1;s.msgs.push({id:e.id,ctx:ctx||{},done:null});return true}return false};
 EVENTS.filter(e=>e.w===s.week&&ok(e)).forEach(e=>add(e));
 const due=s.queue.filter(q=>q.w<=s.week);s.queue=s.queue.filter(q=>q.w>s.week);
 for(const q of due){const e=EV[q.id];if(!e.rep&&!q.force&&s.used[e.id])continue;if(e.cond&&!e.cond(s))continue;const qc=q.ctx&&q.ctx.c&&s.countries[q.ctx.c];if(qc&&((q.id==='retaliate'&&!qc.tariff)||(q.id!=='owned'&&qc.owned)))continue;if(!add(e,q.ctx))s.queue.push({...q,w:s.week+1})}
 const own=Object.keys(s.countries).filter(c=>s.countries[c].owned);
 if(own.length&&s.msgs.length<2&&rnd(s)<.3)add(EV.unrest,{c:pick(s,own)});
 if(s.week>=4&&s.msgs.length<2&&s.week-(s.flags.flat||-9)>5&&rnd(s)<.16){const o=Object.keys(s.countries).filter(c=>!s.countries[c].owned&&!['nk','iran','cuba','venezuela'].includes(c));if(o.length&&!s.msgs.some(m=>EV[m.id].solemn)){s.flags.flat=s.week;add(EV.flatter,{c:pick(s,o)})}}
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
 if(c.fire)hire(s,c.fire[0],c.fire[1]);if(c.own&&ctx.c)s.countries[ctx.c].owned=c.own;
 const x=ctx.c&&s.countries[ctx.c];if(x&&c.crel)x.rel=clamp(x.rel+c.crel);if(x&&c.tar==='off')x.tariff=0;if(x&&c.tar==='up'){x.tariff=x.tariff<25?25:50;s.flags.prices=(s.flags.prices||0)+.3;if(rnd(s)<.35)s.queue.push({w:s.week+3,id:'retaliate',ctx:{c:ctx.c}})}
 if(c.allies)for(const k in s.countries)if(s.countries[k].ally)s.countries[k].rel=clamp(s.countries[k].rel+c.allies);if(c.bloc!=null)s.flags.bloc=c.bloc;
 if(c.fireNext){const n=Object.keys(PEOPLE).find(k=>PEOPLE[k].r===c.fireNext&&k!==s.circle[c.fireNext]&&!s.gone.includes(k));if(n)hire(s,c.fireNext,n)}}
function hit(s,g,d){const a=s.guards[g];s.guards[g]=clamp(a+d);if(a>=60&&s.guards[g]<60){s.res.p=clamp(s.res.p+6);s.wk.push({ok:1,led:`The ${GUARDS[g]==='Free press'?'free press':GUARDS[g]} no longer stands in your way. It no longer stands in anyone else’s, either.`,pw:`${GUARDS[g].toUpperCase()} FINALLY COOPERATING`})}}
function hire(s,role,id){const old=s.circle[role];if(old===id)return;s.gone.push(old);s.circle[role]=id;if(PEOPLE[old].c>=50||PEOPLE[old].l<50)s.queue.push({w:s.week+3+Math.floor(rnd(s)*3),id:'book',ctx:{x:old}})}
function fireManual(s,role,id){if(s.fired===s.week)return false;const o=s.circle[role];s.fired=s.week;hire(s,role,id);s.res.e=clamp(s.res.e+4);s.res.p=clamp(s.res.p-3);
 s.log.push({w:s.week,t:`Fired ${PEOPLE[o].n}`,ex:'It was time for some new energy.'});s.wk.push({led:`${PEOPLE[o].n} is out as ${ROLES[role]}. ${PEOPLE[id].n} is in.`,pw:`${PEOPLE[o].n.split(' ').pop().toUpperCase()} LEAVES TO SPEND TIME WITH LAWYER`});return true}
const plain=t=>t.replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g,(_,a,b)=>b||a);
function fill(t,ctx){if(!t)return t;const c=ctx.c&&COUNTRIES[ctx.c].n,x=ctx.x&&PEOPLE[ctx.x].n;return t.replaceAll('{L}',ctx.c?COUNTRIES[ctx.c].L:'').replaceAll('{c}',c||'').replaceAll('{C}',(c||'').toUpperCase()).replaceAll('{x}',x||'')}
function choose(s,i,j){const m=s.msgs[i],e=EV[m.id],c=e.ch[j];if(m.done!==null||locked(s,c))return null;m.done=j;const old=JSON.stringify([s.res,s.files]);apply(s,c,m.ctx);{const[a,f]=JSON.parse(old);m.d={};for(const k in a)m.d[k]=Math.round(s.res[k]-a[k]);m.d.f=Math.round(s.files-f)}if(SCRAWL[e.id+','+j])s.marks.push(e.id+','+j);
 if(c.hit){const o=s.circle[c.hit];s.res.p=clamp(s.res.p-(PEOPLE[o].c>60?3:0))}
 s.log.push({w:s.week,t:fill(plain(c.t),m.ctx),ex:c.ex,sane:!!c.sane,solemn:!!e.solemn});s.wk.push({led:fill(c.out,m.ctx),pw:fill(c.pw,m.ctx),solemn:!!e.solemn});return c}
// --- Kartan
function advChance(s,id){const c=s.countries[id],d=COUNTRIES[id];return Math.round(clamp(96-c.step*9-d.res*.32+s.res.p*.22+(c.tariff>=25?10:0)+(PEOPLE[s.circle.nsa].c-50)*.1-c.rel*.05+c.inf*.25+(c.base?8:0)-(c.ally?(s.flags.bloc||0)*7:0),8,95))}
function takeChance(s,id,how){const c=s.countries[id],d=COUNTRIES[id],D=PEOPLE[s.circle.defense],N=PEOPLE[s.circle.nsa];let v;
 if(how==='buy')v=68-d.res*.6+s.res.m*.25+c.rel*.12;if(how==='squeeze')v=52-d.res*.5+c.tariff*.5+s.res.m*.15;
 if(how==='friend')v=50-d.res*.45+s.res.p*.3+(100-s.guards.justice)*.15+(N.l-50)*.1;if(how==='invade')v=62-d.res*.4+D.c*.25+s.res.p*.1;
 if(d.nuke&&how!=='invade')v-=15;v+=c.inf*(how==='friend'?.6:.15)+(c.base&&how==='invade'?12:0)-(c.ally?(s.flags.bloc||0)*8:0);return Math.round(clamp(v,2,85))}
const HOW={buy:{n:'Buy it',d:'Costs a fortune. Nobody dies.',ex:'You paid for it.'},squeeze:{n:'Squeeze it',d:'Tariffs until they sign.',ex:'They signed it themselves.'},friend:{n:'Install a friend',d:'A new leader asks you to stay.',ex:'You were invited.'},invade:{n:'Send the military',d:'Fast, loud and permanent.',ex:'It would be over in a week.'}};
function refuses(s){const D=PEOPLE[s.circle.defense];return D.l<50&&s.guards.military>60}
// Drag mot ett land. fx visas i gränssnittet, why() ger skälet när draget är låst
const ACTS={
 tariff:{g:'trade',n:(d,a)=>`${a}% tariff on everything`,e:(d,a)=>a===10?'A small tax. Annoying, and rarely answered.':a===25?`Shops at home raise prices. ${d.n} will be angry.`:'A trade war. Money now, higher prices every week.',r:(d,a)=>a>10&&`${d.n} may hit back with its own tariff`,fx:a=>({b:2,p:1,m:2*a/25,e:2}),rel:a=>-10*a/25,why:(s,c,d,a)=>d.embargo?'There is hardly any trade left to tax. It is already sanctioned.':c.tariff===a?'You already have this tariff.':0},
 goods:{g:'trade',n:d=>`Tax only ${d.good||'one product'}`,e:d=>`A tariff on ${d.good}. Loud headline, little damage.`,fx:()=>({b:2,e:3}),rel:()=>-5,why:(s,c,d)=>d.embargo?'There is nothing to tax.':c.goods?'Already taxed.':0,
  out:d=>`You put a tariff on ${d.good} from ${d.n}. Experts look up how much ${d.good} that is.`,pw:d=>`${d.good.toUpperCase()} ON NOTICE`,ex:'It was only one product.',do:c=>{c.goods=1}},
 deal:{g:'trade',n:()=>'Negotiate a trade deal',e:()=>'You remove your tariffs and get money and calm in return. It takes patience.',fx:()=>({m:6,p:3,e:-4,b:-1}),rel:()=>12,why:(s,c,d)=>d.embargo?'Sanctions are in the way.':c.rel<40?`Relations are too bad. They need to reach 40 (now ${Math.round(c.rel)}).`:c.deal?'You already have a deal.':0,
  out:d=>`${d.n} signs. The deal is mostly the old deal with your name on it, which was the main demand.`,pw:d=>`GREATEST DEAL EVER WITH ${d.n.toUpperCase()}`,ex:'You read most of it.',do:c=>{c.deal=1;c.tariff=0;c.goods=0}},
 charm:{g:'ally',n:d=>`Call and flatter ${d.L}`,e:()=>'Better relations. Useful before a deal or a pact.',fx:d=>({p:2,e:3}),rel:()=>14,why:()=>0},
 pact:{g:'ally',n:()=>'Sign a defense pact',e:d=>`${d.n} becomes an ally. You promise to defend each other.`,fx:()=>({p:6,b:-2,m:-2}),rel:()=>8,why:(s,c,d)=>c.ally?'Already your ally.':c.rel<60?`They don’t trust you enough. Relations need to reach 60 (now ${Math.round(c.rel)}).`:0,
  out:d=>`You and ${d.n} promise to defend each other. Both sides quietly check what they have promised.`,pw:d=>`${d.n.toUpperCase()} JOINS THE WINNING TEAM`,ex:'It was good to have friends.',do:c=>{c.ally=1}},
 base:{g:'ally',n:()=>'Ask for a military base',e:()=>'Your soldiers move in. It makes every later move here easier.',r:()=>'They may wonder why you need it',fx:()=>({p:4,m:-4,e:1}),rel:()=>-4,why:(s,c)=>c.base?'You already have one.':!c.ally?'Only allies allow it.':c.rel<50?`Relations need to reach 50 (now ${Math.round(c.rel)}).`:0,
  out:d=>`${d.n} lends you a field. By Friday it has a runway, a fence and a burger restaurant.`,pw:d=>`TROOPS WELCOMED WITH FLOWERS IN ${d.n.toUpperCase()}`,ex:'They said yes.',do:c=>{c.base=1}},
 pay:{g:'ally',n:()=>'Demand money for protection',e:()=>'Pay us, or we might not come. Your voters love it.',r:()=>'Your other allies hear it too',fx:()=>({m:7,b:4,e:3}),rel:()=>-18,why:(s,c)=>!c.ally?'You are not protecting them.':c.rel<25?'They no longer believe you would come.':0,
  out:d=>`${d.n} pays. It also orders a book about how to manage without you.`,pw:d=>`${d.n.toUpperCase()} FINALLY PAYS THE BILL`,ex:'Protection costs money.',all:-4},
 nato:{g:'ally',n:()=>'Leave NATO',e:()=>'You end the alliance with Europe and Canada. It cannot be undone.',r:()=>'Your allies will join forces, and Russia will be pleased',fx:()=>({b:7,p:4,e:8}),rel:()=>-15,why:(s,c,d)=>!d.nato?'Not a NATO country.':s.flags.natoOut?'You have already left.':0,
  out:()=>'Seventy years end with a signature. In Brussels they take down one flag. In Moscow somebody buys a round.',pw:()=>'FREE AT LAST',ex:'They weren’t paying anyway.',do:(c,s)=>{s.flags.natoOut=1;for(const k in COUNTRIES)if(COUNTRIES[k].nato){s.countries[k].ally=0;s.countries[k].rel=clamp(s.countries[k].rel-20)}s.countries.russia.rel=clamp(s.countries.russia.rel+20);s.flags.bloc=2;hit(s,'military',-12);hit(s,'congress',-6)}},
 oppose:{g:'secret',n:()=>'Fund the opposition',e:d=>`Money to those who want ${d.L} gone. Makes it much easier to install a friend.`,fx:()=>({m:-2,p:1}),rel:()=>0,inf:22,heat:26,why:0,out:d=>`A foundation nobody has heard of gives a grant to a party nobody has heard of. ${d.n} begins to hear of both.`,ex:'It was a foundation.'},
 rumor:{g:'secret',n:()=>'Spread a rumor',e:d=>`Cheap. Makes ${d.L} weaker and your demands easier.`,fx:()=>({e:3}),rel:()=>-3,inf:12,heat:14,why:0,out:d=>`People are saying something about ${d.L}. By Thursday they are the same people who asked who is saying it.`,ex:'You only asked questions.'},
 bribe:{g:'secret',n:()=>'Bribe a minister',e:()=>'Expensive. Much better relations, for reasons nobody mentions.',fx:()=>({m:-7,p:2}),rel:()=>18,inf:10,heat:22,why:0,out:d=>`A minister in ${d.n} buys a boat and changes his mind, in that order.`,ex:'It was a gift between friends.'},
 tap:{g:'secret',n:()=>'Listen to their phones',e:d=>`You find out what ${d.L} says about you. Useful, and painful.`,fx:()=>({p:3,e:-3}),rel:()=>0,inf:16,heat:18,why:0,out:d=>`You read what ${d.L} says about you in private. It is mostly about lunch. You find that worse.`,ex:'Everybody listens.'}};
const blocked=(s,id,a,arg)=>{const A=ACTS[a],c=s.countries[id];if(!A)return 0;if(c.owned)return'It is already yours.';return(A.why&&A.why(s,c,COUNTRIES[id],arg))||0};
function mapAct(s,id,act,arg){if(s.map||blocked(s,id,act,arg))return null;const c=s.countries[id],d=COUNTRIES[id];let out,pw,ex,t;const R=s.res;
 const add=(p,b,m,e)=>{R.p=inc(R.p,p);R.b=inc(R.b,b);R.m=inc(R.m,m);R.e=inc(R.e,e)};
 if(act==='skip'){out=null;t=null;add(0,0,1,-1)}
 if(act==='tariff'){c.tariff=arg;c.deal=0;if(rnd(s)*100<(arg>=50?75:arg>=25?50:10)+(d.res-60)*.3)s.queue.push({w:s.week+1+Math.floor(rnd(s)*2),id:'retaliate',ctx:{c:id}});const u=arg/25;add(1,2,2*u,2);c.rel=clamp(c.rel-10*u);s.flags.prices=(s.flags.prices||0)+u*.35;hit(s,'congress',s.flags.tariffpower?-1:-3);t=`${arg}% tariff on ${d.n}`;out=`A ${arg}% tariff on ${d.n}. The Treasury collects it from American importers, who collect it from everyone.`;pw=`${d.n.toUpperCase()} PAYS UP`;ex='They would pay for it, not us.'}
 if(act==='charm'){c.rel=clamp(c.rel+14);add(2,0,0,3);t=`Charmed ${d.L}`;out=`You call ${d.L} and talk for an hour. ${d.of||d.n} manages to say almost four sentences.`;pw=`${d.L.split(' ').pop().toUpperCase()}: HE’S THE BEST`;ex='You were being friendly.'}
 if(ACTS[act]&&ACTS[act].out){const A=ACTS[act],f=A.fx(d);add(f.p||0,f.b||0,f.m||0,f.e||0);c.rel=clamp(c.rel+A.rel());if(A.all)for(const k in s.countries)if(k!==id&&s.countries[k].ally)s.countries[k].rel=clamp(s.countries[k].rel+A.all);
  if(A.inf){c.inf=clamp(c.inf+A.inf,0,70);c.heat=clamp(c.heat+A.heat)}if(A.do)A.do(c,s);t=`${A.n(d)}: ${d.n}`;out=A.out(d);pw=A.pw&&A.pw(d);ex=A.ex}
 if(act==='back'){const st=c.step;c.step=0;add(-2-st,-1,0,3);c.rel=clamp(c.rel+10);t=`Backed off ${d.n}`;out=`You drop the demand and announce a "framework" with ${d.n}. ${d.of||d.n} asks what is in it. You say it is a framework.`;pw=`TOTAL VICTORY OVER ${d.n.toUpperCase()}`;ex='You got a framework.'}
 if(act==='advance'){const ch=advChance(s,id),ok=rnd(s)*100<ch;const k=c.step+1;c.rel=clamp(c.rel-6-4*k);
  if(ok){c.step=k;add(k,1+(k>2?-2:0),-k,4+k);if(k>=3&&c.ally)hit(s,'military',-2);
   out=[,d.j,`You say it again without smiling: the United States needs ${d.n}. ${d.L} releases a statement containing the word "sovereignty" six times.`,`Maps are printed with the new border. Aid is frozen and ships are "in the area". Someone in the room says "hypothetically" for the last time.`,`${d.L} has until Friday. You don’t say what happens on Friday. Neither does anyone here.`][k];
   pw=[,`${d.n.toUpperCase()}? WHY NOT!`,`${d.n.toUpperCase()} WANTS IN, SOURCES SAY`,`${d.n.toUpperCase()} FEELS THE HEAT`,`CLOCK TICKING FOR ${d.n.toUpperCase()}`][k];ex=[,'It was only a joke.','You only said it out loud.','It was only pressure.','It was only a deadline.'][k];t=`${STEPS[k]}: ${d.n}`}
  else{add(-2-k,k>2?-2:0,0,-4-k);out=d.c;pw=`${d.n.toUpperCase()} PLAYS HARD TO GET`;ex='They were not ready yet.';t=`Pushed ${d.n}`}}
 if(act==='take'){const how=arg,ch=takeChance(s,id,how);if(how==='invade'&&refuses(s)){add(-5,-1,0,-9);hit(s,'military',6);t=`Ordered troops to ${d.n}`;out=`${PEOPLE[s.circle.defense].n} listens to the order and does not repeat it. "We will study that, sir." By evening nothing has moved.`;pw='GENERALS STUDYING BOLD PLAN';ex='The generals were only advising.'}
  else{const ok=rnd(s)*100<ch;t=`${HOW[how].n}: ${d.n}`;ex=HOW[how].ex;const cost={buy:-Math.round(d.price*.5),squeeze:-6,friend:-4,invade:-14}[how];
   for(const k in s.countries)if(k!==id&&s.countries[k].ally)s.countries[k].rel=clamp(s.countries[k].rel-(c.ally?22:how==='invade'?10:4));
   if(how==='invade'){hit(s,'congress',-12);hit(s,'military',-6)}
   if(ok){c.owned='new';c.step=5;add(12,how==='invade'?-4:4,cost,16);s.queue.push({w:s.week+1,id:'owned',ctx:{c:id},force:1});
    out={buy:`${d.of||d.n} signs. The price is not disclosed, except by you, twice, with different numbers. ${d.n} is ours.`,squeeze:`The shelves in ${d.n} are empty and then there is a signature. ${d.n} is ours.`,friend:`A new leader of ${d.n} appears on a balcony and thanks you by name. He mispronounces the capital. ${d.n} is ours.`,invade:`It takes nine days. The number of dead is given by three offices, and they do not match. ${d.n} is ours.`}[how];pw=`WELCOME, ${d.n.toUpperCase()}!`}
   else{c.step=2;c.rel=clamp(c.rel-25);add(-10,how==='invade'?-9:-4,Math.round(cost*(how==='buy'?.15:1)),-12);if(how==='invade'&&d.nuke){s.over='nuclear'}
    out={buy:`${d.of||d.n} reads the offer aloud in parliament. There is laughter, then a vote. The vote is unanimous.`,squeeze:`${d.n} finds other customers. They were surprisingly easy to find.`,friend:`Your friend in ${d.n} gives one speech and then asks for asylum. He is at your golf club.`,invade:`The landing fails. Coffins come home at night, so that there are no pictures.`}[how];pw=`${d.n.toUpperCase()} WILL REGRET THIS`}}
  if(how==='invade'){s.wk.push({led:out,pw,solemn:1});s.map={id,act,out,pw,solemn:1};s.log.push({w:s.week,t,ex,solemn:1});return s.map}}
 s.map={id,act,arg,out,pw};if(t){s.log.push({w:s.week,t,ex});s.wk.push({led:ACTS[act]&&ACTS[act].inf?null:out,pw})}return s.map}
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
function sendPost(s,k,msg,tone,v){if(s.post||(msg==='tariff'&&COUNTRIES[k]&&COUNTRIES[k].embargo)||(tone==='statesman'&&s.res.e<35))return null;const P=postFx(s,k,msg,tone),T=target(k),text=compose(k,msg,tone,v,s.week,25);
 for(const q in P.f)s.res[q]=inc(s.res[q],P.f[q]);for(const q in P.g)hit(s,q,P.g[q]);
 if(T.t==='country'){s.countries[k].rel=clamp(s.countries[k].rel+P.rel);if(msg==='tariff'){s.countries[k].tariff=Math.max(25,s.countries[k].tariff);if(rnd(s)<.5)s.queue.push({w:s.week+1,id:'retaliate',ctx:{c:k}});s.flags.prices=(s.flags.prices||0)+.35}}
 s.files=P.div>0?Math.max(Math.min(s.files,s.floor),s.files-P.div*.55):clamp(s.files-P.div);if(P.div>1)s.outrage++;
 const h=Math.floor(rnd(s)*40)+8;s.post={w:s.week,text,likes:h+'K',tone};s.feed.unshift(s.post);s.log.push({w:s.week,t:`Posted about ${T.n==='Myself'?'yourself':T.n.replace(/^(The|A) /,x=>x.toLowerCase())}`,ex:'It was only a post.'});
 s.wk.push({led:P.div>1?`Your post about ${T.n==='Myself'?'yourself':T.n.replace(/^(The|A) /,x=>x.toLowerCase())} fills the evening news. Nobody asks about anything else.`:`You post. It is read, liked, and forgotten by lunch.`,pw:'PRESIDENT’S POST BREAKS THE INTERNET'});return P}
function skipPost(s){if(!s.post){s.post={skip:1};s.res.e=clamp(s.res.e-6);s.res.p=clamp(s.res.p+1);s.wk.push({led:'You do not post this week. Three newspapers call the hospital.',pw:'PRESIDENT PLANNING SOMETHING HUGE'})}}
const msgsDone=s=>s.msgs.every(m=>m.done!==null),ready=msgsDone;
function endWeek(s){if(!s.map)mapAct(s,'uk','skip');if(!s.post)skipPost(s);const R=s.res;R.e=clamp(R.e-5.5);R.b=clamp(R.b-3-(s.flags.prices||0));R.m=clamp(R.m-.4+(R.m<35?1.6:0));R.p=clamp(R.p-(R.p>55?1.5:.5));
 {const A=Object.values(s.countries).filter(c=>c.ally&&!c.owned),avg=A.reduce((n,c)=>n+c.rel,0)/(A.length||1);if(A.length>1&&avg<56&&s.week-(s.flags.blocW||-9)>7){s.flags.blocW=s.week;s.flags.bloc=Math.max(1,s.flags.bloc||0);s.queue.push({w:s.week+1,id:'bloc'})}}
 for(const k in s.countries){const c=s.countries[k];if(c.heat){if(rnd(s)*100<c.heat*(.5-PEOPLE[s.circle.nsa].c*.003)){c.heat=0;c.inf=Math.round(c.inf*.4);c.rel=clamp(c.rel-20);s.queue.push({w:s.week+1,id:'exposed',ctx:{c:k}})}else c.heat=clamp(c.heat-2)}if(c.owned){R.m=clamp(R.m+({brand:1.5,governor:-1,troops:-2.5,new:-1.5}[c.owned]));R.e=clamp(R.e+1.5)}c.rel=clamp(c.rel+(c.rel<50?.6:-.3))}
 {const t=1.1+(s.flags.acosta?.9:0)+(s.flags.comey?.3:0);s.files=clamp(s.files+t);s.floor=Math.min(s.files,s.floor+t*.45)}
 const leak=100-PEOPLE[s.circle.chief].c;if(rnd(s)*100<leak*.35){R.p=clamp(R.p-2);s.wk.push({led:`A senior official who asked not to be named says the mood is "fine", which is how you learn that it is not.`,pw:'LEAKERS WILL BE FOUND'})}
 for(const q in R)R[q]=Math.round(R[q]*10)/10;
 if(!s.over)s.over=R.b<=0?'base':R.p<=0?'power':R.m<=0?'money':R.e<=0?'ego':s.files>=100?'files':null;
 s.last={week:s.week,items:s.wk,from:s.start,to:{...R,f:s.files}};if(!s.over&&s.week>=LAST)s.over='demo';return s.over}
function nextWeek(s){if(s.over)return;s.week++;beginWeek(s)}
if(typeof module!=='undefined')module.exports={ACTS,blocked,newGame,choose,mapAct,sendPost,skipPost,endWeek,nextWeek,ready,locked,advChance,takeChance,postFx,compose,refuses,fireManual,EV,EVENTS,COUNTRIES,PEOPLE,PRESETS,GUARDS};
