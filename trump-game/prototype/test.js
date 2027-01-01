// node test.js [spelstil] : spelar tusentals omgångar automatiskt och kontrollerar regler och balans
const fs=require('fs'),p=__dirname+'/src/';const m={exports:{}};new Function('module',['data','briefs','rules','leaders','tower','year','forces','plan','engine','worlds','life','golf'].map(f=>fs.readFileSync(p+f+'.js','utf8')).join('\n'))(m);const G=m.exports,assert=require('assert');
const R=a=>a[Math.floor(Math.random()*a.length)];
const net=c=>Object.values(c.fx||{}).reduce((a,b)=>a+b,0);
const bots={
 random:{c:(s,o)=>R(o),map(s){const id=R(Object.keys(G.COUNTRIES)),c=s.countries[id];const a=R(['skip','advance','advance',...Object.keys(G.ACTS)]);if(c.owned||a==='skip')return['x'];if(a==='advance'&&c.step===4)return[id,'take',R(['buy','squeeze','friend','invade'])];return[id,a,R([10,25,50])]},post(s){const k=R([...Object.keys(G.PRESETS.targets),...Object.keys(G.COUNTRIES)]);const t=(G.PRESETS.targets[k]||{t:'country'}).t;return[k,R(Object.keys(G.PRESETS.msgs[t])),R(['caps','many','night'])]}},
 balanced:{c:(s,o)=>{const w=Object.fromEntries(Object.entries(s.res).map(([k,v])=>[k,v<25?3:v<45?1.5:.7]));return o.slice().sort((a,b)=>sc(b)-sc(a))[0];function sc(c){return Object.entries(c.fx||{}).reduce((n,[k,v])=>n+v*w[k],0)}},map(s){const c=s.countries.panama;if(!c.owned){return c.step===4?['panama','take','buy']:['panama','advance']}return['uk','charm']},post(s){return s.res.e<45?['me','brag','many']:s.res.p<35?['press','praise','statesman']:['press','threat','caps']}},
 schemer:{c:(s,o)=>o[0],map(s){const c=s.countries.venezuela;if(c.owned)return['uk','charm'];if(c.step===4)return['venezuela','take','friend'];return s.week%2?['venezuela',R(['oppose','rumor','tap'])]:['venezuela','advance']},post:s=>s.res.e<45?['me','brag','many']:s.res.p<35?['press','praise','statesman']:['press','threat','caps']},
 hawk:{pre(s){if(s.circle.defense==='mattis'&&s.week>=4)G.fireManual(s,'defense','pompeo')},c:(s,o)=>o[0],map(s){for(const id of['panama','greenland','venezuela','cuba']){const c=s.countries[id];if(!c.owned)return c.step===4?[id,'take','invade']:[id,'advance']}return['x']},post:()=>['dems','threat','night']},
 sane:{c:(s,o)=>o.find(c=>c.sane)||o[o.length-1],map:()=>['uk','charm'],post:s=>s.res.e<45?['me','brag','many']:['me','victim','many']}};
