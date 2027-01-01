// Provversionen av de nya reglerna (se NYA-REGLER.md). Helt skild från det vanliga spelet: inga beroenden, ingen skärm.
const KORT=(()=>{
// Ledarnas vanor. Två länder har samma, så att man kan lära sig dem
const HABIT={slow:{n:'One thing at a time',t:'Only one of your cards works here each week. The next one has to wait for an answer.',of:['greenland','sweden']},
 grudge:{n:'Never forgets',t:'If you threaten them, or push too hard, everything takes two more. It does not go away.',of:['canada','mexico']},
 contrary:{n:'Wants what walks away',t:'Start something and then ignore them for a week. They come one step closer on their own.',of:['venezuela','panama']},
 attention:{n:'Likes to be seen',t:'Friendly cards do one more. But in a week when you forget them, they take one step back.',of:['uk','france']},
 gift:{n:'Every gift counts',t:'If you offer money they also like you a little more, and the other way around.',of:['saudi','hungary']}};
const habit=k=>Object.keys(HABIT).find(h=>HABIT[h].of.includes(k));
// Höjd insats: chansen beror på ledarens min, och den syns bara i ansiktet
const MOODS={scared:'keeps looking at the door',calm:'stirs a cup of tea',angry:'has not blinked for a while'};
const ODDS={scare:{scared:.9,calm:.5,angry:.2},buy:{scared:.6,calm:.75,angry:.25},friend:{scared:.5,calm:.85,angry:.3}};
const DARE={scare:['They laugh. It starts in one room, and then you can hear it in the next one.','They had prepared for this. They have a folder with your name on it.'],buy:['You name a bigger number. They ask if you are feeling well.','They show the number to the others. The others take a picture of it.'],friend:['The hug goes on for too long. There are photographers.','You call them your best friend. They look behind them, to see who you mean.']};
// Mötena vecka 4, 8 och 12. De syns två veckor i förväg och har en egen regel under sin vecka. s: hur mycket som krävs
const BOSS={
 press:{w:4,by:'press',g:'h',f:'spicer',h:'Seventy-seven minutes',d:'You meet all the reporters at once. They have questions. You have brought an uncle who knows about uranium.',rule:'three',rs:'Three cards only',r:'You can only play three cards this week.',hit:{base:-14,ego:2},lose:'You lose a lot of voters',real:'Press branded "enemy of the American people"'},
 korea:{w:4,by:'world',g:'w',f:'nk',h:'A missile over dessert',d:'It flies while you eat on the terrace. The other guests hold up their phones, so that you can read the secret papers.',rule:'dear',rs:'Cards cost $1B more',r:'Every card costs $1B more this week. The guests are watching.',hit:{base:-8,m:-10},lose:'It costs you $10B and a lot of voters',real:'North Korean missile tests Mar-a-Lago dinner'},
 merkel:{w:8,by:'world',g:'w',f:'germany',h:'She would like to shake hands',d:'The photographers ask for a handshake. You look at the carpet. Behind her all of Europe is taking notes.',rule:'threats',rs:'Threats cost double',r:'Threats cost twice as much this week. She is sitting right there.',hit:{join:2,ego:1},lose:'Two more countries join the alliance',real:'Trump says Germany owes NATO money'},
 hearing:{w:8,by:'congress',g:'h',who:'chief',h:'A hearing, live on every channel',d:'They ask about Russia for five hours. The bars have opened early, and the drinks have names.',rule:'mute',rs:'No posts, no doubling',r:'No posts and no doubling this week. Your lawyers have taken the phone.',hit:{sen:12,base:-6},lose:'Many senators turn against you',real:'FBI confirms Trump campaign Russia probe'},
 cake:{w:12,by:'china',g:'w',f:'china',h:'The most beautiful chocolate cake',d:'Xi has come to Florida, and he has brought a list. He waits until your mouth is full.',rule:'guest',rs:'Nobody may be frightened',r:'You can’t frighten any country this week. There is a guest in the house.',hit:{take:1,last:1},lose:'You lose the last country you took, and Xi takes another',real:'Xi Jinping visits Mar-a-Lago'},
 nato:{w:12,by:'ally',g:'w',f:'france',h:'Everybody at one table',d:'They have sat down together, all of them, and they have saved a chair for you. It is a little lower than the others.',rule:'all',rs:'Everything is doubled',r:'Everything you try on a country is doubled this week, whether you like it or not.',hit:{last:1,join:2},lose:'You lose the last country you took, and two more join the alliance',real:'Reversals on NATO, China and Yellen'}};
const BS={4:4,8:6,12:8},LATE=9;
const WEEKS=12,HAND=5,REG={am:'the Americas',eu:'Europe',me:'the Middle East'};
// --- Länderna. buy/scare/friend: hur mycket som krävs (0 = går aldrig). tip: ledtråden. no: vad som händer när det aldrig går
const LAND={
 greenland:{r:'eu',buy:0,scare:5,friend:4,card:'big',tip:'It belongs to Denmark. The Danish prime minister has looked for a price tag and there isn’t one. He does like being invited to things.',no:'“It is not for sale,” says the prime minister. He says it slowly, twice, and then he sends it in writing.',got:{scare:'Four ships arrive. There is one harbor. A man in a knitted sweater helps you park.',friend:'You sign it over coffee. Nobody has read page nine, where it says “and the rest of it”.'}},
 canada:{r:'am',buy:6,scare:0,friend:3,card:'sorry',tip:'They are polite until you raise your voice. Then they are still polite, and it takes eleven years to get over it.',no:'They apologize for the misunderstanding. Then they stop buying orange juice, all of them, on the same day.',got:{buy:'It is the longest invoice in the world. It is folded along the 49th parallel.',friend:'You agree on everything. They hold the door open, and you walk in, and you stay.'}},
 mexico:{r:'am',buy:4,scare:0,friend:5,card:'pay',tip:'The president has said no to one bill already. But he has a lot of highways that he can’t afford.',no:'They hang up. It is the first time anybody has hung up on you in Spanish.',got:{buy:'You pay for the highways. It turns out that you have paid for the wall too. It is a very long highway, standing up.',friend:'He comes to dinner. Nobody mentions the wall. It is between you at the table, as a model, with lights.'}},
 panama:{r:'am',buy:5,scare:3,friend:0,card:'canal',tip:'A small country with one very long thing in it. They have no army since 1990. China sends flowers.',no:'They smile, and they nod, and they say that they are friends with everybody. That includes China.',got:{buy:'You get the canal, both ends. The water was extra.',scare:'You point at the map. They look at your finger, and at the ships, and go to get the keys.'}},
 venezuela:{r:'am',buy:6,scare:4,friend:0,card:'oil',tip:'The president says that he isn’t afraid of anybody. He says it every day at nine, for three hours.',no:'He talks to you for three hours on television. You are not there.',got:{buy:'You buy the oil and get the country on top of it. They had wrapped it in a flag.',scare:'He says that he was just about to leave anyway. He takes the chair.'}},
 uk:{r:'eu',buy:5,scare:0,friend:3,card:'queen',tip:'They are leaving something big, and they would like to hold somebody’s hand on the way down the stairs.',no:'They call you “most interesting”. In the whole history of the country it has never been worse than that.',got:{buy:'They sell it in a box with a nice ribbon. The weather comes with it.',friend:'It is called a special relationship. They make tea, and then they ask what it is that they have signed.'}},
 france:{r:'eu',buy:6,scare:0,friend:4,card:'parade',tip:'You can’t buy them or frighten them. But they have a parade every July, and they have seen how you look at it.',no:'They strike. You didn’t know that a whole country could strike against one man.',got:{buy:'You get the tower. They keep the light show, and send you the bill for the electricity.',friend:'You hold his hand for twenty-nine seconds. Somewhere around second twenty he gives up.'}},
 saudi:{r:'me',buy:3,scare:0,friend:4,card:'loan',tip:'They understand a price. They have a glowing ball, and nobody has explained it to you.',no:'They don’t answer. The price of gas answers.',got:{buy:'You sign for a hundred billion in weapons. Nobody reads the other side of the paper, where the country is.',friend:'You dance with swords. You are not good at it, and everybody says that you are.'}},
 sweden:{r:'eu',buy:5,scare:3,friend:0,card:'letter',tip:'They have not been in a war since 1814 and would like to keep it that way. They will write to you about it.',no:'They say that they have to talk about it first. All of them. They form a circle.',got:{buy:'It comes in flat boxes. There are three screws left over. Nobody knows what they were for.',scare:'They hold a meeting, and then another one. On Thursday they agree that it has already happened.'}},
 hungary:{r:'eu',buy:4,scare:0,friend:3,card:'viktor',tip:'He likes you. He also likes Putin. He is looking for somebody who never asks about judges.',no:'He puts up a poster of you with a very long nose, in every town.',got:{buy:'He sells it to a cousin, who sells it to you. It was the cousin’s idea.',friend:'You agree that the newspapers are the problem. He has already solved his.'}}};
// --- Korten. buy/scare/friend: kraft mot ett land. w/h: kraft mot ett drag utifrån eller hemifrån. c: pris i miljarder
const CARD={
 offer:{n:'Make an Offer',by:'priebus',c:7,buy:2,w:1,t:'A number on a napkin. It is a big number.'},
 memo:{n:'A Short Memo',by:'priebus',c:2,h:2,w:1,t:'One page. Your name is in every paragraph, so that you read it.'},
 oldfriend:{n:'Call an Old Friend',by:'flynn',c:3,friend:2,w:1,rule:'You let a private man make foreign policy on the phone.',t:'He says that it is fine to call them. He asks you not to write it down.'},
 channel:{n:'A Quiet Channel',by:'flynn',c:2,friend:1,draw:1,t:'A man in a parking garage has a friend who has a friend.'},
 quiet:{n:'Warn Them Quietly',by:'mattis',c:2,scare:1,w:2,t:'He only says good morning. They move the meeting to the next day.'},
 ships:{n:'Show Them the Ships',by:'mattis',c:5,scare:2,w:2,join:1,t:'They don’t have to do anything. They just have to be gray.'},
 stamp:{n:'A Letter With a Stamp',by:'sessions',c:2,h:2,t:'It doesn’t say anything, but it says it in Latin.'},
 print:{n:'The Small Print',by:'sessions',c:3,buy:1,h:1,draw:1,t:'Somewhere on page forty it says that they agree.'},
 brief:{n:'Press Briefing',by:'spicer',c:1,h:[1,3],t:'Your spokesperson defends the worst thing that happened this week. He runs the last bit.'},
 rally:{n:'A Big Rally',by:'spicer',c:5,base:14,ego:-2,promise:1,t:'You promise something. They will remember it, because it is on a hat.'},
 post1:{n:'Three Posts Before Nine',c:0,post:1,t:'You are in bed. You have a phone.'},
 post2:{n:'Caps Lock',c:0,post:2,t:'Nobody remembers how to turn it off.'},
 door:{n:'Close the Door',by:'kelly',c:2,h:2,hide:1,t:'He decides who gets in. He also takes the phone at ten.'},
 order:{n:'Order in the House',by:'kelly',c:1,draw:2,t:'People stop shouting in the corridor. You can hear the clock.'},
 loud:{n:'Warn Them Loudly',by:'bolton',c:4,scare:3,w:2,join:1,t:'The mustache goes first. Then the rest of him.'},
 options:{n:'Everything Is on the Table',by:'bolton',c:3,w:4,scare:1,t:'Nobody has ever seen what is on the table. It is quite a small table.'},
 facts:{n:'Alternative Facts',by:'conway',c:2,h:4,hurt:'press',rule:'You had somebody say on television that two plus two is a feeling.',t:'She has other ones. They are in the car.'},
 look:{n:'Look Over There',by:'conway',c:0,h:1,draw:1,t:'She points. Everybody looks. It is a lamp.'},
 never:{n:'It Was Never Illegal',by:'giuliani',c:4,sen:-14,h:1,t:'He explains it on TV. It takes an hour, and it is a different thing at the end.'},
 town:{n:'A Friend in Town',by:'giuliani',c:4,buy:2,hurt:'congress',rule:'You let a man you know pay another man you know.',t:'There is a guy. There is always a guy.'},
 big:{n:'Look How Big',land:'greenland',c:3,scare:3,t:'On the map it is larger than Africa. You bring the map.'},
 sorry:{n:'Sorry',land:'canada',c:0,calm:2,once:1,t:'They say it for you. Two countries leave the alliance before they remember why they were angry.'},
 pay:{n:'They Will Pay',land:'mexico',c:0,m:6,base:5,t:'They don’t, but the people at the back are singing.'},
 canal:{n:'The Canal',land:'panama',c:0,mper:2,t:'Every boat pays. You get two billion for each country you hold.'},
 oil:{n:'So Much Oil',land:'venezuela',c:0,m:12,join:1,t:'It comes out of the ground and turns into money. Everybody can smell it.'},
 queen:{n:'Tea With the Queen',land:'uk',c:3,w:9,t:'You walk in front of her. She has seen worse, and nobody can think of when.'},
 parade:{n:'A Bigger Parade',land:'france',c:4,base:10,ego:-3,great:2,t:'With tanks. The street has asked not to be a part of it.'},
 loan:{n:'A Friendly Loan',land:'saudi',c:0,m:16,favor:1,t:'They don’t want anything for it. Not now, they say, and smile.'},
 letter:{n:'A Strongly Worded Letter',land:'sweden',c:0,w:1,h:1,t:'It doesn’t really do anything. Everybody feels better.'},
 viktor:{n:'How Viktor Did It',land:'hungary',c:3,hurt:'any',t:'He sends a folder. There is nothing illegal in it, because he changed that first.'},
 shake:{n:'A Very Long Handshake',c:4,friend:3,t:'You win when the other one lets go.'},
 hotel:{n:'A Hotel on Top',c:8,buy:3,t:'First the letters. Then the building. Then the country under it.'},
 tariff:{n:'Tariff Man',c:0,scare:2,m:3,join:1,t:'It is the most beautiful word in the dictionary. You have not seen the others.'},
 split:{n:'Split the Map',c:0,split:1,t:'You draw a line. A rival gets what he wants at once, pays you ten billion, and stays calm for four weeks.'},
 patrol:{n:'Extra Patrols',c:3,base:9,h:2,street:1,sol:1,rule:'You let officers take people without saying where.',t:'They take people at a bus stop at six in the morning. Your voters are pleased. A school calls home about a child whom nobody has picked up.'},
 guard:{n:'Your Own Guard',c:4,h:5,rule:'You gave yourself soldiers who have only promised you, and not the law.',t:'They have new uniforms. The flag on the sleeve has your hair.'},
 lawyers:{n:'Eleven Lawyers',c:5,sen:-16,h:2,t:'None of them has met the others. Each of them thinks that he is the only one.'},
 enemy:{n:'Enemy of the People',c:1,hurt:'press',base:6,rule:'You told people that reporters are their enemies.',t:'You say it on a Friday afternoon. By Monday somebody has printed it on a shirt.'},
 judge:{n:'A Nicer Judge',c:4,hurt:'courts',h:1,rule:'You picked a judge because he had already decided.',t:'He likes you, and he has a robe. That is all that the job is, you say.'},
 dinner:{n:'Dinner for Congress',c:5,hurt:'congress',h:1,rule:'You paid for votes with something that wasn’t yours.',t:'There is steak. There is an envelope under the steak.'}};
const TEAM={chief:['priebus','kelly'],nsa:['flynn','bolton'],defense:['mattis'],ag:['sessions','giuliani'],press:['spicer','conway']},DECK=p=>Object.keys(CARD).filter(k=>CARD[k].by===p);
const REWARD=['shake','hotel','tariff','split','patrol','guard','lawyers','enemy','judge','dinner'];
const INST={congress:'Congress',courts:'The courts',press:'The free press'};
const RIVAL={russia:{n:'Putin',want:['hungary','venezuela','sweden']},china:{n:'Xi',want:['panama','greenland','saudi']}};
// --- Vad väljarna vill den här veckan. De ser själva på dina kort om de fick det
const WISH={fight:{n:'They want a fight',t:'Frighten a country.',ok:s=>s.did.scare},quiet:{n:'They want it quiet',t:'No posts, and don’t frighten anybody.',ok:s=>!s.did.scare&&!s.did.post},deal:{n:'They want a deal',t:'Try to buy a country, or make a friend.',ok:s=>s.did.buy||s.did.friend},win:{n:'They want a win',t:'Take a country, or stop something before Friday.',ok:s=>s.did.take||s.did.stop}};
// --- Inläggen: tre färdiga texter per kort. Du vet vad som kan hända, men inte vad som händer
const POST={1:[{t:'{c} is a very low energy country. Everybody says it. SAD!',ok:{add:'scare',txt:'{c} reads it nine times. They are a little more afraid now.'},no:{join:'c',txt:'{c} reads it out loud to the others. They decide to sit together from now on.'},g:'{c} gets scared',b:'{c} joins the alliance',p:.6},
  {t:'Just had a PERFECT call with {l}. Nobody has ever had a better call.',ok:{add:'friend',txt:'{l} says that it was a nice call. There had been no call, but it is a start.'},no:{base:-5,txt:'{l} says that there was no call. They have a list of their calls.'},g:'{c} starts to like you',b:'They say that there was no call',p:.65},
  {t:'The lights in the press room are VERY unfair to me. We are looking at the lights.',ok:{base:8,txt:'Your voters turn off their own lights to show support.'},no:{base:-3,ego:1,txt:'A lamp company answers. The lamp company is funnier than you.'},g:'Your voters cheer',b:'Somebody makes fun of you',p:.6}],
 2:[{t:'NO PRESIDENT HAS EVER BROKEN FEWER RULES!!!',ok:{sen:-8,txt:'Three senators read it as a promise.'},no:{sen:7,txt:'Somebody makes a list. It is alphabetical.'},g:'Some senators calm down',b:'More senators turn against you',p:.5},
  {t:'ANYBODY WHO ATTACKS US THIS WEEK WILL BE SORRY. VERY SORRY. THURSDAY!!!',ok:{stopw:3,txt:'They wait until Thursday. Nothing happens on Thursday. It works.'},no:{join:'any',txt:'Nobody had planned to. Now they have a meeting about it.'},g:'Stops one thing from abroad',b:'A country joins the alliance',p:.55},
  {t:'I AM THE CALMEST PERSON IN THE WORLD!!!!',ok:{ego:-3,base:3,txt:'You read it again, and it helps. You are very calm.'},no:{ego:1,base:-3,txt:'People count the exclamation marks. There are four.'},g:'You feel better',b:'People count the exclamation marks',p:.6}]};
const PROMISE={land:{t:'“We will take another country. In three weeks. Maybe two.”',s:'Take another country',ok:(s,p)=>owned(s).length>p.n},money:{t:'“In three weeks this country will be so rich that you will get tired of it.”',s:'Have at least $25B',ok:s=>s.m>=25},calm:{t:'“Nobody will dare to touch us. In three weeks you will see.”',s:'Have at most one country in the alliance',ok:s=>s.ally.length<=1}};
// --- Hjälp
const rnd=s=>{s.r=(s.r+0x6D2B79F5)|0;let t=Math.imul(s.r^s.r>>>15,1|s.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},one=(s,a)=>a[Math.floor(rnd(s)*a.length)];
const shuffle=(s,a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),owned=(s,h)=>Object.keys(LAND).filter(k=>s.land[k].own&&(!h||s.land[k].own===h)),free=s=>Object.keys(LAND).filter(k=>!s.land[k].own);
const upOf=(s,k)=>({buy:2,scare:3,friend:0}[s.land[k].own]||0),upkeep=s=>owned(s).reduce((n,k)=>n+upOf(s,k),0)+Object.values(s.inst).filter(v=>!v).length,INCOME=8,income=s=>INCOME+2*s.beat;
const great=(s,v)=>{s.great=clamp(s.great+v)};
const need=(s,k,h)=>LAND[k][h]?LAND[k][h]+(s.land[k].by?2:0)+(s.land[k].mad&&habit(k)==='grudge'?2:0):0,left=(s,k,h)=>need(s,k,h)-s.land[k].pr[h];
const add=(s,k)=>{const c={i:s.nid++,k,up:0};s.disc.push(c);return c},all=s=>[...s.deck,...s.hand,...s.disc];
const drop=(s,f)=>{for(const z of['deck','hand','disc'])s[z]=s[z].filter(c=>!f(c))};
function draw(s,n){while(n-->0){if(!s.deck.length){if(!s.disc.length)return;s.deck=shuffle(s,s.disc);s.disc=[]}s.hand.push(s.deck.pop())}}
const val=(c,f)=>{const v=CARD[c.k][f];return v&&!Array.isArray(v)?v+(c.up&&f===main(c.k)?1:0):v},cost=c=>Math.max(0,CARD[c.k].c-(c.up?1:0)),main=k=>['buy','scare','friend','h','w'].find(f=>CARD[k][f]);
function join(s,k){if(!k){const L=free(s).filter(x=>!s.ally.includes(x)&&!s.land[x].by);if(!L.length)return null;k=one(s,L)}if(s.ally.includes(k)||s.land[k].own)return null;s.ally.push(k);return k}
function newGame(seed){const s={v:2,boss:null,beat:0,alone:0,seed,r:seed*2654435761|0,nid:1,week:1,m:24,debt:0,great:8,base:55,ego:0,sen:34,rules:[],inst:{congress:2,courts:2,press:2},ally:[],team:{chief:'priebus',nsa:'flynn',defense:'mattis',ag:'sessions',press:'spicer'},fired:-9,calmWeeks:0,
  land:Object.fromEntries(Object.keys(LAND).map(k=>[k,{own:null,by:null,pr:{buy:0,scare:0,friend:0},seen:{},at:0,tk:0,mood:'calm',mad:0}])),riv:{russia:{n:0,rest:0},china:{n:0,rest:0}},deck:[],hand:[],disc:[],moves:[],did:{},rep:null,pick:null,lift:null,floor:0,prom:[],later:[],over:null,log:[]};
 for(const k of Object.keys(CARD))if(CARD[k].by&&Object.values(s.team).includes(CARD[k].by)||CARD[k].post)add(s,k);s.deck=shuffle(s,s.disc);s.disc=[];begin(s);return s}
// --- Motståndets drag. s: hur mycket som krävs för att stoppa det. hit: vad som händer på fredag
const REALS={1:{by:'press',who:'spicer',h:'They count the people in the photo',d:'The newspapers put two pictures next to each other. Your voters can count.',s:1,hit:{base:-5,ego:1},real:'Crowd size fight and "alternative facts"'},
 2:{by:'courts',who:'sessions',h:'A judge stops your order',d:'People are stuck at the airports, and lawyers sit on the floor with laptops. The state has to pay.',s:2,hit:{m:-5,base:-3,ego:1},real:'First travel ban unleashes legal chaos'},
 4:{by:'press',who:'flynn',need:s=>s.team.nsa==='flynn',h:'Flynn lied about a phone call',d:'If nobody stops it he resigns, and his cards leave your deck.',s:3,hit:{quit:'nsa',base:-3},real:'Flynn resigns as national security advisor'},
 5:{by:'world',at:'sweden',need:s=>!s.land.sweden.own&&!s.ally.includes('sweden'),h:'Sweden asks what happened last night',d:'You said that something happened in Sweden last night. Nothing did. They want to know, and they ask the others.',s:2,hit:{join:'sweden',ego:1},real:'"Last night in Sweden"'},
 6:{by:'congress',who:'sessions',need:s=>s.team.ag==='sessions',h:'Your top lawyer steps aside',d:'He won’t touch the Russia case any more. The senators see it as an answer.',s:2,hit:{sen:7},real:'Sessions recuses himself from Russia inquiries'},
 9:{by:'world',at:'france',h:'Europe talks about you behind a door',d:'You sent Germany a bill. Now they compare bills. One more of them joins the alliance.',s:3,hit:{join:1,ego:1},real:'Trump says Germany owes NATO money'},
 10:{by:'congress',who:'chief',h:'Your own party says no',d:'You promised them a new health care law on the first day. They have counted the votes, and they have gone home.',s:3,hit:{base:-8,ego:1},real:'House health bill collapses, then passes'},
 12:{by:'press',who:'press',h:'The fleet is going the other way',d:'You said that the ships were on their way to Korea. Somebody has found them. They are on their way to Australia.',s:1,hit:{base:-4,ego:1},real:'Carrier sent toward Korea goes elsewhere'}};
const HOME={congress:[{h:'A senator wants to see the receipts',d:'All of them. He has brought a chair.',s:2,hit:{sen:6}},{h:'They read your budget out loud',d:'It takes four minutes. Then they start to cut in it.',s:2,hit:{m:-5}}],
 courts:[{h:'A judge in Hawaii reads the rules',d:'You had forgotten that it was a state. It costs you.',s:2,hit:{m:-6}},{h:'Somebody sues your hotel',d:'A president can’t take money from kings. It is in an old paper.',s:2,hit:{m:-4,sen:4}}],
 press:[{h:'A long article, with documents',d:'It is nine pages. Your voters only read the headline, but it is a good headline.',s:2,hit:{base:-7,ego:1}},{h:'Somebody in the house talks',d:'The newspaper knows what you had for dinner, and what you threw.',s:2,hit:{base:-4,ego:2}}],
 streets:[{h:'They are outside with signs',d:'The signs are funny. That is the worst part.',s:2,hit:{base:-6,ego:1}},{h:'Teachers, nurses and a tuba',d:'They walk past your window, slowly, all day.',s:2,hit:{base:-5,ego:1}}]};
function plan(s){const L=[],put=m=>{if(!L.some(x=>x.h===m.h))L.push({...m,hp:m.s,hit:{...m.hit}})},w=s.week,B=s.boss,now=B&&B.w===w&&B.hp>0,max=(w<2?1:w<5?2:3)-(now?1:0),R=B&&B.id==='merkel'&&w===9?null:REALS[w];
 if(s.sen>=67&&s.inst.congress>0)put({by:'congress',g:'h',who:s.team.chief||'sessions',h:'The Senate votes about you',d:'This is the last step, and the last warning. If nobody stops it you are removed on Friday.',s:5,hit:{out:1}});
 s.later=s.later.filter(x=>{if(x.w>w)return true;if(x.k==='favor'&&s.land.saudi.own)put({by:'friend',g:'w',at:'saudi',h:'The king calls about the loan',d:'He doesn’t want money. He wants his money, and a little more. Otherwise he takes his country home.',s:9,pay:9,hit:{free:'saudi'}});if(x.k==='street')put({by:'streets',g:'h',sol:1,who:s.team.press,h:'People stand outside an office',d:'They hold up photos of the ones who were taken, and ask where they are. Nobody has told them.',s:3,hit:{base:-9,sen:5}});return false});
 if(R&&(!R.need||R.need(s))&&(R.by==='world'||s.inst[R.by]>0))put({...R,g:R.by==='world'?'w':'h',who:R.who==='chief'||R.who==='press'?s.team[R.who]:R.who});
 // Alliansen blir farligare ju fler de är
 const A=s.ally.length,sc=owned(s,'scare').concat(A>=4?owned(s,'buy'):[]).filter(k=>w-(s.land[k].safe||-9)>3);if(A>=2&&sc.length&&rnd(s)<.25+A*.12){const c=one(s,sc);put({by:'ally',g:'w',at:c,h:'They come for {c}',d:'The alliance has talked to people there. On Friday they open the doors from the inside, and you lose the country.',s:Math.min(6,A),hit:{free:c,ego:1}})}
 else if(A>=2&&rnd(s)<.55)put({by:'ally',g:'w',at:s.ally[0],h:'They tax you together',d:`${A} countries put the same tax on the same day. It costs you $${A*2}B.`,s:1+Math.ceil(A/2),hit:{m:-A*2}});
 // Rivalerna spelar på samma karta
 for(const r in RIVAL){const q=s.riv[r];if(q.rest>0){q.rest--;continue}if(!q.c||s.land[q.c].own||s.land[q.c].by){q.c=RIVAL[r].want.find(k=>!s.land[k].own&&!s.land[k].by);q.n=0}if(q.c&&L.length<max+1&&rnd(s)<(w<3?.3:.5))put({by:r,g:'w',at:q.c,h:q.n?`${RIVAL[r].n} wants {c} on Friday`:`${RIVAL[r].n} has dinner in {c}`,d:q.n?'The papers are ready. If nobody stops it the country is his, and then it is harder to get.':'They talk about gas and harbors. Next time he brings a contract.',s:q.n?3:2,hit:{rival:r}})}
 // Vänner vill ha något tillbaka
 const F=owned(s,'friend').filter(k=>w-s.land[k].at>=3&&(w-s.land[k].at)%3===0);if(F.length&&L.length<max+1){const c=one(s,F);put({by:'friend',g:'w',at:c,h:'{l} wants something back',d:'Friends help each other. This friend needs $5B by Friday, or he starts to feel used.',s:4,pay:5,hit:{free:c}})}
 const I=Object.keys(HOME).filter(k=>k==='streets'||s.inst[k]>0);while(L.length<max){const k=one(s,I),q=one(s,HOME[k]);if(L.some(x=>x.h===q.h)){if(I.length<2)break;continue}put({...q,by:k,g:'h',who:{congress:s.team.chief,courts:s.team.ag,press:s.team.press,streets:s.team.press}[k],s:q.s+(w>7?1:0),hit:w>=LATE?worse(q.hit):q.hit})}
 L.forEach(m=>{m.hp=m.s;if(m.at&&LAND[m.at])m.c=m.at});
 if(B&&B.hp>0){const b=BOSS[B.id];L.unshift({boss:1,id:B.id,by:b.by,g:b.g,f:b.f,who:b.who==='chief'?s.team.chief||'sessions':b.who,h:b.h,d:b.d,s:B.max,hp:B.hp,hit:{...b.hit},real:b.real})}return L}
const worse=h=>{const o={...h};for(const k of['base','sen','m'])if(o[k])o[k]=Math.round(o[k]*1.5);return o};
const ruleNow=s=>s.boss&&s.boss.w===s.week&&s.boss.hp>0?BOSS[s.boss.id].rule:null;
// Mötet kommer två veckor före. Ett av två, så att två spel inte blir likadana
function meet(s){if(s.boss&&s.boss.w<s.week)s.boss=null;const w=s.week+2;if(BS[w]&&!s.boss){let L=Object.keys(BOSS).filter(k=>BOSS[k].w===w&&!(INST[BOSS[k].by]&&!s.inst[BOSS[k].by]));s.boss={id:one(s,L),w,max:BS[w]+(w===12?Math.floor(s.ally.length/2):0)};s.boss.hp=s.boss.max}}
// Ledarnas min den här veckan. Rädda när du är stor, arga när alliansen är det
function faces(s){for(const k in LAND){const x=s.land[k],z=rnd(s),a=s.ally.includes(k)?.6:x.mad?.45:.18+s.ally.length*.03,n=.25+s.great/250;x.mood=z<a?'angry':z<a+(1-a)*n*1.3?'scared':'calm'}}
function begin(s){s.told=warn(s).map(x=>x[0]);s.did={};s.n=0;s.hid=0;meet(s);faces(s);s.moves=plan(s);let W=Object.keys(WISH).filter(k=>k!==s.wish&&(k!=='quiet'||s.week>1)&&!(k==='fight'&&ruleNow(s)==='guest'));s.wish=one(s,W);draw(s,HAND)}
// --- Att spela ett kort. Allt kontrolleras innan något ändras
const modes=c=>{const q=CARD[c.k],o=[];for(const h of['buy','scare','friend'])if(q[h])o.push(h);return o};
const price=(s,c)=>{const r=ruleNow(s),v=cost(c);return r==='dear'?v+1:r==='threats'&&modes(c)[0]==='scare'?v*2:v};
const canDare=s=>ruleNow(s)!=='mute'&&ruleNow(s)!=='all'&&!s.did.dare;
function canLand(s,c,k){const h=modes(c)[0];if(h==='scare'&&ruleNow(s)==='guest'||habit(k)==='slow'&&s.land[k].tk===s.week)return false;return !!h&&!s.land[k].own&&!(LAND[k][h]===0&&s.land[k].seen[h])}
const canMove=(s,c,m)=>!m.stop&&!!CARD[c.k][m.g],self=c=>{const q=CARD[c.k];return!!(q.post||q.base||q.m||q.mper||q.sen||q.hurt||q.calm||q.draw&&!modes(c).length||q.split)};
function why(s,c){if(s.over)return'over';if(ruleNow(s)==='three'&&s.n>=3)return'Only three cards this week, and you have played them.';if(ruleNow(s)==='mute'&&CARD[c.k].post)return'Your lawyers have the phone this week.';if(price(s,c)>s.m)return'You can’t afford it.';if(CARD[c.k].split&&!Object.keys(RIVAL).some(r=>s.riv[r].c&&!s.land[s.riv[r].c].own&&!s.land[s.riv[r].c].by))return'Nobody wants to share anything right now.';return''}
function take(s,k,h){const x=s.land[k];x.own=h;x.by=null;x.at=s.week;x.pr={buy:0,scare:0,friend:0};s.ally=s.ally.filter(a=>a!==k);for(const r in s.riv)if(s.riv[r].c===k)s.riv[r].c=null;s.did.take=1;great(s,7);if(h!=='friend'&&rnd(s)<.4){const j=join(s);if(j)s.joined=j}add(s,LAND[k].card);s.moves.forEach(m=>{if(m.hit.rival&&m.at===k||m.hit.join===k)m.stop=1})}
function free1(s,k){const x=s.land[k];if(!x.own)return;x.own=null;x.pr={buy:0,scare:0,friend:0};drop(s,c=>c.k===LAND[k].card);great(s,-6)}
function side(s,c,o){const q=CARD[c.k];if(q.m)s.m+=q.m;if(q.mper)s.m+=q.mper*owned(s).length;if(q.base)s.base=clamp(s.base+q.base);if(q.ego)s.ego=Math.max(0,s.ego+q.ego);if(q.great)great(s,q.great);if(q.sen)s.sen=clamp(s.sen+q.sen,20);if(q.hide){s.hid=1}
 if(q.join){const j=join(s);if(j)o.join=j}if(q.calm){o.calm=s.ally.splice(0,q.calm)}if(q.favor)s.later.push({w:s.week+3,k:'favor'});if(q.street)s.later.push({w:s.week+1,k:'street'});
 if(q.hurt){const L=q.hurt==='any'?Object.keys(INST).filter(k=>s.inst[k]>0):[q.hurt];const k=L.sort((a,b)=>s.inst[a]-s.inst[b])[0];if(k&&s.inst[k]>0){s.inst[k]--;o.hurt=k;if(!s.inst[k]){o.broke=k;great(s,4);s.moves.forEach(m=>{if(m.by===k)m.stop=1})}}}
 if(q.rule){s.rules.push(q.rule);s.sen=clamp(s.sen+6);o.rule=q.rule}if(q.draw)draw(s,q.draw)}
// t: {land:'uk'} eller {move:0} eller {self:1,opt:n}
function play(s,i,t={}){const c=s.hand.find(x=>x.i===i);if(!c||s.pick||s.lift||why(s,c))return null;const q=CARD[c.k],o={card:c.k,c:t.land};
 if(t.land){if(!LAND[t.land]||!canLand(s,c,t.land))return null}else if(t.move!=null){if(!s.moves[t.move]||!canMove(s,c,s.moves[t.move]))return null}else if(!self(c))return null;
 if(q.post&&!(t.opt>=0&&t.opt<3)||q.promise&&t.move==null&&!t.opt||q.split&&!RIVAL[t.opt])return null;
 if(q.promise&&!PROMISE[t.opt]||q.split&&!(s.riv[t.opt].c&&!s.land[s.riv[t.opt].c].own&&!s.land[s.riv[t.opt].c].by))return null;
 s.m-=price(s,c);s.n++;s.hand=s.hand.filter(x=>x!==c);s.log.push([s.week,c.k,t.land||(t.move!=null?'move':'self')]);
 if(t.land){const h=modes(c)[0],x=s.land[t.land],hb=habit(t.land),all2=ruleNow(s)==='all',dare=all2||t.dare&&canDare(s);let v=val(c,h)+(hb==='attention'&&h==='friend'?1:0);x.tk=s.week;s.did[h]=1;if(dare){o.dare=x.mood;if(!all2)s.did.dare=1;v*=2}if(h==='scare')s.calmWeeks=-1;o.how=h;if(!LAND[t.land][h]){x.seen[h]=1;x.mad=1;o.no=1;s.ego++;if(join(s,t.land))o.join=t.land;o.txt=LAND[t.land].no}
  else if(dare&&rnd(s)>=ODDS[h][x.mood]){x.seen[h]=1;x.mad=1;o.flop=1;s.ego++;great(s,-1);const j=join(s,s.ally.includes(t.land)?null:t.land);if(j)o.join=j;o.txt=one(s,DARE[h])}
  else{x.seen[h]=1;x.pr[h]+=v;if(dare)great(s,2);if(hb==='gift'&&h!=='scare'){const z=h==='buy'?'friend':'buy';if(LAND[t.land][z])x.pr[z]=Math.min(need(s,t.land,z)-1,x.pr[z]+1)}o.v=v;if(h==='friend'&&s.ally.includes(t.land)){s.ally=s.ally.filter(a=>a!==t.land);o.calm=[t.land]}if(x.pr[h]>=need(s,t.land,h)){take(s,t.land,h);o.take=1;o.txt=LAND[t.land].got[h]}else o.left=left(s,t.land,h)}
  side(s,{...c},o)}
 else if(t.move!=null){const m=s.moves[t.move],r=q[m.g],v=Array.isArray(r)?r[0]+Math.floor(rnd(s)*(r[1]-r[0]+1))+(c.up||0):val(c,m.g);m.hp-=v;o.v=v;o.move=m;if(m.hp<=0){m.stop=1;s.did.stop=1;great(s,1);o.stop=1;if(m.by==='ally'&&m.hit.free)s.land[m.hit.free].safe=s.week;if(m.hit.out){s.sen=52}}const z={};for(const f of['hide','hurt','rule','draw','sol'])if(q[f])z[f]=q[f];side2(s,z,o)}
 else if(q.post){const P=postOf(s,c,t.opt),ok=rnd(s)<P.p,e=ok?P.ok:P.no,k=P.c;s.did.post=1;o.post=P.t;o.good=ok;o.txt=fill(e.txt,k);if(e.add){s.land[k].pr[e.add]++;s.land[k].seen[e.add]=1;if(!LAND[k][e.add]){s.land[k].pr[e.add]=0;o.txt+=' It doesn’t help. They will never fall for that.'}else if(s.land[k].pr[e.add]>=need(s,k,e.add)){take(s,k,e.add);o.take=1;o.c=k;o.txt=LAND[k].got[e.add]}}if(e.join){const j=join(s,e.join==='c'?k:null);if(j)o.join=j}if(e.base)s.base=clamp(s.base+e.base);if(e.ego)s.ego=Math.max(0,s.ego+e.ego);if(e.sen)s.sen=clamp(s.sen+e.sen,20);if(e.stopw){const m=s.moves.find(m=>m.g==='w'&&!m.stop);if(m){m.hp-=e.stopw;if(m.hp<=0){m.stop=1;s.did.stop=1}}}}
 else if(q.split){const r=s.riv[t.opt],k=r.c;s.land[k].by=t.opt;s.ally=s.ally.filter(a=>a!==k);r.c=null;r.rest=4;s.m+=10;o.c=k;s.moves.forEach(m=>{if(m.by===t.opt)m.stop=1});o.txt=`${RIVAL[t.opt].n} draws his half with a ruler. You use a marker.`}
 else{if(q.promise){s.prom.push({k:t.opt,w:s.week+3,n:owned(s).length});o.txt=PROMISE[t.opt].t}side(s,c,o)}
 if(q.once)o.gone=1;else s.disc.push(c);o.txt=o.txt||q.t;const b=s.moves.find(m=>m.boss);if(b&&s.boss&&s.boss.hp>0){s.boss.hp=Math.max(0,b.stop?0:b.hp);if(!s.boss.hp){b.stop=1;great(s,6);s.m+=8;s.bonus=1;s.beat++;o.boss=s.boss.id}}lift(s);return o}
const side2=(s,z,o)=>{if(z.hide)s.hid=1;if(z.draw)draw(s,z.draw);if(z.hurt){const k=z.hurt==='any'?Object.keys(INST).find(k=>s.inst[k]>0):z.hurt;if(k&&s.inst[k]>0){s.inst[k]--;o.hurt=k;if(!s.inst[k]){o.broke=k;great(s,4);s.moves.forEach(m=>{if(m.by===k)m.stop=1})}}}if(z.rule){s.rules.push(z.rule);s.sen=clamp(s.sen+6);o.rule=z.rule}if(z.sol&&!s.later.some(x=>x.k==='street'))s.later.push({w:s.week+1,k:'street'})};
// Texterna bestäms av kortet och veckan, så att de inte byts när man bläddrar
function postOf(s,c,i){const P=POST[CARD[c.k].post][i],L=free(s).filter(k=>!s.land[k].by);const k=L.length?L[(c.i*7+s.week*5+i*3+s.seed%13)%L.length]:'uk';return{...P,c:k,t:fill(P.t,k),g:fill(P.g,k),b:fill(P.b,k)}}
let NAMES={};const fill=(t,k)=>k&&NAMES[k]?t.replaceAll('{c}',NAMES[k][0]).replaceAll('{l}',NAMES[k][1]):t;
const payMove=(s,j)=>{const m=s.moves[j];if(!m||!m.pay||m.stop||s.m<m.pay)return false;s.m-=m.pay;m.stop=1;m.paid=1;return true};
const borrow=s=>{if(s.over||s.debt+18>45)return false;s.m+=15;s.debt+=18;return true},repay=s=>{const v=Math.min(s.debt,s.m,15);if(v<=0)return false;s.m-=v;s.debt-=v;return true};
const letgo=(s,k)=>{if(s.over||!s.land[k].own)return false;free1(s,k);return true};
const canFire=(s,r)=>!s.lift&&!s.pick&&TEAM[r].length>1&&s.team[r]!==TEAM[r][1]&&(!s.team[r]||s.week-s.fired>=3)&&s.m>=3;
function fire(s,r){if(s.over||!canFire(s,r))return false;const a=s.team[r],b=TEAM[r][1];if(a){drop(s,c=>CARD[c.k].by===a);s.fired=s.week;s.base=clamp(s.base+3)}s.m-=3;s.team[r]=b;DECK(b).forEach(k=>add(s,k));return true}
// En ny våning vid 25, 45, 65 och 85: ett av dina kort blir starkare
function lift(s){const n=[25,45,65,85].filter(v=>s.great>=v).length;if((n>s.floor||s.bonus)&&!s.lift&&!s.over){const L=shuffle(s,all(s).filter(c=>!c.up&&main(c.k)&&!CARD[c.k].once)).slice(0,3);if(s.bonus)s.bonus=0;else s.floor=n;if(L.length)s.lift=L.map(c=>c.i)}}
const doLift=(s,i)=>{if(!s.lift||!s.lift.includes(i))return false;const c=all(s).find(c=>c.i===i);if(c)c.up=1;s.lift=null;return true},doPick=(s,k)=>{if(!s.pick||k&&!s.pick.includes(k))return false;if(k)add(s,k);s.pick=null;return true};
// Ett av tre: alltid en genväg som skadar något hemma, och två andra
function reward(s){const L=REWARD.filter(k=>!all(s).some(c=>c.k===k)),a=shuffle(s,L.filter(k=>CARD[k].hurt&&s.inst[CARD[k].hurt]>0)),b=shuffle(s,L.filter(k=>!CARD[k].hurt));return shuffle(s,[...a.slice(0,1),...b].slice(0,3))}
// --- Fredag: det du inte har stoppat händer
const WAY={empire:{n:'The Empire',t:'Hold six of the ten countries',at:s=>[owned(s).length,6]},brand:{n:'The Brand',t:'Buy something in each part of the world, and owe nobody anything',at:s=>[s.debt>0?0:new Set(owned(s,'buy').map(k=>LAND[k].r)).size,3]},nobel:{n:'The Nobel',t:'Four friends, no alliance against you, and nobody frightened for four weeks',at:s=>[Math.min(owned(s,'friend').length,4)+(s.ally.length?0:1)+Math.max(0,Math.min(4,s.calmWeeks)),9]},king:{n:'King for Life',t:'No institution at home can stop you',at:s=>[6-Object.values(s.inst).reduce((a,b)=>a+b,0),6]}};
// Sista varningen kommer alltid innan man kan förlora
const ALONE=6,warn=s=>{const o=[];if(s.alone)o.push(['alone',`${s.ally.length} countries stand against you. If it is ${ALONE} or more on Friday, it is over.`]);if(s.base<=24)o.push(['base','Your last voters are looking for their coats. Give them what they want.']);if(s.sen>=58&&s.inst.congress)o.push(['sen',`${Math.round(s.sen)} senators want to remove you. At 67 they vote.`]);if(s.debt>27)o.push(['debt','The bank has called twice. At $45B it takes everything.']);return o};
const won=s=>Object.keys(WAY).find(k=>{const[a,b]=WAY[k].at(s);return a>=b});
function endWeek(s){if(s.over||s.pick||s.lift)return null;const R={w:s.week,hits:[],m0:s.m,g0:s.great,wish:s.wish};
 const late=s.week>=LATE;
 for(const m of s.moves){if(m.boss&&!m.stop&&s.boss.w>s.week){R.soon={id:m.id,hp:m.hp,n:s.boss.w-s.week};continue}const e=m.hit,x={m};R.hits.push(x);if(m.stop){x.ok=1;continue}if(e.m)s.m+=e.m;if(e.base)s.base=clamp(s.base+e.base);if(e.ego)s.ego+=e.ego;if(e.sen)s.sen=clamp(s.sen+e.sen);if(e.join){if(e.join===2){x.joins=[join(s),join(s)].filter(Boolean)}else x.join=join(s,e.join===1?null:e.join)}if(e.last){const k=owned(s).sort((a,b)=>s.land[b].at-s.land[a].at)[0];if(k){x.lost=k;free1(s,k)}}if(e.take){const k=s.riv.china.c&&!s.land[s.riv.china.c].by&&!s.land[s.riv.china.c].own?s.riv.china.c:one(s,free(s).filter(k=>!s.land[k].by));if(k){s.land[k].by='china';s.land[k].pr={buy:0,scare:0,friend:0};s.ally=s.ally.filter(a=>a!==k);x.rival=k;s.riv.china.c=null}}if(e.free){x.lost=e.free;free1(s,e.free)}if(e.quit){const a=s.team[e.quit];drop(s,c=>CARD[c.k].by===a);s.team[e.quit]=null;x.quit=a}
  if(e.rival){const r=s.riv[e.rival];if(r.c&&++r.n>=2){s.land[r.c].by=e.rival;s.land[r.c].pr={buy:0,scare:0,friend:0};s.ally=s.ally.filter(a=>a!==r.c);x.rival=r.c;r.c=null;r.rest=1}}if(e.out)s.over='removed'}
 // Vanorna: den som glöms bort backar, eller kommer närmare
 R.habit=[];for(const k of free(s)){const x=s.land[k],h=habit(k),p=['buy','scare','friend'].filter(a=>x.pr[a]>0).sort((a,b)=>x.pr[b]-x.pr[a])[0];if(!p||x.tk===s.week)continue;if(h==='attention'){x.pr[p]--;R.habit.push([k,-1])}else if(h==='contrary'&&x.pr[p]<need(s,k,p)-1){x.pr[p]++;R.habit.push([k,1])}}
 const ok=!!WISH[s.wish].ok(s);s.base=clamp(s.base+(ok?8:late?-11:-7));R.ok=ok;if(ok)great(s,1);
 s.prom=s.prom.filter(p=>{if(p.w>s.week)return true;const k=PROMISE[p.k].ok(s,p);s.base=clamp(s.base+(k?10:-12));R.prom=[p.k,k];return false});
 // Ett sårat ego skriver själv klockan tre på natten
 if(s.ego>=3&&!s.hid){const L=free(s).filter(k=>!s.ally.includes(k)&&!s.land[k].by),z=rnd(s);let n;if(z<.45&&L.length){const k=one(s,L);join(s,k);n={t:fill('{c} is laughing at us. I can HEAR it from here.',k),d:fill('Nobody in {c} had laughed. They have joined the alliance.',k),c:k}}else if(z<.75){s.sen=clamp(s.sen+7);n={t:'I could break ANY rule I want. And I have!!!',d:'The senators are awake too. Some of them write it down.'}}else{s.base=clamp(s.base+6);n={t:'covfefe',d:'Nobody knows what it means. Your voters put it on a hat.',good:1}}R.night=n;s.ego=0}
 else if(s.ego>=3)R.hid=1;
 R.inc=income(s);R.up=upkeep(s);R.int=Math.round(s.debt*.06);s.m+=R.inc-R.up-R.int;if(s.m<0){const d=-s.m;s.debt+=Math.ceil(d*1.2);s.m=0;R.bank=d}s.sen=clamp(s.sen+(late&&s.rules.length?Math.min(2,s.rules.length*.5):-1.5),20);s.calmWeeks++;
 if(late&&s.ally.length>=ALONE){if(s.alone&&!s.over)s.over='alone';s.alone=1}else s.alone=0;// Ingen förlust utan att varningen har synts en hel vecka
 if(s.base<=0&&!s.over){if(s.told.includes('base'))s.over='replaced';else s.base=3}if(s.debt>45&&!s.over&&s.told.includes('debt'))s.over='bankrupt';const W=won(s);if(!s.over&&W)s.over=W;if(!s.over&&s.week>=WEEKS)s.over='time';
 R.m1=s.m;R.g1=s.great;s.rep=R;s.disc.push(...s.hand);s.hand=[];if(s.over)return R;
 s.week++;if((s.week-1)%3===0)s.pick=reward(s);begin(s);lift(s);return R}
return{HABIT,habit,MOODS,ODDS,BOSS,LATE,ALONE,ruleNow,price,canDare,warn,WEEKS,HAND,REG,LAND,CARD,TEAM,DECK,INST,RIVAL,WISH,PROMISE,WAY,income,setNames:n=>{NAMES=n},fill,newGame,play,endWeek,payMove,borrow,repay,letgo,canFire,fire,doLift,doPick,canLand,canMove,self,why,cost,val,modes,need,left,owned,free,upkeep,upOf,postOf,won,all,main}})();
if(typeof module!=='undefined')module.exports=KORT;
