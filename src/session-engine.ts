import {newById} from './content-dedupe';
import {z} from 'zod';
import {itemSchema} from './model';
import {roadmap} from './planner';
import {exercises} from './practice-engine';
import {tasks} from './skills-engine';
const text=z.string().trim().min(1).max(20000);
const id=z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,119}$/);
const concept=z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,119}$/).refine(x=>!['constructor','prototype','toString','valueOf','hasOwnProperty','isPrototypeOf','propertyIsEnumerable','toLocaleString'].includes(x));
export const exerciseSchema=z.object({id,concept,prompt:text,answers:z.array(text).min(1).max(20),explanation:text}).strict();
export const taskSchema=z.object({id,mode:z.enum(['reading','writing','listening','speaking']),title:text,prompt:text,source:text.optional(),translation:text.optional(),answers:z.array(text).min(1).max(20).optional(),model:text.optional(),checklist:z.array(text).min(1).max(20).optional(),picture:z.literal('park').optional()}).strict().refine(t=>!!t.answers!==!!(t.model&&t.checklist),'Provide either answers or model and checklist').refine(t=>!['reading','listening'].includes(t.mode)||!!t.source,'Reading/listening require source');
const makeSessionSchema=(limit:number)=>z.object({version:z.literal(2),title:text,items:z.array(itemSchema).max(limit).default([]),exercises:z.array(exerciseSchema).max(limit).default([]),activities:z.array(taskSchema).max(limit).default([]),completedTopics:z.array(z.string().refine(x=>roadmap.some(r=>r[0]===x))).max(18).default([])}).strict().superRefine((p,c)=>{for(const k of ['items','exercises','activities'] as const){if(new Set(p[k].map(x=>x.id)).size!==p[k].length)c.addIssue({code:'custom',message:'Duplicate IDs in '+k,path:[k]})}});
export const sessionSchema=makeSessionSchema(500);
export const sharedSessionSchema=makeSessionSchema(3000);
export type Pack=z.infer<typeof sessionSchema>;
export function banks(data:Record<string,unknown>){return {exercises:[...exercises,...Object.entries(data).filter(([k])=>k.startsWith('content:exercise:')).flatMap(([,v])=>{const r=exerciseSchema.safeParse(v);return r.success&&!exercises.some(e=>e.id===r.data.id)?[r.data]:[]})],activities:[...tasks,...Object.entries(data).filter(([k])=>k.startsWith('content:activity:')).flatMap(([,v])=>{const r=taskSchema.safeParse(v);return r.success&&!tasks.some(e=>e.id===r.data.id)?[r.data]:[]})]}}
export function preview(p:Pack,items:{id:string}[],data:Record<string,unknown>){const b=banks(data);return {...p,items:newById(p.items,items),exercises:newById(p.exercises,b.exercises),activities:newById(p.activities,b.activities)}}
