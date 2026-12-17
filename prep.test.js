import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {HandGuide} from './hand-guide.js'
test('lesson keyboard gives each Shift hand a separate target',()=>{
 const markup=readFileSync('app.js','utf8')
 const shifts=Array.from(markup.matchAll(/data-hand-key="(ShiftLeft|ShiftRight)" data-action="shift"/g),m=>({handKey:m[1],action:'shift'}))
 const datasets=[{key:'f'},{key:' '},...shifts]
 const bounds=left=>({left,top:0,width:40,height:40})
 const stage={getBoundingClientRect:()=>bounds(0)}
 const keyboard={querySelectorAll:()=>datasets.map((dataset,i)=>({dataset,getBoundingClientRect:()=>bounds(i*40)}))}
 const {keys}=HandGuide.prototype.geometry.call({stage,keyboard})
 assert.ok(keys.get('ShiftLeft').x<keys.get('ShiftRight').x)
})
import {bank,sources,weights,titles} from './bank.js'
import {days,guide} from './course.js'
import {paper,score,marks,compare,passage,lab,points} from './model.js'
import {nepaliInput,compile} from './layouts.js'
test('Nepali keyboard input renders Devanagari across layouts',()=>{
 assert.equal(nepaliInput('nepalI'), 'नेपाली')
 assert.equal(nepaliInput('नेपाली'), 'नेपाली')
 assert.equal(nepaliInput('ki','romanized'),'कि')
 assert.equal(nepaliInput('ls','preeti'),'कि')
 assert.equal(nepaliInput('s','traditional'),'क')
})
test('unique question keys, options, explanations and HTTPS sources',()=>{
 assert.equal(new Set(bank.map(q=>q.id)).size,bank.length)
 assert.equal(new Set(bank.map(q=>q.question)).size,bank.length)
 for(const q of bank){
  assert.equal(new Set(q.options).size,4)
  assert.ok(q.options.includes(q.answer)&&q.explanation.includes(q.answer))
  assert.equal(new URL(sources[q.src]).protocol,'https:')
 }
 assert.equal(days.length,15);assert.equal(guide.length,titles.length)
})
test('100 model exams respect each quota and contain no repeated items',()=>{
 assert.deepEqual(weights,[10,10,3,2,4,3,3,2,2,2,3,2,4])
 for(let i=0;i<100;i++){
  const qs=paper()
  assert.equal(new Set(qs).size,50)
  assert.deepEqual(titles.map((_,t)=>qs.filter(q=>q.topic===t).length),weights)
 }
})
test('marking handles unanswered, all wrong, pass threshold and optional deductions',()=>{
 const qs=paper(),a=qs.map(q=>q.answer)
 assert.equal(score(qs,a,true).total,100)
 assert.equal(score(qs,a.slice(0,20),true).total,40)
 assert.equal(score(qs,qs.map(()=>'?'),true).total,-20)
 const r=[a[0],null,'?']
 assert.deepEqual(score(qs,r,true),{right:1,wrong:1,blank:48,total:1.6})
 assert.equal(score(qs,r,false).total,2)
})
test('all 20 half-mark typing boundaries, with no early rounding',()=>{
 for(const ne of [false,true]){
  const cut=ne?[18,35,53,70,88,105,123,140,158,175]:[20,40,60,80,100,120,140,160,180,200]
  cut.forEach((n,i)=>{assert.equal(marks(n,ne),(i+1)/2);assert.equal(marks(n-1,ne),i/2)})
  assert.equal(marks(250,ne),5)
 }
})
test('passage length, punctuation, normalization and all key sequences',()=>{
 for(const ne of [true,false]){
  const text=passage(ne),n=200
  assert.equal(text.split(' ').length,n)
  assert.equal(compare(text,text).correct,n)
  if(ne)for(const layout of ['traditional','preeti','romanized'])assert.equal(compare(text,compile(text,layout).keys,layout).correct,n)
 }
 assert.equal(compare('Hello, there.','Hello there.').correct,1)
 assert.equal(compare('one two three','one three').correct,2)
 assert.equal(compare('one two three','one extra two three').correct,3)
 assert.equal(compare('पानी हो।','').correct,0)
})
test('all office datasets and scoring totals',()=>{
 assert.equal(points.reduce((a,b)=>a+b),40)
 for(let n=1;n<=29;n++){
 const l=lab(n);assert.equal(l.total,6800+100*n);assert.equal(l.due.filter(x=>x>0).length,3)
 }
})
test('application flow with simulated elements, storage and timers',async()=>{
 const elements={},memory={},doc={querySelector(s){return elements[s]??={value:'',focus(){},classList:{toggle(){}}}},querySelectorAll(){return []},body:{classList:{toggle(){}}},addEventListener(){}}
 Object.assign(globalThis,{document:doc,window:{scrollTo(){}},location:{hash:''},localStorage:{getItem:k=>memory[k],setItem:(k,v)=>memory[k]=v},confirm:()=>true})
 await import('./prep.js')
 const screen=elements['#screen']
 const click=act=>screen.onclick({target:{closest:sel=>sel==='a'?null:{dataset:{act}}}})
 const goto=h=>{location.hash='#'+h;window.onhashchange()}
 assert.match(screen.innerHTML,/Study plan/)
 for(let i=0;i<13;i++){goto('study/'+i);click('topic');click('answer:0');assert.match(screen.innerHTML,/Reference ↗/)}
 goto('quiz');click('exam');click('answer:1');click('go:1');click('flag')
 assert.doesNotMatch(screen.innerHTML,/Reference ↗/);click('submit')
 assert.match(screen.innerHTML,/49 unanswered/)
 goto('lab');click('drills');click('examples');assert.match(elements['#feedback0'].textContent,/3300/)
 goto('lab');click('full');click('end');click('end');assert.match(screen.innerHTML,/scratchpad/)
 click('end');click('grade');assert.match(screen.innerHTML,/0\/50/)
 goto('oral');click('next');goto('review');assert.match(screen.innerHTML,/Practical/)
 goto('typing');click('en');click('end');assert.match(screen.innerHTML,/correct WPM/)
 goto('home');assert.ok(memory['akshar-prep-v1'])
})
test('prep resources and tutor in both manifests',()=>{
 for(const file of ['build.mjs','server.mjs'])for(const asset of ['tutor.html','prep.js','bank.js','model.js','course.js','prep.css'])assert.ok(readFileSync(file,'utf8').includes(asset))
})


