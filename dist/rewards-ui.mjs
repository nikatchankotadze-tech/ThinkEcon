import {newWallet,balance,award,purchase,equip,shopItems,COURSE_REWARD,courseRewardProgress} from './rewards-core.mjs';
import {companionModel} from './companion-model.mjs';
import {courses} from './platform-data.mjs';
import {courseChapters} from './course-data.mjs';
import {getCourse,getTopic,topicPassed,completion} from './platform-core.mjs';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(c,t)=>'#/learn/'+c+'/'+t+'/read';
const chapterForTopic=t=>courseChapters.find(c=>c.id===Number(t)-100);
export function rewardSystem(ctx){
 let angle=-13,tryOn=null;
 const wallet=()=>ctx.state().pet.wardrobeWallet??=newWallet();
 const badge=()=>`<a class="coin-pill" href="#/shop" aria-label="Coin balance and companion shop">◉ <span data-wallet-balance>${balance(wallet())}</span></a>`;
 const petVisual=(small=false)=>companionModel(ctx.state().pet,wallet().equipped,small,-13);
 const petDraft=pet=>companionModel(pet,wallet().equipped,false,-13);
 const shopVisual=()=>companionModel(ctx.state().pet,tryOn?{...wallet().equipped,[tryOn.slot]:tryOn.id}:wallet().equipped,false,angle);
 const thumb=(pet,item)=>'data:image/svg+xml,'+encodeURIComponent(companionModel(pet,{[item.slot]:item.id},true,-13).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 function refreshTryOn(){
  const stage=document.querySelector('#wardrobeModel'),note=document.querySelector('#wardrobeTryStatus'),reset=document.querySelector('[data-wardrobe-clear]');
  if(!stage||!note||!reset)return;
  const model=document.createElement('template');model.innerHTML=shopVisual();stage.replaceChildren(model.content);
  note.textContent=tryOn?'Trying on '+tryOn.name+'. No coins spent.':'Wearing your equipped items.';
  reset.hidden=!tryOn;
  document.querySelectorAll('[data-wardrobe-try]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wardrobeTry===tryOn?.id)));
 }

 function sync(){
  if(!ctx.signedIn?.())return 0;
  const s=ctx.state(),w=wallet();
  let earned=0;
  for(const c of courses.filter(c=>c.ready)){
   const p=courseRewardProgress(s,c,chapterForTopic,topicPassed);
   if(p.total>0&&p.completed===p.total)earned+=award(w,'course-complete:'+c.id,COURSE_REWARD);
  }
  if(earned){
   document.querySelectorAll('[data-wallet-balance]').forEach(e=>e.textContent=balance(w));
   queueMicrotask(()=>ctx.toast('+'+earned+' coins for completing your course work!'));
  }
  return earned;
 }
 function shop(){
  const s=ctx.state(),w=wallet(),coins=balance(w);
  return `<div class="breadcrumb">Your learning space / Companion shop</div><div class="split"><div><span class="badge">COMPANION SHOP</span><h1>Make it yours.</h1><p>Dress ${esc(s.pet.name)} with the coins you earn from your courses.</p></div><div class="wallet-display"><span>YOUR COINS</span><strong>◉ <span data-wallet-balance>${coins}</span></strong></div></div>
 <div class="two"><section class="panel pet-preview" id="wardrobePreview"><div id="wardrobeModel" class="companion-stage">${shopVisual()}</div><h2>${esc(s.pet.name)}</h2><p id="wardrobeTryStatus" class="small" role="status">${tryOn?'Trying on '+esc(tryOn.name)+'. No coins spent.':'Wearing your equipped items.'}</p><div class="actions"><button class="secondary" type="button" data-pet-turn="-30" aria-label="Turn companion left">← Rotate</button><button class="secondary" type="button" data-pet-turn="30" aria-label="Turn companion right">Rotate →</button><button class="secondary" type="button" data-wardrobe-clear ${tryOn?'':'hidden'}>Clear try-on</button></div><a href="#/companion">Change name, character or colour</a></section>
 <section class="panel"><h2>How to earn coins</h2><p>Earn ${COURSE_REWARD} coins once per course by submitting all required topic tests. Where a test is automatically scored, pass it. Bonus revision units don’t count. Coins are for cosmetics only; learning stays open.</p><ul>${courses.filter(c=>c.ready).map(c=>{const p=courseRewardProgress(s,c,chapterForTopic,topicPassed);return `<li><a href="#/course/${c.id}">${esc(c.title)}</a>: ${p.completed}/${p.total} required tests${w.events.some(e=>e.key==='course-complete:'+c.id)?' · Coins earned':''}</li>`}).join('')}</ul></section></div>
 <div class="section-head"><h2>Clothes & accessories</h2></div><div class="companion-shop-grid">${shopItems.map(item=>{const owned=w.owned.includes(item.id),on=w.equipped[item.slot]===item.id;return `<article class="companion-shop-card"><img class="wardrobe-thumbnail" src="${thumb(s.pet,item)}" alt="${esc(item.name)} on ${esc(s.pet.look)}"><h3>${esc(item.name)}</h3><small>${item.slot==='outfit'?'Clothing':item.slot==='hat'?'Headwear':'Accessory'} · ${owned?(on?'Equipped':'Owned'):item.price+' coins'}</small><div class="actions wardrobe-actions"><button type="button" class="text-button" data-wardrobe-try="${item.id}" aria-pressed="${tryOn?.id===item.id}">Try on</button><button type="button" class="secondary" data-wardrobe-${owned?'equip':'buy'}="${item.id}" ${!owned&&coins<item.price?'disabled':''}>${owned?(on?'Remove':'Equip'):'Buy for '+item.price+' coins'}</button></div></article>`}).join('')}</div>`;
 }
 function courseMap(c){if(!c.ready)return '<div class="panel"><h3>Coming soon</h3><p>This course is being prepared.</p></div>';const s=ctx.state(),next=c.topics.find(t=>!topicPassed(s,c.id,t)),passed=c.topics.filter(t=>topicPassed(s,c.id,t)).length;return `<section class="panel journey"><div class="split"><div><span class="eyebrow">YOUR PROGRESS MAP</span><h2>${next?'One topic at a time.':'Course complete. Keep exploring!'}</h2><p>${passed} of ${c.topics.length} topics passed · ${completion(s,c.id)}%</p></div><span class="badge">${next?'◎ Your next stop is highlighted':'✓ Completed'}</span></div><ol class="journey-path">${c.topics.map((t,i)=>{const done=topicPassed(s,c.id,t),started=(s.time[c.id+':'+t]||0)>0;return `<li class="${done?'passed':t===next?'current':''}"><a href="${link(c.id,t)}" ${t===next?'aria-current="step"':''}><span class="journey-node">${done?'✓':i+1}</span><span><strong>${getTopic(t).short}</strong><small>${getTopic(t).unscored?'Optional · unscored':getTopic(t).placeholder?'Coming soon':done?'Passed above 80%':t===next?'Your next step':started?'In progress':'Ready to explore'}</small></span><span class="journey-arrow">→</span></a></li>`}).join('')}</ol><p class="small">Follow the path or jump to any topic. Only a test score above 80% completes a stop; exactly 80% needs another try.</p></section>`}
 function map(){const s=ctx.state(),c=getCourse(s.settings.mapCourse||s.started.at(-1)||'ibf')||courses[0],main=courses.filter(x=>x.semester),extra=courses.filter(x=>!x.semester);return `<div class="breadcrumb">Your learning space / Progress map</div><span class="badge">THE ECONOMICS EXPEDITION</span><h1>Build your world of economics.</h1><p class="lead">Start at the market, grow through industry and finance, and reach the world’s trading ports. Follow your semester route upwards.</p><div class="economic-world"><div class="world-landmarks" aria-hidden="true">🏦<br>🏭<br>⚓<br>🏪</div><ol class="semester-road">${main.map((x,i)=>`<li class="world-stop ${x.id===c.id?'chosen':''}"><span class="district">${['🏪 Market square','🏦 Banking district','🏭 Industrial quarter','⚓ Trading port','🏙 Policy city','🌐 Global exchange'][i]}</span><a href="#/course/${x.id}"><span class="world-node">${completion(s,x.id)===100?'✓':i+1}</span><strong>${x.title}</strong></a><p>${x.ready?x.topics.length+' chapters ready':'Coming soon'} · ${completion(s,x.id)}% complete</p><progress max="100" value="${completion(s,x.id)}" aria-label="${x.title} progress"></progress>${i===0?'<span class="badge">START HERE</span>':''}</li>`).join('')}</ol><aside class="branch-routes"><h2>Explore beyond the main route</h2><p>Branch into a new economic perspective.</p>${extra.map(x=>`<a class="branch-course" href="#/course/${x.id}"><span aria-hidden="true">↗</span><strong>${x.title}</strong><small>${x.ready?completion(s,x.id)+'% complete':'Coming soon'}</small></a>`).join('')}</aside></div><h2>Your chapter stops</h2><label for="mapCourse">Choose a course to explore its chapters</label><select id="mapCourse">${courses.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${x.title}</option>`).join('')}</select>${courseMap(c)}`}

 function wire(){
  const select=document.getElementById('mapCourse');
  if(select)select.onchange=e=>{ctx.state().settings.mapCourse=e.target.value;ctx.save();ctx.render(false)};
  if(sync())ctx.save();
  if(ctx.route().page!=='shop'){tryOn=null;return;}
  document.querySelectorAll('[data-wardrobe-buy],[data-wardrobe-equip],[data-wardrobe-try],[data-wardrobe-clear],[data-pet-turn]').forEach(button=>{
   button.onclick=()=>{
    if(!ctx.signedIn?.())return;
    const d=button.dataset;
    if(d.petTurn){angle=(angle+Number(d.petTurn))%360;refreshTryOn();return}
    if(d.wardrobeTry){tryOn=shopItems.find(item=>item.id===d.wardrobeTry)||null;refreshTryOn();document.querySelector('#wardrobePreview')?.scrollIntoView({block:'nearest'});return}
    if(d.wardrobeClear!==undefined){tryOn=null;refreshTryOn();document.querySelector('[data-pet-turn]')?.focus({preventScroll:true});return}
    try{
     if(d.wardrobeBuy){const item=purchase(wallet(),d.wardrobeBuy);ctx.toast(item.name+' purchased and equipped.')}
     else equip(wallet(),d.wardrobeEquip);
     tryOn=null;ctx.save();ctx.update();ctx.render(false);
     document.querySelector(`[data-wardrobe-equip="${d.wardrobeBuy||d.wardrobeEquip}"]`)?.focus({preventScroll:true});
    }catch(e){ctx.toast(e.message)}
   };
  });
 }
 return {init:()=>{},badge,petVisual,petDraft,shop,map,courseMap,scoreboard:map,begin:()=>{},wire,sync,action:()=>Promise.resolve(),isCloud:()=>false};
}
