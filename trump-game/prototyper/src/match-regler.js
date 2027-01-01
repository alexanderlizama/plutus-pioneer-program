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
 // --- Hans kort: ett för varje verklig händelse. Man får det på fredagen om man valde som han gjorde. Starka, utan baksida
 // Hemma: pressen
 period:{n:'Period',s:'show',ev:1,c:1,hit:14,t:'It is the end of the sentence. It isn’t the end of the questions.'},
 seventy:{n:'Seventy-Seven Minutes',s:'show',ev:1,c:2,per:6,draw:2,t:'They asked one thing. You answered the others.'},
 sweden:{n:'Last Night in Sweden',s:'show',ev:1,c:0,hit:9,t:'Nobody knows what happened. That is why it works.'},
 guest:{n:'The Guest List',s:'show',ev:1,c:1,skin:15,t:'It is a short list. You are on it.'},
 unsigned:{n:'Leave the Room',s:'deal',ev:1,c:0,skin:9,t:'The paper is still on the table. So is the question.'},
 covfefe:{n:'Covfefe',s:'show',ev:1,c:0,draw:3,t:'It isn’t a word. Everybody is talking about it.'},
 party:{n:'Your Own Party',s:'show',ev:1,c:1,per:4,skin:6,t:'They have jokes. You have balloons.'},
 // Domstolarna
 normal:{n:'A Normal Judge',s:'deal',ev:1,c:1,hit:8,skin:8,t:'He has read all the books. He has put them back in the right order.'},
 pardon:{n:'A Friday Night Pardon',s:'threat',ev:1,c:1,hit:10,temper:-2,t:'On Friday night nobody reads the news. That is why it is Friday night.'},
 tonight:{n:'Signed Tonight',s:'threat',ev:1,c:1,hit:16,t:'Nobody has read it. You say that as if it was a good thing.'},
 samesame:{n:'The Same One Again',s:'show',ev:1,c:1,hit:5,x:3,t:'You have changed the date.'},
 halfcourt:{n:'Half a Court',s:'threat',ev:1,c:2,hit:20,fear:1,t:'If a court says no, you can always cut it in two.'},
 thirdtime:{n:'The Third One',s:'threat',ev:1,c:1,hit:11,skin:7,t:'It is the best one. You said that about the others, too.'},
 // Kongressen
 tiebreak:{n:'Fifty-One to Fifty',s:'deal',ev:1,c:1,hit:13,t:'You call it a landslide. It is a very thin landslide.'},
 script:{n:'Word for Word',s:'deal',ev:1,c:1,hit:7,temper:-2,draw:1,t:'You say what it says. Everybody is a bit worried.'},
 quietpen:{n:'A Quiet Pen',s:'deal',ev:1,c:0,skin:6,int:2,t:'It is the thin pen. You only use it when nobody is looking.'},
 nobody:{n:'Nobody Knew',s:'show',ev:1,c:0,skin:7,draw:1,t:'Everybody knew.'},
 cutall:{n:'Cut Everything',s:'threat',ev:1,c:2,hit:25,t:'The clean water can wait. It isn’t going anywhere. That is the problem with it.'},
 explode:{n:'Let It Explode',s:'threat',ev:1,c:1,hit:10,skin:8,t:'You stand a bit to the side and point.'},
 fools:{n:'They Look Like Fools',s:'show',ev:1,c:1,hit:8,skin:8,t:'They are your fools. You don’t mention that.'},
 taxcut:{n:'The Big Tax Cut',s:'deal',ev:1,c:1,hit:10,m:4,gone:1,t:'Everybody gets something. Some get a boat.'},
 // FBI
 loyal:{n:'Dinner for Two',s:'deal',ev:1,c:1,int:6,t:'There are two chairs and one right answer.'},
 early:{n:'Before Breakfast',s:'show',ev:1,c:1,hit:3,x:5,t:'You haven’t had coffee. The whole world has.'},
 fired:{n:'You’re Fired',s:'threat',ev:1,c:1,hit:17,t:'It was your best line on television. You have taken it home with you.'},
 tapes:{n:'Maybe There Are Tapes',s:'threat',ev:1,c:0,fear:1,skin:5,t:'There aren’t. They don’t know that yet.'},
 witch:{n:'Witch Hunt',s:'show',ev:1,c:1,hit:8,skin:8,t:'You say it every morning, like a vitamin.'},
 silence:{n:'One Day of Silence',s:'show',ev:1,c:1,skin:12,draw:2,t:'You don’t write anything. Somebody calls a doctor.'},
 statement:{n:'A Short Statement',s:'deal',ev:1,c:1,skin:15,t:'It is true in one of the versions.'},
 // Hans egna i Vita huset
 phones:{n:'Phones on the Table',s:'threat',ev:1,c:1,skin:7,draw:2,t:'One of them rings. It is a newspaper.'},
 soninlaw:{n:'Son-in-Law',s:'deal',ev:1,c:0,int:4,t:'He has a folder for peace. It is next to the folder for computers.'},
 praise:{n:'Around the Table',s:'show',ev:1,c:1,per:3,sper:3,t:'Everybody thanks you. Then they look at who has stopped clapping.'},
 regret:{n:'I Wouldn’t Have Hired You',s:'threat',ev:1,c:1,hit:10,fear:1,t:'You told a newspaper. He reads the newspaper.'},
 mooch:{n:'A Kiss From the Stage',s:'show',ev:1,c:0,en:1,draw:2,gone:1,t:'He came, he waved, he was gone.'},
 rain:{n:'A Car in the Rain',s:'threat',ev:1,c:1,hit:15,t:'The cars drive off. One of them drives another way.'},
 jet:{n:'Somebody Else’s Jet',s:'deal',ev:1,c:0,en:1,draw:2,gone:1,t:'It is a short trip. It is a long bill.'},
 // Nordkorea
 candle:{n:'Dinner and a Missile',s:'deal',ev:1,c:1,skin:7,int:4,t:'You can read it if somebody holds up a phone.'},
 armada:{n:'An Armada',s:'threat',ev:1,c:1,hit:16,t:'It is on its way. It is on its way somewhere else.'},
 honored:{n:'I Would Be Honored',s:'deal',ev:1,c:1,temper:-3,int:5,t:'You would bring a cake.'},
 locked:{n:'Locked and Loaded',s:'threat',ev:1,c:2,hit:22,skin:8,t:'You liked how it sounded. Nobody else has slept.'},
 rocketman:{n:'Rocket Man',s:'show',ev:1,c:1,hit:14,t:'You have a nickname for everybody. This one has rockets.'},
 never:{n:'I Would Never Say That',s:'show',ev:1,c:0,hit:8,t:'Then you say it.'},
 // Länderna
 dontsay:{n:'Don’t Tell the Press',s:'deal',ev:1,c:1,hit:7,int:4,t:'It stays between the two of you, and the person who types it.'},
 calls:{n:'Two Phone Calls',s:'deal',ev:1,c:1,int:4,draw:1,t:'You have changed your mind. You say that they have.'},
 milk:{n:'A Glass of Milk',s:'threat',ev:1,c:1,hit:10,skin:7,t:'You don’t drink it. You look at it for a long time.'},
 wood:{n:'Twenty Percent',s:'threat',ev:1,c:1,hit:15,t:'The trees haven’t done anything. They are just standing there.'},
 goodjob:{n:'A Very Good Job',s:'deal',ev:1,c:0,int:2,skin:5,t:'You built it. You were minus thirty-two years old.'},
 friend:{n:'New Found Friend',s:'deal',ev:1,c:1,int:5,skin:6,t:'You found him this morning. You will lose him again on Thursday.'},
 absolutely:{n:'Absolutely',s:'threat',ev:1,c:0,hit:9,t:'It is only one word. The man beside you looks at his shoes.'},
 nordic:{n:'A Nice Chair',s:'deal',ev:1,c:0,hit:7,t:'You say that they are wonderful people. You look at the map behind him.'},
 // --- Skräp som motståndaren lägger i leken
 question:{n:'One More Question',s:'junk',c:1,gone:1,t:'It has four parts.'}};
