import {accountConfig} from './account-config.mjs';
import {escapeHTML as E} from './course-graph.mjs';
const categories=[['concept','Explanation was unclear'],['diagram','Diagram was confusing'],['question','Question wording was unclear'],['answer','Answer or marking guidance was unclear']];
export function lessonFeedbackMarkup(){
 return `<aside class="panel lesson-feedback" hidden><details data-lesson-feedback><summary>Still confused?</summary>
 <form data-feedback-form>
 <p class="small">Flag what needs a clearer explanation. Your report includes the lesson, activity, question if selected, and reason. It does not include your name, answers or account ID.</p>
 <p class="small" data-feedback-context>This activity</p>
 <button type="button" class="text-button" data-feedback-clear hidden>Report the whole activity instead</button>
 <label>What was unclear?<select name="category" required><option value="">Select a reason</option>${categories.map(([id,label])=>`<option value="${id}">${E(label)}</option>`).join('')}</select></label>
 <button type="submit" class="secondary">Send feedback</button><p class="small" role="status"></p>
 </form></details></aside>`;
}
const apiHeaders={apikey:accountConfig.publishableKey,...(accountConfig.publishableKey.startsWith('eyJ')?{Authorization:'Bearer '+accountConfig.publishableKey}:{})};
let readiness;
function feedbackAvailable(fetcher){
 return readiness??=fetcher(accountConfig.url+'/rest/v1/rpc/thinkecon_feedback_available',{headers:apiHeaders,credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4000)})
  .then(async r=>r.ok&&await r.json()===true).catch(()=>false);
}
const listeners=new WeakMap();
export function wireLessonFeedback(root,getContext,fetcher=fetch){
 listeners.get(root)?.abort();
 const controller=new AbortController();listeners.set(root,controller);
 const details=root.querySelector('[data-lesson-feedback]');
 if(!details)return;
 delete root.dataset.feedbackReady;
 void feedbackAvailable(fetcher).then(available=>{if(available&&details.isConnected&&!controller.signal.aborted){details.closest('aside').hidden=false;root.dataset.feedbackReady='true'}});
 const form=details.querySelector('form'),button=form.querySelector('[type=submit]'),status=form.querySelector('[role=status]'),label=form.querySelector('[data-feedback-context]'),clear=form.querySelector('[data-feedback-clear]');
 let ref=null;
 function setRef(value){
  ref=value;label.textContent=value?'Reporting '+value.label:'This activity';clear.hidden=!value;status.textContent='';
 }
 clear.onclick=()=>setRef(null);
 details.ontoggle=()=>{if(!details.open)setRef(null)};
 root.addEventListener('click',e=>{
  const target=e.target.closest('[data-report-question]');
  if(!target)return;
  setRef({id:target.dataset.reportQuestion,label:target.dataset.reportLabel,mode:getContext().mode});
  details.open=true;details.scrollIntoView({block:'nearest'});form.elements.category.focus({preventScroll:true});
 },{signal:controller.signal});
 form.onsubmit=async e=>{
  e.preventDefault();
  const {course,topic,mode}=getContext(),category=form.elements.category.value;
  if(!categories.some(([id])=>id===category)||button.disabled)return;
  const question=ref?.id??null;
  button.disabled=true;status.textContent='Sending…';
  try{
   const res=await fetcher(accountConfig.url+'/rest/v1/lesson_feedback',{method:'POST',headers:{...apiHeaders,'Content-Type':'application/json',Prefer:'return=minimal'},credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000),body:JSON.stringify({course,topic,activity:ref?.mode??mode,question_ref:question,category})});
   if(!res.ok)throw new Error('Feedback not accepted');
   form.reset();setRef(null);status.textContent='Thanks. Your feedback was sent.';
  }catch{status.textContent='Feedback couldn’t be sent. Please try again later.'}
  finally{button.disabled=false}
 };
}
