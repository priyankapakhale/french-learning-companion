export const legacyKey='__legacyAccount';
export const goals=['General French','TEF / TCF Canada','DELF / DALF','Travel and conversation'] as const;
export const levels=['Complete beginner','A1 — Basic knowledge','A2 — Elementary','Not sure'] as const;
export function isLegacy(data:Record<string,unknown>){return data[legacyKey]===true}
export function initialResults(data:Record<string,unknown>){return isLegacy(data)?[{date:'2026-12-22',score:43,total:50,title:'Imported mixed retention baseline'}]:[]}
export function starterItems<T extends {id:string,kind:string}>(...groups:T[][]){const items=new Map<string,T>();for(const group of groups)for(const item of group)if(item.kind!=='mistake')items.set(item.id,item);return [...items.values()]}
export function preferenceKey(uid:string,key:string){return `mf:${uid}:${key}`}

export function completedTopics(data:Record<string,unknown>,ids:readonly string[],baseline:readonly string[]){return ids.filter(id=>typeof data["topic:"+id]==="boolean"?data["topic:"+id]===true:isLegacy(data)&&baseline.includes(id))}