const START={deal:['offer','offer','nod','nod','napkin','shake','double','memo'],threat:['warn','warn','stare','stare','ships','table','double','memo'],show:['wave','wave','fake','fake','posts','rally','double','memo']};
// Motståndarna. h: tar tålamod, x: gånger, g: ursäkter som skyddar deras nej, t: blir argare, q: lägger en fråga i leken, d: du får färre kort
const MOT={
 panama:{typ:'land',en:1,n:'Panama',vem:'panama',no:[64],pris:12,rule:'ignore',r:'Comes closer when you ignore him',rt:'A round when you don’t touch his No takes 8 off it.',card:'canal',
  m:[{h:7,t:'He smiles and nods'},{h:4,g:7,t:'He shows you the canal again'},{h:5,x:2,t:'China has sent flowers'}]},
 greenland:{typ:'land',en:1,n:'Greenland',vem:'greenland',no:[72],pris:16,rule:'slow',r:'One thing at a time',rt:'Only your first two cards against his No count each round.',card:'big',
  m:[{h:8,t:'“It is not for sale”'},{h:5,q:1,t:'He sends it in writing'},{h:11,t:'He says it slowly, twice'}]},
 mexico:{typ:'land',en:1,n:'Mexico',vem:'mexico',no:[66,86],pris:11,rule:'first',r:'Says no before you have finished',rt:'Your first card against his No each round only does half.',card:'pay',
  m:[{h:9,t:'“We will not pay”'},{g:7,tm:1,t:'He cancels the meeting'},{h:6,x:2,t:'He says it in two languages'},{h:13,t:'He hangs up'}]},
 canada:{typ:'land',en:1,n:'Canada',vem:'canada',no:[64,84],pris:13,rule:'grudge',r:'Never forgets a threat',rt:'Threats make him twice as angry, and he is still angry next time.',card:'sorry',
  m:[{h:6,g:5,t:'“Sorry, but no”'},{h:10,t:'He takes his jacket off'},{g:8,tm:1,t:'He calls everybody else'},{h:4,x:3,t:'A tariff on bourbon'}]},
 press:{typ:'hem',n:'The press',vem:'reporter',no:[74],rule:'notes',r:'They write everything down',rt:'From your fourth card each round, every card costs you 1 patience.',hot:{pat:10,t:'The press prints something. You lose 10 patience'},
  m:[{h:3,x:3,t:'Three questions at once'},{h:5,q:1,t:'A follow-up'},{h:11,t:'They read your own words out loud'}]},
 courts:{typ:'hem',n:'The courts',vem:'domare',no:[64],rule:'legal',r:'It has to be legal',rt:'You can’t play the same card twice in one round.',hot:{m:6,t:'The courts stop an order. It costs you $6B'},
  m:[{h:5,g:7,t:'She asks who wrote this'},{h:11,t:'She reads the law to you'},{h:5,d:1,t:'One of your papers is missing'}]},
 congress:{typ:'hem',n:'Congress',vem:'senator',no:[60],rule:'vote',r:'They want something first',rt:'Your first card each round costs 1 more.',hot:{m:6,t:'Congress says no to your budget. You lose $6B'},
  m:[{h:8,t:'He reads you a list'},{g:8,tm:1,t:'They take a break'},{h:13,t:'Three of them vote no'}]},
 fbi:{typ:'hem',n:'The FBI',vem:'agent',no:[56],rule:'arkiv',r:'They never forget a card',rt:'The second time you play the same card in a match, it only takes half off their No.',hot:{pat:10,t:'The FBI asks for your calendar. You lose 10 patience'},
  m:[{h:6,g:4,t:'They write a memo in the car'},{h:5,x:2,t:'Two more people want to talk'},{h:10,t:'Somebody swears to tell the truth'}]},
 staff:{typ:'hem',n:'Your own people',vem:'stab',no:[62],rule:'leak',r:'They leak',rt:'Each round one of your cards gets out. It costs 1 more.',hot:{m:6,t:'Somebody sells a book about you. You lose $6B'},
  m:[{h:8,t:'“A source close to the president”'},{g:8,tm:1,t:'They look at their shoes'},{h:6,x:2,t:'Two of them resign'}]},
 kim:{typ:'hem',en:1,ute:1,n:'North Korea',vem:'kim',no:[72],rule:'eko',r:'Shouts as loud as you do',rt:'For every 6 you take off his No in a round, his next move is 1 harder.',hot:{pat:10,t:'North Korea tests a missile. You lose 10 patience'},
  m:[{h:6,t:'He tests something over the sea'},{h:3,g:8,t:'A very long parade'},{h:8,t:'He has looked up a word for you'}]}};
