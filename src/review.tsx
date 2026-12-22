import {useFocus} from './ui';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Card,Rating,ReviewState,schedule} from './review-engine';
export function ReviewSession({cards,states,save}:{cards:Card[];states:ReviewState[];save:(id:string,card:string,rating:Rating)=>Promise<void>}){
 const [queue]=useState(()=>cards.slice(0,20));const [index,I]=useState(0),[revealed,R]=useState(false),[answer,A]=useState(''),[busy,B]=useState(false),[error,E]=useState(''),[eventId,ID]=useState(()=>crypto.randomUUID());
 const card=queue[index];useFocus(!!card);
 if(!card)return <><h1>{index?'Review complete!':'No cards due'}</h1><p>{index?`${index} cards reviewed and saved.`:'Come back when your next cards are due.'}</p><Link to="/review">Back to review</Link></>;
 const previous=states.find(s=>s.card_id===card.id)?.step??null;
 async function rate(rating:Rating){B(true);E('');try{await save(eventId,card.id,rating);I(i=>i+1);R(false);A('');ID(crypto.randomUUID())}catch(e){E(e instanceof Error?e.message:String(e))}finally{B(false)}}
 return <><Link to="/review">← End session</Link><h1>Active recall</h1><p>{index+1} / {queue.length}</p><progress value={index} max={queue.length}/><section className="recall"><small>{card.kind}</small><h2>{card.prompt}</h2><label>Your answer (optional)<textarea value={answer} onChange={e=>A(e.target.value)} disabled={revealed} placeholder="Recall before revealing…"/></label>{!revealed?<button onClick={()=>R(true)}>Reveal answer</button>:<><h2>Correct answer</h2><p>{card.answer}</p><p>How well did you recall it?</p><div className="rating-grid">{(['forgot','hard','good','easy'] as Rating[]).map(r=>{const next=schedule(previous,r);return <button key={r} disabled={busy} onClick={()=>rate(r)}>{r}<small>{next.step<0?'10 min':`${[1,2,4,7,14,30][next.step]} days`}</small></button>})}</div></>}{error&&<p role="alert">{error}</p>}</section></>;
}
