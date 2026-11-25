export const ACTIVITY_IDS=['read','cards','case','quiz','test'];
export const STORAGE_KEY='thinkecon.chapter1.v1';
export const emptyState=()=>({version:1,started:false,lastActivity:'read',done:[],milliseconds:0,paused:false,cardsReviewed:[],cardIndex:0,caseAnswers:['','',''],caseReviewed:false,quizAnswers:[null,null,null,null,null,null],quizChecked:[],quizIndex:0,quizFinished:false,quizBest:null,testAnswers:['','','','',''],testSubmitted:false,testMode:'online',testScores:[null,null,null,null,null]});
const uniqueIndices=(x,max)=>Array.isArray(x)?[...new Set(x.filter(v=>Number.isInteger(v)&&v>=0&&v<max))]:[];
const strings=(x,n)=>Array.from({length:n},(_,i)=>typeof x?.[i]==='string'?x[i].slice(0,12000):'');
export function normalizeState(value){
 const s=emptyState();if(!value||value.version!==1)return s;
 s.started=value.started===true;s.lastActivity=ACTIVITY_IDS.includes(value.lastActivity)?value.lastActivity:'read';
 s.done=Array.isArray(value.done)?[...new Set(value.done.filter(v=>ACTIVITY_IDS.includes(v)))]:[];
 s.milliseconds=Number.isFinite(value.milliseconds)?Math.max(0,value.milliseconds):0;s.paused=value.paused===true;
 s.cardsReviewed=uniqueIndices(value.cardsReviewed,10);s.cardIndex=Number.isInteger(value.cardIndex)?Math.max(0,Math.min(9,value.cardIndex)):0;
 s.caseAnswers=strings(value.caseAnswers,3);s.caseReviewed=value.caseReviewed===true;
 s.quizAnswers=Array.from({length:6},(_,i)=>typeof value.quizAnswers?.[i]==='string'?value.quizAnswers[i].slice(0,300):Number.isInteger(value.quizAnswers?.[i])&&value.quizAnswers[i]>=0&&value.quizAnswers[i]<4?value.quizAnswers[i]:null);
 s.quizChecked=uniqueIndices(value.quizChecked,6);s.quizIndex=Number.isInteger(value.quizIndex)?Math.max(0,Math.min(5,value.quizIndex)):0;s.quizFinished=value.quizFinished===true&&s.quizChecked.length===6;
 s.quizBest=Number.isInteger(value.quizBest)&&value.quizBest>=0&&value.quizBest<=6?value.quizBest:null;
 s.testAnswers=strings(value.testAnswers,5);s.testSubmitted=value.testSubmitted===true;s.testMode=value.testMode==='paper'?'paper':'online';
 s.testScores=Array.from({length:5},(_,i)=>Number.isInteger(value.testScores?.[i])&&value.testScores[i]>=0&&value.testScores[i]<=4?value.testScores[i]:null);
 return s;
}
export const normalizeText=t=>String(t??'').trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
export function grade(q,response){return q.type==='choice'?response===q.answer:q.accepted.some(a=>normalizeText(a)===normalizeText(response));}
export const quizScore=(questions,answers)=>questions.reduce((n,q,i)=>n+Number(grade(q,answers[i])),0);
export function progress(s){return Math.round(s.done.length/ACTIVITY_IDS.length*100);}
export function complete(s,id){if(ACTIVITY_IDS.includes(id)&&!s.done.includes(id))s.done.push(id);}
export function parseRoute(hash){
 const b=hash.replace(/^#\/?/,'').split('/');
 if(b[0]==='courses')return {page:'courses'};
 if(b[0]==='course'&&['ibf','full','principles'].includes(b[1]))return {page:'course',course:'ibf'};
 if(b[0]==='course'&&['markets','elasticity'].includes(b[1]))return {page:'topic',course:'ibf',topic:b[1]==='markets'?4:5};
 if(b[0]==='topic'&&b[1]==='ibf'&&/^([1-9]|[12][0-9]|3[0-6])$/.test(b[2]))return {page:'topic',course:'ibf',topic:Number(b[2])};
 if(b[0]==='learn'&&['ibf','full','principles'].includes(b[1])&&ACTIVITY_IDS.includes(b[2]))return {page:'learn',course:'ibf',activity:b[2]};
 return {page:'home',anchor:b[0]==='how'?'how':null};
}
export const requiresDemoSession=r=>['course','topic','learn'].includes(r.page);
export function elapsedDelta(last,now,running){return running?Math.min(Math.max(now-last,0),2000):0;}
export function formatTime(ms){const n=Math.floor(ms/1000);return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join(':');}
export function selfMark(scores){return scores.every(s=>Number.isInteger(s))?scores.reduce((a,b)=>a+b,0):null;}
