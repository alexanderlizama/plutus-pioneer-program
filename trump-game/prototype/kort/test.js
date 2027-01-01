// node test.js : reglerna håller i tusentals slumpade spel. node test.js bot [n] : olika spelstilar och hur de går
const K=require('./rules.js'),assert=require('assert');K.setNames(Object.fromEntries(Object.keys(K.LAND).map(k=>[k,[k.toUpperCase(),'L '+k]])));
let sd=1;const R=n=>{sd=(sd*1103515245+12345)%2147483648;return Math.floor(sd/2147483648*n)};
const acts=s=>{const L=[];for(const c of s.hand){if(K.why(s,c))continue;const q=K.CARD[c.k];for(const k in K.LAND)if(K.canLand(s,c,k))L.push([c,{land:k}]);s.moves.forEach((m,i)=>{if(K.canMove(s,c,m))L.push([c,{move:i}])});if(K.self(c)){if(q.post)for(let o=0;o<3;o++)L.push([c,{self:1,opt:o}]);else if(q.promise)for(const o in K.PROMISE)L.push([c,{self:1,opt:o}]);else if(q.split)for(const o in K.RIVAL){if(s.riv[o].c)L.push([c,{self:1,opt:o}])}else L.push([c,{self:1}])}}return L};
function check(s,ids){const A=K.all(s),I=A.map(c=>c.i);assert(new Set(I).size===I.length,'samma kort på två ställen');assert(s.m>=0&&Number.isFinite(s.m)&&Number.isFinite(s.base)&&s.sen>=0);for(const k of s.ally)assert(!s.land[k].own,'egna länder kan inte vara i alliansen')}
if(process.argv[2]!=='bot'){let n=0;for(let g=1;g<=3000;g++){sd=g;const s=K.newGame(g);let guard=0;while(!s.over&&guard++<400){const L=acts(s);if(s.pick)K.doPick(s,R(4)?s.pick[R(s.pick.length)]:null);else if(s.lift)K.doLift(s,s.lift[R(s.lift.length)]);else if(L.length&&R(4)){const[c,t]=L[R(L.length)],b=K.all(s).length,o=K.play(s,c.i,t);if(o){n++;assert(o.txt&&!/undefined|\{/.test(o.txt),JSON.stringify(o));}}else if(!R(12))K.fire(s,Object.keys(K.TEAM)[R(5)]);else if(!R(15))K.borrow(s);else{const w=s.week,r=K.endWeek(s);assert(r)}check(s)}assert(s.over,'spelet tar aldrig slut')}
 // Samma frö och samma drag ger samma spel, och ett kort som inte går att spela ändrar ingenting
 const go=()=>{sd=5;const s=K.newGame(77);while(!s.over){if(s.pick)K.doPick(s,s.pick[0]);else if(s.lift)K.doLift(s,s.lift[0]);else{const L=acts(s);if(L.length&&R(3)){const[c,t]=L[R(L.length)];K.play(s,c.i,t)}const M=acts(s);if(M.length){const[c,t]=M[R(M.length)];K.play(s,c.i,t)}K.endWeek(s)}}return JSON.stringify(s)};assert.equal(go(),go());
 const s=K.newGame(9),b=JSON.stringify(s);K.play(s,s.hand[0].i,{move:9});K.play(s,999,{self:1});K.play(s,s.hand[0].i,{land:'xx'});assert.equal(JSON.stringify(s),b);
 // Blandningen är rättvis
 const cnt={};for(let i=0;i<12000;i++){const s=K.newGame(i+1);cnt[s.hand[0].k]=(cnt[s.hand[0].k]||0)+1}const v=Object.values(cnt);assert(Math.min(...v)>800&&Math.max(...v)<1200,JSON.stringify(cnt));
 console.log('ok,',n,'spelade kort')}
else{const N=+process.argv[3]||600;
 // Poäng för varje möjligt drag. En stil vet inte vad som aldrig går förrän hen har läst ledtråden (80 %)
 const ST={empire:{scare:3,buy:3,friend:3,stop:1.6,hurt:0},skrämma:{scare:4,buy:.5,friend:.5,stop:1.5,hurt:0},köpa:{scare:0,buy:5,friend:.6,stop:1.8,hurt:0},vän:{scare:-5,buy:.2,friend:5,stop:2.4,hurt:-3},kung:{scare:.5,buy:.5,friend:1,stop:1,hurt:9},försvara:{scare:.3,buy:.3,friend:.5,stop:4,hurt:-1},slump:null};
 const use={};for(const st in ST){const W=ST[st],r={};let g=0,l=0,cards=0,al=0,sen=0,wk=0,mon=0,nght=0;for(let i=1;i<=N;i++){sd=i*13;const s=K.newGame(i*31+7),smart={};while(!s.over){if(s.pick){const p=s.pick;K.doPick(s,!W?p[R(p.length)]:p.slice().sort((a,b)=>sc(b)-sc(a))[0])}else if(s.lift)K.doLift(s,s.lift[R(s.lift.length)]);else{
   function sc(k){const q=K.CARD[k];return (q.scare||0)*W.scare+(q.buy||0)*W.buy+(q.friend||0)*W.friend+(q.hurt?W.hurt:0)+((q.h?.length?2:q.h)||0)*W.stop*.4+(q.w||0)*W.stop*.3+(q.sen?3:0)-q.c*.3}
   if(W)for(const t in K.TEAM)if(!s.team[t]||s.week>2&&K.canFire(s,t)&&R(6)===0&&K.DECK(K.TEAM[t][1]).reduce((n,k)=>n+sc(k),0)>K.DECK(s.team[t]).reduce((n,k)=>n+sc(k),0))K.fire(s,t);
   if(W)s.moves.forEach((m,j)=>{if(m.pay&&!m.stop)K.payMove(s,j)});
   for(let n=0;n<7;n++){const L=acts(s);if(!L.length)break;if(!W){if(!R(3))break;const[c,t]=L[R(L.length)];K.play(s,c.i,t);continue}
    let b=0,bt=null;const res=Math.min(6,K.upkeep(s));for(const[c,t]of L){const q=K.CARD[c.k];let v=0;if(t.land){const h=K.modes(c)[0],x=K.LAND[t.land];if(!x[h]){const key=t.land+h;if(smart[key]==null)smart[key]=R(10)<8;if(smart[key])continue}const lf=x[h]?K.left(s,t.land,h):4,val=K.val(c,h);v=W[h]*(val>=lf?4:val/lf*2.2)-(h==='scare'?K.upkeep(s)*.25:0);if(s.wish==='fight'&&h==='scare'&&!s.did.scare||s.wish==='deal'&&h!=='scare'&&!s.did.buy&&!s.did.friend)v+=2}
      else if(t.move!=null){const m=s.moves[t.move],p=Array.isArray(q[m.g])?2:K.val(c,m.g);const sev=m.hit.out?20:m.hit.free?5:m.hit.quit?2:m.hit.rival?2.5:3;v=W.stop*sev*(p>=m.hp?1:.35*p/m.hp)*.8}
      else if(q.post)v=(s.wish==='quiet'?-2:1.2)+(t.opt===0&&W.scare>2?1:t.opt===1&&W.friend>2?1:0);else{v=(q.m||0)*.3+(q.mper||0)*K.owned(s).length*.3+(q.base?(s.base<45?5:1.5):0)+(q.sen?(s.sen>50?6:0):0)+(q.calm?s.ally.length*1.5:0)+(q.draw?1.5:0)}
      if(q.hurt)v+=W.hurt;if(q.rule)v-=s.sen>50&&W.hurt<5?4:.5;v-=K.cost(c)*(s.m<12?.55:.25);if(v>b){b=v;bt=[c,t]}}
    if(!bt)break;K.play(s,bt[0].i,bt[1]);use[bt[0].k]=(use[bt[0].k]||0)+1;cards++}
   const wb=s.week,x=K.endWeek(s);if(x&&x.night)nght++;mon+=s.m;wk++}}
  r[s.over]=(r[s.over]||0)+1;g+=s.great;l+=K.owned(s).length;al+=s.ally.length;sen+=s.sen}
  const p=Object.fromEntries(Object.entries(r).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,Math.round(v/N*100)+'%']));console.log(st.padEnd(9),'länder',(l/N).toFixed(1),'storhet',(g/N).toFixed(0),'kort/v',(cards/wk).toFixed(1),'pengar',(mon/wk).toFixed(0),'allians',(al/N).toFixed(1),'nätter',(nght/N).toFixed(1),JSON.stringify(p))}
 const T=Object.values(use).reduce((a,b)=>a+b,0);console.log('KORT',Object.entries(use).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+(v/T*100).toFixed(1)).join(', '));console.log('aldrig',Object.keys(K.CARD).filter(k=>!use[k]).join())}