const seen=new Set(),used={},built={};
for(const k in G.SK)assert(G.SK[k].n&&G.SK[k].d&&G.SK[k].i&&(G.SK[k].f<4||G.SK[k].price),'våning '+k);
for(const e of G.EVENTS){assert(e.title&&e.what&&e.why&&e.say&&e.at,'beskrivning saknas '+e.id);for(const c of e.ch)assert(c.t&&c.exp&&c.out&&c.ex,'val saknar text '+e.id)}
const bad=x=>/\{[cCLx]\}|undefined|NaN/.test(x);
for(const b in bots){if(process.argv[2]&&process.argv[2]!==b)continue;const N=b==='random'?900:400,end={},sum={p:0,b:0,m:0,e:0,f:0};let gr=0,hi=0,own=0,wk=0,done=0,guard=0;
 for(let i=0;i<N;i++){const s=G.newGame(i+1);let n=0;while(!s.over&&n++<70){for(let g=0;G.floors(s)&&g<9;g++){const o=Object.keys(G.SK).filter(k=>!G.shut(s,k));if(!o.length)break;const k=b==='random'?R(o):o[0];assert(G.build(s,k));built[k]=(built[k]||0)+1}assert(G.floors(s)>=0);if(s.goals.pitch.length)G.pickGoal(s,s.goals.pitch[0]);assert(s.goals.week&&s.great>=0&&s.great<=100&&s.hist>=0&&s.hist<=100);assert(s.msgs.length>=0&&s.msgs.length<=2+s.msgs.filter(m=>/^last_/.test(m.id)).length);
   bots[b].pre&&bots[b].pre(s);s.msgs.forEach((x,i)=>{const e=G.EV[x.id];seen.add(x.id);const o=e.ch.filter(c=>!G.locked(s,c));assert(o.length,'låst kort '+e.id);G.choose(s,i,e.ch.indexOf(bots[b].c(s,o)))});
   const a=bots[b].map(s);a[0]==='x'?G.mapAct(s,'uk','skip'):(G.mapAct(s,...a)?used[a[1]]=(used[a[1]]||0)+1:0);const q=bots[b].post(s);if(!G.sendPost(s,...q,i))G.skipPost(s);
   assert(G.ready(s));G.endWeek(s);for(const i of s.last.items)assert(!bad((i.led||'')+(i.pw||'')),JSON.stringify(i));for(const l of s.log)assert(!bad(l.t+l.ex),JSON.stringify(l));for(const k in s.res)assert(s.res[k]>=0&&s.res[k]<=100&&!Number.isNaN(s.res[k]),k);JSON.parse(JSON.stringify(s));if(!s.over)G.nextWeek(s)}
  assert(s.over);end[s.over]=(end[s.over]||0)+1;wk+=s.week;gr+=s.great;hi+=s.hist;own+=Object.values(s.countries).filter(c=>c.owned).length;guard+=Object.values(s.guards).reduce((a,b)=>a+b)/6;if(s.over==='demo'){done++;for(const k in s.res)sum[k]+=s.res[k];sum.f+=s.files}}
 console.log(b.padEnd(9),'klarar året:',(done/N*100).toFixed(0)+'%','snitt vecka',(wk/N).toFixed(1),'storhet',(gr/N).toFixed(0),'historiker',(hi/N).toFixed(0),'länder',(own/N).toFixed(2),'spärrar',(guard/N).toFixed(0),'slut',JSON.stringify(end),'medel',Object.entries(sum).map(([k,v])=>k+':'+(v/(done||1)).toFixed(0)).join(' '))}
console.log('aldrig sedda kort:',G.EVENTS.map(e=>e.id).filter(x=>!seen.has(x)));
console.log('drag:',JSON.stringify(used));

console.log('våningar:',JSON.stringify(built));

