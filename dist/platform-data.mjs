import {courseChapters} from './course-data.mjs';
export const modes=['Reading','Flashcards','Case Studies','Quizzes','Tests'];
export const levels=['Manageable','Average','Challenging','Herculean'];
export const topics=[
{title:'Ten Principles of Economics',short:'Economic thinking',minutes:35,loop:['Reading','Flashcards','Case Studies','Quizzes','Tests'],hint:'Start by identifying the choice, then name the next-best alternative given up. Compare extra benefits with extra costs.'},
{title:'Supply and Demand',short:'Supply & demand',minutes:50,loop:['Reading','Graphing','Case Studies','Quizzes','Tests'],hint:'Separate a movement along a curve from a shift of the entire curve. A change in the good’s own price produces a movement along its curve.'},
{title:'Elasticity (PED, YED, XED)',short:'Elasticity',minutes:60,loop:['Reading','Formula practice','Case Studies','Graphing','Tests'],hint:'Use percentage change = (new − original) ÷ original × 100. PED divides % change in quantity demanded by % change in price. YED uses income; XED uses the price of another good.'},
{title:'Government Intervention (Taxes, Subsidies, Price Controls)',short:'Government intervention',minutes:50,loop:['Reading','Graphing','Case Studies','Quizzes','Tests'],hint:'Compare the policy with the original equilibrium. A price ceiling binds below equilibrium; a price floor binds above it.'},
{title:'Market Failure & Externalities',short:'Market failure',minutes:45,loop:['Reading','Case Studies','Graphing','Quizzes','Tests'],hint:'Ask who experiences the costs or benefits. An externality affects someone outside the transaction and may not be reflected in the market price.'},
{title:'Market Structures & Competition',short:'Market structures',minutes:50,loop:['Reading','Flashcards','Case Studies','Quizzes','Tests'],hint:'Compare the number of firms, barriers to entry, product differentiation and control over price.'},
{title:'Macroeconomic Objectives (Inflation, Unemployment, Growth)',short:'Macroeconomic objectives',minutes:50,loop:['Reading','Flashcards','Case Studies','Quizzes','Tests'],hint:'Distinguish changes in the price level from changes in real output. A rise in one product’s price alone is not economy-wide inflation.'},
{title:'Monetary and Fiscal Policy',short:'Economic policy',minutes:50,loop:['Reading','Case Studies','Graphing','Quizzes','Tests'],hint:'Monetary policy concerns money and interest-rate conditions; fiscal policy concerns government spending and taxation. Explain the chain from the policy to spending and output.'},
{title:'International Trade & Exchange Rates',short:'International trade',minutes:55,loop:['Reading','Case Studies','Formula practice','Quizzes','Tests'],hint:'Comparative advantage means a lower opportunity cost. For exchange-rate questions, first state which currency strengthens and how the rate is quoted.'},
{title:'Economic Inequality & Poverty',short:'Inequality & poverty',minutes:40,loop:['Reading','Case Studies','Flashcards','Quizzes','Tests'],hint:'Poverty concerns insufficient resources; inequality concerns how unevenly resources are distributed. A policy can affect them differently.'}
].map((t,i)=>({...t,id:i+1}));
export const courses=[
{id:'ibf',title:'IBF Economics',tag:'THE FOUNDATION',symbol:'Ec.',topics:[1,2,3,4,5,6,7,8,9,10],overview:'Your foundation in the choices, markets and policies that shape everyday life.',outcome:'Build economic reasoning, interpret graphs and apply key concepts.',techniques:'Reading · Flashcards · Case studies · Graph practice',recommended:true},
{id:'finance',title:'Finance and Economics',tag:'MONEY & MARKETS',symbol:'Fn.',topics:[1,2,3,7,8,9,10],overview:'Explore how economic ideas connect to money, markets and financial decisions.',outcome:'Connect incentives, market changes and policy to financial choices.',techniques:'Calculation practice · Case studies · Tests'},
{id:'history',title:'Economics & Economic History',tag:'IDEAS THROUGH TIME',symbol:'Hi.',topics:[1,7,8,9,10],overview:'A pathway for examining economic change through a historical lens.',outcome:'Compare economic outcomes, policy choices and historical contexts.',techniques:'Reading · Case studies · Written explanations'},
{id:'geography',title:'Geography with Economics',tag:'PEOPLE & PLACES',symbol:'Ge.',topics:[2,4,5,7,9,10],overview:'Connect resources, places and development with economic decisions.',outcome:'Explore how location, trade and externalities affect communities.',techniques:'Case studies · Graphing · Applied questions'},
{id:'dp1',title:'Economics Preparation DP1',tag:'YOUR NEXT STEP',symbol:'DP1',topics:[1,2,3,4,5,6,7,8,9,10],overview:'Revisit the foundations and practise the skills for the next stage.',outcome:'Strengthen terminology, calculations and structured explanations.',techniques:'Flashcards · Quizzes · Exam practice',recommended:true},
{id:'behavior',title:'Behavioral Economics & Decision-Making',tag:'NEW PATHWAY',symbol:'Be.',topics:[1,2,3,5,10],overview:'Explore choices, incentives and the human side of economic decisions.',outcome:'Question assumptions and apply economic thinking to decisions.',techniques:'Scenarios · Case studies · Reflective notes',isNew:true},
{id:'global',title:'Global Trade & Sustainable Development',tag:'NEW PATHWAY',symbol:'Gl.',topics:[2,4,5,7,9,10],overview:'Explore the connections between trade, resources and development.',outcome:'Evaluate trade-offs between growth, inclusion and sustainability.',techniques:'Case studies · Graphing · Written evaluation',isNew:true}
];
export const concepts=[
['Opportunity cost','The value of the next-best alternative forgone.'],['Market equilibrium','The price and quantity at which quantity demanded equals quantity supplied.'],['PED','Percentage change in quantity demanded divided by percentage change in price.'],['Binding price ceiling','A maximum price below the market equilibrium price.'],['External cost','A cost imposed on a third party outside a transaction.'],['Barrier to entry','An obstacle that makes it harder for new firms to enter a market.'],['Inflation','A sustained increase in the general price level.'],['Fiscal policy','Government decisions about spending and taxation.'],['Comparative advantage','The ability to produce something at a lower opportunity cost.'],['Income inequality','Uneven distribution of income across people or households.']
];
export const sampleChoices=[
['Which is an opportunity cost of studying instead of a paid shift?',['The earnings forgone','Every wage in the economy','Only the cost of the textbook'],0],
['If demand rises while supply is unchanged, equilibrium price usually…',['Falls','Rises','Always stays constant'],1],
['A PED magnitude greater than 1 means demand is…',['Elastic','Inelastic','Perfectly inelastic'],0],
['A binding price ceiling is set…',['Above equilibrium','Below equilibrium','Only at equilibrium'],1],
['Factory pollution harming neighbours is an example of…',['An external cost','A private benefit only','Perfect competition'],0],
['High barriers to entry can help an existing firm…',['Face no costs','Maintain market power','Guarantee unlimited profit'],1],
['Inflation measures a sustained rise in…',['One product’s price only','The general price level','Real output only'],1],
['Which is an example of fiscal policy?',['Changing government spending','A household saving money','A shop changing its opening hours'],0],
['Comparative advantage is based on…',['Lower opportunity cost','Larger population','Higher price'],0],
['Poverty and inequality are…',['Always identical','Different concepts','Both measured only by total GDP'],1]
];
export const advancedPrompts=[
['A student’s best alternative to a club meeting is a shift paying 40 GEL. What is the opportunity cost of the meeting time?','40 GEL in forgone earnings'],
['Demand increases and supply decreases. Which equilibrium change is unambiguous?','Price rises; the quantity change is ambiguous'],
['Income rises 10% and quantity demanded rises 15%. What does YED indicate?','YED is 1.5: a normal, income-elastic good'],
['A price ceiling remains above the free-market equilibrium. What is its direct effect?','It is non-binding at that equilibrium'],
['A factory ignores harm to nearby residents. Why might output be excessive?','Its private cost is below the social cost'],
['A market has many differentiated sellers and low entry barriers. What is the likely structure?','Monopolistic competition'],
['Nominal output rises while all prices rise at the same rate. What can be inferred about real output?','It has not increased'],
['Interest rates fall, but businesses remain very pessimistic. What is a reasonable conclusion?','Investment may respond weakly'],
['A country can produce everything with fewer resources than another. Can trade still help both?','Yes, if their opportunity costs differ'],
['Real income rises for everyone, but high incomes rise much faster. What can happen?','Poverty may fall while inequality rises']
];

