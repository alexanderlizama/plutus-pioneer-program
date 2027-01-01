// Golfen: rådgivarna sköter lugna veckor på sitt eget sätt. Använder bara motorns färdiga drag, så de simulerade världarna gäller fortfarande
// sane/rule: hur gärna de väljer det rimliga eller bryter en regel. fx: vad de bryr sig om. go: deras egna drag på kartan
const AIDE={
 sessions:{w:'wants judges, borders and quiet meetings',sane:-2,rule:4,fx:{b:1.2}},
 rosenstein:{w:'wants everything done by the book',sane:12,rule:-14,fx:{p:1}},
 giuliani:{w:'wants to be on television',sane:-8,rule:6,fx:{e:1.2}},
 priebus:{w:'wants the week to end',sane:2,rule:-2,fx:{p:1.2},go:[]},
 kelly:{w:'wants order, and a door that closes',sane:11,rule:-9,fx:{p:1},go:[['charm','mexico'],['deal','mexico'],['charm','colombia']]},
 kushner:{w:'wants deals, and has read a book',sane:3,rule:2,fx:{m:1.6},go:[['deal','saudi'],['charm','saudi'],['deal','israel'],['charm','israel'],['deal','mexico'],['charm','egypt']]},
 flynn:{w:'wants to make some routine calls',sane:-6,rule:6,fx:{e:.6,m:.6},go:[['charm','russia'],['deal','russia'],['charm','turkey'],['deal','turkey']]},
 mcmaster:{w:'wants allies, and shorter memos',sane:13,rule:-10,fx:{p:1.2},go:[['charm','germany'],['charm','france'],['deal','canada'],['charm','canada'],['deal','germany']]},
 bolton:{w:'would like a war. A small one',sane:-9,rule:3,fx:{p:1.2},go:[['oppose','iran'],['tariff','china',25],['oppose','cuba'],['rumor','venezuela'],['tariff','russia',25],['oppose','nk']]},
 mattis:{w:'wants the allies to sleep at night',sane:13,rule:-12,fx:{p:1},go:[['charm','uk'],['charm','poland'],['help','ukraine'],['charm','germany'],['charm','australia'],['charm','france']]},
 pompeo:{w:'wants to be president after you',sane:-3,rule:3,fx:{p:1.2,b:.6},go:[['base','poland'],['base','australia'],['oppose','venezuela'],['charm','saudi'],['base','uk'],['charm','hungary']]},
 cotton:{w:'wants to price Greenland',sane:-6,rule:3,fx:{b:1.2},go:[['advance','greenland'],['advance','panama'],['tariff','china',25],['oppose','iran']]},
 spicer:{w:'wants people to stop laughing',sane:-1,rule:0,fx:{e:1},post:['press','insult','caps']},
 sanders:{w:'wants no questions today',sane:-2,rule:1,fx:{b:1},post:['me','brag','many']},
 conway:{w:'wants two versions of everything',sane:-3,rule:3,fx:{b:.8,e:.8},post:['press','insult','many']}};
