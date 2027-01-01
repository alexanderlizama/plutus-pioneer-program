// Tuschporträtt av rådgivarna, byggda av delar så att var och en har egen siluett
const FACE={
 sessions:{w:21,h:25,sk:'#f3cdb4',hair:'side',hc:'#e9e7e2',ears:1.35,mouth:'smile',brow:'soft',tie:'#c4161c'},
 rosenstein:{w:19,h:26,sk:'#f1cbb2',hair:'recede',hc:'#5d5650',glasses:'thin',mouth:'flat',brow:'soft',tie:'#2f4f86'},
 giuliani:{w:20,h:27,sk:'#efc5ab',hair:'sides',hc:'#a8a39b',glasses:'round',mouth:'grin',brow:'up',tie:'#c4161c'},
 priebus:{w:19,h:25,sk:'#f3cdb4',hair:'side',hc:'#3a2a21',mouth:'worry',brow:'worry',tie:'#2f4f86'},
 kelly:{w:21,h:25,sk:'#eec1a6',hair:'buzz',hc:'#b8b4ad',mouth:'frown',brow:'stern',tie:'#4a4a4f'},
 kushner:{w:17,h:27,sk:'#f6d6c0',hair:'sweep',hc:'#33241c',mouth:'flat',brow:'soft',tie:'#1b1a1f'},
 flynn:{w:19,h:27,sk:'#e9b999',hair:'widow',hc:'#4a3b32',mouth:'flat',brow:'stern',tie:'#c4161c'},
 mcmaster:{w:21,h:27,sk:'#eebfa3',hair:'bald',hc:'#8d857b',mouth:'frown',brow:'stern',suit:'#3d4a3a',stars:3},
 bolton:{w:20,h:26,sk:'#f1c8ae',hair:'side',hc:'#d9d5cc',glasses:'thin',mouth:'mustache',brow:'stern',tie:'#c4161c'},
 mattis:{w:19,h:27,sk:'#eec3a9',hair:'buzz',hc:'#d4d1ca',mouth:'flat',brow:'worry',bags:1,tie:'#2f4f86'},
 pompeo:{w:24,h:25,sk:'#f1c9b0',hair:'short',hc:'#4b3b31',mouth:'smile',brow:'soft',tie:'#c4161c'},
 cotton:{w:15,h:29,sk:'#f3cfb8',hair:'short',hc:'#54443a',mouth:'flat',brow:'soft',tie:'#2f4f86'},
 spicer:{w:21,h:24,sk:'#f6cdb3',hair:'short',hc:'#c98f55',mouth:'shout',brow:'worry',tie:'#6fae86'},
 sanders:{w:20,h:24,sk:'#f3cdb4',hair:'wavy',hc:'#3b2a22',mouth:'flat',brow:'up',pearls:1},
 conway:{w:18,h:25,sk:'#f6d6c0',hair:'long',hc:'#e8c777',mouth:'smile',brow:'up',suit:'#c4161c'}};
