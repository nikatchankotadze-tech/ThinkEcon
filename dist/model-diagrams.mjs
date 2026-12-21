import {escapeHTML as e,graphIDs,goodsForQuestion} from './course-graph.mjs';
const charts={};
const set=(ids,fn)=>ids.split(' ').forEach(id=>charts[id]=fn);
const chart=(title,lines,points=[],areas=[],opts={})=>({title,lines,points,areas,xLabel:'Quantity (Q)',yLabel:'Price',width:100,height:100,...opts});
const L=(label,ps,dash=false)=>({label,ps,dash});
const P=(label,x,y,guide=true)=>({label,x,y,guide});
const price=(name,y,max=90)=>L(name,[[0,y],[max,y]],true);
const yOn=(ps,x)=>{const i=ps.findIndex((p,i)=>i>0&&x>=ps[i-1][0]&&x<=p[0]);if(i<1)return null;const [[a,b],[c,d]]=ps.slice(i-1,i+1);return b+(d-b)*(x-a)/(c-a)};
const eq=(a,b)=>{for(let i=1;i<a.length;i++)for(let j=1;j<b.length;j++){const x0=Math.max(a[i-1][0],b[j-1][0]),x1=Math.min(a[i][0],b[j][0]);if(x1<=x0)continue;const v=yOn(a,x0)-yOn(b,x0),u=yOn(a,x1)-yOn(b,x1);if(v*u<=0&&v!==u){const x=x0+(x1-x0)*v/(v-u);return [x,yOn(a,x)]}}};
const ppf=(pts,xLabel,yLabel,width,height)=>chart('Production possibilities frontier',[L('PPF',pts)],pts.map(([x,y])=>P('',x,y,false)),[],{width,height,xLabel,yLabel,numeric:true});
const xy=[[0,82],[26,75],[48,62],[66,43],[79,20],[85,0]];
const shiftPpf=(pts,options={})=>{const xmax=Math.max(...pts.map(p=>p[0])),ymax=Math.max(...pts.map(p=>p[1]));const [x,y]=pts[2];return chart('An outward shift in productive capacity',[L('PPF₀',pts,true),L('PPF₁',pts.map(([x,y])=>[x*1.15,y*1.15]))],[P('Old output',x,y,false)],[],{width:xmax*1.35,height:ymax*1.32,xLabel:'Capital goods',yLabel:'Consumer goods',...options})};
const ppfMove=(labels=false)=>chart(labels?'Inside, on and outside the frontier':'Using idle resources: moving to the frontier',[L('PPF',xy),...(!labels?[L('',[[32,35],[48,62]],true)]:[])],[P('A',32,35,false),P('B',48,62,false),...(labels?[P('C',69,70,false)]:[])],[],{xLabel:'Capital goods',yLabel:'Consumer goods'});
const D=[[8,86],[87,12]],S=[[8,10],[87,82]];
const shift=(d=0,s=0)=>{const d1=D.map(([x,y])=>[x+d,y]),s1=S.map(([x,y])=>[x+s,y]);const note=d&&s?(Math.sign(d)===Math.sign(s)?'The price change depends on the relative shifts.':'The quantity change depends on the relative shifts.'):'Dashed curves show the original position.';return chart('Market equilibrium after the shift',[L(d?'D₀':'D',D,!!d),L(s?'S₀':'S',S,!!s),...(d?[L('D₁',d1)]:[]),...(s?[L('S₁',s1)]:[])],[P('E₀',...eq(D,S)),P('E₁',...eq(d1,s1))],[],{note})};
const pairs=(qs,ps)=>qs.map((x,i)=>[x,ps[i]]).sort((a,b)=>a[0]-b[0]);
const schedule=(ds,ss,opts,policy,qa,qb,peqe)=>{const Q=Math.max(...ds.map(p=>p[0]),...ss.map(p=>p[0]));const pt=peqe||eq(ds,ss);const points=pt?[P(opts.numeric?'E ('+pt[0]+', '+pt[1]+')':'E',...pt)]:[];if(policy)points.push(P('Qₛ'+(opts.numeric?' '+qa:''),qa,policy[1]),P('Qd'+(opts.numeric?' '+qb:''),qb,policy[1]));return chart(policy?policy[0]:'Market demand and supply',[L('D',ds),L('S',ss),...(policy?[price(policy[0],policy[1],Q),L(policy[2]||'',[[Math.min(qa,qb),policy[1]],[Math.max(qa,qb),policy[1]]])]:[])],points,[],opts)};
const control=(floor=false,long=false,opts={})=>{const ds=long?[[6,65],[94,37]]:[[13,83],[81,17]],ss=long?[[6,37],[94,65]]:[[13,17],[81,83]],p=floor?62:39;const at=ps=>ps[0][0]+(ps[1][0]-ps[0][0])*(p-ps[0][1])/(ps[1][1]-ps[0][1]);return schedule(ds,ss,opts,[floor?'Binding floor':long?'Rent cap · long run':'Binding ceiling',p,floor?'Surplus':'Shortage'],at(ss),at(ds));};
const ext=(type,subsidy=false)=>{const bd=[[6,83],[89,26]],cc=[[6,20],[89,67]],gap=19;let mpb=bd,msb=bd,mpc=cc,msc=cc;const mv=(a,v)=>a.map(([x,y])=>[x,y+v]);if(type==='pc')msb=mv(bd,gap);if(type==='nc')msb=mv(bd,-gap);if(type==='np')msc=mv(cc,gap);if(type==='pp')msc=mv(cc,-gap);const [qm,pm]=eq(mpb,mpc),[qs,ps]=eq(msb,msc);const consumption=type.endsWith('c');const corners=[[qm,yOn(msb,qm)],[qm,yOn(msc,qm)],[qs,ps]];return chart('Externality: market and social optimum',[L(consumption?'MPB':'MPB = MSB',mpb),...(consumption?[L('MSB',msb)]:[]),L(consumption?'MPC = MSC':'MPC',mpc),...(!consumption?[L('MSC',msc)]:[]),...(subsidy?[L('MPC − subsidy',mv(mpc,-gap),true)]:[])],[P('Qm',qm,pm),P('Qs',qs,ps)],subsidy?[]:[['DWL',corners]],{height:110,yLabel:'Marginal cost / benefit',note:subsidy?'A correctly sized subsidy moves the private equilibrium to Qs.':'Dashed guides show market output Qm and socially efficient output Qs.'});};
const numeric=(title,lines,points,opts,areas=[])=>chart(title,lines,points,areas,{numeric:true,yLabel:'GEL',...opts});
const twoCosts=(title,a,b,note,width=7,height=125)=>numeric(title,[L(a[0],a[1]),L(b[0],b[1])],[...a[1].map(([x,y])=>P('',x,y,false)),...b[1].map(([x,y])=>P('',x,y,false))],{width,height,yLabel:'Total (GEL)',note});
const atcAvc=(a=22,v=12)=>{const avc=[[8,v+22],[25,v+7],[40,v],[56,v+5],[70,v+15],[80,v+26]],atc=[[8,a+46],[26,a+16],[45,a+2],[52,a],[64,a+4],[80,a+24]],mc=[[8,v+15],[22,v-2],[30,v-5],[40,v],[52,a],[64,a+21],[76,a+48]];return [L('AVC',avc),L('ATC',atc),L('MC',mc)]};
const firm=(q=40,p=9,avc=6,atc=12,newP=null,normal=false)=>{
 const numericValues=q!==40||p!==9||avc===6,mx=q*1.8,scale=p*2.15;
 const loss=p<atc,atcx=normal?q:q*(loss?1.18:.82),avcx=q*.60;
 const minATC=normal?atc:atc-(loss?Math.min(.7,(atc-p)*.25):.55);
 const minAVC=newP===5?6:avc*.86;
 const al=[[q*.10,atc+p*.78],[q*.44,atc+p*.22],...(loss?[[q,atc],[atcx,minATC]]:[[atcx,minATC],...(normal?[]:[[q,atc]])]),[q*1.55,atc+p*.45]];
 const ml=[[q*.10,minAVC*.90],[q*.34,minAVC*.59],[avcx,minAVC],...(loss?[[q,p],[atcx,minATC]]:normal?[[q,p]]:[[atcx,minATC],[q,p]]),[q*1.55,p*2.03]];
 const vl=[[q*.10,avc+p*.40],[q*.37,avc+p*.07],[avcx,minAVC],[q,avc],[q*1.55,avc+p*.62]];
 return chart(normal?'Competitive firm: normal profit':loss?'Competitive firm: short-run loss':'Competitive firm: economic profit',[L('MC',ml),L('ATC',al),...(loss?[L('AVC',vl)]:[]),price('P = MR = AR',p,mx*.9),...(newP!==null?[price('New P = '+newP,newP,mx*.9)]:[])],[P(numericValues?'Q = '+q:'Q*',q,p),...(p!==atc?[P('ATC'+(numericValues?' = '+atc:''),q,atc)]:[]),...(newP!==null?[P('Min AVC = '+minAVC,avcx,minAVC)]:[])],p!==atc?[[loss?'Loss':'Profit',[[0,p],[q,p],[q,atc],[0,atc]]]]:[],{width:mx,height:scale,yLabel:'Price / cost per unit',numeric:numericValues});
};
const monopoly=(intercept,mc,atc=null,shade='dwl',numeric=false)=>{const qm=(intercept-mc)/2,pm=intercept-qm,qe=intercept-mc;const ds=[[0,intercept],[intercept,0]],mr=[[0,intercept],[intercept/2,0]];const mcl=[[0,mc],[intercept*.96,mc]];return chart('Single-price monopoly',[L('D',ds),L('MR',mr),L('MC',mcl),...(atc!==null&&shade==='profit'?[L('ATC',[[qm*.12,atc+pm*.28],[qm*.62,atc+pm*.04],[qm,atc],[qm*1.55,atc+pm*.10]])]:[])],[P(numeric?'Qm '+qm+'; Pm '+pm:'Pm on D',qm,pm),P(numeric?'Qm '+qm:'MR = MC',qm,mc),P(numeric?'Qe '+qe:'Qe',qe,mc)],shade==='dwl'?[['DWL',[[qm,mc],[qm,pm],[qe,mc]]]]:shade==='profit'&&atc!==null?[['Profit',[[0,pm],[qm,pm],[qm,atc],[0,atc]]]]:[],{width:intercept*1.09,height:intercept*1.11,yLabel:numeric?'Price / cost (GEL)':'Price / cost',numeric,note:'Find Qm at MR = MC, then go up to demand to read Pm.'})};
const surplus=(n=false)=>chart('Consumer and producer surplus',[L('D',D),L('S',S)],[P(n?'E (GEL 80)':'E',...eq(D,S))],[['CS',[[8,86],[8,eq(D,S)[1]],eq(D,S)]],['PS',[[8,10],[8,eq(D,S)[1]],eq(D,S)]]],{note:n?'The market areas show the concept; the single charger’s surplus is calculated from its specific values.':''});
const revenue=(exact=false)=>{const a=exact?[100,10]:[35,28],b=exact?[110,8]:[55,24];return numeric('Total revenue before and after the price change',[L('D',[a,b]),L('',[[0,a[1]],a,[a[0],0]],true),L('',[[0,b[1]],b,[b[0],0]],true)],[P('A',...a),P('B',...b)],{width:exact?150:70,height:exact?15:40,yLabel:'Price',note:exact?'Old rectangle: 100 × 10 = 1,000 GEL. New: 110 × 8 = 880 GEL.':'Example values: 35 × 28 = 980 versus 55 × 24 = 1,320.'},[['Old TR',[[0,0],[a[0],0],a,[0,a[1]]]],['New TR',[[0,0],[b[0],0],b,[0,b[1]]]]]);};
set('C02-CS01',()=>ppf([[0,10],[1,9],[2,7],[3,4],[4,0]],'Pizzas (100,000s)','Robots (1,000s)',5,12));
set('C02-T02',()=>ppf([[0,50],[2,46],[4,38],[6,26],[8,0]],'Machines','Food',10,60));
set('P02-T2',()=>ppf([[0,10],[1,9],[2,6],[3,0]],'Apples','Pears',5,12));
set('E1-P03',()=>ppf([[0,100],[1,96],[2,88],[3,76],[4,60]],'Machines','Food',5,120));
set('E1-T02',()=>ppf([[0,80],[10,75],[20,60],[30,35],[40,0]],'Capital goods','Consumer goods',50,100));
const ma=[[0,1000],[100,940],[200,820],[300,600],[400,200]],mb=[[0,800],[10,780],[20,720],[30,600],[40,400]];
set('MA-A-02',()=>ppf(ma,'Machines','Bread',500,1200));
set('MB-A-02',()=>ppf(mb,'Wind turbines','Food',50,1000));
set('MA-A-03',()=>shiftPpf(ma,{xLabel:'Machines',yLabel:'Bread'}));
set('MB-A-03',()=>shiftPpf(mb,{xLabel:'Wind turbines',yLabel:'Food'}));
set('E1-CS01 C02-P05',()=>shiftPpf(xy)); set('C02-CS02 C02-T03',()=>ppfMove(true));
set('C02-P04 E1-P07',()=>ppfMove());
const ppfBoth=(a,b,xLabel,yLabel,width,height)=>numeric('Comparative advantage: two frontiers',[L('A',[[0,a[1]],[a[0],0]]),L('B',[[0,b[1]],[b[0],0]])],[],{width,height,xLabel,yLabel});
set('C03-CS01',()=>ppfBoth([12,6],[8,8],'Bread','Juice',15,10));
set('C03-P05',()=>ppfBoth([20,10],[15,15],'Pens','Books',25,20));
set('C04-CS01',()=>schedule(pairs([135,104,81,68,53,39],[4,5,6,7,8,9]),pairs([26,53,81,98,110,121],[4,5,6,7,8,9]),{width:150,height:10,numeric:true,xLabel:'Pizzas',yLabel:'Price ($)',note:'Shortage of 109 at $4; surplus of 57 at $8.'}));
set('C04-T02',()=>schedule(pairs([100,80,60,40,20],[2,4,6,8,10]),pairs([20,40,60,80,100],[2,4,6,8,10]),{width:120,height:12,numeric:true,yLabel:'Price (GEL)',note:'At GEL 4, shortage = 80 − 40 = 40.'}));
set('C04-CS02',()=>numeric('Chicken supply schedule',[L('S',pairs([0,10,20,30,40,50,60,70],[5,10,15,20,25,30,35,40]))],[P('50 chickens at CNY 30',50,30)],{width:80,height:50,xLabel:'Chickens per week',yLabel:'Price (CNY)'}));
set('C04-CS03',()=>numeric('Bench supply schedule',[L('S',pairs([0,200,400,600,800,1000,1200,1400],[20,40,60,80,100,120,140,160]))],[P('900 at £110',900,110),P('1,300 at £150',1300,150)],{width:1600,height:200,xLabel:'Benches per year',yLabel:'Price (£)'}));
set('C04-P03 P03-P5 P09-T4 E1-T05 MA-A-05 MB-A-04',()=>shift(12,0));
set('C04-P04 P03-T3 MA-A-04 MB-A-05',()=>shift(0,14));
set('C04-T03',()=>shift(0,-7));set('C04-P07 C04-T04 E1-P06',()=>shift(12,-7));set('C04-P08',()=>shift(12,14));
set('C04-CS04',id=>id==='G04D'?{...shift(12,-7),title:'Coffee: demand rises and supply falls'}:{...shift(-7,14),title:'Wheat: demand falls and supply rises'});
set('C05-CS03',()=>revenue(true));set('C05-P09',()=>revenue());
set('C05-P07 C05-T05',()=>chart('Extreme elasticity',[L('PED = 0',[[28,12],[28,78]]),L('PED = ∞',[[14,38],[75,38]])],[],[],{note:'Vertical demand is perfectly inelastic. Horizontal demand is perfectly elastic.'}));
set('C05-T05',()=>chart('Perfectly inelastic demand and perfectly elastic supply',[L('D: PED = 0',[[32,12],[32,76]]),L('S: PES = ∞',[[14,38],[76,38]])]));
const rental=(d,s,p,qs,qd)=>schedule(pairs(d,[400,500,600,700,800,900].slice(0,d.length)),pairs(s,[400,500,600,700,800,900].slice(0,s.length)),{width:1100,height:1000,xLabel:'Apartments',yLabel:'Monthly rent ($)',numeric:true,note:'Shortage = '+(qd-qs)+' apartments.'},['Rent ceiling',p,'Shortage'],qs,qd);
set('C06-CS01',()=>rental([1000,900,800,700,600,500],[200,400,600,700,800,900],600,600,800));
set('C06-T02',()=>rental([900,800,700,600,500],[300,400,500,600,700],500,400,800));
set('C06-CS02',()=>schedule(pairs([1000,800,600,400,200],[200,300,400,500,600]),pairs([200,400,600,800,1000],[200,300,400,500,600]),{width:1200,height:700,xLabel:'Tonnes per month',yLabel:'Price ($/tonne)',numeric:true,note:'Surplus = 400 tonnes per month.'},['Price floor',500,'Surplus'],800,400));
set('C06-P03',()=>schedule([[42,12],[120,5],[145,2]],[[45,1],[80,5],[142,12]],{width:150,height:15,numeric:true,yLabel:'Price (GEL)',note:'At GEL 5: 120 − 80 = 40 units short. Slopes away from those points are illustrative.'},['Price ceiling',5,'Shortage'],80,120));
set('C06-P04',()=>schedule([[39,18],[55,12],[63,9],[82,2]],[[28,1],[63,9],[90,12],[98,16]],{width:115,height:18,numeric:true,yLabel:'Price (GEL)',note:'Surplus = 90 − 55 = 35 units. Other points are illustrative.'},['Price floor',12,'Surplus'],90,55));
set('C06-CS03 C06-P05 C06-T03 P05-P6',()=>control(true,false,{xLabel:'Quantity of labour',yLabel:'Wage'}));
set('P05-T2',()=>control(true,false,{xLabel:'Quantity of milk'}));
set('E2-CS02 E2-T05 MA-B-04 MB-B-04',id=>{const long=id==='CUSTOM-LONG-RUN';const ds=long?[[8,1350],[92,650]]:[[12,1700],[88,300]],ss=long?[[8,650],[92,1350]]:[[12,300],[88,1700]];const x=(ps)=>ps[0][0]+(800-ps[0][1])*(ps[1][0]-ps[0][0])/(ps[1][1]-ps[0][1]);return schedule(ds,ss,{width:100,height:1900,numeric:false,yLabel:'Rent (GEL)',xLabel:'Rental units',note:(long?'Long run: flatter curves and a larger shortage.':'Short run: steeper curves and a smaller shortage.')+(id?' Example: cap GEL 800; equilibrium GEL 1,000.':'')},[long?'Rent cap · long run':'Rent cap · short run',800,'Shortage'],x(ss),x(ds),[50,1000])});
set('E2-CS01 MA-B-07',(_id,q)=>{const tablet=q.id==='MA-B-07',pe=tablet?600:750,pc=tablet?520:650;return schedule([[12,pe+250],[48,pe],[78,pe-250]],[[12,pe-250],[48,pe],[78,pe+250]],{width:100,height:pe+300,yLabel:'Price (GEL)',note:'Equilibrium GEL '+pe+'; binding cap GEL '+pc+'. Quantities are illustrative.'},['Price cap',pc,'Shortage'],48-(pe-pc)*36/250,48+(pe-pc)*30/250)});
set('C07-P06 C07-T04',()=>surplus());set('MB-B-07',()=>surplus(true));
const trade=(imp,exact=false)=>{const pe=imp?8:6,pw=imp?5:9,qs=imp?30:120,qd=imp?90:50,qe=(qs+qd)/2;if(!exact)return chart(imp?'Imports':'Exports',[L('D',D),L('S',S),price('World price',imp?34:63)], [P('E',...eq(D,S)),P('Qₛ',8+(imp?34-10:63-10)*79/72,imp?34:63),P('Qd',8+(86-(imp?34:63))*79/74,imp?34:63)],[],{note:imp?'Import volume = Qd − Qₛ.':'Export volume = Qₛ − Qd.'});
 return schedule([[10,imp?13:12],[qe,pe],[qd,pw],[135,imp?2:3]].sort((a,b)=>a[0]-b[0]),[[10,imp?3:1],[qe,pe],[qs,pw],[135,imp?13:11]].sort((a,b)=>a[0]-b[0]),{width:150,height:15,numeric:true,yLabel:'Price (GEL)',note:(imp?'Imports = ':'Exports = ')+Math.abs(qs-qd)+' units. Unspecified points are illustrative.'},['World price',pw,imp?'Imports':'Exports'],qs,qd,[qe,pe]);};
