// Stable IDs preserve existing review and assessment references. Private edits win.
export function mergeShared<T extends {id:string}>(base:readonly T[],shared:readonly T[],personal:readonly T[]):T[]{
 const result=new Map<string,T>();for(const group of [base,shared,personal])for(const item of group)result.set(item.id,item);return [...result.values()];
}
// Older non-legacy accounts received copied starter rows. Ignore only exact,
// unmodified copies when a centrally published replacement exists.
export function keepPrivateOverrides<T extends {id:string}>(personal:readonly T[],starter:readonly T[],shared:readonly T[]):T[]{
 const defaults=new Map(starter.map(x=>[x.id,x]));const published=new Set(shared.map(x=>x.id));
 const canonical=(x:T)=>JSON.stringify(Object.entries(x).sort(([a],[b])=>a.localeCompare(b)));
 return personal.filter(x=>{const original=defaults.get(x.id);return !published.has(x.id)||!original||canonical(x)!==canonical(original)});
}