// Världens ledare, på samma sätt
Object.assign(FACE,{
 greenland:{w:20,h:26,sk:'#f3cdb4',hair:'side',hc:'#a59683',mouth:'smile',brow:'soft',tie:'#2f4f86'},
 canada:{w:18,h:26,sk:'#f3cdb4',hair:'sweep',hc:'#3f2c22',mouth:'smile',brow:'up',tie:'#c4161c'},
 mexico:{w:19,h:25,sk:'#eec1a0',hair:'sweep',hc:'#211915',mouth:'smile',brow:'soft',tie:'#2f7d4f'},
 panama:{w:20,h:25,sk:'#eec1a6',hair:'side',hc:'#8d857b',glasses:'thin',mouth:'flat',brow:'soft',tie:'#2f4f86'},
 venezuela:{w:22,h:26,sk:'#dba981',hair:'short',hc:'#1b1512',mouth:'mustache',mc:'#1b1512',brow:'stern',suit:'#c4161c'},
 cuba:{w:19,h:25,sk:'#eec3a9',hair:'sides',hc:'#c9c4bb',glasses:'thin',mouth:'mustache',brow:'soft',suit:'#5a6547'},
 russia:{w:18,h:26,sk:'#f3cfb8',hair:'recede',hc:'#c5ab84',mouth:'flat',brow:'stern',tie:'#7a1a2a'},
 china:{w:22,h:25,sk:'#f0c9ae',hair:'side',hc:'#17120f',mouth:'flat',brow:'soft',tie:'#2f4f86'},
 nk:{w:24,h:24,sk:'#f3cfb6',hair:'kim',hc:'#17120f',mouth:'smile',brow:'soft',suit:'#23262e',collar:1},
 iran:{w:20,h:25,sk:'#efc5a6',hair:'turban',hc:'#fbfaf5',beard:'full',bc:'#b9b4ab',glasses:'thin',mouth:'smile',brow:'soft',suit:'#7a6248'},
 germany:{w:20,h:25,sk:'#f3cdb4',hair:'bob',hc:'#c9a468',mouth:'flat',brow:'soft',suit:'#2f7d6f',pearls:1},
 uk:{w:18,h:26,sk:'#f6d6c0',hair:'bob',hc:'#c9c5bf',mouth:'worry',brow:'up',suit:'#c4161c',pearls:1},
 sweden:{w:21,h:25,sk:'#f3c8ac',hair:'buzz',hc:'#a59c90',mouth:'flat',brow:'worry',tie:'#c4161c'},
 australia:{w:20,h:25,sk:'#f3cdb4',hair:'side',hc:'#cfcac2',mouth:'smile',brow:'up',tie:'#2f4f86'},
 israel:{w:21,h:25,sk:'#efc5ab',hair:'side',hc:'#d4d0c8',mouth:'flat',brow:'stern',tie:'#2f4f86'},
 saudi:{w:18,h:26,sk:'#d9a67c',hair:'ghutra',hc:'#fbfaf5',beard:'goatee',bc:'#5d5148',mouth:'flat',brow:'stern',suit:'#6b5236'},
 turkey:{w:19,h:26,sk:'#eabf9f',hair:'recede',hc:'#8f877c',mouth:'mustache',mc:'#7c746a',brow:'stern',tie:'#2f4f86'},
 egypt:{w:20,h:25,sk:'#d9a67c',hair:'recede',hc:'#3a2d24',mouth:'smile',brow:'soft',tie:'#2b3147'},
 ukraine:{w:23,h:25,sk:'#f1c6ac',hair:'side',hc:'#9a9187',mouth:'flat',brow:'soft',tie:'#e3ab1c'},
 france:{w:20,h:25,sk:'#f3cdb4',hair:'recede',hc:'#5a4334',glasses:'thin',mouth:'worry',brow:'worry',tie:'#2b3147'},
 macron:{w:17,h:26,sk:'#f6d6c0',hair:'sweep',hc:'#7b5a3d',mouth:'smile',brow:'up',tie:'#2f4f86'},
 lepen:{w:19,h:26,sk:'#f3cdb4',hair:'long',hc:'#e3c786',mouth:'smile',brow:'stern',suit:'#1f3a78'},
 poland:{w:20,h:25,sk:'#f3cdb4',hair:'short',hc:'#5b4636',mouth:'smile',brow:'soft',tie:'#c4161c'},
 hungary:{w:22,h:25,sk:'#f1c6ac',hair:'side',hc:'#a59c90',mouth:'flat',brow:'stern',tie:'#d9771a'},
 brazil:{w:18,h:27,sk:'#eec1a0',hair:'widow',hc:'#cfcac2',mouth:'flat',brow:'soft',tie:'#2f7d4f'},
 colombia:{w:20,h:25,sk:'#eec1a6',hair:'side',hc:'#a59c90',mouth:'smile',brow:'soft',bags:1,tie:'#2f4f86'},
 argentina:{w:19,h:26,sk:'#f3cdb4',hair:'side',hc:'#8d857b',mouth:'smile',brow:'up',tie:'#5a93b8'},
 southafrica:{w:20,h:26,sk:'#8a5a3c',hair:'bald',hc:'#5d3b26',glasses:'thin',mouth:'smile',brow:'soft',tie:'#e3ab1c'}});
