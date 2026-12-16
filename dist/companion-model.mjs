// A small self-contained 3D renderer: triangulated ellipsoids, orthographic camera,
// depth-sorted faces and directional lighting. No network or WebGL dependency.
const colours={Blue:'#598fe2',Red:'#db596c',Black:'#515b73',Green:'#54a878',Pink:'#db76aa',Yellow:'#dfa92e',Orange:'#db854f'};
const validLooks=['Owl','Fox','Robot','Cat','Dragon','Penguin'];
const cache=new Map(), pi=Math.PI;
const rgb=hex=>[0,2,4].map(i=>parseInt(hex.slice(i+1,i+3),16));
function model(look,colour,eq,angle,small){
 const meshes=[];
 const ell=(x,y,z,a,b,c,h,tilt=0)=>meshes.push({x,y,z,a,b,c,h,tilt});
 const white='#fff4da', dark='#21304e', gold='#ffba4a';
 ell(0,-.33,0,.71,.72,.51,colour);ell(0,-.44,.39,.48,.48,.19,white);
 ell(0,.48,.02,.67,.53,.51,colour);
 for(const side of [-1,1]){
  ell(side*.62,-.31,.02,.22,.46,.25,colour,side*.35);
  ell(side*.3,-.95,.25,.24,.13,.28,look==='Penguin'||look==='Owl'?gold:colour);
  if(look==='Cat'||look==='Fox'||look==='Owl'||look==='Dragon'){
   ell(side*.39,.86,-.01,.2,.35,.2,colour,side*-.35);
   ell(side*.42,.89,.13,.106,.21,.09,look==='Dragon'?'#f3b46a':'#f4acaa',side*-.35);
  }
  ell(side*.231,.52,.448,.213,.21,.115,look==='Owl'?white:'#f6fcff');
  ell(side*.216,.51,.544,.093,.122,.047,dark);
  ell(side*.216-.022,.548,.585,.025,.025,.015,'#ffffff');
  if(look==='Robot')ell(side*.64,.48,0,.14,.22,.23,'#9bb6d7');
  if(eq.accessory==='glasses'){
   // A segmented circular frame wraps around each eye; the centres stay open.
   for(let j=0;j<12;j++){
    const t=j*pi/6;
    ell(side*.233+.22*Math.cos(t),.522+.222*Math.sin(t),.555,.063,.047,.033,dark,t+pi/2);
   }
  }
 }
 if(eq.accessory==='glasses')ell(0,.53,.572,.083,.022,.024,dark);
 if(look==='Penguin'||look==='Owl')ell(0,.284,.477,.149,.103,.17,gold);
 if(look==='Cat'||look==='Fox'||look==='Dragon'){
  ell(0,.265,.44,.256,.141,.15,white);ell(0,.31,.565,.099,.055,.063,look==='Dragon'?'#66a76e':'#8e5b69');
 }
 if(look==='Robot'){ell(0,1,-.02,.039,.17,.049,'#92b3d6');ell(0,1.15,0,.106,.107,.098,gold);ell(0,.264,.483,.21,.061,.046,'#658cb3')}
 if(look==='Fox'||look==='Cat'||look==='Dragon'){
  ell(.55,-.64,-.55,.29,.26,.51,colour,-.35);
  if(look==='Fox')ell(.75,-.53,-.84,.22,.2,.23,white);
  if(look==='Dragon')for(const s of [-1,1])ell(s*.64,-.07,-.46,.34,.4,.11,'#d18979',s*-.45);
 }
 if(eq.outfit==='scarf'){
  ell(0,-.005,.02,.7,.095,.56,'#d64966');ell(.26,-.27,.52,.125,.29,.05,'#e46179',-.18);
 }else if(eq.outfit==='shirt'||eq.outfit==='coat'){
  ell(0,-.45,.25,.62,.46,.38,eq.outfit==='shirt'?'#7965bb':'#389676');
  ell(0,-.49,.612,.023,.26,.013,'#ebdbac');
 }
 if(eq.hat==='cap'){
  ell(0,1.007,.005,.55,.075,.47,'#373356');
  ell(0,1.09,.005,.73,.042,.63,'#493e71');ell(.5,.9,.19,.028,.22,.025,gold);
 }
 if(eq.hat==='crown'){
  ell(0,1.03,.015,.55,.099,.46,gold);
  for(let j=0;j<5;j++){const t=j*2*pi/5;ell(.44*Math.cos(t),1.19,.367*Math.sin(t),.078,.185,.071,gold)}
 }
 const yaw=angle*Math.PI/180, co=Math.cos(yaw), si=Math.sin(yaw);
 const rot=(x,y,z)=>[x*co+z*si,y,-x*si+z*co];
 const faces=[];
 for(const m of meshes){
  const n=small?6:10,k=small?8:12, palette=rgb(m.h), ct=Math.cos(m.tilt),st=Math.sin(m.tilt);
  const point=(i,j)=>{
   const u=pi*i/n,v=2*pi*j/k, sx=Math.sin(u)*Math.cos(v),sy=Math.cos(u),sz=Math.sin(u)*Math.sin(v);
   const x=m.a*sx,y=m.b*sy,z=m.c*sz;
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
   const fill='#'+palette.map(a=>Math.min(255,Math.round(a*shade)).toString(16).padStart(2,'0')).join('');
   const ps=[a,b,c,d].map(o=>o.p);
   faces.push([ps.reduce((v,p)=>v+p[2],0)/4,fill,ps.map(p=>[Math.round(85+p[0]*58),Math.round(94-p[1]*58)].join(',')).join(' ')]);
  }
 }
 return '<ellipse cx="86" cy="157" rx="54" ry="9" fill="#354b7b" opacity=".13"/>'+faces.sort((a,b)=>a[0]-b[0]).map(([,fill,p])=>`<polygon points="${p}" fill="${fill}" stroke="${fill}" stroke-width=".7"/>`).join('');
}
export function companionModel(pet,eq={},small=false,angle=-13){
 const look=validLooks.includes(pet.look)?pet.look:'Owl',colour=colours[pet.color]||colours.Blue;
 const key=[look,colour,eq.outfit,eq.accessory,eq.hat,angle,small].join('|');
 if(!cache.has(key)){if(cache.size>18)cache.delete(cache.keys().next().value);cache.set(key,model(look,colour,eq,angle,small))}
 return `<svg class="companion-model${small?' companion-model-small':''}" viewBox="0 0 170 170" role="img" aria-label="3D ${look.toLowerCase()} companion">${cache.get(key)}</svg>`;
}
