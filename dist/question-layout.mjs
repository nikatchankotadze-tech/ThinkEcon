import {graphIDs} from './course-graph.mjs';

export const revisionBlocks=[
 'Foundations and markets','Elasticity, intervention and surplus',
 'Externalities and public goods','Costs, competition and monopoly'
];
export function practiceBand(q){
 const tag=q.prompt.match(/^\s*(?:\[([^\]]+)\]|(Easy|Medium|Hard)\s*•)/i);
 const level=(tag?.[1]||tag?.[2]||'').toLowerCase();
 if(['easy','foundation'].includes(level))return 'Start here';
 if(['medium','application'].includes(level))return 'Apply it';
 if(['hard','challenge','extension','analysis','evaluation'].includes(level))return 'Stretch yourself';
 return 'Mixed practice';
}
export const practicePrompt=q=>q.prompt.replace(/^\s*(?:\[(?:Foundation|Application|Challenge|Extension|Analysis|Evaluation)\]|(?:Easy|Medium|Hard)\s*•)\s*/i,'');
export function questionType(q){
 if(q.options)return 'Multiple choice';
 if((q.graphTemplates??graphIDs(q.prompt)).some(id=>id!=='G11M'))return 'Diagram';
 if(/\b(calc(?:ulate)?|compute|work out)\b|\bfind (?:the |total |market |profit|revenue|equilibrium|TR|TC|MC|FC|AVC|ATC|AFC|AR|MR|PED|PES|Q|P)\b/i.test(q.prompt))return 'Calculation';
 return 'Written response';
}
export function practiceGroups(questions){
 const bands=['Start here','Apply it','Stretch yourself','Mixed practice'];
 return bands.map(title=>({title,questions:questions.filter(q=>practiceBand(q)===title)})).filter(s=>s.questions.length);
}
export function examGroups(questions){
 if(!questions.length||!questions.every(q=>/^M[AB]-[A-D]-\d+$/.test(q.id)))return [{title:'',questions}];
 return revisionBlocks.map((title,i)=>({title:'Section '+ 'ABCD'[i]+' · '+title,questions:questions.filter(q=>q.id.split('-')[1]==='ABCD'[i])})).filter(s=>s.questions.length);
}
export function markItems(answer){
 // Surface existing point allocations without inventing subdivisions.
 const s=String(answer??'').trim();
 if(!s)return [];
 const explicit=s.split(/\s+(?=(?:One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|\d+) marks?\b)/i);
 if(explicit.length>1)return explicit;
 const clauses=s.split(/;\s*/);
 if(clauses.length>1&&clauses.every(c=>/\(\s*\d+(?:\s+each)?\s*\)|\d+ marks?/i.test(c)))return clauses;
 return [s];
}