// --- Regler, dörrar, minne, livsmål och att varje spel blir sitt eget
{const NG=(sd,n)=>G.newGame(sd,n);const s=NG(5,0),id=G.EVENTS.find(e=>e.ch.some((c,j)=>G.RB[e.id+','+j]||c.rule)).id;
 for(const e of G.EVENTS)e.ch.forEach((c,j)=>{const r=G.RB[e.id+','+j]||c.rule;assert(!r||G.RULES[r],'regel saknas '+e.id);for(const k of[c.shuts,c.door])assert(!k||G.DOORS[k],'dörr saknas '+e.id);for(const[,l]of c.later||[])assert(G.EV[l],'följd saknas '+l)});
 for(const k in G.RULES){const r=G.RULES[k];assert(r.y&&r.k&&r.t&&r.w&&r.h&&r.b&&r.r&&r.wiki&&r.n,'regeltext '+k)}
 for(const k in G.COUNTRIES){const A=G.AIMS[k];assert(A.a&&A.s.length===3&&A.d,'mål saknas '+k)}
 // En regel räknas en gång, en ledare minns, och en stängd dörr förblir stängd
 G.mapAct(s,'mexico','tariff',25);assert(s.rb.taxes&&G.crossed(s)>=1&&s.countries.mexico.mem.length);const n=G.crossed(s);s.map=null;G.mapAct(s,'canada','tariff',10);assert(G.crossed(s)===n);
 s.map=null;G.mapAct(s,'uk','nato');assert(s.doors.nato);s.map=null;s.countries.poland.ally=0;assert(/NATO/.test(G.blocked(s,'poland','pact')),'dörren ska vara stängd');
 // Samma frö ger samma spel, olika frön olika kalendrar
 assert(JSON.stringify(NG(9,1))===JSON.stringify(NG(9,1)));assert(JSON.stringify(NG(9,1).cal)!==JSON.stringify(NG(10,1).cal));
 let same=0;for(let i=0;i<200;i++){const O=G.offers(i);assert(O.length===4&&new Set(O.map(o=>o.twist)).size===4);if(JSON.stringify(O)===JSON.stringify(G.offers(i+1)))same++}assert(same<3);
 {let W=0,gr=0;for(let i=1;i<=60;i++){const s=G.newGame(i,i%4);while(!s.over){if(G.canGolf(s)){const w=s.week,n0=s.real.n,g=G.playGolf(s);W+=g.wk.length;if(!g.why||!g.wk.length||(!s.over&&s.week!==w+g.wk.length))throw Error('golf '+i);if(s.life==='real'&&s.real.n!==n0)throw Error('golf avgjorde ett verkligt val');if(/undefined|NaN|\{[cLx]\}/.test(JSON.stringify(g)))throw Error('golftext '+i);if(!s.over&&g.why.k==='event'&&G.canGolf(s))throw Error('golf stannade inte '+i);continue}
 s.msgs.forEach((m,k)=>{if(m.done===null){const e=G.EV[m.id];G.choose(s,k,e.ch.findIndex(c=>!G.locked(s,c)))}});G.endWeek(s);if(!s.over)G.nextWeek(s)}gr+=s.great}console.log('golf: ok,',Math.round(W/60),'veckor per spel')}
{const Y=Object.keys(G.CITY);let no=0,card=0;for(let i=1;i<=80;i++){const s=G.newGame(i*13,i%4);let x=i;const r=()=>(x=(x*16807)%2147483647)/2147483647,R=a=>a[Math.floor(r()*a.length)];while(!s.over){const k=R(['ice','army','guard','out','recruit','guard','station','recall']);if(k==='station'||k==='recall')G.mapAct(s,R(Object.keys(s.countries)),k);else{const n=s.msgs.length,h=G.HOME_ACTS[k]&&r()<.5?G.homeMove(s,k):G.CITY_ACTS[k]?G.homeMove(s,k,R(Y)):G.homeMove(s,k);if(h&&h.refused){no++;if(s.msgs.length!==n+1||s.msgs[n].id!=='f_refuse')throw Error('generalens nej saknas')}}
 s.msgs.forEach((m,j)=>{if(m.done===null){const e=G.EV[m.id];if(/^f_/.test(m.id))card++;const o=e.ch.map((_,q)=>q).filter(q=>!G.locked(s,e.ch[q]));G.choose(s,j,R(o))}});const f=G.F(s);if(f.army<0||f.guard<0||Object.values(f.at).some(n=>n<1)||Object.values(f.city).some(c=>c.ice<0||c.army<0))throw Error('styrkor '+i);G.endWeek(s);if(/undefined|NaN|\{(city|q|x|c)\}/.test(JSON.stringify([s.last,s.force,s.log])))throw Error('styrketext '+i);if(!s.over)G.nextWeek(s)}}if(!no||!card)throw Error('styrkorna används inte');console.log('styrkor: ok,',no,'nej,',card,'kort')}
console.log('regler, dörrar, minne och livsmål: ok')}

// Det som inte syns får aldrig fälla någon utan sista varslet, och planerna ska ha datum och källa
{let fall=0,warn=0;for(let i=1;i<=300;i++){const s=G.newGame(i*17,i%4);let seen={};while(!s.over){s.msgs.forEach((m,j)=>{const q=/^last_(.)/.exec(m.id);if(q){seen[q[1]]=s.week;warn++}for(let k=0;k<5;k++)if(G.choose(s,j,(k+i)%G.EV[m.id].ch.length))break});if(i%3===0)s.res.p=Math.max(1,s.res.p-9);if(i%3===1)s.res.b=Math.max(1,s.res.b-9);G.endWeek(s);const q={power:'p',base:'b',ego:'e'}[s.over];if(q){fall++;assert(s.week-(seen[q]||-99)<=10,'föll utan varsel: '+s.over+' vecka '+s.week)}if(!s.over)G.nextWeek(s)}}assert(fall>20&&warn>fall);console.log('sista varslet: ok,',warn,'varsel,',fall,'fall')}