const lf=k=>k!=='france'?k:/Macron/.test(COUNTRIES.france.L)?'macron':/Pen/.test(COUNTRIES.france.L)?'lepen':k;
const MOOD={happy:{brow:'up',mouth:'smile'},angry:{brow:'stern',mouth:'frown'},scared:{brow:'worry',mouth:'worry'},still:{brow:'soft',mouth:'flat'}};
function face(id,mood,hd){id=COUNTRIES[id]?lf(id):id;const f={...FACE[id],...(mood&&MOOD[mood]),...(mood&&FACE[id].mouth==='mustache'?{mouth:'mustache'}:{})},{w,h,hc}=f,cy=33,t=cy-h,L=32-w,R=32+w,I='stroke="#17120f" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"',N=`fill="none" ${I}`,F=c=>`fill="${c}" ${I}`;
 let back={wavy:`<path d="M${L-3} 60Q${L-9} 34 ${L} 18Q32 -4 ${R} 18Q${R+9} 34 ${R+3} 60z" ${F(hc)}/>`,long:`<path d="M${L-3} 62Q${L-6} 30 ${L+2} 16Q32 -2 ${R-2} 16Q${R+6} 30 ${R+3} 62z" ${F(hc)}/>`}[f.hair]||'';
 if(f.hair==='bob')back=`<path d="M${L-4} 48Q${L-8} 26 ${L+2} 13Q32 -3 ${R-2} 13Q${R+8} 26 ${R+4} 48Q${R} 50 ${R-3} 44H${L+3}Q${L} 50 ${L-4} 48z" ${F(hc)}/>`;
 if(f.hair==='ghutra')back=`<path d="M${L-7} 68Q${L-9} 26 ${L} 12Q32 -4 ${R} 12Q${R+9} 26 ${R+7} 68z" ${F(hc)}/>`;
 const top={kim:`<path d="M${L+1} 24Q${L-1} ${t-1} ${L+6} ${t-4}Q32 ${t-8} ${R-6} ${t-4}Q${R+1} ${t-1} ${R-1} 24Q${R-4} 16 ${R-7} 16L32 13 ${L+7} 16Q${L+4} 16 ${L+1} 24z" ${F(hc)}/><path d="M${L} 32v-9M${R} 32v-9" ${N} stroke-width="1.2"/>`,
  bob:`<path d="M${L-1} 33Q${L-3} 10 32 ${t-2}Q${R+3} 10 ${R+1} 33Q${R-2} 21 ${R-6} 18Q34 23 ${L+6} 20Q${L+2} 25 ${L-1} 33z" ${F(hc)}/>`,
  turban:`<path d="M${L-3} 25Q${L-7} 4 32 0Q${R+7} 4 ${R+3} 25Q32 11 ${L-3} 25z" ${F(hc)}/><path d="M${L-2} 20Q20 4 42 3M${L+3} 21Q28 8 ${R-1} 9M${R+1} 21Q46 12 38 11" ${N} stroke-width="1.3"/>`,
  ghutra:`<path d="M${L-3} 26Q${L-4} 6 32 2Q${R+4} 6 ${R+3} 26Q32 13 ${L-3} 26z" ${F(hc)}/><path d="M${L-3} 17Q32 5 ${R+3} 17" fill="none" stroke="#17120f" stroke-width="4.500" stroke-linecap="round"/>`,side:`<path d="M${L-1} 30Q${L-3} ${t+6} ${L+9} ${t-1}Q36 ${t-7} ${R-3} ${t+5}Q${R+3} 20 ${R+1} 30Q${R-3} 22 ${R-6} 19Q32 22 ${L+9} 15Q${L+3} 22 ${L-1} 30z" ${F(hc)}/>`,
  sweep:`<path d="M${L-1} 29Q${L-4} ${t+4} ${L+8} ${t-3}Q34 ${t-9} ${R-1} ${t+4}Q${R+3} 20 ${R+1} 29Q${R-1} 21 ${R-4} 17Q${L+16} 17 ${L+5} 13Q${L+2} 21 ${L-1} 29z" ${F(hc)}/>`,
  recede:`<path d="M${L} 31Q${L-3} 14 ${L+7} ${t+3}Q${L+8} 14 ${L} 31zM${R} 31Q${R+3} 14 ${R-7} ${t+3}Q${R-8} 14 ${R} 31z" ${F(hc)}/><path d="M${L+8} ${t+3}Q32 ${t-4} ${R-8} ${t+3}" ${N}/>`,
  sides:`<path d="M${L} 38Q${L-6} 28 ${L+2} 19Q${L+4} 28 ${L} 38zM${R} 38Q${R+6} 28 ${R-2} 19Q${R-4} 28 ${R} 38z" ${F(hc)}/><path d="M26 ${t+5}q5-3 9-1M28 ${t+9}q4-2 8-1" ${N} stroke-width="1.3"/>`,
  buzz:`<path d="M${L} 25Q${L} ${t} 32 ${t-2}Q${R} ${t} ${R} 25Q${R-4} 17 ${R-8} 16Q32 13 ${L+8} 16Q${L+4} 17 ${L} 25z" ${F(hc)}/>`,
  widow:`<path d="M${L} 28Q${L-3} ${t+2} 32 ${t-4}Q${R+3} ${t+2} ${R} 28Q${R-2} 18 ${R-8} 14L32 20 ${L+8} 14Q${L+2} 18 ${L} 28z" ${F(hc)}/>`,
  short:`<path d="M${L} 27Q${L-3} ${t+1} 32 ${t-4}Q${R+3} ${t+1} ${R} 27Q${R-2} 19 ${R-5} 17Q32 13 ${L+5} 17Q${L+2} 19 ${L} 27z" ${F(hc)}/>`,
  bald:`<path d="M${R-14} ${t+5}q5 1 7 6" ${N} stroke-width="1.5"/>`,
  wavy:`<path d="M${L} 30Q${L-1} 12 32 ${t}Q${R+1} 12 ${R} 30Q${R-3} 18 30 14Q${L+4} 18 ${L} 30z" ${F(hc)}/>`,long:`<path d="M${L} 32Q${L-2} 10 32 ${t-1}Q${R+2} 10 ${R} 32Q${R-2} 20 34 13Q${L+4} 20 ${L} 32z" ${F(hc)}/>`}[f.hair];
 const e=6.5,ey=31,br={soft:`M${32-e-4} 25q4-2 8 0M${32+e-4} 25q4-2 8 0`,stern:`M${32-e-5} 23l9 4M${32+e+5} 23l-9 4`,up:`M${32-e-4} 23q4-4 8-1M${32+e-4} 22q4-3 8 1`,worry:`M${32-e-4} 26l8-4M${32+e+4} 26l-8-4`}[f.brow];
 const mo={smile:'M24 45q8 6 16 0',flat:'M26 46h12',frown:'M25 48q7-5 14 0',worry:'M25 47q3-3 6 0t7-1',grin:'',shout:'',mustache:''}[f.mouth];
 const ear=4*(f.ears||1);return `${hd?'':'<svg viewBox="0 0 64 70" aria-hidden="true">'}${back}${hd?`<path d="M24 50h16l2 20H22z" ${F(f.sk)}/><path d="M25 58q8 5 14-3l2 14H24z" fill="#0c0910" opacity=".3"/>`:`<path d="M6 72Q8 58 24 56L32 62 40 56Q56 58 58 72z" ${F(f.suit||'#2b3147')}/>${f.tie?`<path d="M25 56L32 63 39 56" ${F('#fff')}/><path d="M30 61h4l2 12h-8z" ${F(f.tie)}/>`:''}${f.collar?`<path d="M23 57q9 7 18 0M32 62v9" fill="none" stroke="#9aa0ad" stroke-width="1.600"/>`:''}${f.stars?Array.from({length:f.stars},(_,i)=>`<circle cx="${12+i*5}" cy="64" r="1.7" fill="#e3ab1c"/>`).join(''):''}${f.pearls?'<path d="M24 58q8 7 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray=".1 3.6" stroke-linecap="round"/>':''}`}<ellipse cx="${L-1}" cy="34" rx="${ear*.75}" ry="${ear*1.2}" ${F(f.sk)}/><ellipse cx="${R+1}" cy="34" rx="${ear*.75}" ry="${ear*1.2}" ${F(f.sk)}/><path d="M${L} 28Q${L-1} ${t} 32 ${t}Q${R+1} ${t} ${R} 28Q${R+1} 46 ${R-6} 53Q32 ${cy+h+2} ${L+6} 53Q${L-1} 46 ${L} 28z" ${F(f.sk)}/>${top}${f.beard?`<path d="${f.beard==='full'?`M${L} 34Q${L} 47 ${L+6} 54Q32 ${cy+h+6} ${R-6} 54Q${R} 47 ${R} 34Q${R-3} 43 41 42Q32 38 23 42Q${L+3} 43 ${L} 34z`:`M23 43Q32 39 41 43Q43 55 32 ${cy+h+3}Q21 55 23 43z`}" ${F(f.bc)}/>`:''}<path d="${br}" ${N} stroke-width="2.4"/><circle cx="${32-e}" cy="${ey}" r="1.9" fill="#17120f"/><circle cx="${32+e}" cy="${ey}" r="1.9" fill="#17120f"/>${f.bags?`<path d="M${32-e-3} 35q3 2 6 0M${32+e-3} 35q3 2 6 0" ${N} stroke-width="1.3"/>`:''}<path d="M32 32q-4 7 1 7" ${N} stroke-width="1.7"/>${mo?`<path d="${mo}" ${N}${f.beard?' transform="translate(0 1)"':''}/>`:''}${f.mouth==='grin'?`<path d="M23 43h18q-2 9-9 9t-9-9z" ${F('#fff')}/><path d="M24 46h16" ${N} stroke-width="1.2"/>`:''}${f.mouth==='shout'?`<ellipse cx="32" cy="47" rx="5.500" ry="4.500" ${F('#7a1a1a')}/>`:''}${f.mouth==='mustache'?`<path d="M20 47Q22 40 32 42Q42 40 44 47Q38 45 32 46Q26 45 20 47z" ${F(f.mc||'#eceae4')}/>`:''}${f.glasses?(f.glasses==='round'?`<circle cx="${32-e}" cy="${ey}" r="5.800" ${N} stroke-width="1.7"/><circle cx="${32+e}" cy="${ey}" r="5.800" ${N} stroke-width="1.7"/>`:`<path d="M${32-e-6} 28h11v6.500h-11zM${32+e-5} 28h11v6.500h-11z" ${N} stroke-width="1.5"/><path d="M30 30h4" ${N} stroke-width="1.5"/>`):''}${mood==='scared'?`<path d="M${R-3} 13q-5 7 0 9 5-2 0-9z" fill="#8fd0e6" ${I} stroke-width="1.3"/>`:''}${mood==='angry'?`<path d="M${R-1} 12l2-6M${R+3} 15l5-5M${R+5} 20l6-1" fill="none" stroke="#c4161c" stroke-width="2.600" stroke-linecap="round"/>`:''}${hd?'':'</svg>'}`}
