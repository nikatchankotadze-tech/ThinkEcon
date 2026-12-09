import {revisionBlocks} from './question-layout.mjs';
const IBF_EXAM_DAY='2026-12-21';
export function nextExamMarkup(now=new Date()){
 const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tbilisi',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 if(day>IBF_EXAM_DAY)return '';
 return `<section class="panel next-exam" aria-labelledby="nextExamTitle">
 <div class="split"><div><span class="eyebrow">MY NEXT TEST · IBF SEMESTER 1</span><h2 id="nextExamTitle">Economics semester exam</h2></div><time class="badge neutral" datetime="${IBF_EXAM_DAY}">21 December 2026</time></div>
 <p>Revise the four main blocks in course order, then try a full 100-mark mock.</p>
 <ol class="exam-blocks">${revisionBlocks.map((title,i)=>`<li><a href="#/learn/ibf-exam/${301+i}/practice">${title}</a><span class="small">Chapters ${['1, 2 &amp; 4','5–7','10–11','13–15'][i]}</span></li>`).join('')}</ol>
 <p class="small"><strong>Focus:</strong> Label your diagrams, show your calculations and explain the effect in context. Chapters 3, 8 and 9 are supplementary; check your teacher’s brief for the final scope.</p>
 <div class="actions"><a class="primary" href="#/learn/ibf-exam/306/test">Start Mock A →</a><a class="secondary" href="#/course/ibf-exam">See all exam prep</a></div>
 </section>`;
}
