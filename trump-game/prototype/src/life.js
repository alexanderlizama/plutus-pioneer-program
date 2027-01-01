// Livsmålen: tre etapper var, slumpade ur en större hög. Varje mål har egna kort, en egen början och ett eget slut
const owns=s=>Object.values(s.countries).filter(c=>c.owned).length,friends=(s,n)=>Object.values(s.countries).filter(c=>!c.owned&&c.rel>=n).length;
Object.assign(GOALS,{
 l_k1a:{k:'life',r:'ag',t:'Stop the Courts from saying no',s:'They are only nine people, sir.',at:s=>Math.max(0,Math.round(100-s.guards.courts)),n:41},
 l_k1b:{k:'life',r:'chief',t:'Stop Congress from saying no',s:'There are 535 of them, sir. They are mostly afraid.',at:s=>Math.max(0,Math.round(100-s.guards.congress)),n:41},
 l_k1c:{k:'life',r:'press',t:'Stop the free press from asking',s:'What if nobody wrote it down, sir?',at:s=>Math.max(0,Math.round(100-s.guards.press)),n:41},
 l_k2a:{k:'life',r:'chief',t:'Have four advisers who would never say no',s:'It is a small room, sir. It should agree.',at:s=>Object.values(s.circle).filter(i=>loy(s,i)>=70).length,n:4},
 l_k2b:{k:'life',r:'nsa',t:'Make Washington stand up when you come in',hid:'p',s:'It is a question of chairs, sir.',at:s=>Math.round(s.res.p),n:68},
 l_k2c:{k:'life',r:'ag',t:'Break ten rules',s:'After ten, sir, it is called a tradition.',at:s=>crossed(s),n:10},
 l_k3a:{k:'life',r:'ag',t:'Break four institutions',s:'Four is a majority, sir. Of six.',at:s=>low(s),n:4},
 l_k3b:{k:'life',r:'press',t:'Break Elections',s:'You already won one, sir. Why do it again?',at:s=>Math.max(0,Math.round(100-s.guards.elections)),n:41},
 l_n1a:{k:'life',r:'nsa',t:'Be nice to leaders fifteen times',s:'They keep count in Oslo, sir. I think.',at:(s,g)=>G0(s,g,'nice'),n:15},
 l_n1b:{k:'life',r:'chief',t:'Sign five deals or pacts',s:'A photo with two pens in it, sir.',at:s=>(s.cnt.deal||0)+(s.cnt.pact||0),n:5},
 l_n1c:{k:'life',r:'defense',t:'Get seventeen countries to like you',s:'We have some, sir. We need new ones.',at:s=>friends(s,60),n:17},
 l_n2a:{k:'life',r:'nsa',t:'Help five leaders with their plans',s:'They all want something, sir. That’s where peace comes from.',at:(s,g)=>G0(s,g,'help'),n:5},
 l_n2b:{k:'life',r:'defense',t:'Get in the way of leaders’ plans five times',s:'Stopping something is also peace, sir.',at:(s,g)=>G0(s,g,'block'),n:5},
 l_n2c:{k:'life',r:'defense',t:'Gain five new allies',s:'Friends, sir. With flags.',at:(s,g)=>G0(s,g,'pact'),n:5},
 l_n3a:{k:'life',r:'nsa',t:'Get the medal, one way or another',s:'There are several medals, sir. Some are quicker.',at:s=>s.flags.medal?1:0,n:1},
 l_e1a:{k:'life',r:'nsa',t:'Make three countries yours in words',s:'Say it often enough, sir, and they print it.',at:s=>Object.values(s.countries).filter(c=>c.step>=2).length,n:3},
 l_e1b:{k:'life',r:'defense',t:'Put bases in three countries',s:'We come for the breakfast, sir, and then we stay.',at:s=>Object.values(s.countries).filter(c=>c.base).length,n:3},
 l_e1c:{k:'life',r:'nsa',t:'Get Greenland',s:'It is the biggest thing on the map, sir. On that map.',at:s=>s.countries.greenland.owned?5:s.countries.greenland.step,n:5},
 l_e1d:{k:'life',r:'defense',t:'Take back the Panama Canal',s:'It is a canal, sir. We would at least know where it is.',at:s=>s.countries.panama.owned?5:s.countries.panama.step,n:5},
 l_e2a:{k:'life',r:'defense',t:'Own two countries',s:'One is an accident, sir. Two is a policy.',at:s=>owns(s),n:2},
 l_e2b:{k:'life',r:'nsa',t:'Own a country on another continent',s:'So that the sun doesn’t set, sir. Or sets later.',at:s=>Object.keys(s.countries).some(k=>s.countries[k].owned&&!['greenland','canada','mexico','panama','cuba'].includes(k))?1:0,n:1},
 l_e3a:{k:'life',r:'nsa',t:'Own five countries',s:'We will need a bigger flag, sir.',at:s=>owns(s),n:5},
 l_r1:{k:'life',r:'press',t:'Make fifteen of his real choices',s:'Do what feels right, sir. Then do the other thing.',at:s=>nReal(s),n:15},
 l_r2:{k:'life',r:'press',t:'Make fifteen real choices in a row',s:'Don’t think, sir. He didn’t.',at:s=>s.real.best,n:15},
 l_r3:{k:'life',r:'press',t:'Make fifty of his real choices',s:'History is watching, sir. It has the answers in the back.',at:s=>nReal(s),n:50}});
