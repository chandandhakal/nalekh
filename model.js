import {bank,weights} from './bank.js'
import {lessons} from './content.js'
import {compile,normalizeText} from './layouts.js'
export function shuffle(items,random=Math.random){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
export function paper(seed){
 const random=seed==null?Math.random:()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const mix=items=>shuffle(items,random)
 return weights.flatMap((count,t)=>{
  const candidates=bank.filter(q=>q.topic===t)
  if(t>1)return mix(candidates).slice(0,count)
  // Broaden practice across source groups within the two general sections.
  // This is a learning selection strategy, not an official subtopic quota.
  const groups=mix([...new Set(candidates.map(q=>q.src))]).map(src=>mix(candidates.filter(q=>q.src===src)))
  const chosen=[]
  while(chosen.length<count&&groups.some(g=>g.length))for(const group of groups){if(group.length&&chosen.length<count)chosen.push(group.pop())}
  return mix(chosen)
 })
}
export function score(qs,answers,penalty){
 let right=0,wrong=0
 qs.forEach((q,i)=>{if(answers[i]===q.answer)right++;else if(answers[i]!=null)wrong++})
 return {right,wrong,blank:qs.length-right-wrong,total:(right*20-(penalty?wrong*4:0))/10}
}
export function marks(correct,ne){
 return Math.min(5,Math.floor(correct/(ne?17.5:20))/2)
}
const english=[
'Before the counter opens, the operator checks the printer and signs in with an individual account. The first visitor brings a receipt and asks for a copy of an earlier application. The operator confirms the reference number before opening the file.',
'The register lists the date, ward number and subject of every letter. A clear subject helps another colleague find the correct record when a citizen returns. Before dispatch, compare the address on the envelope with the approved letter.',
'A trainee notices two records with similar names. Instead of combining them, she compares the original forms and asks the supervisor to review the difference. The change is documented so that a later audit can explain the decision.',
'At the end of the day, the team compares the payment register with the receipts issued at each desk. If the totals differ, the clerk checks each entry against its source and reports any unresolved amount.',
'The public notice gives the service hours and lists the documents required for each request. Visitors can read it near the entrance. Staff explain the next step in simple language and keep private conversations away from the waiting area.',
'On Friday, the records assistant tests a backup by restoring a sample file to a separate folder. A successful copy alone does not prove that every document can be recovered. The assistant notes the result in the maintenance log.',
'In the training room, a small group prepares a report for the ward office. They use fictional names in every example and check that no real personal files appear on the screen. Each participant saves the final report in a separate folder.',
'When the network stops responding, the clerk records the time and contacts technical support. Before entering the request again, the clerk checks whether the first submission was accepted. This prevents duplicate records and saves time for the next visitor.'
]
export function passage(ne){
 const parts=ne?lessons.filter(l=>l.category==='malpot').map(l=>l.text):english
 return normalizeText(shuffle(parts).join(' ')).split(/\s+/).slice(0,ne?200:225).join(' ')
}
// Align words to avoid treating a single skipped word as an error on every later word.
// Unattempted suffix is not penalised. Exact punctuation is required.
export function compare(target,input,layout='native'){
 const tokens=s=>s.trim()?s.trim().split(/\s+/):[]
 const words=tokens(target)
 const a=layout==='native'?words:words.map(w=>compile(w,layout).keys)
 const b=tokens(input.normalize('NFC'))
 const d=[Array.from({length:a.length+1},(_,j)=>j)]
 for(let i=1;i<=b.length;i++){
  const row=[i],prev=d[i-1]
  for(let j=1;j<=a.length;j++)row.push(Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+Number(b[i-1]!==a[j-1])))
  d.push(row)
 }
 let i=b.length,j=d[i].lastIndexOf(Math.min(...d[i])),correct=0
 const missed=[]
 while(i){
  if(j&&b[i-1]===a[j-1]){correct++;i--;j--}
  else if(j&&d[i][j]===d[i-1][j-1]+1){missed.push([words[--j],b[--i]])}
  else if(j&&d[i][j]===d[i][j-1]+1){missed.push([words[--j],'—'])}
  else missed.push(['—',b[--i]])
 }
 return {correct,typed:b.length,missed:missed.reverse()}
}
export const tasks=['Word','Excel','Database','PowerPoint','HTML']
export const points=[12,12,6,5,5]
export function lab(n){
 const amount=5000+100*n
 const rows=[['Asha',amount,1800],['Nabin',4200,4200],['Mina',3200,1700],['Suman',6100,4000]]
 const due=rows.map(r=>r[1]-r[2])
 return {rows,due,total:due.reduce((a,b)=>a+b),title:['Ward service desk','Land record review','Revenue summary','Application status','Document requests'][n%5]+' • Ward '+((n-1)%29+1)}
}
