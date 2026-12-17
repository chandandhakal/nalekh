import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {bank,sources} from './bank.js'
export function fingerprint(q){return createHash('sha256').update(JSON.stringify({question:q.question,answer:q.answer,options:q.options,explanation:q.explanation,source:sources[q.src]})).digest('hex')}
export async function checkContent(){
 const audit=JSON.parse(await readFile(new URL('./content-review.json',import.meta.url),'utf8'))
 const errors=[]
 for(const q of bank){
  const entry=audit.questions[q.id]
  if(!entry||entry.fingerprint!==fingerprint(q))errors.push('Missing or stale source review: '+q.id)
  if(!audit.sources[q.src]?.locator)errors.push('Missing source locator: '+q.src)
 }
 if(errors.length)throw new Error(errors.join('\n'))
 return bank.length
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(await checkContent()+' source-review records match. This checks review freshness, not factual truth.')
