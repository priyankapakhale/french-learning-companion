export const taskIds=['revision','recall','grammar','skill','vocab'] as const;
export const focuses=['Reading','Listening','Writing','Speaking','Listening','Assessment','Review'] as const;
export const focusOptions=['Reading','Listening','Writing','Speaking','Assessment','Review'] as const;
export type Focus=typeof focusOptions[number];
export function weeklySchedule(raw:unknown):Focus[]{return Array.isArray(raw)&&raw.length===7&&raw.every(x=>focusOptions.includes(x))?raw:[...focuses]}
export function weekday(day:string){return (new Date(day+'T00:00:00Z').getUTCDay()+6)%7}
export function dailyTimes(minutes:number,weak:number,due:number|null){const t=minutes===30?[5,5,10,7,3]:minutes===90?[15,15,30,20,10]:[10,10,20,15,5];if(due!==null&&due>=20){t[0]+=3;t[2]-=3}if(weak>=3){t[1]+=2;t[2]-=2}return t}
export function isDone(data:Record<string,unknown>,day:string,id:string,automatic:boolean){const manual=data[`day:${day}:${id}`];return typeof manual==='boolean'?manual:automatic}
export function nextTask(done:boolean[]){return done.findIndex(x=>!x)}
