import test from 'node:test'
import assert from 'node:assert/strict'
import {calculate} from './formula.js'
import {cleanProgress} from './progress.js'
import {interview} from './course.js'
const cells={B2:5100,C2:1800,D2:3300,B3:4200,C3:4200,D3:0,B4:3200,C4:1700,D4:1500,B5:6100,C5:4000,D5:2100,A2:'Asha',A3:'Nabin',A4:'Mina',A5:'Suman'}
test('arithmetic, cell references, alternatives and lazy IF produce expected results',()=>{
 for(const [s,v] of [['=B2-C2',3300],['=SUM(D2,D3,D4,D5)',6900],['=SUM(D2:D5)',6900],['=AVERAGE(B2:B5)',4650],['=COUNTIF(D2:D5,">0")',3],['=SUMIF(D2:D5,">0")',6900],['=IF(D2>0,"Pending","Paid")','Pending'],['=IF(TRUE,1,1/0)',1],['=ROUND(-1.25,1)',-1.3],['=2+3*4',14],['=(2+3)*4',20],['=$B$2-$C2',3300],['=SUM(TRUE,"2")',3]])assert.equal(calculate(s,cells),v,s)
 assert.equal(calculate('=COUNT(A2:B5)',cells),4)
 assert.equal(calculate('=COUNTA(A2:B5)',cells),8)
 assert.equal(calculate('=MIN(B2:B5)',cells),3200)
 assert.equal(calculate('=MAX(B2:B5)',cells),6100)
})
test('unsupported formula syntax and huge ranges fail safely',()=>{
 for(const s of ['=globalThis.process.exit()','=SUM(A1:XFD1048576)','=1/0','=1e309','=SUM(ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ1:ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ1)','=COUNTIF(A2:A5,"*")','=SUM(A1:B2','SUM(B2:B5)'])assert.throws(()=>calculate(s,cells),s)
})
test('stored and imported progress rejects malformed and unsafe fields',()=>{
 for(const value of [null,[],false,'hello',23])assert.deepEqual(cleanProgress(value),cleanProgress(null))
 const result=cleanProgress(JSON.parse('{"day":999,"history":[null,{"test":"Written","result":"80/100","date":"Today"}],"notes":{"__proto__":"bad","1":"my note"},"stats":{"1":[7,3],"2":[2,7]},"stars":[1,"q","q"],"layout":"invalid"}'))
 assert.equal(result.day,0);assert.equal(result.layout,'native');assert.deepEqual(result.notes,{'1':'my note'});assert.deepEqual(result.stats,{'2':[2,7]});assert.equal(result.history.length,1);assert.deepEqual(result.stars,['q'])
})
test('interview collection has 100 distinct prompts with useful coaching',()=>{
 assert.equal(interview.length,100);assert.equal(new Set(interview.map(x=>x[0])).size,100)
 for(const [q,a] of interview){assert.ok(q.length>10);assert.ok(a.length>40)}
})
import {paper} from './model.js'
test('numbered mocks repeat reliably with 50 different questions each',()=>{
 const sets=new Set()
 for(let i=1;i<=20;i++){
 const ids=paper(i).map(q=>q.id)
 assert.deepEqual(ids,paper(i).map(q=>q.id))
 assert.equal(new Set(ids).size,50)
 sets.add(ids.sort().join('|'))
 }
 assert.equal(sets.size,20)
})
test('scalar references ignore blank, text and logical cells in COUNT',()=>{
 assert.equal(calculate('=COUNT(A1,A2,A3,A4)',{A2:'12',A3:true,A4:0}),1)
})
