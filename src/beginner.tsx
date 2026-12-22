import {useState} from 'react';
import {Link} from 'react-router-dom';
import {beginnerModules,beginnerNext} from './beginner-engine';
import type {Item} from './model';
export function BeginnerPath({items,data,put}:{items:Item[];data:Record<string,unknown>;put:(key:string,value:unknown,strict?:boolean)=>Promise<void>}){
 const [busy,B]=useState(false),[error,E]=useState('');const next=beginnerNext(data);const count=beginnerModules.filter(([id])=>data['beginner-done:'+id]===true).length;
 async function mark(id:string,value:boolean){B(true);E('');try{await put('beginner-done:'+id,value,true)}catch(e){E(String(e))}finally{B(false)}}
 return <><Link to="/learn">← Handbook</Link><h1>Beginner foundations</h1><p>Eight modules for your first steps in French. Foundation completion is separate from A1 curriculum coverage.</p><section><h2>{count} of {beginnerModules.length} complete</h2><progress value={count} max={beginnerModules.length}/>{next&&items.some(i=>i.id===next[0])&&<p><Link className="action" to={'/learn/'+next[0]}>Continue: {next[1]}</Link></p>}{count===beginnerModules.length&&<Link to="/learn/roadmap">Continue to A1 curriculum →</Link>}</section>{error&&<p role="alert">{error}</p>}{beginnerModules.map(([id,title],index)=>{const available=items.some(i=>i.id===id),done=data['beginner-done:'+id]===true;return <section key={id}><small>Module {index+1} · {done?'Complete':available?'Available':'Awaiting publication'}</small><h2>{title}</h2>{available&&<><p><Link to={'/learn/'+id}>Read lesson</Link> · <Link to={'/practice/grammar?topic='+id}>Practise topic</Link></p><label className="topic-row"><input type="checkbox" checked={done} disabled={busy} onChange={e=>void mark(id,e.target.checked)}/> Mark complete after studying and practising</label></>}</section>})}</>;
}
