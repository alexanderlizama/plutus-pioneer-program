// De två bättre versionerna av årens egna kort, ledarnas och rådgivarnas. Formen står i KONTRAKT.md ("Bättre kort")
// a: samma sak fast mer, bara ett namn. b: ett annat namn och minst en förmåga som grundkortet saknar
// Kortets text (t) är densamma i båda, så namnen är skrivna för att stå ovanför den
(function(ut){const B={
 // --- 2017
 betterphoto:{a:'The Best Photo Ever',b:{n:'Add a Few More People',draw:1}},
 letitgo:{a:'I Really Hope You Can',b:{n:'I Will Keep Hoping',int:2}},
 cloud:{a:'Lift the Whole Cloud',b:{n:'Bring an Umbrella',skin:5}},
 clearance:{a:'It Was a Big Secret',b:{n:'A Secret Between Friends',temper:-2,hit:4}},
 pittsburgh:{a:'Pittsburgh Beats Paris',b:{n:'Ask Pittsburgh First',draw:1}},
 conflict:{a:'Two Conflicts of Interest',b:{n:'He Gets No Refund',m:3}},
 iq:{a:'A Much Harder Test',b:{n:'Don’t Show the Score',skin:4}},
 firedhim:{a:'I Fired Him Twice',b:{n:'Say Your Lawyer Wrote It',skin:5}},
 // Ledarna
 apology:{a:'A Very Canadian Apology',b:{n:'Sorry About the Wait',läk:3}},
 wrongmap:{a:'The Wrongest Map',b:{n:'Hang It in Every School',int:2}},
 invoice:{a:'The Invoice, in Bold',b:{n:'Add a Late Fee',int:2}},
 toll:{a:'A Higher Toll',b:{n:'Keep the Change',jämt:{int:2,temper:-1}}},
 cigar:{a:'A Bigger Cigar',b:{n:'Pass the Box Around',temper:-2}},
 sunbed:{a:'Two Sunbeds',b:{n:'Room Service by the Pool',en:1}},
 // Rådgivarna
 kelly:{a:'Kelly Adds a Second Door',b:{n:'Kelly Stops Smiling',fear:1}},
 // --- 2018
 burger:{a:'Two Cheeseburgers Each',b:{n:'Share the Fries',temper:-2}},
 nda:{a:'Sign Here, and Here',b:{n:'Talking Costs Extra',m:3}},
 capslock:{a:'EVEN MORE CAPITAL LETTERS',b:{n:'ARE YOU ANGRY YET?',mad:2}},
 sadletter:{a:'A Sadder Letter',b:{n:'Check the Mailbox Again',draw:1}},
 trailer:{a:'A Film With Three Endings',b:{n:'The One Without Music',fear:1,sper:1}},
 wouldnt:{a:'I Really Meant “Wouldn’t”',b:{n:'I Meant It the First Time',hit:4}},
 easywar:{a:'Even Easier to Win',b:{n:'Win It Again on Monday',int:3}},
 proud:{a:'Proud to Close It All',b:{n:'Leave the Lights Off',fear:1}},
 tariffman:{a:'Tariff Man, the Sequel',b:{n:'Tariff Man’s Secret Cave',skin:4}},
 // Ledarna
 golddriver:{a:'The Solid Gold Driver',b:{n:'Try It Out Indoors',hit:5}},
 bothcalls:{a:'Call Both of Them Twice',b:{n:'Keep Them Both on Hold',int:2}},
 longparade:{a:'Twice as Many Tanks',b:{n:'Around the Block Again',skin:6}},
 newlabel:{a:'A Label on the Label',b:{n:'New Label, New Price',m:3}},
 duet:{a:'Two Songs at Dinner',b:{n:'Everybody Sings Along',hum:'glad',temper:-2}},
 bighug:{a:'The Bigger Hug',b:{n:'Hug the Whole Front Row',sper:2}},
 lookinto:{a:'I Am Still Looking Into It',b:{n:'Look, I Found Something',draw:1}},
 hangup:{a:'Hang Up Before Hello',b:{n:'Save Thirty-Five Minutes',en:1}},
 tollroad:{a:'A Longer Toll Road',b:{n:'Pay at Both Ends',m:5}},
 // Rådgivarna
 sarah:{a:'Sarah Answers Even Less',b:{n:'Sarah Brings a Pie',jämt:{skin:4,temper:-1}}},
 bolton:{a:'John Bolton, Louder',b:{n:'Bolton Didn’t Wait',hit:7}},
 pompeo:{a:'Pompeo Agrees Twice',b:{n:'Pompeo, No Need to Ask',en:1}},
 // --- 2019
 walkaway:{a:'Sometimes You Walk Faster',b:{n:'Walk Slowly to the Car',draw:1}},
 fourpages:{a:'The One-Page Version',b:{n:'Page Five Says Thank You',temper:-2}},
 blackink:{a:'A Lot More Black Ink',b:{n:'Black Ink, Red Stamp',hit:4}},
 actingone:{a:'An Acting Acting Secretary',b:{n:'Acting Tough',fear:1}},
 tenleft:{a:'Five Minutes Left',b:{n:'Call the Planes Back',temper:-2}},
 perfectcall:{a:'A More Perfect Call',b:{n:'Ask for a Small Favor',hit:5}},
 realestate:{a:'A Larger Real Estate Deal',b:{n:'Rent It Out by the Week',int:3}},
 rudyexplains:{a:'He Can Explain It Again',b:{n:'Open the Question Box',draw:1}},
 twofaces:{a:'Two Faces, at Least',b:{n:'Hide Behind the Nice One',skin:4}},
 // Ledarna
 justenough:{a:'A Bit More Than Enough',b:{n:'Just Enough, Then Coffee',en:1}},
 candles:{a:'More Coffee, More Candles',b:{n:'Let the Candles Burn Down',int:2}},
 leavemeans:{a:'Leave Means Really Leave',b:{n:'Leave Means Next Month',int:3}},
 declaration:{a:'A Grander Declaration',b:{n:'A Declaration in French',skin:4}},
 nospeed:{a:'No Speed Limit at All',b:{n:'No Limit, but a Seat Belt',skin:5}},
 espresso:{a:'A Double Espresso',b:{n:'Slam Down the Tiny Cup',hit:4}},
 notover:{a:'It Is Never Over',b:{n:'Sit There and Smile',mer:{hit:10,fear:1}}},
 forttrump:{a:'A Fort With a Bigger Sign',b:{n:'A Fort With One Cannon',jämt:{skin:6,hit:2}}},
 goodnews:{a:'Good News Every Hour',b:{n:'Good News by Subscription',jämt:{hit:4,int:1}}},
 // Rådgivarna
 giuliani:{a:'Rudy on Every Channel',b:{n:'Giuliani Sends No Bill',m:4}},
 barr:{a:'Barr Drops the “Almost”',b:{n:'Barr Has It in Writing',draw:2}},
 mulvaney:{a:'Mulvaney Gets a Fourth Job',b:{n:'Mulvaney Acts Surprised',jämt:{int:1,skin:3}}},
 // --- 2020
 drone20:{a:'No Warning at All',b:{n:'The List Has More Names',fear:1}},
 stadium20:{a:'A Stadium and a Half',b:{n:'Start the Stadium Wave',per:2}},
 oil20:{a:'All the Soldiers Go Home',b:{n:'The Tanks Go Home, Too',lik:2}},
 name20:{a:'Your Name on Every Check',b:{n:'A Check and a Nice Letter',temper:-2}},
 sell20:{a:'Forty-Four Days',b:{n:'Forty-Five Days and a Tip',m:4}},
 seat20:{a:'Two Lists in the Drawer',b:{n:'Forty Years in the Chair',int:2}},
 talk20:{a:'Three Microphones',b:{n:'Turn His Microphone Down',fear:1,hit:3}},
 veto20:{a:'Veto It Twice',b:{n:'Veto First, Read Later',draw:2}},
 // Ledarna
 bestcustomer:{a:'He Buys It Twice',b:{n:'He Carries It Himself',en:1}},
 middleman:{a:'Two Men in the Middle',b:{n:'He Says Hello From You',temper:-2}},
 toughguy:{a:'A Letter to a Tougher Guy',b:{n:'Ask Why He Is So Angry',mad:2}},
 fourthousand:{a:'Five Thousand Years',b:{n:'Wait Another Century',int:2}},
 // Rådgivarna
 fauci:{a:'Fauci Says It Once More',b:{n:'Fauci Brings a Chart',int:3}},
 meadows:{a:'Meadows Calls Everybody',b:{n:'Meadows Says It Is Fine',hp:12,jämt:{int:1,temper:-1}}},
 navarro:{a:'Navarro Has a New Book',b:{n:'Navarro and His Expert',jämt:{hit:4,skin:2}}},
 kayleigh:{a:'Kayleigh Promises Again',b:{n:'Kayleigh Opens the Binder',draw:2}}};
if(typeof module!=='undefined'&&module.exports)module.exports=B;else Object.assign(ut.MATCH.BÄTTRE,B)})(typeof window!=='undefined'?window:globalThis);