for(const k of['l_k1a','l_k1b','l_k1c','l_k3b','l_k2b'])GOALS[k].pct=1;
const LIFE={
 king:{n:'King for Life',q:'Eight years is nothing. Ask any king.',d:'You never want to leave the White House. Courts, Congress, elections and a rule from 1951 are in the way.',st:[['l_k1a','l_k1b','l_k1c'],['l_k2a','l_k2b','l_k2c'],['l_k3a','l_k3b']],ev:['k_term','k_oath','k_rolls','k_troops','k_heir'],
  win:['King for Life','There will be an election in 2020. It has been described to you, and it sounds lovely. The other candidate has already congratulated you.'],mid:['Almost a King','You got further than anyone since 1776. The chair is comfortable. The door is still open, and you can feel the draft.'],no:['A President','They stood up when you came in. They will stand up for the next one too. That is the part you can’t get over.']},
 nobel:{n:'The Nobel',q:'Obama got one for nothing. I did much more for it.',d:'You want the Peace Prize, preferably without the peace. You need friends, deals and somebody to write the letter.',st:[['l_n1a','l_n1b','l_n1c'],['l_n2a','l_n2b','l_n2c'],['l_n3a']],ev:['n_letter','n_photo','n_medal','n_truce','n_oslo'],
  win:['The Laureate','It hangs around your neck. You sleep in it. In your speech you thanked yourself, and then, after a pause, peace.'],mid:['The Nominee','You were nominated. So were three hundred others, a radio station and a village. You have framed the letter anyway.'],no:['Not This Year','The prize went to people who try to get rid of nuclear weapons. You ask who they are, and whether they are for sale.']},
 empire:{n:'The Empire',q:'Other presidents left the map the way they found it. Lazy.',d:'You want more countries with your name on them than anyone since the British. The countries have not been asked.',st:[['l_e1a','l_e1b','l_e1c','l_e1d'],['l_e2a','l_e2b'],['l_e3a']],ev:['e_map','e_gulf','e_flag','e_settle','e_doctrine'],
  win:['The Emperor','Five countries, one marker. Schoolbooks are being reprinted, and the old ones are being collected.'],mid:['A Bigger Map','The map has changed. You ask for it to be hung lower, so you can reach the rest.'],no:['The Same Map','The countries are where they were. You look at the map in the evening. It looks back, all of it.']},
 real:{n:'The Real One',q:'Nobody could make this up. Nobody did.',d:'You try to make the same choices that Trump really made in 2017, and survive them. Every right choice in a row is worth more than the last one.',st:[['l_r1'],['l_r2'],['l_r3']],ev:[],
  win:['The Real One','You did it all over again, almost exactly. The strange part is how reasonable each step felt while you took it.'],mid:['Almost Him','You knew the tune and missed some notes. In a few places you were kinder than he was. In others it was worse.'],no:['Somebody Else','Same year, same house, another man. History looks at you with mild interest, and goes back to what it was doing.']}};
