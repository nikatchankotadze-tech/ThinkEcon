export const shopItems=[{id:'scarf',name:'Warm scarf',slot:'outfit',price:30,icon:'🧣'},{id:'shirt',name:'Study T-shirt',slot:'outfit',price:60,icon:'👕'},{id:'coat',name:'Explorer coat',slot:'outfit',price:100,icon:'🧥'},{id:'glasses',name:'Round glasses',slot:'accessory',price:25,icon:'👓'},{id:'cap',name:'Graduation cap',slot:'hat',price:80,icon:'🎓'},{id:'crown',name:'Curiosity crown',slot:'hat',price:150,icon:'👑'}];
export const newWallet=()=>({events:[],owned:[],equipped:{},joined:false,active:null});
export function weekStart(now=Date.now()){const d=new Date(now);d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.getTime()}
export const balance=w=>w.events.reduce((n,e)=>n+e.amount,0);
export const weekly=(w,now=Date.now())=>w.events.filter(e=>e.amount>0&&e.at>=weekStart(now)&&e.at<weekStart(now)+604800000).reduce((n,e)=>n+e.amount,0);
export function award(w,key,amount,now=Date.now()){if(w.events.some(e=>e.key===key))return 0;w.events.push({key,amount,at:now});return amount}
export function purchase(w,id,now=Date.now()){const i=shopItems.find(i=>i.id===id);if(!i)throw Error('Unknown item.');if(!w.owned.includes(id)){if(balance(w)<i.price)throw Error('Keep studying to earn enough coins.');w.events.push({key:'buy:'+id,amount:-i.price,at:now});w.owned.push(id)}w.equipped[i.slot]=id;return i}
export function equip(w,id){const i=shopItems.find(i=>i.id===id);if(!i||!w.owned.includes(id))throw Error('Purchase this item first.');w.equipped[i.slot]=w.equipped[i.slot]===id?null:id}
export const reviewReward={read:10,cards:10,case:15,practice:10,watch:10};

export const COURSE_REWARD=100;
export function courseRewardProgress(s,c,getChapter,topicPassed){
 // Three IBF chapters are supplementary, as is the Exam Prep bonus unit.
 const required=c.topics.filter(t=>!((c.id==='ibf'&&[103,108,109].includes(t))||(c.id==='ibf-exam'&&t===305)));
 const completed=required.filter(t=>{
  if(topicPassed(s,c.id,t))return true;
  const ch=getChapter(t);
  const d=s.graphWork?.[c.id+':'+t];
  return Boolean(ch?.test?.length&&d?.testSubmitted&&ch.test.every(q=>typeof d.answers?.[q.id]==='string'&&d.answers[q.id].trim()));
 }).length;
 return {completed,total:required.length};
}
