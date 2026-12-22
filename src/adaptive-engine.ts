import type {Assessment,AssessmentAnswer} from './assessment-engine';
import type {PracticeResult} from './practice';
import type {Card,ReviewState} from './review-engine';
export type Evidence=AssessmentAnswer & {id:string;date:string;accepted:boolean;source:'practice'|'assessment'};
export function analyze(practice:PracticeResult[],assessments:Assessment[]){
 const evidence:Evidence[]=[...practice.map(p=>({...p,date:p.created_at,source:'practice' as const})),...assessments.flatMap(a=>a.answers.map((v,i)=>({...v,id:a.id+':'+i,date:a.created_at,accepted:v.grade==='correct',source:'assessment' as const})))];
 const groups=new Map<string,Evidence[]>();
 for(const e of evidence.sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id))){if(!e.submitted.trim())continue;const g=groups.get(e.exerciseId)||[];g.push(e);groups.set(e.exerciseId,g)}
 return [...groups.entries()].flatMap(([id,history])=>{const errors=history.filter(e=>!e.accepted);if(!errors.length)return [];const latest=history[0];return [{id,history,errors,latest,active:!latest.accepted,recurring:errors.filter(e=>e.grade==='review').length>=2}]});
}
export type Finding=ReturnType<typeof analyze>[number];
export function adaptiveCards(findings:Finding[]):Card[]{return findings.filter(f=>f.active).map(f=>({id:'adaptive:'+f.id,prompt:f.latest.prompt+'\nYour previous answer: '+f.latest.submitted,answer:f.latest.expected+'\n'+f.latest.explanation,concept:f.latest.concept,kind:f.latest.grade==='spelling'?'Accent recall':'Personal correction'}))}
export function effectiveStates(states:ReviewState[],findings:Finding[]){const dates=new Map(findings.filter(f=>f.active).map(f=>['adaptive:'+f.id,f.latest.date]));return states.filter(s=>!dates.has(s.card_id)||Date.parse(s.reviewed_at)>=Date.parse(dates.get(s.card_id)!))}
