// The Real One: samma val som i verkligheten ger en svit. Och: hur ovanlig är den här världen?
const isReal=e=>!!e.real&&e.did!=null&&e.did.length<e.ch.length,newReal=()=>({n:0,hit:0,st:0,best:0,pts:0});
function realHit(s,m,e,j){if(!isReal(e))return;const r=s.real=s.real||newReal(),ok=e.did.includes(j);r.n++;if(ok){r.hit++;r.st++;r.best=Math.max(r.best,r.st);if(s.life==='real'){r.pts+=r.st;great(s,`As it really happened, ${r.st} in a row`,Math.min(1.6,.5+r.st*.08))}}m.real={ok,st:r.st,was:ok?0:r.lost=r.st,did:e.did[0]};if(!ok)r.st=0}
const nReal=s=>(s.real||newReal()).hit;
const LIKE=n=>n>=52?['Is that you, sir?','The researchers have asked to look inside your phone. They only want to see the thumb.']:n>=42?['A frightening likeness','Two of your advisers have asked the real one for his autograph. They got it from you.']:n>=30?['A good likeness','From a distance, in a red hat, nobody could tell. You would still have to keep quiet.']:n>=16?['An impersonator','You have the tie and the thumb. The rest is your own.']:['Somebody else','You had his job, his desk and his phone, and did something else with them.'];
// Det som skiljer världar åt. t: som mening, n: när det inte hänt
const ch=(s,k)=>s.did[k]!=null;
const FACTS={
 comey:['You fired the head of the FBI','The head of the FBI still has his job',s=>ch(s,'comey,0')],
 paris:['You left the Paris Agreement','You stayed in the Paris Agreement',s=>ch(s,'paris,0')],
 nato:['You left NATO','You are still in NATO',s=>!!s.flags.natoOut],
 ban:['You signed the travel ban','There was no travel ban',s=>!!s.flags.ban],
 lepen:['Marine Le Pen runs France','Emmanuel Macron runs France',s=>!!s.flags.lepen],
 own1:['You own at least one more country','You own no other country',s=>owns(s)>0],
 own3:['You own three countries or more','You own fewer than three countries',s=>owns(s)>2],
 brk1:['At least one institution is broken','No institution is broken',s=>low(s)>0],
 brk3:['Three institutions or more are broken','Fewer than three institutions are broken',s=>low(s)>2],
 rules5:['You have broken five rules or more','You have broken fewer than five rules',s=>crossed(s)>4],
 rules9:['You have broken nine rules or more','You have broken fewer than nine rules',s=>crossed(s)>8],
 rules13:['You have broken thirteen rules or more','You have broken fewer than thirteen rules',s=>crossed(s)>12],
 hist:['Historians like you','Historians don’t like you',s=>s.hist>=50],
 cold:['Your allies have stopped calling','Your allies still call',s=>{const A=Object.values(s.countries).filter(c=>c.ally&&!c.owned);return A.length<1||A.reduce((n,c)=>n+c.rel,0)/A.length<52}],
 friends:['Ten leaders or more like you','Fewer than ten leaders like you',s=>friends(s,65)>=10],
 plans3:['Three leaders or more got what they wanted','Fewer than three leaders got what they wanted',s=>Object.values(s.countries).filter(c=>c.plan>3).length>2],
 plans6:['Six leaders or more got what they wanted','Fewer than six leaders got what they wanted',s=>Object.values(s.countries).filter(c=>c.plan>3).length>5],
 weak:['You are close to losing power','Your power is safe for now',s=>s.res.p<25],
 poor:['The money is running out','There is still money',s=>s.res.m<25],
 files:['The Files are half open','The Files are mostly shut',s=>s.files>=45],
 tower:['Your tower has five floors or more','Your tower has fewer than five floors',s=>s.sk.length>4],
 embassy:['The embassy is in Jerusalem','The embassy is still in Tel Aviv',s=>!!s.flags.embassy],
 daca:['You ended the program for the Dreamers','The Dreamers may stay',s=>ch(s,'daca,0')||ch(s,'daca2,0')],
 ice2:['ICE is in two cities or more','ICE is in fewer than two cities',s=>Object.values(F(s).city).filter(c=>c.ice).length>1],
 street:['There are soldiers or guards in an American city','There are no soldiers in American cities',s=>Object.values(F(s).city).some(c=>c.army+c.guard>0)],
 debt:['You owe a bank money','You owe the banks nothing',s=>(s.debt||0)>0],
 built:['You have finished building something','You have not finished building anything',s=>s.built.length>0],
 abroad:['Your soldiers stand in another country','Your soldiers are at home',s=>abroad(s)>0],
 iran:['You broke the deal with Iran','The deal with Iran still stands',s=>ch(s,'irandeal,0')],
 like:['You have mostly done what Trump did','You have mostly done something else',s=>s.real&&s.real.n>3&&s.real.hit/s.real.n>.6]};
// Vilka tio saker som skiljer världarna åt i vecka 5, 10 ... 50. Räknade i förväg av sim.js
const CHECK=Object.fromEntries(Object.entries({5:'ban like brk1 rules5 friends cold own1 debt',10:'ban like brk1 rules5 friends cold tower own1 debt nato',15:'ban lepen brk1 brk3 rules9 friends cold tower own1 nato',20:'comey paris lepen ban own1 nato brk3 rules9 street built',25:'comey paris lepen nato own1 own3 brk3 rules13 friends built',30:'comey paris lepen nato own3 brk3 rules13 built street abroad',35:'comey paris nato daca own3 brk3 rules13 built street ice2',40:'comey nato daca iran own3 brk3 rules13 built street ice2',45:'comey lepen nato daca iran own3 brk3 rules13 built street',50:'comey paris lepen nato daca iran embassy own3 brk3 rules13 built street'}).map(([w,f])=>[w,f.split(' ')]));
const maskOf=(s,F)=>F.reduce((n,f,i)=>n|(FACTS[f][2](s)?1<<i:0),0);
const WD=typeof WORLDS==='undefined'?null:WORLDS;
function rarity(s){const w=s.week,W=WD&&WD.w[w];if(!W)return null;const F=W.f,k=maskOf(s,F),n=W.c[k.toString(36)]||0,D=F.map((f,i)=>{const on=!!(k>>i&1),q=W.m[i];return{f,on,q:on?q:W.n-q}}).sort((a,b)=>a.q-b.q).slice(0,3).map(d=>({t:FACTS[d.f][d.on?0:1],q:d.q}));return{n,N:WD.n,left:W.n,d:D}}
// Hur många av de simulerade världarna som gjorde minst lika många av de verkliga valen
const closer=h=>WD?WD.h.slice(h).reduce((a,b)=>a+b,0):null;
