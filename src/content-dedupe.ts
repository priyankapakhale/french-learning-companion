export function newById<T extends {id:string}>(incoming:readonly T[],existing:readonly {id:string}[]):T[]{const ids=new Set(existing.map(x=>x.id));return incoming.filter(x=>!ids.has(x.id))}