set('C09-CS01',()=>trade(true,true));set('C09-CS02',()=>trade(false,true));set('C09-P05 C09-T02',()=>trade(true));set('C09-P06',()=>trade(false));
set('E3-CS01 E3-T04 MB-C-02',()=>ext('pc'));set('E3-CS02 E3-T02 MA-C-02',()=>ext('np'));set('E3-P03',()=>ext('pp'));set('E3-P04',()=>ext('nc'));set('C10-P10',()=>ext('pc',true));set('C10-CS03',()=>({...ext('np'),title:'Negative consumption: class’s cost-side convention',note:'The class model places the external harm on the cost side. Qm exceeds Qs.'}));
set('SL13-C',()=>({...twoCosts('Total revenue, total cost and maximum profit',['TR',[[0,0],[1,42],[2,78],[3,108],[4,120],[5,125]]],['TC',[[0,30],[1,42],[2,56],[3,75],[4,100],[5,135]]],'Maximum profit at Q = 3: GEL 108 − GEL 75 = GEL 33.',6,150),areas:[['Largest gap',[[2.95,75],[3.05,75],[3.05,108],[2.95,108]]]]}));
set('SL13-P',()=>twoCosts('Rent increases: parallel shift in total cost',['Original TC',[[0,20],[2,40],[4,64],[6,98]]],['New TC',[[0,30],[2,50],[4,74],[6,108]]],'The GEL 10 vertical gap leaves marginal cost unchanged.'));
set('SL13-T',()=>twoCosts('Total cost and variable cost',['TC',[[0,24],[2,44],[4,72],[6,112]]],['VC',[[0,0],[2,20],[4,48],[6,88]]],'The vertical gap is fixed cost: GEL 24.'));
set('C13-P06 C13-T05',()=>chart('MC crosses both average-cost minima',atcAvc(),[P('Min AVC',40,12),P('Min ATC',52,22)],[],{yLabel:'Cost per unit'}));
set('C13-P07',()=>chart('Higher rent raises ATC, not MC or AVC',[...atcAvc(),L('New ATC',atcAvc()[1].ps.map(([x,y])=>[x,y+140/x]),true)],[],[],{yLabel:'Cost per unit',note:'FC, TC, AFC and ATC rise. Variable costs and MC do not change.'}));
set('SL14-C',()=>firm());set('SL14-P',()=>numeric('Price below the shutdown threshold',[...atcAvc(9,5).map(l=>({...l,ps:l.ps.map(([x,y])=>[x,y>9?9+(y-9)*.28:y])})),price('P = GEL 4',4,85)],[P('Min AVC = 5',40,5),P('Min ATC = 9',52,9)],{width:100,height:28,yLabel:'Price / cost per unit (GEL)',note:'P = GEL 4 is below minimum AVC: shut down in the short run.'}));
set('SL14-T',()=>firm(30,14,7,11));set('C14-P06 C14-T05 MA-D-04',()=>firm(40,9,5,7));set('MB-D-04',()=>firm(40,9,5,9,null,true));set('SL204-P',()=>firm(50,10,7,13,5));
set('SL15-C',()=>numeric('Broadband: falling average total cost',[L('ATC',[[100,48],[500,27],[1000,19]])],[P('100, 48',100,48),P('500, 27',500,27),P('1,000, 19',1000,19)],{width:1200,height:60,xLabel:'Customers',yLabel:'Average cost (GEL/customer)'}));
set('SL15-T',()=>chart('Natural monopoly: falling ATC',[L('ATC',[[8,78],[22,45],[42,30],[63,23],[86,19]])],[],[],{xLabel:'Customers served',yLabel:'Average cost',note:'A single network can spread high fixed costs over more customers.'}));
set('C15-P04 E4-T04 MA-D-05',()=>monopoly(80,24,null,null));set('C15-P07 C15-T05 E4-P07 MB-D-06',()=>monopoly(80,24));set('C15-T04',()=>monopoly(80,24,38,'profit'));
set('SL15-P',()=>monopoly(60,20,30,'dwl',true));set('SL204-C',()=>monopoly(48,12,20,'dwl',true));set('SL204-T',()=>monopoly(40,8,null,null,true));
set('C03-T03',()=>ppfBoth([24,12],[12,12],'Apples','Pears',30,15));
const goods={
 'C11-CS01':[['Yes','Yes','Private good'],['No','Yes','Common resource'],['Yes','No','Club good'],['Yes','Yes','Private good'],['No','No','Public good'],['Yes','No if uncrowded','Club good if uncrowded']],
 'C11-CS03':[['No','No','Public good'],['No','Yes','Common resource']],
 'C11-P02':[['No','No','Public good'],['Yes','Yes','Private good'],['No','Yes','Common resource'],['Yes','No','Club good']],
 'C11-T01':[['Yes','Yes','Private good'],['No','No','Public good'],['No','Yes','Common resource'],['Yes','No','Club good']],
 'C11-T05':[['Yes','Yes','Private good'],['No','No','Public good'],['No','Yes','Common resource'],['Yes','No','Club good']]
};
const special=new Set(['G02C','G11M']);
export const diagramIds=q=>(q.graphTemplates||graphIDs(q.prompt));
export function modelSpec(q,id){
 if(Object.hasOwn(charts,q.id))return charts[q.id](id,q);
 if(/^G10(?:NP|NC|PP|PC)$/.test(id))return ext(id.slice(3).toLowerCase());
 return null;
}
const colors=['#2674b7','#a63867','#2c816a','#7f51ad','#9d6200'];
function renderSVG(g){
 const W=520,H=320,A=78,B=248,C=454,DY=43;
 const X=x=>A+x/g.width*(C-A),Y=y=>B-y/g.height*(B-DY);
 const pos=([x,y])=>X(x).toFixed(2)+','+Y(y).toFixed(2);
 const round=n=>+n.toFixed(1);
 const tickMax=(n,i)=>round(n*i/5);
 const grid=g.numeric?Array.from({length:6},(_,i)=>{const x=X(tickMax(g.width,i)),y=Y(tickMax(g.height,i));return `<path d="M${x} ${DY}V${B}M${A} ${y}H${C}" stroke="var(--line)"/><text x="${x}" y="${B+18}" text-anchor="middle">${tickMax(g.width,i)}</text><text x="${A-7}" y="${y+4}" text-anchor="end">${tickMax(g.height,i)}</text>`}).join(''):'';
 const labels=g.lines.map((l,i)=>l.label?`<span style="--series:${colors[i%5]}"><b>${l.dash?'┄':'━'}</b> ${e(l.label)}</span>`:'').join('');
 const pointlabels=g.points.filter(p=>p.label).map((p,i)=>`<span><b>${i+1}.</b> ${e(p.label)}</span>`).join(''),pIndex=new Map(g.points.filter(p=>p.label).map((p,i)=>[p,i+1]));
 const svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(g.title+(g.note?'. '+g.note:''))}">${grid}<path d="M${A} 31V${B}H${C+9}" fill="none" stroke="currentColor"/><text x="${A}" y="22">${e(g.yLabel)}</text><text x="${C}" y="${B+43}" text-anchor="end">${e(g.xLabel)}</text>${g.areas.map(([n,ps],i)=>`<polygon points="${ps.map(pos).join(' ')}" fill="${colors[(i+2)%5]}" fill-opacity=".24" stroke="${colors[(i+2)%5]}"/>`).join('')}${g.lines.map((l,i)=>`<polyline points="${l.ps.map(pos).join(' ')}" fill="none" stroke="${colors[i%5]}" stroke-width="2.8" ${l.dash?'stroke-dasharray="6 5"':''} />`).join('')}${g.points.map(p=>{const x=X(p.x),y=Y(p.y);return `${p.guide?`<path d="M${A} ${y}H${x}V${B}" fill="none" stroke="var(--muted)" stroke-dasharray="4 4"/>`:''}<circle cx="${x}" cy="${y}" r="3.4" fill="currentColor"/>${p.label?`<text x="${x+7}" y="${y-8}">${pIndex.get(p)}</text>`:''}`}).join('')}</svg>`;
 const areaLabels=g.areas.map(([n],i)=>`<span style="--series:${colors[(i+2)%5]}"><b>▧</b> ${e(n)}</span>`).join('');
 return `<figure class="worked-diagram">${svg}<figcaption><strong>${e(g.title)}</strong><div class="diagram-legend">${labels}${areaLabels}${pointlabels}</div>${g.note?`<p>${e(g.note)}</p>`:''}</figcaption></figure>`;
}
function circular(q){
 const personal=q.id==='C02-CS03';
 const firm=personal?'Bakery':'Firms',hh=personal?'Ana':'Households';
 return `<figure class="worked-diagram"><svg viewBox="0 0 520 280" role="img" aria-label="Circular flow: goods and wages go to households; expenditure and labour go to firms"><g fill="none" stroke="currentColor"><rect x="15" y="110" width="120" height="42" rx="8"/><rect x="385" y="110" width="120" height="42" rx="8"/></g><g text-anchor="middle"><text x="75" y="135">${hh}</text><text x="445" y="135">${firm}</text><text x="260" y="31">Product market</text><text x="260" y="62">← ${personal?'Bread':'Goods and services'}</text><text x="260" y="89">${personal?'GEL 5':'Consumer spending'} →</text><text x="260" y="188">Factor market</text><text x="260" y="220">← ${personal?'GEL 100 wages':'Factor income'}</text><text x="260" y="248">${personal?'Labour':'Factors of production'} →</text></g><path d="M125 112 Q170 72 384 109 M125 152 Q170 203 384 153" fill="none" stroke="var(--muted)" stroke-dasharray="4 4"/></svg><figcaption>Real resources and money flow in opposite directions in each market.</figcaption></figure>`;
}
export function workedDiagrams(q){
 return diagramIds(q).filter((id,i,all)=>!(q.id!=='C04-CS04'&&id==='G04B'&&all.includes('G04D'))).map(id=>{
  const g=modelSpec(q,id);if(g)return renderSVG(g);
  if(id==='G02C')return circular(q);
  if(id==='G11M'&&goods[q.id])return `<div class="table-wrap"><table><thead><tr><th>Good</th><th>Excludable?</th><th>Rival?</th><th>Classification</th></tr></thead><tbody>${goodsForQuestion(q.id).map((name,i)=>`<tr><th>${e(name)}</th>${goods[q.id][i].map(v=>`<td>${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return '';
 }).join('');
}
export function hasDiagramWork(q,drafts){
 return diagramIds(q).some(id=>{
  const key=q.id+'-'+id,d=drafts[key],free=drafts[key+':freehand'];
  return Boolean(d?.lines?.length||d?.points?.length||d?.areas?.length||d?.matrix?.some(r=>r.ex||r.rival||r.type)||free?.strokes?.some(s=>s.pts?.length));
 });
}