test('written and practical deadlines include elapsed time after a suspended tab',async()=>{
 const els={},loc={hash:''}
 let now=0,tick
 const original=Date.now,interval=globalThis.setInterval
 try{
  Date.now=()=>now
  globalThis.setInterval=fn=>{tick=fn}
  globalThis.location=loc
  globalThis.document.querySelector=k=>els[k]??={focus(){},value:''}
  await import('./prep.js?timed')
  const screen=els['#screen']
  const go=h=>{loc.hash='#'+h;window.onhashchange()}
  const click=act=>screen.onclick({target:{closest:sel=>sel==='a'?null:{dataset:{act}}}})
  go('quiz');click('exam');now=2700000;tick()
  assert.match(screen.innerHTML,/50 unanswered/)
  go('typing');click('en')
  const wrap=els['#pass-wrap'],entry=els['#entry']
  Object.assign(wrap,{clientHeight:400,scrollTop:0,getBoundingClientRect:()=>({top:100})})
  let y=450
  els['#position'].getBoundingClientRect=()=>({top:y})
  entry.id='entry'
  entry.value=' '
  screen.oninput({target:entry})
  assert.equal(els['#clock'].textContent,'5:00')
  assert.equal(wrap.scrollTop,210)
  y=30
  entry.value='xyz'
  screen.oninput({target:entry})
  assert.equal(wrap.scrollTop,0)
  assert.match(els['#copy-line'].innerHTML,/class="miss">xyz/)
  now+=300000;tick()
  assert.match(screen.innerHTML,/correct WPM/)
  entry.value=''
  go('typing');click('ne')
  entry.value='kkk '
  screen.oninput({target:entry})
  assert.match(els['#copy-line'].innerHTML,/class="miss">ककक/)
  now+=300000;tick()
  assert.match(screen.innerHTML,/→ ककक/)
  entry.value=''
  go('lab');click('full');screen.oninput({target:{id:'entry',value:'x'}});now+=300000;tick()
  assert.match(screen.innerHTML,/ENGLISH/)
  screen.oninput({target:{id:'entry',value:'x'}});now+=400000;tick();assert.match(screen.innerHTML,/scratchpad/)
  assert.equal(els['#clock'].textContent,'33:20')
  now+=2000000;tick();assert.match(screen.innerHTML,/Check your files/)
 } finally{Date.now=original;globalThis.setInterval=interval}
})
