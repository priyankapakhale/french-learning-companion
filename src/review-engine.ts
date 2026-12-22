export type Rating = 'forgot' | 'hard' | 'good' | 'easy';
export type Card = { id:string; prompt:string; answer:string; concept:string; kind:string };
export type ReviewState = { card_id:string; due_at:string; step:number; reviewed_at:string; rating:Rating };
const days=[1,2,4,7,14,30];
export function schedule(previous:number|null,rating:Rating,now=new Date()) {
 const step=rating==='forgot'?-1:rating==='hard'?Math.max(0,(previous??-1)-1):Math.min(days.length-1,(previous??-1)+(rating==='easy'?3:previous===null?2:1));
 const minutes=step<0?10:days[step]*1440;
 return {step,due_at:new Date(now.getTime()+minutes*60000).toISOString(),reviewed_at:now.toISOString(),rating};
}
export function cardsFor(items:readonly {id:string;kind:string;title:string;body:string;concept:string}[]):Card[]{
 return items.flatMap(i=>i.kind==='word'?[{id:i.id+':fr',prompt:i.title,answer:i.body,concept:i.concept,kind:'French → English'},{id:i.id+':en',prompt:i.body,answer:i.title,concept:i.concept,kind:'English → French'}]:i.kind==='mistake'?[{id:i.id+':fix',prompt:i.title,answer:i.body,concept:i.concept,kind:'Correct the historical answer'}]:[]);
}
export function dueCards(cards:Card[],states:ReviewState[],now=Date.now()){
 const map=new Map(states.map(s=>[s.card_id,s]));
 return cards.filter(c=>!map.has(c.id)||Date.parse(map.get(c.id)!.due_at)<=now).sort((a,b)=>(Date.parse(map.get(a.id)?.due_at??'')||0)-(Date.parse(map.get(b.id)?.due_at??'')||0)||a.id.localeCompare(b.id));
}