const businessTopics=[
['Business Organisation & Stakeholders','Business foundations','Identify who owns a business, what it aims to achieve and which stakeholders its decisions affect.','Stakeholder','A person or group affected by a business’s activities.',['Which is an internal stakeholder?',['An employee','A competing firm','A government department'],0],['A business increases pay but raises prices. Which stakeholder trade-off arises?','Employees gain income while customers face higher prices']],
['Entrepreneurship & Business Growth','Entrepreneurship','Compare starting independently with buying a franchise. Consider control, costs, risk and growth.','Franchise','An agreement allowing a franchisee to use a franchisor’s brand and business model.',['A typical benefit of a franchise is…',['An established brand','No ongoing costs','Guaranteed profit'],0],['A founder wants complete control over the brand. Which route fits best?','Starting an independent business']],
['Marketing & Market Research','Marketing','Identify the target market and distinguish primary research from existing secondary sources.','Primary research','Data collected first-hand for a specific purpose.',['Which is primary market research?',['Interviewing potential customers','Reading a published report','Using a newspaper article'],0],['A survey includes only existing loyal customers. What is a likely limitation?','It may not represent potential customers']],
['Costs, Revenue & Break-even','Business finance','Separate fixed and variable costs. At break-even, total revenue equals total cost.','Break-even','The output at which total revenue equals total cost.',['Which cost normally stays unchanged when short-run output changes?',['Rent','Raw materials per unit','Sales commission per unit'],0],['A firm has fixed costs of 200, price 10 and variable cost 5 per unit. What is break-even output?','40 units']],
['People, Leadership & Motivation','People at work','Compare financial and non-financial motivation and explain how leadership affects employees.','Non-financial motivation','Encouragement through factors other than money, such as recognition or responsibility.',['Which is a non-financial motivator?',['Recognition for good work','A cash bonus','Higher wages'],0],['Employees have expertise but little autonomy. What change may support motivation?','Give them more responsibility and involvement']],
['Operations & Sustainable Business','Operations','Consider quality, productivity and environmental impacts together when evaluating operations.','Productivity','Output per unit of input.',['Productivity rises when…',['More output is made with the same inputs','Inputs rise but output stays unchanged','Output always falls'],0],['A business reduces packaging waste without lowering quality. What may improve?','Resource efficiency and environmental performance']]
];
businessTopics.forEach(([title,short,hint,term,definition,choice,advanced],i)=>{topics.push({id:11+i,title,short,hint,minutes:45,loop:['Reading','Flashcards','Case Studies','Quizzes','Tests']});concepts.push([term,definition]);sampleChoices.push(choice);advancedPrompts.push(advanced)});
courses.push(
{id:'business',title:'Business Management Foundations',tag:'BUSINESS · MYP4 & IBF',symbol:'Bm.',topics:[11,12,13,14,15,16],overview:'Explore how businesses start, operate and make decisions.',outcome:'Understand stakeholders, marketing, finance, people and sustainable operations.',techniques:'Reading · Case studies · Calculation practice · Tests',isNew:true},
{id:'enterprise',title:'Entrepreneurship & Enterprise',tag:'IDEAS INTO BUSINESS',symbol:'En.',topics:[11,12,13,14,16],overview:'Follow a business idea from spotting an opportunity to planning growth.',outcome:'Compare ownership choices, research customers and evaluate viability.',techniques:'Scenarios · Case studies · Graph questions · Tests',isNew:true},
{id:'business-economics',title:'Business & Economics',tag:'CONNECTING THE SUBJECTS',symbol:'B+E',topics:[2,3,6,11,13,14,16],overview:'Connect market changes to the decisions firms make.',outcome:'Apply demand, costs, competition and pricing to business situations.',techniques:'Graph questions · Calculations · Case studies · Tests',isNew:true}
);