// Det här får ingen annan avgöra: döda, kriser, livsmål och årets största händelser
const BIG=new Set(['ban','flynn','comey','mueller','healthcare','paris','icbm','daca','fury','irandeal','jerusalem','tax','button2','impeach','imp_a','imp_c','resign','x_nato','bloc']);
const bigEv=(s,m)=>{const e=EV[m.id];return m.done===null&&!!(e.solemn||BIG.has(e.id)||/^([knef]|last)_/.test(e.id)||(s.life==='real'&&isReal(e)))};
const alarm=s=>['p','b','m','e'].find(k=>s.res[k]<22)||(s.files>84?'f':null);
const golfStop=s=>s.msgs.find(m=>bigEv(s,m));
const canGolf=s=>!s.over&&!golfStop(s)&&(!s.last||s.last.week!==s.week);
const decider=(s,e)=>s.circle[e.from]||(PEOPLE[e.from]&&Object.values(s.circle).includes(e.from)?e.from:s.circle[PEOPLE[e.from]?PEOPLE[e.from].r:'chief']);
function aideChoice(s,m,id){const e=EV[m.id],A=AIDE[id],mess=(100-PEOPLE[id].c)/9;let b=-1e9,bj=0;e.ch.forEach((c,j)=>{if(locked(s,c))return;let v=(rnd(s)-.5)*2*mess;if(c.sane)v+=A.sane;if(RB[e.id+','+j]||c.rule)v+=A.rule;for(const k in c.fx||{})v+=c.fx[k]*(A.fx[k]||.35)*(s.res[k]<30?1.8:1);if(v>b){b=v;bj=j}});return bj}
// En vecka utan dig
function golfWeek(s){const from=s.log.length,a0={...s.res,f:s.files},done=[],own=id=>PEOPLE[id].n.split(' ').pop();
 if(s.goals.pitch.length){const o=[...s.goals.pitch].sort((a,b)=>PEOPLE[s.circle[GOALS[b].r]].c-PEOPLE[s.circle[GOALS[a].r]].c)[0];pickGoal(s,o)}
 s.msgs.forEach((m,i)=>{if(m.done!==null)return;const id=decider(s,EV[m.id]),j=aideChoice(s,m,id),e=EV[m.id],c=choose(s,i,j);if(!c)return;m.by2=id;addLoy(s,id,2);done.push({who:id,q:fill(e.title,m.ctx),t:fill(plain(c.t),m.ctx),o:fill(c.out,m.ctx),sane:!!c.sane,rule:!!m.rn})});
 if(!s.map){const L=[s.circle.nsa,s.circle.defense,s.circle.chief],id=pick(s,L),G=(AIDE[id].go||[]).filter(([a,k])=>{const c=s.countries[k];return c&&!c.owned&&!blocked(s,k,a)&&!(a==='advance'&&c.step>2)&&!(a==='tariff'&&c.tariff)&&!(a==='charm'&&c.rel>88)});
  if(G.length){const[a,k,x]=pick(s,G);if(mapAct(s,k,a,x)&&s.map)done.push({who:id,k,t:a==='charm'?`Called ${COUNTRIES[k].L}`:s.map.t,o:a==='charm'?['They talked for an hour. You came up once.','It was a good talk. Nobody had to be calmed down.','They agreed to speak again, without you.'][s.week%3]:s.map.out})}else mapAct(s,'uk','skip')}
 if(!s.post){const id=s.circle.press,P=AIDE[id].post||['me','brag','many'];if(sendPost(s,...P,s.week))done.push({who:id,post:P[1]==='brag'?'about how great you are':'about the press'})}
 s.log.slice(from).forEach(l=>{l.golf=1});count(s,'golf');
 track(s,'You played golf',()=>{s.res.e=clamp(s.res.e+7)});great(s,'Nobody saw you this week',-.6);
 if(s.cnt.golf>=4&&!s.used.golf)s.queue.push({w:s.week+1,id:'golf'});
 const w=s.week;endWeek(s);const d={};for(const k in a0)d[k]=(k==='f'?s.files:s.res[k])-a0[k];return{w,done,d,rar:s.last.rar,notes:s.last.notes}}
// Tiden rullar tills något händer
function playGolf(s){if(!canGolf(s))return null;const g={from:s.week,wk:[],d:{p:0,b:0,m:0,e:0,f:0},why:null},st=s.stage,al=alarm(s);let n=0;
 while(!g.why){const r=golfWeek(s);g.wk.push(r);for(const k in g.d)g.d[k]+=r.d[k];if(s.over){g.why={k:'over'};break}const A=alarm(s);nextWeek(s);const b=golfStop(s);
  if(b)g.why={k:'event',id:b.id,t:fill(EV[b.id].title,b.ctx),sol:!!EV[b.id].solemn,who:decider(s,EV[b.id])};else if(A&&(A!==al||n>0))g.why={k:'warn',m:A,who:s.circle.chief};else if(s.stage!==st)g.why={k:'stage',who:s.circle.press};n++}
 g.to=s.week;const sum=g.d.p+g.d.b+g.d.m;g.v=sum>4?1:sum<-4?-1:0;s.golfed=g;return g}
if(typeof module!=='undefined')Object.assign(module.exports,{staleN,impOn,crossed,MOODS,homeMove,HOME_ACTS,CITY_ACTS,CITY,F,brigades,teams,upkeep,AIDE,canGolf,golfStop,playGolf,golfWeek});
