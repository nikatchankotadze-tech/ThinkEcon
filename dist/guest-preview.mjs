import {graphTask,graphMarkup,wireGraphTask} from './question-graphs.mjs';

const key='thinkecon.guest-practice.v1';
const task={...graphTask(2),title:'Perfect competition: A cheaper way to grow wheat',prompt:'Wheat is sold in a perfectly competitive market. A new farming method lowers production costs, and demand is unchanged. Shift the appropriate curve, plot the original equilibrium at Q = 40 and P = 30, then choose what happens to the new equilibrium price and quantity.'};
let memory;
function read(){
  if(memory)return memory;
  try{const data=JSON.parse(sessionStorage.getItem(key));if(data?.value&&typeof data.value==='object'&&!Array.isArray(data.value))return memory=data}catch{}
  return memory={value:{},checked:false};
}
function write(value,checked){
  memory={value,checked};
  try{sessionStorage.setItem(key,JSON.stringify(memory))}catch{}
}
export function guestPreviewMarkup(){
  const {value}=read();
  const exercise=graphMarkup(task,value)
    .replace('id="questionGraph"','id="guestQuestionGraph"')
    .replace('Your graph saves automatically with this activity.','Your guest graph stays in this tab and is not counted toward course progress.')
    .replace('Explain your reasoning</label>','Explain your reasoning (optional)</label>')
    .replace('Written reasoning is saved for review and is not AI graded.','Optional written reasoning is for your own practice.');
  return `<section class="panel" id="guestPractice" tabindex="-1" aria-labelledby="guestPracticeHeading"><span class="eyebrow">FREE PREVIEW · NO ACCOUNT NEEDED</span><h2 id="guestPracticeHeading">Try an exam question</h2><p>Make a change on the graph, choose your conclusion and check your work.</p>${exercise}<section class="result-card" data-guest-next hidden><h3>Why this happens</h3><p>With lower costs, firms can supply more wheat at each price, so supply shifts right. Demand stays put. The new crossing is at a lower price and higher quantity.</p><button type="button" class="primary" data-start="ibf-exam">Sign up to keep studying →</button></section></section>`;
}
export function wireGuestPreview(root=document){
  const preview=root.querySelector('#guestPractice'), graph=preview?.querySelector('#guestQuestionGraph');
  if(!graph||graph.dataset.guestWired)return;
  graph.dataset.guestWired='true';
  const next=preview.querySelector('[data-guest-next]'), check=graph.querySelector('[data-check]');
  const restored=read();
  let answer=restored.value;
  root.querySelectorAll('[data-guest-start]').forEach(b=>{
    b.onclick=()=>{preview.scrollIntoView({block:'start'});preview.focus({preventScroll:true})};
  });
  wireGraphTask(graph,task,answer,value=>{
    const changed=['demand','supply','points','lines','choice'].some(k=>JSON.stringify(answer[k]??null)!==JSON.stringify(value[k]??null));
    answer=value;
    if(changed)next.hidden=true;
    write(value,!next.hidden);
  });
  const onCheck=check.onclick;
  check.onclick=()=>{onCheck();next.hidden=false;write(answer,true)};
  graph.querySelector('[data-add-point]').addEventListener('click',()=>{
    const message=graph.querySelector('[data-graph-message]');
    if(message.textContent==='Point added. Your graph is saved.')message.textContent='Point added.';
  });
  if(restored.checked)check.onclick();
}