// Rushmore: ett femte ansikte huggs fram när storheten växer
function rushmore(v){const I='stroke="#17120f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"',S='#b9b6b1',D='#97938d',hd=(x,y,s,extra)=>`<g transform="translate(${x} ${y}) scale(${s})">${extra}<path d="M-9-4q4-3 7 0M3-4q4-3 7 0M0 0q-3 8 2 8M-7 15q7 3 13 0" fill="none" ${I} stroke-width="1.900"/></g>`;
 const base=`<path d="M-17-20Q0-30 17-20Q21 8 11 24Q0 31-11 24Q-21 8-17-20z" fill="${S}" ${I}/>`,W=base+`<path d="M-18-12Q-24-32 0-32Q24-32 18-12Q14-23 0-24Q-14-23-18-12zM-19-10q-6 9 1 14M19-10q6 9-1 14" fill="${D}" ${I}/>`,J=base+`<path d="M-18-8Q-22-33 2-33Q23-31 18-8Q13-20 5-23Q-10-22-18-8z" fill="${D}" ${I}/>`,T=base+`<path d="M-17-14Q-16-31 0-31Q17-31 17-14Q8-24-17-14zM-11 11Q0 4 12 11Q0 15-11 11z" fill="${D}" ${I}/><circle cx="-6" cy="-1" r="5" fill="none" ${I} stroke-width="1.5"/><circle cx="7" cy="-1" r="5" fill="none" ${I} stroke-width="1.5"/>`,A=base+`<path d="M-18-6Q-20-33 0-33Q20-33 18-6Q14-22 0-23Q-14-22-18-6zM-16 6Q-12 18 0 19Q12 18 16 6Q18 30 0 34Q-18 30-16 6z" fill="${D}" ${I}/>`;
 const g=v>=75?'#e3ab1c':v>=45?'#cfc08c':S,gh=v>=75?'#f6cf57':'#d9b65a',k=v>=75?1.45:1.12,Y=k>1.3?70:78;
 const me=v<20?`<path d="M288 52q-4 34 8 52 14 12 27 0 13-20 8-52-22-20-43 0z" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="5 5"/><text x="309" y="86" class="mk" font-size="13" text-anchor="middle">ME HERE</text>`:
  `<g transform="translate(310 ${Y}) scale(${k})"><path d="M-18-18Q0-28 18-18Q23 8 13 24Q0 33-13 24Q-23 8-18-18z" fill="${g}" ${I}/>${v>=32?`<path d="M-20-8Q-26-30-4-33Q22-40 27-22Q29-12 18-10Q22-20 6-20Q-12-19-20-8z" fill="${gh}" ${I}/>`:''}${v>=45?`<path d="M-11-4l8 2M11-4l-8 2M0 0q-3 8 2 8M-5 16q5-4 10 0" fill="none" ${I}/>`:''}</g>`;
 const sc=v>=20&&v<75?`<path d="M276 44v78M344 44v78M272 60h76M272 88h76M276 60l68 28M344 60l-68 28" fill="none" stroke="#a86a2c" stroke-width="2.600"/>`:'';
 return `<svg viewBox="0 0 380 150" role="img" aria-label="Mount Rushmore with a fifth face, ${Math.round(v)} percent carved"><path d="M0 0H380V150H0z" fill="#b4d8e4"/><path d="M0 74L30 40 62 34 98 22 150 30 205 24 258 32 300 ${v>=75?8:26} 350 34 380 62V150H0z" fill="#cfccc6" ${I}/>${hd(66,76,1.05,W)}${hd(124,74,1,J)}${hd(184,82,.95,T)}${hd(240,80,1,A)}${me}${sc}<path d="M0 132q50-16 100-8t120 0 160-4v30H0z" fill="#8a9a63" ${I}/></svg>`}
