import type {Exercise,Grade} from './practice-engine';
export type AssessmentAnswer={exerciseId:string;concept:string;prompt:string;submitted:string;expected:string;explanation:string;grade:Grade};
export type Assessment={id:string;created_at:string;mode?:string;answers:AssessmentAnswer[]};
export function mixedQueue(pool:Exercise[],count:number,random=Math.random){
 const shuffle=<T,>(items:T[])=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const groups=new Map<string,Exercise[]>();for(const e of shuffle(pool)){const g=groups.get(e.concept)||[];g.push(e);groups.set(e.concept,g)}
 const result:Exercise[]=[];while(result.length<count&&[...groups.values()].some(g=>g.length)){for(const g of shuffle([...groups.values()])){if(g.length&&result.length<count)result.push(g.pop()!)}}return shuffle(result);
}
export function summarize(answers:AssessmentAnswer[]){const concepts:Record<string,{score:number;total:number;spelling:number}>=Object.create(null);let score=0,spelling=0;for(const a of answers){const c=concepts[a.concept]??={score:0,total:0,spelling:0};c.total++;if(a.grade==='correct'){score++;c.score++}if(a.grade==='spelling'){spelling++;c.spelling++}}return {score,total:answers.length,spelling,concepts}}