// Semester routes retain existing IDs so saved progress and notes survive.
const ibfSemester=courses.find(c=>c.id==='ibf');
ibfSemester.title='IBF Economics Semester 1';
ibfSemester.topics=[1,2,3,4,5,6,7,8,9,10,17,18,19];
ibfSemester.overview='13 chapter places for your first semester. Existing lessons are samples; the final chapter titles and materials will be supplied later.';
for(let n=11;n<=13;n++) topics.push({id:n+6,title:'Chapter '+n+' · Materials coming soon',short:'Chapter '+n,minutes:0,loop:['Reading','Flashcards','Case Studies','Quizzes','Tests'],hint:'Your teacher-approved materials will be added here.',placeholder:true});
const dpSemester=courses.find(c=>c.id==='dp1');
dpSemester.title='DP1 Economics Semester 1';
const semesterIds=['ibf','ibf-s2','dp1','dp1-s2','dp2-s1','dp2-s2'];
for(const [id,title] of [['ibf-s2','IBF Economics Semester 2'],['dp1-s2','DP1 Economics Semester 2'],['dp2-s1','DP2 Economics Semester 1'],['dp2-s2','DP2 Economics Semester 2']]) courses.push({...dpSemester,id,title,recommended:false});
for(const id of semesterIds){const c=courses.find(c=>c.id===id);c.semester=true;if(id!=='ibf'){c.overview='Semester course preview. These sample topics show the learning experience; final chapter count and curriculum are awaiting your materials.';c.tag='SEMESTER PREVIEW';}}
courses.sort((a,b)=>(semesterIds.indexOf(a.id)<0?99:semesterIds.indexOf(a.id))-(semesterIds.indexOf(b.id)<0?99:semesterIds.indexOf(b.id)));