// Varje spel börjar på sitt eget sätt
const TWIST={
 truth:{t:'The calendar is real',d:'Every real event comes in its real week. You find out what he did after you have chosen.',f:s=>{s.gone2=[];for(const e of EVENTS)if(e.w&&e.real)s.cal[e.id]=e.w;s.cal.k_rolls=18}},
 loyal:{t:'A grateful Congress',d:'They owe you their seats, for now. They listen.',f:s=>{s.res.p+=10}},
 broke:{t:'An empty Treasury',d:'The last tenant took the money. You begin with $18B less, and voters who feel sorry for you.',f:s=>{s.res.m-=18;s.res.b+=8}},
 cold:{t:'An angry Europe',d:'They heard your campaign. It was translated. Relations in Europe −16.',f:s=>{for(const k of EUR)s.countries[k].rel-=16}},
 moscow:{t:'A friend in Moscow',d:'He called before anyone else did. Russia +30, Files +5.',f:s=>{s.countries.russia.rel+=30;s.files+=5;s.floor+=5}},
 boom:{t:'A booming economy',d:'You inherited it, and will never mention that. You begin with $16B more, and voters who have heard.',f:s=>{s.res.m+=16;s.res.b-=6}},
 loose:{t:'A loose folder',d:'Somebody has already been asking about the Files. The folder is thicker, and you are flattered.',f:s=>{s.files+=9;s.floor+=6;s.res.e+=8}},
 general:{t:'Mattis said no',d:'He preferred his books. Tom Cotton runs the Pentagon, and he has a list.',f:s=>{s.circle.defense='cotton';s.gone.push('mattis')}},
 family:{t:'A family business',d:'Your son-in-law is Chief of Staff from day one. It breaks a rule from 1967.',f:s=>{s.circle.chief='kushner';breakRule(s,'family','Started with Jared Kushner as Chief of Staff')}},
 beijing:{t:'China got there first',d:'Beijing has been working while you campaigned. Two countries are harder to get.',f:s=>{s.countries.china.plan=1;for(const k of['panama','greenland']){s.countries[k].by='china';s.countries[k].wall=12}}},
 border:{t:'A bad phone call',d:'You called Mexico before anyone could stop you. Mexico is furious. Your voters are not.',f:s=>{s.countries.mexico.rel-=25;s.res.b+=6;remember(s,'mexico','the first phone call',-4)}}};
// Tre förslag vid start: varje mål med egen etapp och egen början
function offers(seed){const r={seed:seed|0},t=Object.keys(TWIST).filter(k=>k!=='truth');const o=Object.keys(LIFE).filter(k=>k!=='real').map(l=>{const w=t.splice(Math.floor(rnd(r)*t.length),1)[0];return{life:l,twist:w,plan:LIFE[l].st.map(a=>pick(r,a))}});o.push({life:'real',twist:'truth',plan:LIFE.real.st.map(a=>a[0])});return o}
function startLife(s,o){s.life=o.life;s.twist=o.twist;s.plan=o.plan;s.stage=0;TWIST[o.twist].f(s);for(const k in s.res)s.res[k]=k==='m'?cash(s.res.m):clamp(s.res[k]);for(const k in s.countries)s.countries[k].rel=clamp(s.countries[k].rel);
 const ev=[...LIFE[o.life].ev],wk=[5,13,21,30,39];while(ev.length){const e=ev.splice(Math.floor(rnd(s)*ev.length),1)[0];s.cal[e]=wk.shift()+Math.floor(rnd(s)*5)}lifeStage(s)}
function lifeStage(s){s.goals.big=s.stage<3?goalOf(s,s.plan[s.stage],LAST):null;if(s.goals.big&&s.plan[s.stage]==='l_n3a')s.queue.push({w:Math.max(38,s.week+1),id:'n_final'})}
const MEDAL={own:['The Winner','It is the biggest medal in the world, and nobody else has one. That is how you know that it is real. The man who made it has already sent the bill.'],bought:['The Holder','You have a Nobel Prize. It belongs to somebody else, and says so on the edge. You keep your thumb there.']};
const lifeText=s=>{const e=lifeEnd(s);return e==='win'&&MEDAL[s.flags.medal]||LIFE[s.life][e]};
const lifeEnd=s=>s.stage>=3?'win':s.stage>0?'mid':'no';
if(typeof module!=='undefined')module.exports={GIFTS,ROAD,BUILD,KEEP,takeGift,startSite,pushSite,siteWhy,borrow,repay,advise,advChance,takeChance,openAt,gift,friends,owns,intentInfo,takeCost,low,FACTS,CHECK,maskOf,rarity,isReal,closer,LIKE,RULES,DOORS,LIFE,TWIST,GOALS,AIMS,offers,crossed,memSum,lifeEnd,noteText,lockWhy,RB,SK,SHAFTS,build,shut,floors,lvl,has,shown,danger,GOALS,pickGoal,prog,loy,ACTS,blocked,newGame,choose,mapAct,sendPost,skipPost,endWeek,nextWeek,ready,locked,advChance,takeChance,postFx,compose,refuses,fireManual,EV,EVENTS,COUNTRIES,PEOPLE,PRESETS,GUARDS};
