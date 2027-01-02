// Reglerna för matcherna: en kortmatch som förhandling, hot eller show på hemmaplan. Inga bilder här, bara regler.
// Fungerar både i sidan (MATCH) och i node (require) för att kunna räknas på.
(function(ut){
const KORT={
 // --- The Deal: byggs upp. Interest gör jobbet medan man väntar
 offer:{n:'Make an Offer',s:'deal',c:1,hit:6,t:'A number on a napkin. It is a big number.'},
 nod:{n:'Nod Slowly',s:'deal',c:1,skin:6,t:'You haven’t heard a word. It looks like thinking.'},
 napkin:{n:'Let Them Wonder',s:'deal',c:1,int:4,t:'You look at your watch. You aren’t wearing a watch.'},
 shake:{n:'A Very Long Handshake',s:'deal',hum:'glad',c:2,hit:7,int:4,t:'You win when the other one lets go.'},
 smallprint:{n:'The Small Print',s:'deal',c:1,r:1,hit:5,draw:1,t:'Somewhere on page forty it says that they agree.'},
 channel:{n:'A Quiet Channel',s:'deal',c:0,r:1,int:2,t:'A man in a parking garage has a friend who has a friend.'},
 steak:{n:'A Steak, Well Done',s:'deal',hum:'glad',c:1,r:1,skin:5,int:2,t:'With ketchup. Nobody can leave until you have finished.'},
 hotel:{n:'A Hotel on Top',s:'deal',hum:'glad',c:2,r:1,hit:17,t:'First the letters. Then the building. Then the country under it.'},
 pen:{n:'A Gold Pen',s:'deal',c:0,r:1,en:1,draw:1,gone:1,t:'It doesn’t write. It isn’t for writing.'},
 door:{n:'Walk to the Door',s:'deal',hum:'arg',c:1,r:2,skin:4,intx:2,t:'You stop at the door. You always stop at the door.'},
 final:{n:'Final Offer',s:'deal',c:1,r:2,cash:3,t:'It is the fourth final offer today.'},
 smile:{n:'Smile, Then Ask',s:'deal',hum:'glad',c:1,r:1,hit:5,om:'skin',mer:{hit:8},t:'First the compliment. Then the number.'},
 story:{n:'A Long Story',s:'deal',c:1,r:1,skin:5,om:'hit',mer:{int:3},t:'It starts on a golf course. They all start on a golf course.'},
 lawyers:{n:'Forty Lawyers',s:'deal',c:1,r:1,stay:1,jämt:{skin:2,temper:-1},t:'They all say the same thing. It costs forty times as much.'},
 feet:{n:'Feet on the Table',s:'deal',c:1,r:2,stay:1,int:3,keep:1,t:'You have all the time in the world. It is their table.'},
 jared:{n:'Jared',s:'deal',c:1,r:1,vem:'jared',hp:6,jämt:{int:2},t:'He has a folder. Nobody has seen him open it.'},
 ivanka:{n:'Ivanka',s:'deal',c:1,r:2,vem:'ivanka',hp:8,jämt:{skin:3,temper:-1},t:'She says the same thing as you. It sounds different.'},
 // --- The War: hårt direkt, men de blir argare för varje hot
 warn:{n:'Warn Them',s:'threat',c:1,hit:9,temper:1,t:'You say that something will happen. You don’t know what.'},
 stare:{n:'Look Very Serious',s:'threat',c:1,skin:7,t:'You have practiced it in the elevator.'},
 ships:{n:'Show Them the Ships',s:'threat',hum:'arg',c:2,hit:17,temper:1,t:'They don’t have to do anything. They just have to be gray.'},
 table:{n:'Everything Is on the Table',s:'threat',c:1,fear:1,skin:3,t:'Nobody has ever seen what is on the table. It is quite a small table.'},
 quiet:{n:'Warn Them Quietly',s:'threat',c:1,r:1,hit:5,fear:1,t:'The general only says good morning. They move the meeting.'},
 tariff:{n:'Tariff Man',s:'threat',hum:'glad',c:1,r:1,hit:13,temper:2,t:'The most beautiful word in the dictionary. You haven’t seen the others.'},
 sharpie:{n:'A Map With Your Name',s:'threat',hum:'glad',c:1,r:1,hit:6,skin:5,t:'You drew it with a thick pen. The pen was the best part.'},
 kidding:{n:'Just Kidding',s:'threat',hum:'glad',c:0,r:1,temper:-2,skin:3,t:'Nobody laughs, but they put down the phone.'},
 plan:{n:'There Is a Plan',s:'threat',c:0,r:1,skin:6,gone:1,t:'You can’t say what it is. Nobody has asked twice.'},
 turn:{n:'Good, Be Angry',s:'threat',hum:'arg',c:1,r:2,mad:4,t:'The angrier they get, the easier they are to photograph.'},
 fury:{n:'Fire and Fury',s:'threat',hum:'arg',c:3,r:2,hit:32,temper:3,gone:1,t:'You read it from a piece of paper. The paper was about something else.'},
 count:{n:'I’ll Count to Three',s:'threat',hum:'arg',c:1,r:1,hit:7,om:3,mer:{hit:10},t:'Nobody knows what happens at three. You don’t either.'},
 badcop:{n:'Good Cop, Bad Cop',s:'threat',c:1,r:1,skin:6,om:'hit',mer:{fear:1},t:'You are both of them.'},
 wall:{n:'The Wall',s:'threat',c:1,r:1,stay:1,jämt:{skin:3},t:'You have built a small bit of it. They are walking around it.'},
 sanction:{n:'Sanctions',s:'threat',c:2,r:2,stay:1,jämt:{hit:5},t:'You don’t have to do anything. You do it every day.'},
 bannon:{n:'Steve Bannon',s:'threat',hum:'arg',c:1,r:1,vem:'bannon',hp:5,jämt:{hit:6,temper:1},t:'He is wearing three shirts. It is a warm day.'},
 mattis:{n:'General Mattis',s:'threat',c:2,r:2,vem:'mattis',hp:10,jämt:{hit:5},t:'He doesn’t say anything. They have read about him.'},
 // --- The Press: många kort på en gång
 wave:{n:'Wave at the Back Row',s:'show',c:0,hit:3,t:'They can’t see you. They have a screen.'},
 fake:{n:'That Is Fake News',s:'show',hum:'arg',c:1,skin:6,t:'You haven’t read it. That is how you know.'},
 posts:{n:'Three Posts Before Nine',s:'show',c:1,hit:2,x:3,t:'You are in bed. You have a phone.'},
 rally:{n:'A Big Rally',s:'show',hum:'glad',c:2,per:4,t:'You promise something. They will remember it, because it is on a hat.'},
 caps:{n:'Caps Lock',s:'show',hum:'arg',c:0,r:1,hit:6,ouch:2,t:'Nobody remembers how to turn it off.'},
 look:{n:'Look Over There',s:'show',c:0,r:1,draw:1,skin:2,t:'She points. Everybody looks. It is a lamp.'},
 facts:{n:'Alternative Facts',s:'show',c:1,r:1,skin:9,t:'She has other ones. They are in the car.'},
 brief:{n:'Press Briefing',s:'show',c:1,r:1,skin:5,draw:1,t:'He defends the worst thing that happened this week. He runs the last bit.'},
 hat:{n:'One More Hat',s:'show',hum:'glad',c:0,r:1,en:1,draw:1,gone:1,t:'They have the hat. They buy the hat.'},
 crowd:{n:'The Biggest Crowd Ever',s:'show',hum:'glad',c:1,r:2,per:2,sper:1,t:'You counted it yourself.'},
 again:{n:'Say It Again',s:'show',c:1,r:2,again:1,t:'You said it well the first time. You say that too.'},
 three:{n:'Say It Three Times',s:'show',c:1,r:1,hit:4,lik:4,t:'The first time it is strange. The third time it is the news.'},
 another:{n:'And Another Thing',s:'show',c:0,r:1,hit:3,om:'hit',mer:{draw:1},t:'You had already said goodbye.'},
 feed:{n:'Six in the Morning',s:'show',c:1,r:1,stay:1,jämt:{hit:4},t:'You haven’t got up. The phone has.'},
 tvon:{n:'The TV Is Always On',s:'show',c:1,r:2,stay:1,jämt:{draw:1},t:'It gives you ideas. Some of them are commercials.'},
 kellyanne:{n:'Kellyanne Conway',s:'show',c:1,r:1,vem:'kellyanne',hp:6,jämt:{skin:3},t:'She answers another question. It is a better question.'},
 sean:{n:'Sean Spicer',s:'show',c:1,r:1,vem:'sean',hp:4,jämt:{draw:1},t:'He is standing among some bushes. He’ll come out when they have gone.'},
 // --- Finns i alla lekar
 double:{n:'Double Down',s:'all',c:0,dbl:1,gone:1,t:'You are always sure. That is the whole method.'},
 memo:{n:'A Short Memo',s:'all',c:1,draw:2,skin:2,t:'One page. Your name is in every paragraph, so that you read it.'},
 pence:{n:'Mike Pence',s:'all',c:1,r:1,vem:'pence',hp:16,t:'He looks at you. That is all he does. It helps.'},
 // --- Länderna ger varsitt kort, till alla lekar
 canal:{n:'The Canal',s:'all',land:'panama',c:0,en:1,m:2,gone:1,t:'Every boat pays.'},
 big:{n:'Look How Big',s:'all',hum:'glad',land:'greenland',c:1,hit:11,fear:1,t:'On the map it is larger than Africa. You bring the map.'},
 pay:{n:'They Will Pay',s:'all',hum:'glad',land:'mexico',c:0,hit:5,m:3,gone:1,t:'They don’t, but the people at the back are singing.'},
 sorry:{n:'Sorry',s:'all',hum:'glad',land:'canada',c:0,temper:-3,skin:5,gone:1,t:'They say it for you.'},
 tea:{n:'A Cup of Tea',s:'all',land:'uk',c:0,skin:7,temper:-1,t:'You don’t like tea. You hold the cup with both hands.'},
 lunch:{n:'A Long Lunch',s:'all',hum:'glad',land:'france',c:1,int:5,skin:5,t:'Nothing happens for four hours. It is going very well.'},
 manual:{n:'The Manual',s:'all',land:'germany',c:1,draw:3,skin:3,t:'It is four hundred pages long. She has read them.'},
 flatpack:{n:'A Flat Package',s:'all',land:'sweden',c:0,hit:5,draw:1,t:'It is a victory in sixteen pieces. One of them is missing.'},
 // --- Trump Tower: en ny våning för varje nivå av Greatness. Korten passar i alla tre lekarna och läggs i alla tre
 // stor: starka, en gång per match
 heli:{n:'The Helicopter Is Too Loud',s:'all',niv:'stor',c:1,stopp:1,gone:1,t:'You point at your ear. You have heard every word.'},
 fresh:{n:'Start Over',s:'all',niv:'stor',c:0,ny:5,en:1,gone:1,t:'You have done it before. It was always somebody else’s money.'},
 statue:{n:'A Statue of You',s:'all',niv:'stor',c:2,stay:1,jämt:{hit:5,skin:3},t:'It is a bit taller than you. It never looks at its phone.'},
 mountain:{n:'Your Face on a Mountain',s:'all',niv:'stor',c:2,hit:20,fear:1,gone:1,t:'There are four there already. You have asked them to move a little.'},
 doctor:{n:'A Letter From the Doctor',s:'all',niv:'stor',c:1,läk:14,gone:1,t:'It says that nobody has ever been healthier. It sounds a lot like you.'},
 recount:{n:'Count Again',s:'all',niv:'stor',c:1,del:3,gone:1,t:'You count until it is right.'},
 song:{n:'A Song About You',s:'all',niv:'stor',hum:'glad',c:1,per:5,gone:1,t:'It has one verse. It is your name.'},
 // liten: små, kostar ingenting och går att spela varje gång
 scoops:{n:'Two Scoops',s:'all',niv:'liten',c:0,draw:2,skin:3,t:'Everybody else gets one.'},
 cola:{n:'A Button on the Desk',s:'all',niv:'liten',c:0,en:1,skin:2,t:'You press it. A man comes in with a Coke.'},
 tie:{n:'A Very Long Tie',s:'all',niv:'liten',c:0,skin:4,draw:1,t:'It covers most things.'},
 ketchup:{n:'Ketchup',s:'all',niv:'liten',c:0,hit:4,draw:1,t:'It goes with everything.'},
 spray:{n:'Hair Spray',s:'all',niv:'liten',c:0,skin:7,t:'There is a storm outside. Nobody can see it on you.'},
 thumb:{n:'Thumbs Up',s:'all',niv:'liten',hum:'glad',c:0,int:2,t:'It works in almost every country.'},
 chair:{n:'A Higher Chair',s:'all',niv:'liten',c:0,temper:-2,skin:4,t:'Everybody else is sitting on a normal one.'},
 // regel: våningar som aldrig kommer på hand. De gäller hela spelet
 lobby:{n:'The Lobby',s:'all',niv:'regel',c:0,ger:{skin:8},t:'There is a lot of marble. Most people stop there.'},
 lift:{n:'The Gold Elevator',s:'all',niv:'regel',c:0,ger:{en:2},t:'It only goes up. You have had it rebuilt.'},
 pent:{n:'The Penthouse',s:'all',niv:'regel',c:0,ger:{kort:1},t:'There are angels on the ceiling. One of them is you.'},
 board:{n:'The Boardroom',s:'all',niv:'regel',c:0,ger:{gratis:1},t:'Somebody at the table always pays. It isn’t you.'},
 grill:{n:'The Restaurant',s:'all',niv:'regel',c:0,ger:{pat:4},t:'There is one dish on the menu. You like it.'},
 shop:{n:'The Gift Shop',s:'all',niv:'regel',c:0,ger:{m:3},t:'You have to walk through it to get out.'},
 screens:{n:'Sixty Screens',s:'all',niv:'regel',c:0,ger:{val:1},t:'You are on all of them.'},
 indoor:{n:'Golf on the Top Floor',s:'all',niv:'regel',c:0,ger:{golf:12},t:'You can’t lose a ball up there. You have tried.'},
 // --- Hans kort: ett för varje verklig händelse. Man får det på fredagen om man valde som han gjorde. Starka, utan baksida
 // Hemma: pressen
 period:{n:'Period',s:'show',hum:'glad',ev:1,c:1,hit:14,t:'It is the end of the sentence. It isn’t the end of the questions.'},
 seventy:{n:'Seventy-Seven Minutes',s:'show',hum:'arg',ev:1,c:2,per:6,draw:2,t:'They asked one thing. You answered the others.'},
 sweden:{n:'Last Night in Sweden',s:'show',ev:1,c:0,hit:9,t:'Nobody knows what happened. That is why it works.'},
 guest:{n:'The Guest List',s:'show',ev:1,c:1,skin:15,t:'It is a short list. You are on it.'},
 unsigned:{n:'Leave the Room',s:'deal',ev:1,c:0,skin:9,t:'The paper is still on the table. So is the question.'},
 covfefe:{n:'Covfefe',s:'show',hum:'glad',ev:1,c:0,draw:3,t:'It isn’t a word. Everybody is talking about it.'},
 party:{n:'Your Own Party',s:'show',hum:'glad',ev:1,c:1,per:4,skin:6,t:'They have jokes. You have balloons.'},
 // Domstolarna
 normal:{n:'A Normal Judge',s:'deal',ev:1,c:1,hit:8,skin:8,t:'He has read all the books. He has put them back in the right order.'},
 pardon:{n:'A Friday Night Pardon',s:'threat',hum:'glad',ev:1,c:1,hit:10,temper:-2,t:'On Friday night nobody reads the news. That is why it is Friday night.'},
 tonight:{n:'Signed Tonight',s:'threat',hum:'arg',ev:1,c:1,hit:16,t:'Nobody has read it. You say that as if it was a good thing.'},
 samesame:{n:'The Same One Again',s:'show',ev:1,c:1,hit:5,x:3,t:'You have changed the date.'},
 halfcourt:{n:'Half a Court',s:'threat',hum:'arg',ev:1,c:2,hit:20,fear:1,t:'If a court says no, you can always cut it in two.'},
 thirdtime:{n:'The Third One',s:'threat',ev:1,c:1,hit:11,skin:7,t:'It is the best one. You said that about the others, too.'},
 // Kongressen
 tiebreak:{n:'Fifty-One to Fifty',s:'deal',ev:1,c:1,hit:13,t:'You call it a landslide. It is a very thin landslide.'},
 script:{n:'Word for Word',s:'deal',ev:1,c:1,hit:7,temper:-2,draw:1,t:'You say what it says. Everybody is a bit worried.'},
 quietpen:{n:'A Quiet Pen',s:'deal',ev:1,c:0,skin:6,int:2,t:'It is the thin pen. You only use it when nobody is looking.'},
 nobody:{n:'Nobody Knew',s:'show',ev:1,c:0,skin:7,draw:1,t:'Everybody knew.'},
 cutall:{n:'Cut Everything',s:'threat',hum:'arg',ev:1,c:2,hit:25,t:'The clean water can wait. It isn’t going anywhere. That is the problem with it.'},
 explode:{n:'Let It Explode',s:'threat',ev:1,c:1,hit:10,skin:8,t:'You stand a bit to the side and point.'},
 fools:{n:'They Look Like Fools',s:'show',hum:'arg',ev:1,c:1,hit:8,skin:8,t:'They are your fools. You don’t mention that.'},
 taxcut:{n:'The Big Tax Cut',s:'deal',hum:'glad',ev:1,c:1,hit:10,m:4,gone:1,t:'Everybody gets something. Some get a boat.'},
 // FBI
 loyal:{n:'Dinner for Two',s:'deal',ev:1,c:1,int:6,t:'There are two chairs and one right answer.'},
 early:{n:'Before Breakfast',s:'show',hum:'arg',ev:1,c:1,hit:3,x:5,t:'You haven’t had coffee. The whole world has.'},
 fired:{n:'You’re Fired',s:'threat',hum:'arg',ev:1,c:1,hit:17,t:'It was your best line on television. You have taken it home with you.'},
 tapes:{n:'Maybe There Are Tapes',s:'threat',ev:1,c:0,fear:1,skin:5,t:'There aren’t. They don’t know that yet.'},
 witch:{n:'Witch Hunt',s:'show',hum:'arg',ev:1,c:1,hit:8,skin:8,t:'You say it every morning, like a vitamin.'},
 silence:{n:'One Day of Silence',s:'show',ev:1,c:1,skin:12,draw:2,t:'You don’t write anything. Somebody calls a doctor.'},
 statement:{n:'A Short Statement',s:'deal',ev:1,c:1,skin:15,t:'It is true in one of the versions.'},
 // Hans egna i Vita huset
 phones:{n:'Phones on the Table',s:'threat',ev:1,c:1,skin:7,draw:2,t:'One of them rings. It is a newspaper.'},
 soninlaw:{n:'Son-in-Law',s:'deal',ev:1,c:0,int:4,t:'He has a folder for peace. It is next to the folder for computers.'},
 praise:{n:'Around the Table',s:'show',hum:'glad',ev:1,c:1,per:3,sper:3,t:'Everybody thanks you. Then they look at who has stopped clapping.'},
 regret:{n:'I Wouldn’t Have Hired You',s:'threat',hum:'arg',ev:1,c:1,hit:10,fear:1,t:'You told a newspaper. He reads the newspaper.'},
 mooch:{n:'A Kiss From the Stage',s:'show',ev:1,c:0,en:1,draw:2,gone:1,t:'He came, he waved, he was gone.'},
 rain:{n:'A Car in the Rain',s:'threat',ev:1,c:1,hit:15,t:'The cars drive off. One of them drives another way.'},
 jet:{n:'Somebody Else’s Jet',s:'deal',ev:1,c:0,en:1,draw:2,gone:1,t:'It is a short trip. It is a long bill.'},
 // Nordkorea
 candle:{n:'Dinner and a Missile',s:'deal',ev:1,c:1,skin:7,int:4,t:'You can read it if somebody holds up a phone.'},
 armada:{n:'An Armada',s:'threat',ev:1,c:1,hit:16,t:'It is on its way. It is on its way somewhere else.'},
 honored:{n:'I Would Be Honored',s:'deal',hum:'glad',ev:1,c:1,temper:-3,int:5,t:'You would bring a cake.'},
 locked:{n:'Locked and Loaded',s:'threat',hum:'arg',ev:1,c:2,hit:22,skin:8,t:'You liked how it sounded. Nobody else has slept.'},
 rocketman:{n:'Rocket Man',s:'show',hum:'arg',ev:1,c:1,hit:14,t:'You have a nickname for everybody. This one has rockets.'},
 never:{n:'I Would Never Say That',s:'show',ev:1,c:0,hit:8,t:'Then you say it.'},
 // Länderna
 dontsay:{n:'Don’t Tell the Press',s:'deal',ev:1,c:1,hit:7,int:4,t:'It stays between the two of you, and the person who types it.'},
 calls:{n:'Two Phone Calls',s:'deal',ev:1,c:1,int:4,draw:1,t:'You have changed your mind. You say that they have.'},
 milk:{n:'A Glass of Milk',s:'threat',hum:'arg',ev:1,c:1,hit:10,skin:7,t:'You don’t drink it. You look at it for a long time.'},
 wood:{n:'Twenty Percent',s:'threat',ev:1,c:1,hit:15,t:'The trees haven’t done anything. They are just standing there.'},
 goodjob:{n:'A Very Good Job',s:'deal',hum:'glad',ev:1,c:0,int:2,skin:5,t:'You built it. You were minus thirty-two years old.'},
 friend:{n:'New Found Friend',s:'deal',hum:'glad',ev:1,c:1,int:5,skin:6,t:'You found him this morning. You will lose him again on Thursday.'},
 absolutely:{n:'Absolutely',s:'threat',ev:1,c:0,hit:9,t:'It is only one word. The man beside you looks at his shoes.'},
 nordic:{n:'A Nice Chair',s:'deal',ev:1,c:0,hit:7,t:'You say that they are wonderful people. You look at the map behind him.'},
 // Europa
 quickly:{n:'Very, Very Quickly',s:'deal',hum:'glad',ev:1,c:0,hit:3,x:2,draw:1,t:'You have said how big it is. You haven’t said what it is.'},
 queen:{n:'Another Year',s:'deal',ev:1,c:1,skin:10,int:3,t:'The horses have been told. They took it well.'},
 theresa:{n:'The Wrong Theresa',s:'show',hum:'arg',ev:1,c:0,hit:5,draw:1,t:'She has six followers. They have all read it now.'},
 knuckles:{n:'White Knuckles',s:'deal',hum:'arg',ev:1,c:1,hit:7,skin:9,t:'You can’t feel your hand. You don’t tell him.'},
 topit:{n:'We Have to Top It',s:'show',hum:'glad',ev:1,c:2,per:5,skin:8,t:'You have asked how many horses there are. You have asked twice.'},
 nohand:{n:'You Didn’t Hear',s:'deal',ev:1,c:0,skin:9,t:'You look straight ahead. There is something very interesting there.'},
 massive:{n:'A Massive Deficit',s:'threat',hum:'arg',ev:1,c:1,hit:14,t:'You are against their cars. You came in one.'},
 standard:{n:'A Very Standard Chair',s:'deal',ev:1,c:0,int:2,draw:1,t:'It was only for a few minutes. Somebody had a camera.'},
 stamp:{n:'A Letter From the General',s:'threat',ev:1,c:1,fear:1,hit:6,t:'It is a very polite letter. They have read it eleven times.'},
 // Rivalerna
 cyber:{n:'An Impenetrable Unit',s:'deal',hum:'glad',ev:1,c:1,skin:14,int:2,t:'It is you and him. It keeps everybody else out.'},
 means:{n:'He Means It',s:'deal',ev:1,c:1,int:5,temper:-2,t:'You have asked him many times. He always has the same nice voice.'},
 tenminutes:{n:'Ten Minutes',s:'show',ev:1,c:1,draw:2,skin:6,t:'It was a few thousand years. You have the short version.'},
 credit:{n:'Great Credit',s:'deal',hum:'glad',ev:1,c:1,hit:8,int:4,t:'You say that it isn’t their fault. They write that down.'},
 // --- Skräp som motståndaren lägger i leken
 question:{n:'One More Question',s:'junk',c:1,gone:1,t:'It has four parts.'}};
// Två vägar för varje kort: a gör mer av samma sak, b gör något annat. Kort utan rad här får en enkel b längre ner
const ANDRA={offer:{int:2},nod:{draw:1},napkin:{c:0,int:3},shake:{c:1,hit:5,int:3},smallprint:{draw:2},channel:{draw:1},steak:{temper:-2},hotel:{m:3},pen:{en:2,draw:0},door:{int:2},final:{cash:2,spar:1},smile:{mer:{hit:8,draw:1}},story:{mer:{int:3,draw:1}},lawyers:{jämt:{temper:-1,int:1}},feet:{c:0},jared:{c:0},ivanka:{hum:'glad'},
 warn:{temper:0},stare:{hit:3},ships:{fear:1},table:{c:0,skin:0},quiet:{temper:-1},tariff:{temper:0},sharpie:{draw:1},kidding:{temper:-4},plan:{draw:1},turn:{c:0,mad:3},fury:{c:2},count:{om:2},badcop:{mer:{fear:1,temper:-2}},wall:{m:4},sanction:{c:1,jämt:{hit:4}},bannon:{jämt:{hit:6}},mattis:{fear:1},
 wave:{draw:1},fake:{draw:1},posts:{c:0,x:2},rally:{c:1,per:3},caps:{ouch:0},look:{hit:3},facts:{temper:-2},brief:{c:0},hat:{en:2,draw:0},crowd:{c:0},again:{skin:5},three:{c:0,lik:3},another:{mer:{draw:2}},feed:{draw:2},tvon:{jämt:{draw:1,skin:2}},kellyanne:{jämt:{skin:3,hit:3}},sean:{hp:11},
 double:{snäll:1},memo:{c:0,skin:0},pence:{c:0},canal:{draw:2},big:{skin:6},pay:{draw:1},sorry:{gone:0},tea:{draw:1},lunch:{c:0},manual:{c:0,draw:2},flatpack:{draw:2},
 heli:{skin:8},fresh:{en:2},statue:{c:1},mountain:{c:1,hit:16},doctor:{draw:2},recount:{skin:10},song:{draw:2},scoops:{hit:4},cola:{draw:1,skin:0},tie:{temper:-1},ketchup:{skin:3},spray:{hit:3},thumb:{draw:1},chair:{draw:1}};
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
 // Europa. hon: 1 är hon, en: 1 är han
 uk:{typ:'land',hon:1,n:'Britain',vem:'may',no:[62,82],pris:12,rule:'stabil',r:'Strong and stable',rt:'No card takes more than 12 off her No.',card:'tea',
  m:[{h:7,t:'“That wouldn’t be right”'},{g:8,tm:1,t:'She says the same thing again'},{h:11,t:'She has talked to Parliament'},{h:5,x:2,t:'She curtsies, and says no'}]},
 france:{typ:'land',en:1,n:'France',vem:'macron',no:[64,86],pris:13,rule:'håller',r:'Won’t let go of your hand',rt:'Each round he holds one of your cards. You can’t play it until you have played two others.',card:'lunch',
  m:[{h:8,t:'He answers in French'},{h:4,x:3,t:'He shakes your hand for a very long time'},{g:8,q:1,t:'He quotes somebody'},{h:12,t:'“Non”'}]},
 germany:{typ:'land',hon:1,n:'Germany',vem:'merkel',no:[66,88],pris:15,rule:'ordning',r:'Has read all of it',rt:'She starts every round with 6 excuses. They go before her No.',card:'manual',
  m:[{h:8,t:'She looks at you over her glasses'},{h:5,d:1,t:'She corrects a number in your paper'},{h:13,t:'She sighs'},{h:6,x:2,t:'She does the math out loud'}]},
 sweden:{typ:'land',en:1,n:'Sweden',vem:'sweden',no:[70],pris:12,rule:'lagom',r:'Likes it just right',rt:'Your cards can’t take more than 20 off his No in one round.',card:'flatpack',
  m:[{h:6,g:4,t:'He has to ask somebody first'},{h:9,t:'“What do you mean?”'},{h:4,q:1,t:'They have a meeting about the meeting'}]},
 // Rivalerna: de vill ha samma karta. vill: länderna de går efter. De har de svåraste reglerna
 putin:{typ:'rival',ute:1,en:1,n:'Putin',vem:'putin',no:[92],rule:'neka',r:'Says that it didn’t happen',rt:'When the round is over, he takes back a quarter of what you took off his No.',vill:['germany','sweden','france','uk','greenland'],hur:'He gives them gas, and a friend.',
  m:[{h:9,t:'He looks at you. He doesn’t blink'},{h:6,g:6,t:'“I didn’t do that”'},{h:5,x:3,t:'Somebody has read your email'},{h:14,t:'He lets you wait for an hour'}]},
 xi:{typ:'rival',ute:1,en:1,n:'Xi',vem:'xi',no:[88],rule:'köper',r:'Buys what you play',rt:'The first card you play each round is his for the rest of the match.',vill:['panama','greenland','uk','canada','germany','mexico'],hur:'He buys the harbor.',
  m:[{g:12,t:'He has a lot of time'},{h:9,t:'He explains something very old'},{h:5,x:3,t:'Three ships come in'},{h:13,t:'“Everything you have was made here”'}]},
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
// Halvtid: när halva deras Nej är borta byter de läge. g ursäkter, tm ilska, q frågor i leken, d färre kort nästa runda, int: de glömmer ditt Interest. m: dragen från nästa runda
const VÄND={
 panama:{t:'He stops smiling',g:8,m:[{h:10,t:'He asks you to pay the fee'},{h:4,x:3,t:'Three ships blow their horns'},{h:7,g:7,t:'He tells you about 1999'}]},
 greenland:{t:'He puts on a warmer jacket',g:10,m:[{h:13,t:'“It is still not for sale”'},{h:7,g:8,t:'The ice cracks a little'},{h:9,q:1,t:'He reads you a letter from Denmark'}]},
 mexico:{t:'He has heard about the wall',tm:2,m:[{h:11,t:'He sends you the bill'},{h:6,x:2,t:'“No,” in both languages'},{h:9,g:8,t:'He calls Canada'}]},
 canada:{t:'He rolls up his sleeves',g:9,m:[{h:9,g:6,t:'“I am really very sorry”'},{h:5,x:3,t:'A tariff on ketchup'},{h:14,t:'He isn’t sorry any more'}]},
 uk:{t:'She starts again from the beginning',g:12,m:[{h:10,g:6,t:'“Let me be very clear”'},{h:13,t:'She isn’t very clear'},{h:6,x:2,t:'Two of her ministers leave the room'}]},
 france:{t:'He loosens his tie',tm:1,q:1,m:[{h:5,x:3,t:'He takes your hand again'},{h:12,t:'He explains it, in better English than yours'},{g:12,h:5,t:'He looks at himself in the window'}]},
 germany:{t:'She takes out a second folder',d:1,g:5,m:[{h:14,t:'She reads page one'},{h:7,x:2,t:'She reads page two'},{h:9,d:1,t:'She asks if you have read it'}]},
 sweden:{t:'They vote about it',g:10,m:[{h:10,t:'Everybody votes for a longer meeting'},{h:5,x:2,g:5,t:'It is time for coffee'},{h:12,t:'They have written it down. All of it'}]},
 putin:{t:'He takes off his watch',tm:2,m:[{h:15,t:'He tells you what you had for breakfast'},{h:6,x:3,t:'Your phone starts to talk'},{h:10,g:9,t:'“What email?”'}]},
 xi:{t:'He orders more tea',int:1,g:8,m:[{h:14,t:'He shows you who owns the chair'},{g:12,h:5,t:'He has a plan for the next hundred years'},{h:6,x:3,t:'Three more ships come in'}]},
 press:{t:'They have got hold of a paper',q:2,m:[{h:4,x:3,t:'Everybody shouts at once'},{h:12,t:'They read the paper out loud'},{h:8,q:1,t:'“Is this your handwriting?”'}]},
 courts:{t:'She takes off her glasses',d:1,g:6,m:[{h:13,t:'She reads the small print to you'},{h:7,g:8,t:'Another judge agrees with her'},{h:7,d:1,t:'She asks for the original'}]},
 congress:{t:'Somebody starts a clock',g:10,m:[{h:14,t:'He talks for eleven hours'},{h:9,g:6,t:'They send it to a committee'},{h:7,x:2,t:'Two of them want a bridge'}]},
 fbi:{t:'They open another folder',tm:1,q:1,m:[{h:12,t:'It is a photo of you'},{h:7,x:2,t:'They ask the same thing again, slower'},{h:9,g:6,t:'They ask for a glass of water, and your fingerprints'}]},
 staff:{t:'Somebody has recorded it',tm:2,m:[{h:11,t:'You hear your own voice in a phone'},{h:7,x:2,t:'Two more resign, in the same letter'},{h:8,g:8,t:'They all go to lunch at the same time'}]},
 kim:{t:'He puts on his glasses',tm:2,m:[{h:10,t:'He shows you a button'},{h:4,x:3,t:'He tests three more'},{h:7,g:9,t:'He has made a film about you'}]}};
for(const k in VÄND)Object.assign(MOT[k],{vänd:VÄND[k],m2:VÄND[k].m});
// Platsen: var mötet blir den här veckan. Ändrar reglerna för båda. hem/ute: bara hemma eller bara borta
const PLATS={
 tv:{n:'On live television',t:'From your fourth card each round, every card takes 4 more. Their moves are 2 harder.',sen:4,h:2},
 plan:{n:'On your plane',t:'You get 1 more energy every round, but one card less.',en:1,kort:-1,ute:1},
 lunch:{n:'Over a very long lunch',t:'Their No starts 16 lower, but you lose 3 patience every round.',no:-16,pat:3},
 lur:{n:'On the phone',t:'You get one card more every round, but your blocks block 2 less.',kort:1,skin:-2,ute:1},
 park:{n:'In a rose garden',t:'Nobody gets angrier here, but they start with 14 excuses.',lugn:1,g:14},
 natt:{n:'At three in the morning',t:'Everybody is tired. It is late from round four, not from round six.',sent:-2},
 scen:{n:'In front of ten thousand people',t:'You are angry from the start, and you stay angry.',hum:'arg'},
 golf:{n:'On your own golf course',t:'You are happy from the start, and you stay happy. Their No starts 12 higher.',hum:'glad',no:12,ute:1},
 jurist:{n:'With eleven lawyers in the room',t:'Everything they do is 3 softer. Everything you do takes 2 less.',h:-3,mer:-2},
 regn:{n:'Outside, in the rain',t:'Your cards take 3 more. Their moves are 3 harder.',h:3,mer:3}};
// Rådgivarna. De är samma personer som korten. vill: vad de kan önska sig, med egna ord. går: vad som händer när de har fått nog
const RÅD={
 bannon:{vill:{hota:'Scare somebody. I don’t care who.',hem:'Stay at home. Fight somebody you know.',rival:'Look one of the big ones in the eye.',golf:'Do nothing. They hate that.'},går:'He takes his shirts, and talks to a man who writes books'},
 jared:{vill:{deal:'Somebody wants to make a deal. I have a folder.',ute:'You should travel. I have a friend there.',golf:'Take a week off. I can do all of it.'},går:'He leaves the folder. It is empty'},
 ivanka:{vill:{deal:'Be nice to somebody. They take better photos.',golf:'You look tired. Go and play golf.',eu:'Europe is so pretty this time of year.'},går:'She says that she was never in the room'},
 mattis:{vill:{deal:'Talk to somebody. Please use your inside voice.',rival:'Worry about the big ones first.',ute:'We have friends out there. Go and say hello.'},går:'He leaves a letter. You ask somebody to read it to you'},
 kellyanne:{vill:{hem:'Stay at home. Say it on television.',hota:'Be tough with somebody. I’ll explain it later.',golf:'Say nothing for a week. I have enough to explain.'},går:'She calls it something else'},
 sean:{vill:{golf:'Please play golf. I need one normal week.',deal:'Could we do something that I can explain?',hem:'They are all out there. Somebody has to talk to them.'},går:'You can see him behind a bush, and then you can’t'},
 pence:{vill:{hem:'Somebody at home needs to hear from you.',ute:'The rest of the world is waiting, sir.',golf:'Rest, sir. I will stand here.'},går:'He looks at you one last time. It takes eleven minutes'}};
// Finalen. Kommittén i Oslo är påhittad. Länderna och makten hemma lånas från kartan
const OSLO=[{n:'The reader',vem:'oslo1',hon:1,no:88,rule:'arkiv',r:'Has read everything you have written',rt:'The second time you play the same card, it only takes half off her No.',m:[{h:8,t:'She reads you something from 1987'},{h:4,x:3,t:'She has underlined three words'},{h:11,t:'She turns the page'}]},
 {n:'The quiet one',vem:'oslo2',en:1,no:100,rule:'tyst',r:'Likes silence',rt:'Every energy you don’t use takes 8 off his No when the round is over.',m:[{h:9,t:'He looks at the clock'},{h:12,t:'He says nothing'},{h:6,g:8,t:'He pours water, very slowly'}]},
 {n:'The chair',vem:'oslo3',hon:1,no:104,rule:'lagom',r:'Doesn’t like it when people push',rt:'Your cards can’t take more than 20 off her No in one round.',m:[{h:10,t:'“And what about the peace?”'},{h:7,g:7,t:'She writes something, and covers it with her hand'},{h:14,t:'She closes the envelope'}]}];
Object.assign(MOT,{empire:{typ:'final',ute:1,n:'The world',vem:'merkel',no:[102,118,134],m:[]},nobel:{typ:'final',n:'The committee',vem:'oslo1',no:[0],m:[]},kung:{typ:'final',n:'All three',vem:'domare',no:[205],m:[]}});
const FINAL={empire:['deal','threat','show'],nobel:['deal','show'],kung:['show']},MAKTEN=['press','courts','congress'];
const SORT={deal:{n:'The Deal',k:'Slow. It builds up.'},threat:{n:'The War',k:'Hard. They get angrier.'},show:{n:'The Press',k:'Many cards at once.'}};
// Kartans tal. växer: så mycket svårare blir alla för varje vecka. rike: och för varje land man redan äger. ally: och varje gång man har hotat eller förlorat
const MAX=45,HAND=5,EN=3,VECKOR=12,TAL={sent:6,sentNo:12,sentPat:4,/* efter runda sex är det sent och alla vill hem: så mycket av deras Nej och av ditt tålamod varje runda */växer:.085,rike:.2,ally:2,lön:8,drift:{deal:3,threat:4},vän:1,/* varje vän handlar för så många miljarder i veckan */vänner:.2,/* och alla andra vill ha mer än den förra fick */makt:2,/* så mycket svårare blir alla hemma för varje bit makt man har tagit */riv:10,mod:.32,/* från vecka två slår alla så mycket hårdare, */hårt:.055,/* och så mycket till för varje vecka */trött:3,/* så många gånger tål en rådgivare att inte bli hörd */bok:6,golfråd:8,långt:.7/* så mycket svårare är finalen om man inte alls är framme */};
const rnd=s=>{s.r=(s.r+0x6D2B79F5)|0;let t=Math.imul(s.r^s.r>>>15,1|s.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const blanda=(s,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Ett starkare kort: offer+a tar mer, offer+b gör något annat
const bas=id=>id?id.split('+')[0]:'',SPAR={},BÄTTRE={};/* BÄTTRE[id]={a:'namn',b:{n:'namn',…nytt}}: a gör samma sak fast mer, b får en ny förmåga. Fylls av kort-b1.js och kort-b2.js */
function mera(q){const o={...q,plus:1};if(o.hit)o.hit=o.x?o.hit+1:Math.ceil(o.hit*1.4);if(o.skin)o.skin=Math.ceil(o.skin*1.45);if(o.int)o.int+=2;if(o.per)o.per+=1;if(o.sper)o.sper+=1;if(o.lik)o.lik+=2;if(o.cash)o.cash+=1;if(o.mad)o.mad+=2;if(o.sk)o.sk+=1;if(o.draw&&!o.hit)o.draw+=1;if(o.m)o.m+=2;if(o.intx||o.again||o.dbl||o.stopp||o.del)o.c=Math.max(0,o.c-1);if(o.läk)o.läk+=6;if(o.ny)o.ny+=2;if(o.en&&!o.gone)o.en+=1;if(o.fear&&!o.hit)o.fear+=1;if(o.dbl)o.draw=1;
 if(o.mer){o.mer={...o.mer};if(o.mer.hit)o.mer.hit+=3;if(o.mer.int)o.mer.int+=2}if(o.hp)o.hp=Math.round(o.hp*1.5);if(o.jämt){const j=o.jämt={...o.jämt};if(j.hit)j.hit+=2;if(j.skin)j.skin+=2;if(j.int)j.int+=1;if(j.draw&&!o.hp)o.c=Math.max(0,o.c-1)}return o}
const andra=(k,q)=>({...q,plus:1,...(ANDRA[k]||(q.c>1?{skin:(q.skin||0)+7}:q.c?{draw:(q.draw||0)+1}:{skin:(q.skin||0)+4}))});
const kort=id=>{const k=bas(id);return id===k?KORT[k]:SPAR[id]||(SPAR[id]=id.endsWith('b')?{...(BÄTTRE[k]?{...KORT[k],plus:1,...BÄTTRE[k].b}:andra(k,KORT[k])),ver:'b'}:{...mera(KORT[k]),...(BÄTTRE[k]?{n:BÄTTRE[k].a}:{}),ver:'a'})};
// Nytt kommer lite i taget: veckan då varje sorts kort först kan dyka upp, och då Trump börjar få känslor
const typ=q=>q.vem?'med':q.stay?'stay':q.om||q.lik?'kedja':'',FRÅN={kedja:1,stay:3,med:4,humör:3,halv:2,plats:2,råd:2};
// --- Kartan: vilka som är grannar. Man når ett land när man har tagit en granne, eller blivit vän med den. De i ÖPPNA når man från början
const ÖPPNA=['canada','mexico','panama'],GRANNAR={canada:['greenland','uk'],mexico:['panama','france'],panama:['mexico','france'],greenland:['canada','uk','sweden'],uk:['canada','greenland','france'],france:['mexico','panama','uk','germany'],germany:['france','sweden'],sweden:['germany','greenland']};
const LÄNDER=Object.keys(MOT).filter(k=>MOT[k].typ==='land'),RIV=['xi','putin'];
// Greatness: varje nivå ger en våning i tornet, och ett kort eller en regel att välja
const NIVÅ=[8,20,36,54,75,100],GR={vann:3,tog:8,vän:6,stor:3,rival:6,rätt:2,förlust:-3};
// De tre sätten att vinna. fred: så många veckor sedan man senast hotade någon
// empire: länder utom Amerika. Med Amerika är det fem av nio, alltså mer än halva kartan. pris: vad en bit makt kostar
const VINST={empire:4,vänner:5,fred:6,makt:2,pris:20},KUNG=['press','courts','congress','fbi'];
const RIVAL={från:{xi:3,putin:4},tid:4};
// --- Kampanjen: tolv veckor på kartan. Varje spel drar sina egna händelser ur högen, och lägger dem i datumordning
// D: {HEMMA, LAND, NYTT, TYST} ur match-data.js. Varje motståndare hemma kommer minst en gång och högst tre
const HEMMA=()=>Object.keys(MOT).filter(k=>MOT[k].typ==='hem');
function planera(s,D){const tre=()=>blanda(s,[0,1,2]);if(!D)return Array.from({length:VECKOR-1},(_,i)=>({lands:[],hem:{who:HEMMA()[i%HEMMA().length]}}));
 const H=blanda(s,D.HEMMA),val=[],n={},ta=e=>{val.push(e);n[e.who]=(n[e.who]||0)+1};for(const k of HEMMA()){const e=H.find(x=>x.who===k);if(e)ta(e)}for(const e of H)if(val.length<VECKOR-1&&!val.includes(e)&&n[e.who]<3)ta(e);
 const P=val.sort((a,b)=>a.d<b.d?-1:1).map(hem=>({hem,ordn:tre()})),när=d=>P.findIndex(x=>x.hem.d>=d);
 // Det som händer i ett land, och nyheterna, hamnar i den vecka där datumet passar. Högst två länder och en nyhet i veckan
 for(const x of P)x.lands=[];for(const e of blanda(s,D.LAND)){const i=när(e.d);if(i>=0&&P[i].lands.length<2&&!P[i].lands.some(x=>x.e.who===e.who))P[i].lands.push({e,ordn:tre()})}
 let m=0;for(const e of blanda(s,D.NYTT)){const i=när(e.d);if(i>=0&&!P[i].nytt&&!P[i].lands.some(x=>x.e.who===e.who)&&m<5){P[i].nytt=e;m++}}
 // Ett tyst kort per spel, mellan två veckor
 const T=blanda(s,D.TYST).find(e=>när(e.d)>0);if(T)P[när(T.d)].tyst=T;return P}
const fulla=(s,k)=>KUNG.includes(k)&&s.makt[k]>=VINST.makt,har=(s,x)=>s.regler.includes(x),ger=(s,x)=>s.regler.reduce((a,k)=>a+(KORT[k].ger[x]||0),0);
const vänner=s=>LÄNDER.filter(k=>s.land[k].vän),pipar=s=>KUNG.reduce((a,k)=>a+Math.min(VINST.makt,s.makt[k]),0);
// Når man landet, och är det ledigt för en rival
const öppen=(s,k)=>ÖPPNA.includes(k)||LÄNDER.some(x=>GRANNAR[x].includes(k)&&(s.land[x].own||s.land[x].vän)),fri=(s,k)=>!s.land[k].own&&!s.land[k].vän&&!s.land[k].riv,kan=(s,k)=>!s.land[k].own&&!s.land[k].riv&&öppen(s,k),aktiv=(s,k)=>s.week>=RIVAL.från[k];
// Det som händer i ett land: veckan då det hände och veckan efter
// The Real One: ett svar räknas en gång, när man ger det. Sedan ligger det fast
const svara1=(s,ev,i)=>{const S=s.svarat=s.svarat||{};if(S[ev.id]!==undefined)return;S[ev.id]=i;s.svar++;if(i===ev.han)s.rätt++};
// Varje match har en fråga i The Real One. Har landet ingen egen händelse gäller frågan det som händer hemma den veckan (bara: den ändrar inget i matchen)
const frågan=(s,k)=>{const x=händelse(s,k);if(x||!s.real)return x;const W=veckan(s);return s.använt[W.hem.id]?null:{e:W.hem,ordn:W.ordn,bara:1}};
const händelse=(s,k)=>{for(const i of[s.week-1,s.week-2]){const x=s.plan[i]&&s.plan[i].lands.find(x=>x.e.who===k&&!s.använt[x.e.id]);if(x)return x}return null};
const nytt=(seed,D,O={})=>{const s={r:seed|0||1,week:1,money:24,pat:MAX,leks:{deal:START.deal.slice(),threat:START.threat.slice(),show:START.show.slice()},land:Object.fromEntries(Object.keys(MOT).filter(k=>MOT[k].typ==='land').map(k=>[k,{own:0,steg:0,arg:0,mad:0}])),ally:0,slut:0,vunna:0,förl:0,val:null,lika:0,mött:{}};s.plan=planera(s,D);Object.assign(s,{great:0,nivå:0,tagna:[],regler:[],använt:{},fred:0,hotat:0,lugn:0,makt:Object.fromEntries(KUNG.map(k=>[k,0])),seger:{},rival:Object.fromEntries(RIV.map(k=>[k,{mål:null,kvar:0,har:[]}]))});
 // Tre samtal per spel, från den ena eller den andra. Varje gång lovar de något nytt
 const G=blanda(s,['pengar','tålamod','lugn','hjälp']),V=[4,7,10].map(v=>v+Math.floor(rnd(s)*2));s.samtal=Object.fromEntries(V.map((v,i)=>[v,{who:RIV[(i+V[0])%2],ger:G[i]}]));
 // Varje spel börjar med ett eget kort i varje lek, och kortet man tog med sig från förra spelet
 for(const l in s.leks)s.leks[l].push(blanda(s,Object.keys(KORT).filter(k=>KORT[k].s===l&&KORT[k].r===1&&!typ(KORT[k])))[0]);if(O.arv&&KORT[bas(O.arv)]){s.arv=O.arv;for(const l in s.leks)if([l,'all'].includes(KORT[bas(O.arv)].s))s.leks[l].push(O.arv)}
 Object.assign(s,{real:O.real?1:0,rätt:0,svar:0,gått:[],råd:blanda(s,Object.keys(RÅD)).slice(0,2).map(k=>({k,sur:0})),vill:[],plats:{},gjort:null,fin:null});ordna(s);return s};
// Det som dras på nytt varje vecka: var mötena blir, och vad rådgivarna vill
function ordna(s){s.plats={};if(s.week>=FRÅN.plats)for(const k in MOT)if(MOT[k].typ!=='final'&&rnd(s)<.6)s.plats[k]=blanda(s,Object.keys(PLATS).filter(x=>!PLATS[x].ute||MOT[k].typ!=='hem'))[0];s.vill=s.week>=FRÅN.råd?önska(s):[]}
const EU=['uk','france','germany','sweden'],VILL={hota:a=>a.sort==='threat',deal:a=>a.sort==='deal',hem:a=>a.typ==='hem',golf:a=>a.typ==='golf',rival:a=>a.typ==='rival',ute:a=>a.typ==='land',eu:a=>EU.includes(a.who)};
// Allt man kan göra den här veckan. Två önskningar går ihop bara om det inte finns något som gör båda nöjda
const allt=s=>[{typ:'golf'},...(KUNG.every(k=>fulla(s,k))?[]:[{typ:'hem',who:hemma(s),sort:'show'}]),...LÄNDER.filter(k=>kan(s,k)).flatMap(who=>['deal','threat'].map(sort=>({typ:'land',who,sort}))),...RIV.filter(k=>aktiv(s,k)).flatMap(who=>['deal','threat','show'].map(sort=>({typ:'rival',who,sort})))];
function önska(s){const A=allt(s),L=s.råd.map(r=>blanda(s,Object.keys(RÅD[r.k].vill)).filter(v=>A.some(VILL[v])));if(L.length<2)return L.map(x=>x[0]);for(const a of L[0])for(const b of L[1])if(!A.some(x=>VILL[a](x)&&VILL[b](x)))return[a,b];return[L[0][0],null]}
// Vem blir nöjd av det man gör? -1: ingen
const följer=(s,a)=>s.vill.findIndex(v=>v&&a&&VILL[v](a));
// Veckan är slut: den som fick som den ville lugnar sig, den andra blir surare. Har någon fått nog går den, och det kostar
function rådslag(s,ut){ut.gick=[];if(!s.vill.length)return;const i=följer(s,s.gjort);s.råd.forEach((r,j)=>{r.sur=j===i?Math.max(0,r.sur-1):r.sur+1});ut.nöjd=i>=0?s.råd[i].k:null;for(const r of s.råd.slice())if(r.sur>=TAL.trött){s.råd.splice(s.råd.indexOf(r),1);s.gått.push(r.k);s.money=Math.max(0,s.money-TAL.bok);for(const l in s.leks)s.leks[l]=s.leks[l].filter(x=>bas(x)!==r.k);ut.gick.push(r.k)}
 while(s.råd.length<2){const k=blanda(s,Object.keys(RÅD).filter(k=>!s.gått.includes(k)&&!s.råd.some(r=>r.k===k)))[0];if(!k)break;s.råd.push({k,sur:0});(ut.kom=ut.kom||[]).push(k)}}
const veckan=s=>s.plan[Math.min(s.week,s.plan.length)-1],hemma=s=>veckan(s).hem.who,ägda=s=>Object.keys(s.land).filter(k=>s.land[k].own);
// Köpta länder är billiga att behålla. Skrämda är dyra
const drift=s=>ägda(s).reduce((a,k)=>a+(s.land[k].hot?TAL.drift.threat:TAL.drift.deal),0);
const nyhet=(s,k)=>{const n=veckan(s).nytt;return n&&n.who===k?n.no:0};
const nejet=(s,k)=>{const M=MOT[k],L=s.land[k],b=M.no[L?Math.min(L.steg,M.no.length-1):0];return Math.max(20,Math.round(b*(1+TAL.växer*(s.week-1)+(L?TAL.rike*ägda(s).length+TAL.vänner*vänner(s).length:0)))+(L?s.ally*TAL.ally+nyhet(s,k)-(L.mjuk||0):M.typ==='rival'?TAL.riv*s.rival[k].har.length:TAL.makt*pipar(s)))};
const pris=(s,k,sort)=>sort==='deal'?MOT[k].pris||0:0;
// Pengar i förväg: varje påse gör deras nej lägre innan matchen börjar
const PÅSE={m:8,no:12,max:3};
// --- Matchen
function start(s,who,sort,val){const F=MOT[who].typ==='final'?uppställ(s,who):null,M=F?F[0]:MOT[who],L=s.land[who],no=F?F[0].no:nejet(s,who),pl=s.plats[who]||null,p=pl?PLATS[pl]:{};const g={who,sort,M,no,noMax:no,pat:s.pat,skydd:0,temper:(L?L.arg+Math.floor(s.ally/2):0),int:0,fear:0,skin:0,en:0,round:0,hand:[],drag:[],disc:[],borta:[],spelat:[],träff:0,dbl:0,dblDrag:0,färre:0,m:0,nr:0,slut:0,s,steg:Math.floor((s.week-1)/4),arkiv:[],tagit:0,läckt:null,bord:[],med:null,lagda:[],känslor:s.week>=FRÅN.humör?1:0,hum:'',gratis:ger(s,'gratis'),pl,p,vänt:0,erbjud:null,del:0,delar:F,snurr:who==='kung'?1:0};s.gjort={typ:MOT[who].typ,who,sort};if(p.no){g.no+=p.no;g.noMax=g.no}if(p.g)g.skydd+=p.g;if(p.hum){g.hum=p.hum;g.fast=g.känslor=1}if(F)s.pat=g.pat=MAX;if(sort==='threat'&&M.typ!=='hem')s.hotat=1;if(s.week>1&&!F)g.nr=Math.floor(rnd(s)*M.m.length);
 if(val&&val.påsar){s.money-=val.påsar*PÅSE.m;g.no-=val.påsar*PÅSE.no}
 const e=val&&val.ev?val.bara?{}:val.ev.v[val.i].e:null;s.val=e?{ev:val.ev,i:val.i}:null;if(e)s.använt[val.ev.id]=1;g.drag=blanda(s,s.leks[sort].map((id,i)=>({id,u:i})));
 // Valet före matchen ändrar hur den börjar
 if(e){if(e.no){g.no+=e.no;g.noMax=Math.max(g.noMax,g.no)}if(e.temper)g.temper+=e.temper;if(e.en)g.extra=e.en;if(e.kort)g.färre=-e.kort;if(e.int)g.int=e.int;if(e.fear)g.fear=e.fear;if(e.m)s.money=Math.max(0,s.money+e.m);if(s.real){svara1(s,val.ev,val.i);if(val.i===val.ev.han){g.rätt=1;g.extra=(g.extra||0)+RÄTT.en}}}
 g.halva=g.no/2;
 // Våningarna i tornet som gäller från första rundan
 g.extra=(g.extra||0)+ger(s,'en');
 // Den rådgivare som fick som den ville står bredvid från början. I finalen kommer båda: en i taget
 const rådg=(k,i)=>({c:{id:k,u:'råd'+i,råd:1},hp:KORT[k].hp,max:KORT[k].hp});if(F){const R=s.råd.map((r,i)=>rådg(r.k,i));g.med=R[0]||null;g.reserv=R[1]||null}else{const i=följer(s,s.gjort);if(i>=0&&s.råd[i])g.med=rådg(s.råd[i].k,i)}
 runda(g);g.skin+=(e&&e.skin||0)+ger(s,'skin')+(g.rätt?RÄTT.skin:0);return g}
// The Real One: har man gissat rätt börjar man starkare
const RÄTT={en:2,skin:10};
// Finalen. The Empire och The Nobel: tre i tur och ordning, var och en med sitt Nej. King for Life: alla tre samtidigt om ett Nej, och de turas om
const andel=s=>{const m=mål(s);return{empire:Math.min(1,m.empire[0]/m.empire[1]),nobel:Math.min(1,m.nobel[0]/m.nobel[1])*(.5+.5*m.nobel[2]/m.nobel[3]),kung:m.kung[0]/m.kung[1]}};
const finalen=s=>{const a=andel(s),väg=Object.keys(a).sort((x,y)=>a[y]-a[x]||(s.seger[y]||0)-(s.seger[x]||0))[0],arg=k=>(s.land[k].mad?2:0)+(s.land[k].riv?-1:0)+s.land[k].steg,L=LÄNDER.filter(k=>!s.land[k].own&&!s.land[k].vän).sort((x,y)=>arg(y)-arg(x)),R=RIV.filter(k=>aktiv(s,k)).sort((x,y)=>s.rival[y].har.length-s.rival[x].har.length);return{väg,andel:a[väg],hade:Object.keys(s.seger),vem:väg==='empire'?[...L.slice(0,2),...R,...L.slice(2)].slice(0,3):väg==='kung'?MAKTEN:[0,1,2]}};
const uppställ=(s,väg)=>{const f=s.fin||finalen(s),x=1+TAL.långt*(1-f.andel);return f.vem.map((k,i)=>({...(väg==='nobel'?OSLO[k]:MOT[k]),typ:'final',who:k,no:Math.round((väg==='kung'?MOT.kung.no[0]:väg==='empire'?MOT.empire.no[i]:OSLO[k].no)*x)}))};
const avgör=(s,g)=>{const vann=g.slut>0,f=s.fin,v=f.väg;s.slut=1;s.pat=g.pat;f.vann=vann;f.störst=vann&&f.hade.length>0;if(vann){s.seger[v]=s.seger[v]||s.week;s.vunna++;/* de som kom för att säga nej åker hem som dina */if(v==='empire')for(const k of f.vem)if(s.land[k]&&!s.land[k].vän)s.land[k].own=1;s.great=Math.min(100,s.great+15)}else{s.seger={};s.förl++}return f};
// Halvtid, och när en i finalen är klar: man får välja ett av två kort som bara gäller den här matchen. Ett från leken, ett från en annan
function låna(g){const s=g.s,har=new Set([...g.hand,...g.drag,...g.disc,...g.lagda,...g.borta,...g.bord,...(g.med?[g.med.c]:[])].map(c=>bas(c.id))),f=egen=>Object.keys(KORT).filter(x=>{const q=KORT[x],y=typ(q);return q.r&&(egen?q.s===g.sort||q.s==='all':q.s!==g.sort&&q.s!=='all')&&(!y||s.week>=FRÅN[y])&&!har.has(x)&&!(q.vem&&(s.gått.includes(x)||s.råd.some(r=>r.k===x)))});g.erbjud=[blanda(s,f(1))[0],blanda(s,f(0))[0]].filter(Boolean)}
const lånar=(g,id)=>{if(!g.erbjud||!g.erbjud.includes(id))return 0;g.hand.push({id,u:'lån'+g.round+'-'+g.del});g.erbjud=null;return 1};
function halvtid(g){if(g.vänt||g.slut||g.no>g.halva||g.s.week<FRÅN.halv||g.delar&&!g.snurr)return 0;g.vänt=1;if(!g.snurr){const v=g.M.vänd;if(v.g)g.skydd+=v.g;if(v.tm&&!g.p.lugn)g.temper+=v.tm;if(v.int)g.int=0;for(let i=0;i<(v.q||0);i++)g.disc.push({id:'question',u:'v'+i});if(v.d)g.färre=Math.max(g.färre,v.d)}låna(g);return 1}
// Deras Nej är noll: matchen är slut, eller nästa i finalen reser sig
function noll(g){if(g.no>0||g.slut)return halvtid(g);if(g.delar&&!g.snurr&&g.del<g.delar.length-1){g.M=g.delar[++g.del];g.no=g.noMax=g.M.no;g.skydd=0;g.temper=Math.floor(g.temper/2);g.int=Math.floor(g.int/2);g.fear=0;g.nr=0;g.arkiv=[];g.bytt=1;låna(g)}else g.slut=1;return 1}
const ta=(g,n)=>{const ut=[];for(let i=0;i<n;i++){if(!g.drag.length){if(!g.disc.length)break;g.drag=blanda(g.s,g.disc);g.disc=[]}if(g.hand.length>=9)break;const c=g.drag.pop();g.hand.push(c);ut.push(c)}return ut};
// Det som ligger på bordet, och den som står bredvid, gör sitt varje runda. Det är inga kort, så motståndarens regel gäller inte
function jobb(g,id){const j=kort(id).jämt||{},u={id,hit:0,stopp:0,...j,nya:0};u.hit=0;if(j.hit&&g.no>0){const a=Math.min(g.skydd,j.hit);g.skydd-=a;u.stopp=a;u.hit=Math.min(g.no,j.hit-a);g.no-=u.hit;g.tagit+=u.hit;g.rört=1}if(j.skin)g.skin+=j.skin;if(j.int)g.int+=j.int;if(j.temper&&!(j.temper>0&&g.p.lugn)){const f=g.temper;g.temper=Math.max(0,f+j.temper);u.temper=g.temper-f}if(j.draw)u.nya=ta(g,j.draw).length;noll(g);return u}
function runda(g){g.round++;g.bytt=0;if(g.snurr){g.del=(g.round-1)%g.delar.length;g.M=g.delar[g.del]}if(g.round>1&&g.p.pat)g.pat=Math.max(1,g.pat-g.p.pat);g.skin=0;g.en=EN+(g.extra||0)+(g.p.en||0);g.extra=0;g.spelat=[];g.sist=null;g.träff=0;g.rört=0;g.tagit=0;g.kortat=0;ta(g,HAND-g.färre+(g.hum==='sårad'?1:0)+ger(g.s,'kort')+(g.p.kort||0));g.färre=0;const V=[];for(const id of[...g.bord.map(c=>c.id),...(g.med?[g.med.c.id]:[])])if(kort(id).jämt&&!g.slut)V.push(jobb(g,id));g.läckt=(g.M.rule==='leak'||g.M.rule==='håller')&&g.hand.length?g.hand[Math.floor(rnd(g.s)*g.hand.length)].u:null;if(g.M.rule==='ordning')g.skydd=Math.max(g.skydd,ORDNING);return V}
const ORDNING=6,STABIL=12,LAGOM=20;
const kost=(g,c)=>g.gratis?0:kort(c.id).c+(g.M.rule==='vote'&&!g.spelat.length?1:0)+(g.M.rule==='leak'&&g.läckt!=null&&c.u===g.läckt?1:0);
const varför=(g,c)=>g.slut?'over':g.erbjud?'choose':kost(g,c)>g.en?'energy':g.M.rule==='legal'&&g.spelat.some(x=>bas(x)===bas(c.id))?'legal':g.M.rule==='håller'&&c.u===g.läckt&&g.spelat.length<2?'held':c.id.startsWith('again')&&!g.sist?'again':'';
// Vad ett träffande kort faktiskt gör, med motståndarens regel inräknad
function slag(g,v,id){if(v<=0)return 0;if(g.M.rule==='arkiv'&&g.arkiv.includes(bas(id)))v=Math.ceil(v/2);if(g.M.rule==='slow'&&g.träff>=2)return 0;if(g.M.rule==='first'&&g.träff===0)v=Math.ceil(v/2);if(g.M.rule==='stabil')v=Math.min(v,STABIL);if(g.M.rule==='lagom')v=Math.min(v,Math.max(0,LAGOM-g.kortat)+g.skydd);return v}
// Vad ett kort är för slags: tar det av deras nej, eller skyddar det
const är=(q,x)=>x==='hit'?!!(q.hit||q.per||q.cash||q.mad||q.del):!!(q.skin||q.sper),lika=g=>g.spelat.filter(id=>är(kort(id),'hit')).length;
// Kedjor: gäller villkoret just nu, och vad gör kortet i så fall
const gäller=(g,q)=>q.lik?lika(g)>0:typeof q.om==='number'?g.spelat.length>=q.om-1:!!q.om&&!!g.sist&&är(kort(g.sist),q.om);
const form=(g,q)=>{if(!q.om||!gäller(g,q))return q;const o={...q};for(const k in q.mer)o[k]=(o[k]||0)+q.mer[k];return o};
// Humöret: arg tar mer men tål mindre, glad skyddar bättre, sårad tar mindre men får ett kort till
const ARG=3,GLAD=2,SÅRAD=2,ONT=10;
const värde=(g,q)=>{let v=(q.hit||0)*(q.x||1);if(q.lik)v+=q.lik*lika(g);if(q.per)v+=q.per*(g.spelat.length+1);if(q.cash)v+=q.cash*g.int;if(q.mad)v+=q.mad*g.temper;if(q.del)v+=Math.ceil(g.no/q.del)+g.skydd;if(v>0)v=Math.max(1,v+(g.hum==='arg'?ARG:g.hum==='sårad'?-SÅRAD:0)+(g.p.mer||0)+(g.p.sen&&g.spelat.length>=3?g.p.sen:0));return v};
const skyddar=(g,q)=>{const v=(q.skin||0)+(q.sper||0)*(g.spelat.length+1);return v?Math.max(1,v+(g.hum==='glad'?GLAD:0)+(g.p.skin||0)):0},intr=(g,q)=>q.int?q.int+(g.hum==='glad'?1:0):0;
function verka(g,q,ut,id){let v=värde(g,q);if(v){const f=slag(g,v,id);g.träff++;g.rört=1;const a=Math.min(g.skydd,f);g.skydd-=a;g.no=Math.max(0,g.no-(f-a));g.tagit+=f-a;g.kortat+=f-a;ut.hit+=f-a;ut.stopp+=a;ut.halv=f<v}
 if(q.cash&&!q.spar)g.int=0;const sk=skyddar(g,q);g.skin+=sk;ut.skin+=sk;g.int+=intr(g,q);if(q.intx)g.int*=q.intx;if(q.temper){const t=q.temper>0?g.p.lugn?0:g.M.rule==='grudge'?q.temper*2:q.temper:q.temper;g.temper=Math.max(0,g.temper+t);ut.temper+=t}if(q.fear)g.fear+=q.fear;if(q.en)g.en+=q.en;if(q.m)g.m+=q.m;if(q.ouch){g.pat=Math.max(1,g.pat-q.ouch)}if(q.läk){const f=g.pat;g.pat=Math.min(MAX,f+q.läk);ut.läkt=g.pat-f}if(q.stopp)g.stopp=1;if(q.ny){g.lagda.push(...g.hand);g.hand=[];ut.om=1;ut.nya.push(...ta(g,q.ny))}if(q.draw)ut.nya.push(...ta(g,q.draw))}
function spela(g,c){if(varför(g,c))return null;const q=kort(c.id),ut={hit:0,stopp:0,skin:0,temper:0,nya:[],q},först=!g.spelat.length;g.en-=kost(g,c);g.gratis=0;g.hand=g.hand.filter(x=>x!==c);if(g.M.rule==='notes'&&g.spelat.length>=3){g.pat=Math.max(1,g.pat-1);ut.not=1}
 if(q.dbl){g.dbl=1;g.dblDrag=q.snäll?0:1;if(q.draw)ut.nya.push(...ta(g,q.draw))}else{if(q.again)verka(g,{...q,again:0},ut,c.id);const p=form(g,q.again?kort(g.sist):q),n=g.dbl?2:1;if(n===2){g.dbl=0;ut.dubbel=1}for(let i=0;i<n&&g.no>0;i++)verka(g,p,ut,q.again?g.sist:c.id);if(!q.again)g.sist=c.id}
 // Vart kortet tar vägen: kvar på bordet, bredvid dig, bort för den här matchen, eller i högen när rundan är slut
 if(q.vem){if(g.med)(g.med.c.råd?g.borta:g.lagda).push(g.med.c);g.med={c,hp:q.hp,max:q.hp}}else if(q.stay)g.bord.push(c);else if(g.M.rule==='köper'&&först){g.borta.push(c);ut.köpt=1}else(q.gone?g.borta:g.lagda).push(c);
 noll(g);if((q.vem||q.stay)&&q.jämt&&g.no>0&&!g.slut){ut.jobb=jobb(g,c.id);ut.nya.push(...g.hand.slice(g.hand.length-ut.jobb.nya))}
 if(q.hum&&g.känslor&&!g.fast&&g.hum!==q.hum)g.hum=ut.hum=q.hum;
 g.spelat.push(c.id);if(!g.arkiv.includes(bas(c.id)))g.arkiv.push(bas(c.id));return ut}
const kopia=g=>({...g,hand:g.hand.slice(),drag:g.drag.slice(),disc:g.disc.slice(),borta:g.borta.slice(),bord:g.bord.slice(),med:g.med&&{...g.med},lagda:g.lagda.slice(),spelat:g.spelat.slice(),arkiv:g.arkiv.slice(),s:{...g.s},erbjud:g.erbjud&&g.erbjud.slice()});
const prova=(g,c)=>{const h=kopia(g),ut=spela(h,h.hand.find(x=>x===c));return ut&&{g:h,ut}};
// Motståndarens nästa drag syns alltid
const draget=g=>{const L=g.vänt>1&&g.M.m2||g.M.m;return L[(g.snurr?Math.floor((g.round-1)/g.delar.length):g.nr)%L.length]};
function avsikt(g){const d=draget(g);if(g.stopp)return{x:1,stopp:1,t:`${g.M.hon?'She says':g.M.en?'He says':'They say'} something, but you can’t hear it`};const ut={...d,x:d.x||1};if(d.h){let h=Math.max(1,Math.round(d.h*(1+(g.s.week>1?TAL.mod:0)+TAL.hårt*(g.s.week-1)))+(g.p.h||0))+g.temper+(g.hum==='arg'?Math.ceil(ARG/ut.x):0)+(g.M.rule==='eko'?Math.floor(g.tagit/6):0);if(g.fear)h=Math.ceil(h/2);if(g.dblDrag)h*=2;ut.h=h;ut.tot=h*ut.x}return ut}
// Vad nästa drag kostar dig, när skyddet och den som står bredvid har tagit sitt
const förlust=g=>Math.max(0,(avsikt(g).tot||0)-g.skin-(g.med?g.med.hp:0));
function klar(g){const ut={int:0,nära:0,drag:null,tog:0,varje:[]};if(g.slut)return ut;
 if(g.M.rule==='ignore'&&!g.rört){ut.nära=Math.min(8,g.no);g.no-=ut.nära}if(g.int>0&&g.no>0){ut.int=Math.min(g.int,g.no);g.no-=ut.int;if(!g.bord.some(c=>kort(c.id).keep))g.int--}if(g.M.rule==='tyst'&&g.en>0&&g.no>0){ut.tyst=Math.min(TYST*g.en,g.no);g.no-=ut.tyst}if(g.M.rule==='neka'&&g.no>0&&g.tagit>0){ut.åter=Math.floor(g.tagit/4);g.no+=ut.åter}
 g.disc.push(...g.lagda,...g.hand);g.hand=[];g.lagda=[];if(noll(g)&&(g.slut||g.bytt)){if(!g.slut){ut.ny=1;ut.varje=runda(g)}return ut}
 const d=ut.drag=avsikt(g);g.skydd=0;if(d.tot){let t=Math.max(0,d.tot-g.skin);if(t&&g.med){const a=Math.min(t,g.med.hp);ut.medtog=a;t-=a;g.med.hp-=a;if(!g.med.hp){ut.hem=g.med.c.id;g.borta.push(g.med.c);g.med=g.reserv||null;g.reserv=null}}ut.tog=t;g.pat=Math.max(0,g.pat-t);if(t>=ONT&&g.känslor&&!g.fast&&g.hum!=='sårad')g.hum=ut.hum='sårad'}if(d.g)g.skydd=d.g;if(d.tm&&!g.p.lugn)g.temper+=d.tm;if(d.q)g.disc.push({id:'question',u:'q'+g.round});if(d.d)g.färre=d.d;
 if(g.fear)g.fear--;g.dblDrag=0;g.stopp=0;g.nr++;if(g.vänt===1){g.vänt=2;g.nr=0}if(g.pat<=0){g.slut=-1;return ut}const sent=TAL.sent+(g.p.sent||0)+(g.delar?6:0);if(g.round>=sent){ut.sent=g.round===sent?1:2;ut.sentNo=Math.min(g.no-1,TAL.sentNo);g.no-=ut.sentNo;halvtid(g);g.pat=Math.max(1,g.pat-TAL.sentPat)}ut.varje=runda(g);return ut}
// --- Efter matchen
const PRYL=26,TYST=8;
const STORT={rundor:3,pat:32},stort=g=>g.slut>0&&(g.round<=STORT.rundor||g.pat>=STORT.pat);
// vän: 1 om man hellre blir vän än köper, när man har vunnit sista matchen med The Deal
const sista=(s,k)=>s.land[k].steg+1>=MOT[k].no.length;
function efter(s,g,vän){const k=g.who,L=s.land[k],M=g.M,ut={vann:g.slut>0,gr:[]},gr=x=>ut.gr.push([x,GR[x]]),valj=()=>{
  // Nya kort att välja på. Har en ny sort öppnat ligger den överst första gången. Från en rival får man bara ovanliga kort
  const P=Object.keys(KORT).filter(x=>{const q=KORT[x],y=typ(q);return q.r&&(q.s===g.sort||q.s==='all')&&(!y||s.week>=FRÅN[y])&&!(q.vem&&s.gått.includes(x))}),val=[],ny=['kedja','stay','med'].find(y=>!s.mött[y]&&P.some(x=>typ(KORT[x])===y));if(ny){s.mött[ny]=1;ut.ny=ny;val.push(blanda(s,P.filter(x=>typ(KORT[x])===ny))[0])}
  let vakt=0;while(val.length<3+ger(s,'val')&&vakt++<60){const z=M.typ==='rival'||rnd(s)<.24+s.week*.02?2:1,q=blanda(s,P.filter(x=>KORT[x].r===z&&!val.includes(x)&&!((KORT[x].stay||KORT[x].vem)&&s.leks[g.sort].some(y=>bas(y)===x))))[0];if(q)val.push(q)}if(ut.hans)val.splice(1,1,ut.hans);ut.val=val};s.money+=g.m;
 // Valde man som han gjorde kommer hans kort bland belöningarna, utan förklaring
 if(s.val){const{ev,i}=s.val;if(i===ev.han){s.lika++;if(s.real)gr('rätt');if(g.slut>0&&ev.kort)ut.hans=ev.kort}s.val=null}
 if(g.slut>0){s.pat=g.pat;s.vunna++;gr('vann');if(stort(g))gr('stor');
  if(L){L.arg=M.rule==='grudge'?Math.min(4,Math.floor(g.temper/2)):0;if(g.sort==='threat'){L.hot=1;s.ally+=L.vän?2:1;if(L.vän)ut.svek=1;L.vän=0;ut.ally=1}
   if(vän&&sista(s,k)){L.vän=1;L.steg=0;ut.vän=k;gr('vän')}else{L.steg++;if(g.sort==='deal'){s.money-=M.pris;ut.pris=M.pris}if(L.steg>=M.no.length){L.own=1;L.vän=0;ut.land=k;gr('tog');for(const l in s.leks)s.leks[l].push(M.card);ut.kort=M.card}else ut.halv=1}
   // Nya grannar att resa till
   if(ut.land||ut.vän)ut.öppnar=GRANNAR[k].filter(x=>!ÖPPNA.includes(x)&&fri(s,x)&&!LÄNDER.some(y=>y!==k&&GRANNAR[y].includes(x)&&(s.land[y].own||s.land[y].vän)));valj()}
  // En rival släpper det senaste landet han tog. Har han inget vänder han om
  else if(M.typ==='rival'){gr('rival');const R=s.rival[k];if(R.har.length){const x=R.har.pop();s.land[x].riv=0;s.land[x].mjuk=(s.land[x].mjuk||0)+10;ut.fri=x}else{ut.vände=R.mål;R.mål=null;R.kvar=0}valj()}
  else{s.money+=12;ut.m=12;ut.hem=1;s.stopp=k;ut.makt=KUNG.includes(k)&&!fulla(s,k);ut.råd=s.money>=VINST.pris;const A=[];for(const l in s.leks)s.leks[l].forEach((id,i)=>{if(!id.includes('+')&&!A.some(a=>a.id===id&&a.l===l))A.push({l,i,id})});ut.bättre=blanda(s,A).slice(0,3)}}
 else{s.förl++;s.pat=14;s.money-=8;ut.m=-8;gr('förlust');if(L){L.mad=1;if(g.sort==='threat'&&L.vän){L.vän=0;ut.svek=1}s.ally++;ut.ally=1}else if(M.typ==='rival'){const R=s.rival[k];if(R.mål){R.kvar=Math.max(1,R.kvar-1);ut.fort=R.mål}}}
 ut.great=ut.gr.reduce((a,x)=>a+x[1],0);s.great=Math.max(0,Math.min(100,s.great+ut.great));return ut}
// --- Trump Tower. En nivå man har nått försvinner aldrig, även om siffran sjunker
const klättra=s=>s.nivå<NIVÅ.length&&s.great>=NIVÅ[s.nivå],SLAG=['stor','liten','regel'];
// Tre att välja på: en stor, en liten och en regel
const nivåval=s=>{const fria=x=>Object.keys(KORT).filter(k=>KORT[k].niv===x&&!s.tagna.includes(k)),ut=SLAG.map(x=>blanda(s,fria(x))[0]).filter(Boolean);return ut};
const taNivå=(s,id)=>{s.nivå++;s.tagna.push(id);if(KORT[id].niv==='regel')s.regler.push(id);else for(const l in s.leks)s.leks[l].push(id)};
// Makt hemma: i stället för kort och vila. Två gånger hos samma, sedan kan de inte stoppa honom
const makt=(s,k)=>{if(s.money<VINST.pris)return s.makt[k];s.money-=VINST.pris;s.makt[k]=Math.min(VINST.makt,s.makt[k]+1);return s.makt[k]};
// --- Rivalerna: alla ser vart de är på väg
const väljmål=(s,who)=>{const annan=s.rival[RIV.find(x=>x!==who)].mål,A=MOT[who].vill.filter(k=>fri(s,k)&&k!==annan);return A.length?blanda(s,A)[0]:null};
const taland=(s,who,k)=>{const L=s.land[k];L.riv=who;L.steg=0;L.mad=0;s.rival[who].har.push(k);s.rival[who].mål=null};
function rivaler(s){const ut=[];for(const w of RIV){if(!aktiv(s,w))continue;const R=s.rival[w];if(R.mål&&!fri(s,R.mål)){ut.push({who:w,miss:R.mål});R.mål=null}if(R.mål){R.kvar--;if(R.kvar<=0){const k=R.mål;taland(s,w,k);ut.push({who:w,tog:k})}}if(!R.mål){R.mål=väljmål(s,w);R.kvar=RIVAL.tid;if(R.mål)ut.push({who:w,vill:R.mål})}}return ut}
// Någon ringer och vill dela på kartan. Man får något nu, och han får landet han var på väg till
function samtalet(s){const C=s.samtal[s.week];if(!C)return null;const w=C.who;if(!aktiv(s,w)||!s.rival[w].mål||!fri(s,s.rival[w].mål))return null;const k=s.rival[w].mål,x=LÄNDER.filter(x=>x!==k&&kan(s,x)).sort((a,b)=>nejet(s,a)-nejet(s,b))[0];return{who:w,land:k,ger:C.ger==='hjälp'&&!x?'pengar':C.ger,till:x}}
const SAMTAL={pengar:20,hjälp:30,lugn:3};
function svara(s,ja){const C=samtalet(s);delete s.samtal[s.week];if(!C||!ja)return null;if(C.ger==='pengar')s.money+=SAMTAL.pengar;if(C.ger==='tålamod')s.pat=MAX;if(C.ger==='lugn')s.lugn=SAMTAL.lugn;if(C.ger==='hjälp')s.land[C.till].mjuk=(s.land[C.till].mjuk||0)+SAMTAL.hjälp;taland(s,C.who,C.land);s.affärer=(s.affärer||0)+1;return C}
// Hur långt man har kommit på de tre vägarna
const mål=s=>({empire:[ägda(s).length,VINST.empire],nobel:[vänner(s).length,VINST.vänner,Math.min(s.fred,VINST.fred),VINST.fred],kung:[pipar(s),KUNG.length*VINST.makt]}),nått=s=>{const m=mål(s);return{empire:m.empire[0]>=m.empire[1],nobel:m.nobel[0]>=m.nobel[1]&&m.nobel[2]>=m.nobel[3],kung:m.kung[0]>=m.kung[1]}};
// Ett nytt kort hamnar i leken man just använde. Hans kort hamnar där det hör hemma
const fåKort=(s,sort,id)=>{if(!id)return;if(KORT[id].ev)hanskort(s,id);else s.leks[sort].push(id)},MINST=6,taBort=(s,sort,id)=>{const L=s.leks[sort],i=L.indexOf(id);if(i>=0&&L.length>MINST)L.splice(i,1)},GOLF=24,golf=s=>{const f=s.pat;s.gjort={typ:'golf'};s.pat=Math.min(MAX,s.pat+GOLF+ger(s,'golf')+(följer(s,s.gjort)>=0?TAL.golfråd:0));return s.pat-f},starkare=(s,sort,i,v='a')=>{const L=s.leks[sort];if(!L[i].includes('+'))L[i]+='+'+v},vila=s=>{s.pat=Math.min(MAX,s.pat+PRYL)};
// Hans kort läggs i den lek det hör till. De som hör till alla lekar läggs i alla
const hanskort=(s,id)=>{for(const l in s.leks)if(KORT[id].s===l||KORT[id].s==='all')s.leks[l].push(id)};
function fredag(s){const ut={},h=hemma(s),H=MOT[h].hot,W=veckan(s);ut.hem=W.hem;ut.tyst=W.tyst;
 // Hemma blir det bråk om man inte var där, utom när någon håller dem lugna eller när de inte längre kan stoppa honom
 if(s.stopp!==h&&!fulla(s,h)){if(s.lugn>0)ut.lugnt=h;else{if(H.pat)s.pat=Math.max(5,s.pat-H.pat);if(H.m)s.money-=H.m;ut.hot=h}}s.stopp=null;if(s.lugn>0)s.lugn--;
 ut.drift=drift(s);ut.vän=vänner(s).length*TAL.vän;ut.shop=ger(s,'m');s.money+=TAL.lön+ut.vän+ut.shop-ut.drift;if(ger(s,'pat')){const f=s.pat;s.pat=Math.min(MAX,f+ger(s,'pat'));ut.grill=s.pat-f}
 if(s.money<0){const a=ägda(s);if(a.length){const k=a[a.length-1];s.land[k].own=0;s.land[k].steg=MOT[k].no.length-1;for(const l in s.leks){const i=s.leks[l].indexOf(MOT[k].card);if(i>=0)s.leks[l].splice(i,1)}ut.fri=k}s.money=0}
 rådslag(s,ut);s.gjort=null;s.fred=s.hotat?0:s.fred+1;s.hotat=0;s.week++;ut.riv=rivaler(s);
 // Har man kommit fram till ett av målen? Då kan man sluta där, eller spela vidare
 const N=nått(s);ut.seger=Object.keys(N).filter(x=>N[x]&&!s.seger[x]);for(const x of ut.seger)s.seger[x]=s.week-1;ordna(s);if(s.week===VECKOR)s.fin=finalen(s);if(s.week>VECKOR)s.slut=1;return ut}
// --- Spara: allt är vanliga tal och ord, utom händelserna och motståndarna. De sparas som namn och letas upp igen
function packa(s,g,D){const S={...s,plan:s.plan.map(p=>({hem:p.hem.id,ordn:p.ordn,lands:p.lands.map(x=>[x.e.id,x.ordn]),nytt:p.nytt?D.NYTT.indexOf(p.nytt):-1,tyst:p.tyst?p.tyst.id:null})),val:s.val?[s.val.ev.id,s.val.i]:null};
 return JSON.parse(JSON.stringify({s:S,g:g?{...g,s:0,M:0,p:0,delar:g.delar?1:0}:null}))}
function packaupp(o,D){const e=id=>D.HEMMA.find(x=>x.id===id)||D.LAND.find(x=>x.id===id),s={...o.s};s.plan=s.plan.map(p=>({hem:e(p.hem),ordn:p.ordn,lands:p.lands.map(([id,ordn])=>({e:e(id),ordn})),...(p.nytt>=0?{nytt:D.NYTT[p.nytt]}:{}),...(p.tyst?{tyst:D.TYST.find(x=>x.id===p.tyst)}:{})}));s.val=s.val?{ev:e(s.val[0]),i:s.val[1]}:null;let g=null;
 if(o.g){g={...o.g,s,p:o.g.pl?PLATS[o.g.pl]:{}};g.delar=o.g.delar?uppställ(s,g.who):null;g.M=g.delar?g.delar[g.del]:MOT[g.who]}return{s,g}}
const API={uppställ,frågan,svarat:svara1,PLATS,RÅD,VILL,FINAL,RÄTT,TYST,följer,allt,finalen,avgör,lånar,draget,andel,packa,packaupp,EU,sista,GOLF,stort,STORT,ÖPPNA,GRANNAR,LÄNDER,RIV,NIVÅ,GR,VINST,KUNG,RIVAL,SAMTAL,fulla,har,ger,vänner,pipar,öppen,fri,kan,aktiv,händelse,klättra,nivåval,taNivå,makt,samtalet,svara,mål,nått,typ,FRÅN,är,gäller,form,skyddar,intr,förlust,taBort,MINST,ARG,GLAD,SÅRAD,ONT,ANDRA,BÄTTRE,jobb,TAL,planera,veckan,hanskort,HEMMA,bas,PÅSE,KORT,START,MOT,SORT,MAX,VECKOR,PRYL,kort,nytt,hemma,ägda,drift,nejet,pris,start,spela,varför,kost,värde,slag,avsikt,klar,efter,fåKort,starkare,vila,golf,fredag,rnd,kopia,prova,nyhet};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else ut.MATCH=API})(typeof window!=='undefined'?window:globalThis);