const SORT={deal:{n:'The Deal',k:'Slow. It builds up.'},threat:{n:'The Threat',k:'Hard. They get angrier.'},show:{n:'The Show',k:'Many cards at once.'}};
// Kartans tal. växer: så mycket svårare blir alla för varje vecka. rike: och för varje land man redan äger. ally: och varje gång man har hotat eller förlorat
const MAX=45,HAND=5,EN=3,VECKOR=12,TAL={växer:.06,rike:.3,ally:2,lön:8,drift:{deal:3,threat:3}};
const rnd=s=>{s.r=(s.r+0x6D2B79F5)|0;let t=Math.imul(s.r^s.r>>>15,1|s.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const blanda=(s,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Ett starkare kort: samma kort, högre siffror
const kort=id=>{const k=id.replace('+',''),q=KORT[k];if(id===k)return q;const o={...q,n:q.n+'+',plus:1};if(o.hit)o.hit=o.x?o.hit+1:Math.ceil(o.hit*1.4);if(o.skin)o.skin=Math.ceil(o.skin*1.45);if(o.int)o.int+=2;if(o.per)o.per+=1;if(o.sper)o.sper+=1;if(o.cash)o.cash+=1;if(o.mad)o.mad+=2;if(o.draw&&!o.hit)o.draw+=1;if(o.m)o.m+=2;if(o.intx||o.again||o.dbl)o.c=Math.max(0,o.c-1);if(o.fear&&!o.hit)o.fear+=1;if(o.dbl)o.draw=1;return o};
// --- Kampanjen: tolv veckor på kartan. Varje spel drar sina egna händelser ur högen, och lägger dem i datumordning
// D: {HEMMA, LAND, NYTT, TYST} ur match-data.js. Varje motståndare hemma kommer minst en gång och högst tre
const HEMMA=()=>Object.keys(MOT).filter(k=>MOT[k].typ==='hem');
function planera(s,D){const tre=()=>blanda(s,[0,1,2]);if(!D)return Array.from({length:VECKOR},(_,i)=>({hem:{who:HEMMA()[i%HEMMA().length]}}));
 const H=blanda(s,D.HEMMA),val=[],n={},ta=e=>{val.push(e);n[e.who]=(n[e.who]||0)+1};for(const k of HEMMA()){const e=H.find(x=>x.who===k);if(e)ta(e)}for(const e of H)if(val.length<VECKOR&&!val.includes(e)&&n[e.who]<3)ta(e);
 const P=val.sort((a,b)=>a.d<b.d?-1:1).map(hem=>({hem,ordn:tre()})),när=d=>P.findIndex(x=>x.hem.d>=d);
 // Det som händer i ett land, och nyheterna, hamnar i den vecka där datumet passar. Högst en sak av varje sort i veckan
 for(const e of blanda(s,D.LAND)){const i=när(e.d);if(i>=0&&!P[i].land){P[i].land=e;P[i].lordn=tre()}}
 let m=0;for(const e of blanda(s,D.NYTT)){const i=när(e.d);if(i>=0&&!P[i].nytt&&!(P[i].land&&P[i].land.who===e.who)&&m<4){P[i].nytt=e;m++}}
 // Ett tyst kort per spel, mellan två veckor
 const T=blanda(s,D.TYST).find(e=>när(e.d)>0);if(T)P[när(T.d)].tyst=T;return P}
const nytt=(seed,D)=>{const s={r:seed|0||1,week:1,money:24,pat:MAX,leks:{deal:START.deal.slice(),threat:START.threat.slice(),show:START.show.slice()},land:Object.fromEntries(Object.keys(MOT).filter(k=>MOT[k].typ==='land').map(k=>[k,{own:0,steg:0,arg:0,mad:0}])),ally:0,slut:0,vunna:0,förl:0,val:null,lika:0};s.plan=planera(s,D);return s};
const veckan=s=>s.plan[Math.min(s.week,VECKOR)-1],hemma=s=>veckan(s).hem.who,ägda=s=>Object.keys(s.land).filter(k=>s.land[k].own);
// Köpta länder är billiga att behålla. Skrämda är dyra
const drift=s=>ägda(s).reduce((a,k)=>a+(s.land[k].hot?TAL.drift.threat:TAL.drift.deal),0);
const nyhet=(s,k)=>{const n=veckan(s).nytt;return n&&n.who===k?n.no:0};
const nejet=(s,k)=>{const M=MOT[k],L=s.land[k],b=M.no[L?Math.min(L.steg,M.no.length-1):0];return Math.round(b*(1+TAL.växer*(s.week-1)+(L?TAL.rike*ägda(s).length:0)))+(L?s.ally*TAL.ally:0)+nyhet(s,k)};
const pris=(s,k,sort)=>sort==='deal'?MOT[k].pris:0;
// Pengar i förväg: varje påse gör deras nej lägre innan matchen börjar
const PÅSE={m:8,no:12,max:3};
// --- Matchen
function start(s,who,sort,val){const M=MOT[who],L=s.land[who],no=nejet(s,who);const g={who,sort,M,no,noMax:no,pat:s.pat,skydd:0,temper:(L?L.arg+Math.floor(s.ally/2):0),int:0,fear:0,skin:0,en:0,round:0,hand:[],drag:[],disc:[],borta:[],spelat:[],träff:0,dbl:0,dblDrag:0,färre:0,m:0,nr:0,slut:0,s,steg:Math.floor((s.week-1)/4),arkiv:[],tagit:0,läckt:null};
 if(val&&val.påsar){s.money-=val.påsar*PÅSE.m;g.no-=val.påsar*PÅSE.no}
 const e=val&&val.ev?val.ev.v[val.i].e:null;s.val=e?{ev:val.ev,i:val.i}:null;g.drag=blanda(s,s.leks[sort].map((id,i)=>({id,u:i})));
 // Valet före matchen ändrar hur den börjar
 if(e){if(e.no){g.no+=e.no;g.noMax=Math.max(g.noMax,g.no)}if(e.temper)g.temper+=e.temper;if(e.en)g.extra=e.en;if(e.kort)g.färre=-e.kort;if(e.int)g.int=e.int;if(e.fear)g.fear=e.fear;if(e.m)s.money=Math.max(0,s.money+e.m)}runda(g);if(e&&e.skin)g.skin=e.skin;return g}
const ta=(g,n)=>{const ut=[];for(let i=0;i<n;i++){if(!g.drag.length){if(!g.disc.length)break;g.drag=blanda(g.s,g.disc);g.disc=[]}if(g.hand.length>=9)break;const c=g.drag.pop();g.hand.push(c);ut.push(c)}return ut};
function runda(g){g.round++;g.skin=0;g.en=EN+(g.extra||0);g.extra=0;g.spelat=[];g.sist=null;g.träff=0;g.rört=0;g.tagit=0;ta(g,HAND-g.färre);g.färre=0;g.läckt=g.M.rule==='leak'&&g.hand.length?g.hand[Math.floor(rnd(g.s)*g.hand.length)].u:null}
const kost=(g,c)=>kort(c.id).c+(g.M.rule==='vote'&&!g.spelat.length?1:0)+(g.läckt!=null&&c.u===g.läckt?1:0);
const varför=(g,c)=>g.slut?'over':kost(g,c)>g.en?'energy':g.M.rule==='legal'&&g.spelat.some(x=>x.replace('+','')===c.id.replace('+',''))?'legal':c.id.startsWith('again')&&!g.sist?'again':'';
// Vad ett träffande kort faktiskt gör, med motståndarens regel inräknad
const bas=id=>id?id.replace('+',''):'';
function slag(g,v,id){if(v<=0)return 0;if(g.M.rule==='arkiv'&&g.arkiv.includes(bas(id)))v=Math.ceil(v/2);if(g.M.rule==='slow'&&g.träff>=2)return 0;if(g.M.rule==='first'&&g.träff===0)v=Math.ceil(v/2);return v}
const värde=(g,q)=>{let v=(q.hit||0)*(q.x||1);if(q.per)v+=q.per*(g.spelat.length+1);if(q.cash)v+=q.cash*g.int;if(q.mad)v+=q.mad*g.temper;return v};
function verka(g,q,ut,id){let v=värde(g,q);if(v){const f=slag(g,v,id);g.träff++;g.rört=1;const a=Math.min(g.skydd,f);g.skydd-=a;g.no=Math.max(0,g.no-(f-a));g.tagit+=f-a;ut.hit+=f-a;ut.stopp+=a;ut.halv=f<v}
 if(q.cash)g.int=0;if(q.skin)g.skin+=q.skin;if(q.sper)g.skin+=q.sper*(g.spelat.length+1);if(q.int)g.int+=q.int;if(q.intx)g.int*=q.intx;if(q.temper){const t=q.temper>0&&g.M.rule==='grudge'?q.temper*2:q.temper;g.temper=Math.max(0,g.temper+t);ut.temper+=t}if(q.fear)g.fear+=q.fear;if(q.en)g.en+=q.en;if(q.m)g.m+=q.m;if(q.ouch){g.pat=Math.max(1,g.pat-q.ouch)}if(q.draw)ut.nya.push(...ta(g,q.draw))}
function spela(g,c){if(varför(g,c))return null;const q=kort(c.id),ut={hit:0,stopp:0,temper:0,nya:[],q};g.en-=kost(g,c);g.hand=g.hand.filter(x=>x!==c);if(g.M.rule==='notes'&&g.spelat.length>=3){g.pat=Math.max(1,g.pat-1);ut.not=1}
 if(q.dbl){g.dbl=1;g.dblDrag=1;if(q.draw)ut.nya.push(...ta(g,q.draw))}else{const p=q.again?kort(g.sist):q,n=g.dbl?2:1;if(n===2){g.dbl=0;ut.dubbel=1}for(let i=0;i<n&&g.no>0;i++)verka(g,p,ut,q.again?g.sist:c.id);if(!q.again)g.sist=c.id}
 g.spelat.push(c.id);if(!g.arkiv.includes(bas(c.id)))g.arkiv.push(bas(c.id));(q.gone?g.borta:g.disc).push(c);if(g.no<=0)g.slut=1;return ut}
const kopia=g=>({...g,hand:g.hand.slice(),drag:g.drag.slice(),disc:g.disc.slice(),borta:g.borta.slice(),spelat:g.spelat.slice(),arkiv:g.arkiv.slice(),s:{...g.s}});
const prova=(g,c)=>{const h=kopia(g),ut=spela(h,h.hand.find(x=>x===c));return ut&&{g:h,ut}};
// Motståndarens nästa drag syns alltid
function avsikt(g){const d=g.M.m[g.nr%g.M.m.length],ut={...d,x:d.x||1};if(d.h){let h=d.h+g.temper+g.steg+(g.M.rule==='eko'?Math.floor(g.tagit/6):0);if(g.fear)h=Math.ceil(h/2);if(g.dblDrag)h*=2;ut.h=h;ut.tot=h*ut.x}return ut}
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
// Hans kort läggs i den lek det hör till. De som hör till alla lekar läggs i alla
const hanskort=(s,id)=>{for(const l in s.leks)if(KORT[id].s===l||KORT[id].s==='all')s.leks[l].push(id)};
function fredag(s){const ut={},h=hemma(s),H=MOT[h].hot,W=veckan(s);ut.hem=W.hem;ut.tyst=W.tyst;if(s.val){const{ev,i}=s.val;ut.val=s.val;if(i===ev.han){s.lika++;ut.lika=1;if(ev.kort){hanskort(s,ev.kort);ut.hans=ev.kort}}}s.val=null;if(s.stopp!==h){if(H.pat)s.pat=Math.max(5,s.pat-H.pat);if(H.m)s.money-=H.m;ut.hot=h}s.stopp=null;s.money+=TAL.lön;s.money-=drift(s);ut.drift=drift(s);if(s.money<0){const a=ägda(s);if(a.length){const k=a[a.length-1];s.land[k].own=0;s.land[k].steg=MOT[k].no.length-1;for(const l in s.leks){const i=s.leks[l].indexOf(MOT[k].card);if(i>=0)s.leks[l].splice(i,1)}ut.fri=k}s.money=0}s.week++;if(s.week>VECKOR||ägda(s).length===Object.keys(s.land).length)s.slut=1;return ut}
const API={TAL,planera,veckan,hanskort,HEMMA,bas,PÅSE,KORT,START,MOT,SORT,MAX,VECKOR,PRYL,kort,nytt,hemma,ägda,drift,nejet,pris,start,spela,varför,kost,värde,slag,avsikt,klar,efter,fåKort,starkare,vila,golf,fredag,rnd,kopia,prova,nyhet};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else ut.MATCH=API})(typeof window!=='undefined'?window:globalThis);
