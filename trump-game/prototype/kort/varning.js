// node varning.js : ingen förlust utan att spelaren har blivit varnad samma vecka
const K=require('./rules.js');let sd=1;const R=n=>{sd=(sd*1103515245+12345)%2147483648;return Math.floor(sd/2147483648*n)};
// 12 000 slarviga spel
const tot={},bad={};let low=0;for(let g=1;g<=12000;g++){sd=g;const s=K.newGame(g);while(!s.over){if(s.pick)K.doPick(s,s.pick[R(3)]||null);else if(s.lift)K.doLift(s,s.lift[0]);else{for(let n=0;n<R(7);n++){const c=s.hand[R(s.hand.length)];if(!c)break;const k=Object.keys(K.LAND)[R(10)];K.play(s,c.i,R(2)&&s.moves.length?{move:R(s.moves.length)}:K.canLand(s,c,k)?{land:k,dare:R(2)}:{self:1,opt:R(3)});if(s.pick||s.lift)break}if(s.pick||s.lift)continue;
 const b=s.base,w=s.told,vote=s.moves.some(m=>m.hit.out);K.endWeek(s);const o=s.over;if(o&&!K.WAY[o]&&o!=='time'){tot[o]=(tot[o]||0)+1;const ok={alone:w.includes('alone'),replaced:w.includes('base'),removed:vote,bankrupt:w.includes('debt')}[o];if(!ok){bad[o]=(bad[o]||0)+1;if(o==='replaced')low=Math.max(low,b)}}}}}
console.log('förluster',JSON.stringify(tot),'utan varning',JSON.stringify(bad),low?'högsta stöd '+low:'');process.exit(Object.keys(bad).length?1:0)
