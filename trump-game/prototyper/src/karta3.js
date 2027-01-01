// Världskartan som spelbräde: ländernas konturer blir tjocka brickor i havet, och ledarna står på dem
const KARTA3=(()=>{
const{T,V,mat,lada,M,agg,slinga,skivor,geo,ihop}=T3,K=.036,SY=1.9,CX=262,CY=172;
const plats=(x,y,h=0)=>V((x-CX)*K,h,(y-CY)*K*SY);
const ringar=d=>d.split('M').filter(Boolean).map(r=>r.replace('Z','').split('L').map(p=>p.split(',').map(Number)));
const yta2=p=>{let a=0;for(let i=0,j=p.length-1;i<p.length;j=i++)a+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return a/2};
// Färre punkter, och rundare hörn
const glesa=(p,e)=>{const S=[[0,p.length-1]],k=new Set([0,p.length-1]);while(S.length){const[a,b]=S.pop(),[x,y]=p[a],[u,v]=p[b],L=Math.hypot(u-x,v-y)||1e-6;let m=0,n=0;for(let i=a+1;i<b;i++){const d=L<1e-3?Math.hypot(p[i][0]-x,p[i][1]-y):Math.abs((u-x)*(y-p[i][1])-(x-p[i][0])*(v-y))/L;if(d>m){m=d;n=i}}if(m>e){k.add(n);S.push([a,n],[n,b])}}return[...k].sort((a,b)=>a-b).map(i=>p[i])};
const runda=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return[[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});
// Flytta kanten utåt eller inåt
const väx=(p,d)=>p.map((q,i)=>{const a=p[(i-1+p.length)%p.length],b=p[(i+1)%p.length];let x=b[1]-a[1],y=a[0]-b[0];const l=Math.hypot(x,y)||1;return[q[0]+x/l*d,q[1]+y/l*d]});
// Dela en form i trianglar: klipp ett öra i taget
const trianglar=p=>{const n=p.length,ix=[...Array(n).keys()],ut=[],kr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let vakt=0,i=0;while(ix.length>3&&vakt<ix.length*2){const m=ix.length,a=ix[(i+m-1)%m],b=ix[i%m],c=ix[(i+1)%m],A=p[a],B=p[b],C=p[c];if(kr(A,B,C)>1e-7&&!ix.some(q=>{if(q===a||q===b||q===c)return false;const P=p[q];return kr(A,B,P)>=-1e-9&&kr(B,C,P)>=-1e-9&&kr(C,A,P)>=-1e-9})){ut.push(a,b,c);ix.splice(i%m,1);vakt=0;i=i%m?i%m-1:0}else{i=(i+1)%m;vakt++}}ut.push(ix[0],ix[1],ix[2]);return ut};
// En bricka: sida och ovansida. Kanten får inga gemensamma hörn med toppen, så den blir skarp i cel-stilen
const bricka=(p,y0,y1,flytt=0)=>{const n=p.length,P=[],ix=[],w=(q,y)=>{const v=plats(q[0]+flytt,q[1],y);P.push(v.x,v.y,v.z)};for(const q of p)w(q,y1);ix.push(...trianglar(p).reverse());const b=P.length/3;for(const q of p)w(q,y0);for(const q of p)w(q,y1);for(let i=0;i<n;i++){const j=(i+1)%n,a=b+i,c=b+j,d=b+n+i,e=b+n+j;ix.push(a,c,d,c,e,d)}const g=geo(P,ix);g.computeVertexNormals();return g};
const LAND={};
// Klipp bort det som ligger utanför en ruta [x0,y0,x1,y1]
const klipp=(p,[x0,y0,x1,y1])=>{for(const[i,v,s]of[[0,x0,1],[0,x1,-1],[1,y0,1],[1,y1,-1]]){const ut=[];p.forEach((a,n)=>{const b=p[(n+1)%p.length],ia=(a[i]-v)*s>=0,ib=(b[i]-v)*s>=0;if(ia)ut.push(a);if(ia!==ib){const k=(v-a[i])/(b[i]-a[i]);ut.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}});p=ut;if(!p.length)break}return p};
// Europa är litet på kartan: det förstoras och flyttas till samma plats som Amerika
const EU=[529,122,2],eu=(x,y)=>[CX+(x-EU[0])*EU[2],CY+(y-EU[1])*EU[2]];
function land(namn,topp,o={}){const d=MAP.find(x=>x[0]===namn)[1],g=new T.Group(),sand=mat(o.sand||'#ffe3a0',{rim:0,m:{side:T.DoubleSide}}),grön=mat(topp,{rim:0,m:{side:T.DoubleSide}}),h=o.h||.3;for(let r of ringar(d)){if(o.klipp)r=klipp(r,o.klipp);if(o.eu)r=r.map(q=>eu(...q));if(r.length<4||Math.abs(yta2(r))<(o.minst||9))continue;if(r[0][0]===r[r.length-1][0]&&r[0][1]===r[r.length-1][1])r=r.slice(0,-1);if(yta2(r)<0)r=r.slice().reverse();r=glesa([...r,r[0]],o.gles||1.1).slice(0,-1);if(r.length<4)continue;r=runda(r);g.add(M(bricka(väx(r,o.ut??1.7),-.1,h*.55,o.dx||0),sand));g.add(M(bricka(r,h*.5,h,o.dx||0),grön))}g.userData={grön,h,färg:topp};LAND[namn]=g;return g}
const vitahuset=()=>{const g=new T.Group(),v=mat('#ffffff',{rim:.3}),s=mat('#dfe7f2',{rim:.2}),f=mat('#5d88b8',{rim:0});g.add(lada(2.6,.9,1,v));const t=lada(2.8,.12,1.2,s);t.position.y=.9;g.add(t);for(let i=0;i<4;i++){g.add(M(slinga([[-.45+i*.3,.05,.78],[-.45+i*.3,.5,.78],[-.45+i*.3,.95,.78]],[.055,.05,.055],{n:5,m:10}),v))}const b=lada(1.2,.14,.55,s);b.position.set(0,.95,.66);g.add(b);g.add(M(skivor([[1.08,.62,.3,.66],[1.42,.02,.28,.66]],{n:3,m:4,q:1}),v));for(const x of[-1,-.72,.72,1])for(const y of[.16,.52]){const w=lada(.14,.2,.03,f);w.position.set(x,y,.5);g.add(w)}return ihop(g)};
return{land,LAND,plats,eu,vitahuset,K,SY}})();
