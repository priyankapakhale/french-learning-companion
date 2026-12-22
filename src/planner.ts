export const roadmap = [
 ['present','Regular present tense','1',8],['irregular','Common irregular verbs','2A',9],['nouns','Nouns and articles','13A–B',8],['negation','Basic negation','3A',6],['adjectives','Adjectives','17A–C',7],['prepositions-a','À and contractions','22A',6],['prepositions-de','De','22B',3],['questions','Questions','4',8],['possessives','Possessives','15A',5],['time','Numbers, time and dates','19',6],['irregular-extra','Additional irregular verbs','2',5],['demonstratives','Demonstratives','15C',3],['partitives','Partitives and quantities','13F–G',5],['reflexives','Basic reflexives','8',5],['prepositions-other','Other prepositions','22',4],['future','Near future','2E',4],['imperative','Basic imperative','5',3],['past','Introductory passé composé','6',5]
] as const;
export const baseline=roadmap.slice(0,6).map(x=>x[0]);
export function coverage(done:readonly string[]){return roadmap.reduce((sum,x)=>sum+(done.includes(x[0])?x[3]:0),0)}
export function localDay(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)}
export function allocation(minutes:number){return minutes===30?[5,10,5,10]:minutes===90?[15,35,15,25]:[10,25,10,15]}
export function skill(day:string){return ['Reading','Writing','Listening','Speaking'][Math.floor(Date.parse(day+'T00:00:00Z')/86400000)%4]}
