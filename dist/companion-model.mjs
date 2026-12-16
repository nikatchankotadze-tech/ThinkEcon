// A small self-contained 3D renderer: triangulated ellipsoids, orthographic camera,
// per-pixel depth buffering and directional lighting. No network or WebGL dependency.
const colours={Blue:'#598fe2',Red:'#db596c',Black:'#515b73',Green:'#54a878',Pink:'#db76aa',Yellow:'#dfa92e',Orange:'#db854f'};
export const COMPANION_LOOKS=['Owl','Fox','Robot','Cat','Dragon','Penguin','Rabbit'];
const cache=new Map(), pi=Math.PI;
const rgb=hex=>[0,2,4].map(i=>parseInt(hex.slice(i+1,i+3),16));
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=(n>>>1)^((n&1)?0xedb88320:0);return n>>>0});
const int32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255];
// Encode the transparent raster without requiring canvas, native binaries, or a CDN.
function png(w,h,pixels){
 const row=w*4+1, scan=new Uint8Array(row*h);
 for(let y=0;y<h;y++)scan.set(pixels.subarray(y*w*4,(y+1)*w*4),y*row+1);
 const deflate=[0x78,1];
 let a=1,b=0;
 for(let pos=0;pos<scan.length;){
  const n=Math.min(65535,scan.length-pos), next=pos+n;
  deflate.push(next===scan.length?1:0,n&255,n>>>8,(~n)&255,((~n)>>>8)&255);
  for(;pos<next;pos++){const x=scan[pos];deflate.push(x);a=(a+x)%65521;b=(b+a)%65521}
 }
 deflate.push(...int32((b<<16)|a));
 const bytes=[137,80,78,71,13,10,26,10];
 function chunk(type,data){
  bytes.push(...int32(data.length));let c=0xffffffff;
  for(const x of type){const n=x.charCodeAt(0);bytes.push(n);c=(c>>>8)^crcTable[(c^n)&255]}
  for(const n of data){bytes.push(n);c=(c>>>8)^crcTable[(c^n)&255]}
  bytes.push(...int32((c^0xffffffff)>>>0));
 }
 chunk('IHDR',[...int32(w),...int32(h),8,6,0,0,0]);chunk('IDAT',deflate);chunk('IEND',[]);
 let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.slice(i,i+8192));
 return btoa(raw);
}
function rasterise(faces,small){
 const n=small?92:204,depth=new Float32Array(n*n).fill(-Infinity),pixels=new Uint8Array(n*n*4);
 const project=([x,y,z])=>[(85+55*x)*n/170,(103-55*y)*n/170,z];
 for(const [a0,b0,c0,colour] of faces){
  const [a,b,c]=[project(a0),project(b0),project(c0)];
  const det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
  if(Math.abs(det)<1e-6)continue;
  const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),x1=Math.min(n-1,Math.ceil(Math.max(a[0],b[0],c[0])));
  const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),y1=Math.min(n-1,Math.ceil(Math.max(a[1],b[1],c[1])));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const px=x+.5-c[0],py=y+.5-c[1],u=((b[1]-c[1])*px+(c[0]-b[0])*py)/det;
   const v=((c[1]-a[1])*px+(a[0]-c[0])*py)/det,w=1-u-v;
   if(Math.min(u,v,w)<-1e-6)continue;
   const z=u*a[2]+v*b[2]+w*c[2],k=y*n+x;
   if(z>depth[k]){
    depth[k]=z;const i=k*4;pixels[i]=colour[0];pixels[i+1]=colour[1];pixels[i+2]=colour[2];pixels[i+3]=255;
   }
  }
 }
 return png(n,n,pixels);
}
function model(look,colour,eq,angle,small){
 const meshes=[];
 const ell=(x,y,z,a,b,c,h,tilt=0)=>meshes.push({x,y,z,a,b,c,h,tilt});
 const white='#fff4e2', dark='#21304e', gold='#ffc154', pink='#f4a4a8', mint='#a5f1dc';
 // Body, head, neck, and fit measurements belong to each individual model.
 const designs={
  Owl:{body:[0,-.29,0,.67,.72,.49],head:[0,.53,.03,.68,.50,.47],neck:[.05,.52,.43],eyes:[.25,.55,.460,.218],hat:[.96,.51,.36]},
  Fox:{body:[0,-.44,-.05,.46,.59,.40],head:[0,.48,.03,.57,.41,.48],neck:[-.01,.39,.36],eyes:[.22,.53,.444,.136],hat:[.86,.42,.34]},
  Robot:{body:[0,-.42,0,.45,.59,.36],head:[0,.49,0,.61,.43,.40],neck:[-.01,.39,.32],eyes:[.228,.51,.398,.161],hat:[.9,.51,.34]},
  Cat:{body:[0,-.39,-.07,.48,.65,.38],head:[0,.47,.02,.56,.44,.42],neck:[.005,.415,.36],eyes:[.228,.54,.404,.136],hat:[.855,.46,.35]},
  Dragon:{body:[0,-.41,-.052,.57,.60,.47],head:[0,.46,.04,.52,.43,.43],neck:[.015,.45,.39],eyes:[.238,.57,.428,.138],hat:[.85,.42,.34]},
  Penguin:{body:[0,-.34,.005,.57,.71,.46],head:[0,.38,.018,.52,.51,.43],neck:[.05,.475,.397],eyes:[.193,.47,.409,.139],hat:[.835,.42,.31]},
  Rabbit:{body:[0,-.40,-.025,.50,.66,.43],head:[0,.47,.04,.49,.44,.40],neck:[.015,.41,.37],eyes:[.216,.51,.407,.133],hat:[.85,.38,.31]},
 };
 const {body,head,neck,eyes,hat}=designs[look], [bx,by,bz,bw,bh,bd]=body,[,hy,hz,hw,hh,hd]=head;
 const shirt=eq.outfit==='shirt',coat=eq.outfit==='coat',dressed=shirt||coat;
 const garment=shirt?'#8370cb':'#267b65';
 const trim=shirt?'#c3b8ff':'#60bba0';
 const ellPair=(x,y,z,a,b,c,h,tilt=0)=>{for(const side of [-1,1])ell(side*x,y,z,a,b,c,h,side*tilt)};
 ell(...body,colour);
 if(look==='Robot'){
  ell(0,hy,hz,hw,hh,hd,colour,.02);ell(0,.50,.305,.513,.318,.137,'#29445f');
  ellPair(.625,.51,-.015,.13,.215,.204,'#a4bcda');
  ellPair(.7,.52,.024,.065,.128,.111,'#62cef3');
  ell(0,1.03,.02,.034,.156,.037,'#9aafc7');ell(0,1.15,.022,.087,.084,.076,gold);
  ellPair(.285,-.91,.10,.222,.133,.294,'#829ab9');ellPair(.532,-.41,.01,.126,.32,.139,'#a4bcda',.22);
  ellPair(.58,-.677,.061,.14,.141,.15,colour);
  if(!dressed){ell(0,-.335,.335,.272,.247,.07,'#2a526b');ell(0,-.31,.403,.062,.072,.019,mint);ellPair(.092,-.441,.382,.032,.025,.017,gold)}
 }else{
  ell(...head,colour);
  if(look==='Owl'){
   ellPair(.54,-.27,-.02,.23,.49,.295,colour,.28);ellPair(.369,.84,-.13,.21,.24,.193,colour,-.57);
   ellPair(.291,-.945,.244,.198,.115,.198,gold);ell(0,.323,.453,.132,.111,.185,gold);
   if(!dressed){ell(0,-.356,.36,.475,.507,.164,white);for(const v of [-.2,0,.2])ell(v,-.38,.514,.055,.024,.012,'#d9aa76',Math.sign(v)*.48)}
  }
  if(look==='Penguin'){
   ellPair(.542,-.32,.015,.14,.45,.22,colour,.43);ellPair(.255,-.96,.25,.241,.10,.267,gold);
   ellPair(.197,.455,.324,.278,.323,.107,white,.14);ell(0,.27,.424,.174,.076,.193,gold);ell(0,.225,.485,.12,.035,.13,'#e29743');
   if(!dressed)ell(0,-.365,.337,.44,.509,.18,white);
  }
  if(look==='Fox'){
   ellPair(.444,.79,-.022,.157,.375,.136,colour,-.39);ellPair(.485,.89,.062,.095,.215,.07,'#875768',-.38);
   ellPair(.37,.343,.29,.246,.129,.174,white,-.28);ell(0,.29,.466,.263,.14,.242,white);ell(0,.31,.676,.107,.069,.085,dark);
   ellPair(.304,-.905,.246,.167,.11,.22,'#45435a');ellPair(.434,-.42,.12,.132,.339,.19,colour,.17);
   ell(.55,-.61,-.47,.448,.24,.418,colour,.50);ell(.866,-.44,-.486,.237,.172,.269,white,.52);if(!dressed)ell(0,-.3,.3,.28,.43,.12,white);
  }
  if(look==='Cat'){
   ellPair(.367,.787,-.015,.184,.285,.134,colour,-.24);ellPair(.393,.854,.088,.111,.168,.067,pink,-.24);
   ellPair(.174,.305,.379,.194,.127,.154,white);ell(0,.345,.517,.073,.05,.044,'#b86a7c');
   for(const off of [-.054,.015,.082])ellPair(.304,.296+off,.497,.129,.014,.017,'#9d6b74',off*3);
   ellPair(.252,-.929,.269,.162,.128,.196,colour);ellPair(.424,-.437,.088,.145,.351,.16,colour,.20);
   ell(.62,-.53,-.33,.117,.43,.114,colour,-.55);ell(.839,-.258,-.329,.153,.118,.108,colour,.22);
  }
  if(look==='Dragon'){
   ellPair(.386,.782,-.021,.13,.293,.133,gold,-.29);ellPair(.662,-.27,-.295,.24,.435,.104,colour,-.59);
   ellPair(.767,-.177,-.331,.282,.309,.072,'#e18d89',-.78);
   ell(0,.331,.424,.372,.211,.313,colour);ellPair(.171,.402,.689,.042,.033,.031,dark);
   ellPair(.317,-.898,.25,.222,.156,.208,colour);ellPair(.386,-.938,.417,.053,.048,.058,white);ellPair(.48,-.447,.08,.146,.332,.209,colour,.19);
   ell(.37,-.65,-.50,.251,.195,.45,colour,-.16);ell(.551,-.56,-.832,.095,.158,.151,colour,-.45);
   if(!dressed){ell(0,-.434,.331,.396,.455,.171,'#f6c58d');for(const v of [-.24,-.43,-.61])ell(0,v,.494,.276,.021,.024,'#dfac78')}
  }
  if(look==='Rabbit'){
   ellPair(.27,1.025,-.083,.147,.57,.166,colour,-.19);ellPair(.307,1.09,.058,.080,.421,.062,pink,-.19);
   ellPair(.124,.324,.413,.155,.112,.123,white);ell(0,.361,.526,.069,.058,.053,'#ce7a82');ell(0,.255,.451,.063,.075,.044,'#fffefa');
   ellPair(.296,-.92,.28,.217,.137,.275,colour);ellPair(.377,-.472,.145,.143,.329,.183,colour,.28);
   ell(0,-.635,-.408,.233,.209,.16,white);if(!dressed)ell(0,-.442,.32,.341,.448,.155,white);
  }
 }
 const [ex,ey,ez,er]=eyes;
 if(look==='Robot'){
  ellPair(ex,ey,ez+.018,er,.114,.045,mint);ellPair(ex,ey,ez+.056,er*.58,.063,.019,'#87ddff');ell(0,.34,.432,.119,.025,.023,mint);
 }else{
  const owl=look==='Owl';
  if(owl)ellPair(ex,ey,ez-.018,er*1.38,er*1.23,.131,'#dda85a');
  ellPair(ex,ey,ez+.009,er,er*.96,owl?.104:.084,'#fff8f0');
  if(look==='Dragon'||look==='Cat')ellPair(ex,ey,ez+.075,er*.72,er*.78,.046,look==='Dragon'?'#e6bd50':'#79a691');
  ellPair(ex,ey,ez+(owl?.096:.082),er*(owl?.49:.44),er*.63,.04,dark);
  ellPair(ex-.023,ey+.034,ez+(owl?.135:.121),er*.20,er*.2,.016,'#ffffff');
 }
 if(eq.accessory==='glasses'){
  const r=er*1.14,z=ez+.143;
  for(const side of [-1,1]){
   for(let j=0;j<16;j++){
    const t=j*pi/8;
    ell(side*ex+r*Math.cos(t),ey+r*.90*Math.sin(t),z,.029,.056,.028,'#38354b',t);
   }
   ell(side*(ex+r+.013),ey,z-.094,.03,.019,.12,'#38354b');
  }
  ell(0,ey+.012,z,Math.max(.025,ex-r+.027),.022,.022,'#38354b');
 }
 if(eq.outfit==='scarf'){
  const [y,w,d]=neck;
  ell(0,y,bz,w+.017,.114,d+.05,'#ba2f57');
  ell(.20,y-.032,d+.008,.117,.12,.077,'#e45776');
  ell(.22,y-.235,d+.047,.103,.217,.051,'#d64166',.22);
  ell(.152,y-.219,d+.04,.068,.153,.043,'#f3748c',-.32);
 }else if(dressed){
  ell(bx,by+.04,bz+.015,bw+.018,bh*.91,bd+.026,garment);
  const [y,w,d]=neck;
  ell(0,y-.06,bz,w*.86,.063,d+.034,trim);
  if(coat){
   ell(0,by+.02,bz+bd+.047,.049,bh*.71,.018,'#d3ddcc');
   for(const k of [-.25,-.05,.15])ell(.076,by+k,bz+bd+.047,.029,.029,.016,gold);
   ellPair(bw*.47,by-.24,bz+bd*.9,.10,.064,.032,'#185c50',.17);
  }else{
   ell(.142,by+.12,bz+bd+.038,.084,.077,.023,'#e8d9ff');ell(.142,by+.12,bz+bd+.056,.043,.041,.013,'#9681d6');
  }
 }
 if(eq.hat){
  // Ear-bearing species use a tilted, forward-set hat between the ears.
  const [y,w,d]=hat,ear=look==='Rabbit'||look==='Fox'||look==='Cat'||look==='Dragon'||look==='Owl';
  const cx=look==='Rabbit'?.075:0,z=ear?.215:.03,f=ear?.83:1;
  if(eq.hat==='cap'){
   ell(cx,y-.02,z,w*f,.096,d*.85,'#373356',-.11);
   // Square mortarboard (superellipsoid with round corners).
   ell(cx,y+.086,z,w*f+.117,.040,d+.135,'#514789',-.11);meshes.at(-1).box=.24;
   ell(cx+w*f*.72,y-.075,z+d*.85,.026,.211,.027,gold,-.18);
   ell(cx+w*f*.75,y-.267,z+d*.86,.056,.055,.035,gold); 
  }
  if(eq.hat==='crown'){
   ell(cx,y+.016,z,w*f,.096,d*.85,gold);
   for(let i=0;i<7;i++){
    const t=i*2*pi/7;
    ell(cx+w*f*.82*Math.cos(t),y+.122,z+d*.74*Math.sin(t),.061,.147,.056,'#ffd67f',-.13);
   }
   ell(cx,y+.06,z+d*.86,.069,.058,.042,'#dd5679');
  }
 }
 const yaw=angle*Math.PI/180, co=Math.cos(yaw), si=Math.sin(yaw);
 const rot=(x,y,z)=>[x*co+z*si,y,-x*si+z*co];
 const faces=[];
 for(const m of meshes){
  const n=small?6:10,k=small?8:12, palette=rgb(m.h), ct=Math.cos(m.tilt),st=Math.sin(m.tilt);
  const point=(i,j)=>{
   const u=pi*i/n,v=2*pi*j/k, sx=Math.sin(u)*Math.cos(v),sy=Math.cos(u),sz=Math.sin(u)*Math.sin(v);
   const curve=v=>m.box?Math.sign(v)*Math.abs(v)**m.box:v;
   const x=m.a*curve(sx),y=m.b*curve(sy),z=m.c*curve(sz);
   const p=rot(m.x+x*ct-y*st,m.y+x*st+y*ct,m.z+z);
   const normal=rot(sx/m.a*ct-sy/m.b*st,sx/m.a*st+sy/m.b*ct,sz/m.c);
   const len=Math.hypot(...normal);return {p,n:normal.map(a=>a/len)};
  };
  const points=Array.from({length:n+1},(_,i)=>Array.from({length:k+1},(_,j)=>point(i,j)));
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){
   const a=points[i][j],b=points[i][j+1],c=points[i+1][j+1],d=points[i+1][j];
   const ns=[a,b,c,d].reduce((t,o)=>t.map((v,k)=>v+o.n[k]/4),[0,0,0]);
   if(ns[2]<-.12)continue;
   const shade=.62+Math.max(0,-.38*ns[0]+.44*ns[1]+.69*ns[2])*.47;
   const fill=palette.map(v=>Math.min(255,Math.round(v*shade)));
   faces.push([a.p,b.p,c.p,fill],[a.p,c.p,d.p,fill]);
  }
 }
 return `<ellipse cx="86" cy="161" rx="46" ry="7" fill="#354b7b" opacity=".13"/><image x="0" y="0" width="170" height="170" href="data:image/png;base64,${rasterise(faces,small)}"/>`;
}
export function companionModel(pet,eq={},small=false,angle=-13){
 const look=COMPANION_LOOKS.includes(pet.look)?pet.look:'Owl',colour=colours[pet.color]||colours.Blue;
 const key=[look,colour,eq.outfit,eq.accessory,eq.hat,angle,small].join('|');
 if(!cache.has(key)){if(cache.size>18)cache.delete(cache.keys().next().value);cache.set(key,model(look,colour,eq,angle,small))}
 return `<svg class="companion-model${small?' companion-model-small':''}" viewBox="0 0 170 170" role="img" aria-label="3D ${look.toLowerCase()} companion">${cache.get(key)}</svg>`;
}