topics.push({id:20,title:'Externalities',short:'Externalities',minutes:180,loop:['Reading','Flashcards','Case Studies','Practice','Watching','Quiz','Test'],hint:'Compare marginal social costs and benefits with the private curves.'});
courses.find(c=>c.id==='ibf').topics[9]=20;

topics.push({id:21,title:'Public Goods and Common Resources',short:'Public goods & common resources',minutes:120,loop:['Reading','Flashcards','Case Studies','Practice','Quiz','Test'],hint:'Classify using excludability and rivalry, not whether a price is charged.'});
courses.find(c=>c.id==='ibf').topics[10]=21;

for(const c of courses)c.ready=c.id==='ibf';
for(const c of courseChapters)topics.push({id:100+c.id,title:c.title,short:c.title,minutes:90,loop:['Reading','Flashcards','Case Studies','Practice','Watching','Quiz','Test'],hint:'Identify the concept, apply it to the evidence, and explain the consequence.',chapter:c.id});

ibfSemester.topics=courseChapters.filter(c=>!c.course||c.course==='ibf').map(c=>100+c.id);
ibfSemester.overview='Study Chapters 1–11 and 13–15 with reading, flashcards, cases, practice, quizzes and final tests. Chapter 12 is excluded.';
ibfSemester.tag='14 CHAPTERS AVAILABLE';
courses.splice(1,0,{id:'ibf-exam',title:'IBF Semester 1 Exam Preparation',tag:'IBF REVISION · TWO MOCK EXAMS',symbol:'Ex.',topics:courseChapters.filter(c=>c.course==='ibf-exam').map(c=>100+c.id),overview:'Four revision blocks, supplementary review, four checkpoints and two 100-mark mock exams. Revisit the topics in order or jump straight to a mock.',outcome:'Revise markets, policy, externalities and firms. Practise calculations, labelled diagrams and cause → effect → impact explanations.',techniques:'Reading · Flashcards · Cases · Practice · Quizzes · Checkpoints · Mock exams',ready:true,recommended:true,isNew:true});
for(const c of courseChapters){const t=topics.find(t=>t.id===100+c.id);t.course=c.course||'ibf';t.unscored=c.id===205;t.loop=[['reading','Reading'],['cards','Flashcards'],['cases','Case studies'],['practice','Practice'],['videos','Watching'],['quiz','Quiz'],['test',c.course==='grade9'?'Module test':c.id>=206?'Mock exam':c.id>=201?'Checkpoint':'Chapter test']].filter(([k])=>c[k].length).map(([,v])=>v);}


courses.push({id:'grade9',title:'Grade 9 · Preparation for IBF Economics Semester 1',tag:'BEGINNER · GRADE 9',symbol:'G9',topics:courseChapters.filter(c=>c.course==='grade9').map(c=>100+c.id),overview:'Eight beginner-friendly modules and a final readiness assessment. Build confidence before starting IBF Economics.',outcome:'Learn economic vocabulary, calculations, diagrams and cause-and-effect explanations.',techniques:'Reading · Flashcards · Cases · Practice · Read-aloud lessons · Quizzes · Tests',ready:true,isNew:true});
for(const t of topics.filter(t=>t.course==='grade9'))t.minutes=t.id===409?40:60;
