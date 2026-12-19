import {compile,nepaliInput} from './layouts.js'
import {calculate} from './formula.js'
import {learning} from './learning.js'
import {cleanProgress} from './progress.js'
import {titles,weights,bank,sources} from './bank.js'
import {days,topics,guide,interview} from './course.js'
import {shuffle,paper,score,marks,compare,passage,newsLinks,tasks,points,lab} from './model.js'
const $=sel=>document.querySelector(sel),root=$('#screen')
const key='akshar-prep-v1'
function readProgress(){
 try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}
}
const state=cleanProgress(readProgress())
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{document.querySelector('footer').textContent='Storage unavailable. Export your progress before closing this tab.'}
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(text,action,cls='')=>'<button class="'+cls+'" data-act="'+action+'">'+text+'</button>'
const link=(text,to,cls='')=>'<a class="'+cls+'" href="'+to+'">'+text+'</a>'
const heading=(label,title,detail='')=>'<small>'+label+'</small><h1>'+title+'</h1><p>'+detail+'</p>'
const card=content=>'<section>'+content+'</section>'
const grid=items=>'<div class="grid">'+items.join('')+'</div>'
const row=content=>'<div class="row">'+content+'</div>'
const box=(label,n)=>'<div><small>'+label+'</small><strong>'+n+'</strong></div>'
const section=(t)=>bank.filter(q=>q.topic===t)
const source=q=>'<a class="source" target="_blank" rel="noopener" href="'+esc(sources[q.src])+'">Reference ↗ · '+new URL(sources[q.src]).hostname+'</a>'
const nav={home:'Overview',study:'Syllabus',quiz:'MCQs',typing:'5-min exam',lab:'Practical',oral:'Interview',review:'Review'}
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
const record=(test,result)=>{state.history.unshift({test,result,date:new Date().toLocaleDateString()});state.history=state.history.slice(0,500);save()}
let sessionSeconds=0
let t=0,idx=0,quiz,full=false,timer,deadline,onEnd,ne,copy,parts=[],set=1,active=false,waitingForType=false,route,inter=0
function show(html){root.innerHTML=html;window.scrollTo(0,0)}
function stop(){clearInterval(timer);active=false;onEnd=null}
function start(seconds,finish){
 stop();active=true;sessionSeconds=seconds;deadline=Date.now()+seconds*1000;onEnd=finish
 timer=setInterval(tick,200);tick()
}
function tick(){
 if(!active)return
 const left=Math.ceil((deadline-Date.now())/1000)
 if(left<=0){const fn=onEnd,expiredAt=deadline;stop();fn();if(active&&full){deadline=expiredAt+sessionSeconds*1000;tick()}return}
 if($('#clock'))$('#clock').textContent=clock(left)
}
function home(){
 const d=state.day,topic=topics[d]??2
 const list=d<10?[['Nepali typing',35,'typing'],['English typing',15,'typing'],[titles[topic]+' · notes & quiz',60,'study/'+topic],['सामान्य ज्ञान',35,'study/0'],['सार्वजनिक व्यवस्थापन',35,'study/1'],['Office exercises',65,'lab'],['Review mistakes',25,'review']]:[['Written mock',45,'quiz'],['Inspect mistakes',45,'review'],['Practical mock',45,'lab'],['Typing drills',40,'typing'],['Revise weak chapters',65,'study'],['Interview rehearsal',30,'oral']]
 const completed=Object.values(state.completed).filter(Boolean).length
 const done=list.reduce((s,[,m],i)=>s+(state.done[d+'-'+i]?m:0),0)
 const last=name=>state.history.find(x=>x.test===name)?.result||'—'
 show('<div class="hero"><div><small>BHARATPUR　/　LEVEL 5　•　भूमि प्रशासन</small><h1>Computer Operator</h1><p>आजको तयारी · Day '+(d+1)+' of 15</p>'+row(link('Start studying →','#study/'+topic,'primary')+link('Learn typing with 3D hands','tutor.html#learn','outline')+link('5-min typing exam','#typing','outline')+link('Take a mock','#quiz','outline'))+'</div><div class="dial" style="--p:'+done/270*100+'%"><div><strong>'+done+'</strong>of 270 min</div></div></div>'+
 '<div class="metrics">'+box('Written',last('Written'))+box('Practical',last('Practical'))+box('Nepali',last('Nepali'))+box('English',last('English'))+'</div>'+
 '<div class="split">'+card(row('<h2>Study plan</h2><select id="day" aria-label="Study day">'+days.map((_,i)=>'<option value="'+i+'" '+(i===d?'selected':'')+'>Day '+(i+1)+'</option>').join('')+'</select>')+'<p>'+days[d]+'</p>'+list.map(([name,m,path],i)=>'<div class="task"><input aria-label="Completed '+name+'" data-check="'+d+'-'+i+'" type="checkbox" '+(state.done[d+'-'+i]?'checked':'')+'>'+link(name,'#'+path)+'<span>'+m+' min →</span></div>').join(''))+
 '<aside>'+card('<small>QUICK PRACTICE</small><h2>अभ्यास कक्ष</h2><p>'+completed+' / 13 chapters reviewed</p>'+[['Bharatpur MCQ guide · PDF','#bharatpur'],['Chapter PDFs & resources','#resources'],['Typing with hand guides','tutor.html#learn'],['Malpot documents','tutor.html#malpot'],['Written exam · 45 min','#quiz'],['Practical exam · 45 min','#lab'],['Mistakes · '+state.errors.length,'#review']].map(([name,path])=>link(name+' ↗',path,'line')).join(''))+card('<small>EXAM NOTE</small><p>Written 40/100 · Practical 25/50 to pass. Interview marks and exam date unconfirmed. Time above counts checked tasks.</p>')+'</aside></div>')
}
const readingFiles=[
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Computer%20Fundamentals%20-%20PDF%20Note%20-%20ComputerOperatorExam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Operating%20System%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Word%20Processing%20%28MS%20Word%29%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Electronic%20Spreadsheet%20%28MS%20Excel%29%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Database%20System%20%28MS%20Access%29%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Presentation%20System%20%28MS%20PowerPoint%29%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Web%20Design%20and%20HTML%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Computer%20Network%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Cyber%20Security%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Hardware%20Maintenance%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf",
 "https://www.computeroperatorexam.com/computer-operator-notes/pdfs/Legislation%20and%20Institutions%20-%20PDF%20Note%20-%20computeroperatorexam.com.pdf"
]
const external=(name,url)=>'<a class="line source" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+' ↗</a>'
function reading(i){
 const general=i<2
 return card('<small>IT STUDY · '+(general?'PAPER I':'UNIT '+String(i-1).padStart(2,'0'))+'</small>'+external((general?'Practice online · ':'Read PDF · ')+titles[i],general?'https://www.computeroperatorexam.com/general-awareness-public-management':readingFiles[i-2])+link('All chapter resources →','#resources'))
}
function guideLink(){
 return card(row('<strong>Bharatpur MCQ guide · v1</strong>'+link('Read PDF →','#bharatpur','primary')))
}
function guideReader(){
 const pdf='Bharatpur-MCQ-v1.pdf'
 show(row(link('← Chapter PDFs','#resources')+link('MCQs','#quiz'))+
 '<h1>Bharatpur MCQ guide</h1>'+
 row('<a class="primary" href="'+pdf+'" target="_blank" rel="noopener">Open full PDF ↗</a><a href="'+pdf+'" download>Download PDF</a>')+
 '<p>Study material · Version 1. If your browser shows only the first page, open the full PDF above.</p>'+
 '<iframe style="height:80vh;padding:0" title="Bharatpur MCQ study guide" src="'+pdf+'#view=FitH"></iframe>')
}
function readingLibrary(){
 const site='https://www.computeroperatorexam.com/'
 show(heading('IT STUDY · ONLINE LIBRARY','Chapter PDFs & resources','Open a source in a new tab. The numbers show the federal practice mix. Return here for revision notes and exercises.')+guideLink()+
 grid(titles.map((name,i)=>card('<small>'+(i<2?'GENERAL':'UNIT '+(i-1))+' · '+weights[i]+' MCQs</small><h2>'+name+'</h2>'+external(i<2?'GK & management practice':'Open chapter PDF',i<2?site+'general-awareness-public-management':readingFiles[i-2])+link('Review chapter →','#study/'+i,'line'))))+
 card('<h2>More from IT Study</h2><p>Check the recruiting body and year before using a paper. Subjective questions are optional revision for this municipal MCQ exam.</p>'+[['Notes directory','computer-operator-notes'],['Syllabus','computer-operator-syllabus'],['MCQ library','computer-operator-mcq'],['Exam sets by institution','institutes'],['Subjective past papers','past-papers']].map(([name,path])=>external(name,site+path)).join('')))
}
function study(){
 const qs=section(t)
 const subgroups=[...new Set(qs.map(q=>q.src))]
 const lesson=learning[t]
 show(heading('FIRST PAPER / 50 MCQs','Syllabus','Choose a chapter. The outline covers the first paper. Practice questions currently cover selected topics only.')+
 '<div class="split reverse">'+card(titles.map((x,i)=>link(x+' <b>'+weights[i]+'</b>','#study/'+i,'line '+(i===t?'selected':''))).join('')+'<p>Numbers show the PSC model question mix.</p>')+
 '<article>'+reading(t)+card('<small>REVISION NOTES · '+qs.length+' QUESTIONS</small><h2>'+titles[t]+'</h2>'+guide[t].map(x=>'<p>'+x+'</p>').join('')+row(btn('Practice chapter','topic','primary')+link('PSC syllabus ↗',sources.psc+'#page='+([3,3,4,4,4,5,5,5,5,6,6,6,7][t])))+(t<2?'<h3>Focused sets</h3>'+row(subgroups.map(k=>btn(({con:'संविधान',sdg:'SDGs',geo:'Heritage',ntb:'भूगोल',chart:'UN agencies',nic:t?'संवैधानिक निकाय':'अनुसूची',hist:'इतिहास',economy:'योजना',org:'SAARC',regional:'BIMSTEC',food:'पोषण',science:'Science',charter:'सुशासन',cs:'निजामती सेवा',rti:'सूचनाको हक'})[k]||k,'focus:'+k)).join('')):'')+row(btn(state.completed[t]?'✓ Chapter reviewed':'Mark chapter reviewed','complete'))+'<h3>My notes</h3><textarea id="notes" placeholder="Saved automatically on this browser">'+esc(state.notes[t]||'')+'</textarea>')+
 card('<h2>'+lesson.title+'</h2><table><tbody>'+lesson.rows.map(([term,meaning])=>'<tr><th scope="row">'+esc(term)+'</th><td>'+esc(meaning)+'</td></tr>').join('')+'</tbody></table><h3>Worked example</h3><p>'+esc(lesson.example)+'</p><h3>Common mistake</h3><p>'+esc(lesson.trap)+'</p>')+card('<h2>Recall cards</h2>'+qs.map(q=>'<details><summary>'+esc(q.question)+'</summary><p>'+esc(q.explanation)+'</p>'+source(q)+'</details>').join(''))+'</article></div>')
}
function quizHome(){
 show(guideLink()+card('<small>पुराना प्रश्नपत्र · EXTERNAL ARCHIVES</small><h2>Computer Operator papers & books</h2>'+btn('Scribd · 18-question answer sheet','scribd','primary')+'<p>Open a listing and select View. These third-party listings have no verified answer key here. The federal papers may differ from Bharatpur.</p>'+
 [['नेपाल विविध · २०८२/०२/०३',3],['नेपाल विविध · २०८१/०२/०४',4],['संघीय संसद · २०८२/०२/०९ · separate service',2]].map(([name,id])=>'<a class="line" target="_blank" rel="noopener" href="https://www.loksewabishes.com/resources/default-'+id+'">'+name+' ↗</a>').join('')+
 '<details><summary>Preparation books</summary><p>Computer Operator (प्रथम पत्र, द्वितीय पत्र) — Jhanak Thapa, Mitra Prasad Ghimire and Suresh Singhi. Focus on Paper I for this written test.</p><p>कम्प्युटर सीप परीक्षण र अन्तर्वार्ता तयारी — Devraj Luitel and Nakendra Bahadur Thapa.</p><a class="line" target="_blank" rel="noopener" href="https://www.hamropustak.com/category/computer-operator-loksewa">View book listings ↗</a></details>')+
 heading('WRITTEN • 100 MARKS','Choose your practice','The 392 existing MCQs below are AI-written practice questions. No past-paper questions are included in these scores. See Sources & exam rules for coverage. Questions may repeat between tests.')+grid([
 card('<small>45 MINUTES</small><h2>Written mock</h2><p>10 GK + 10 management + 30 computer. Two marks each. Pass at 40.</p><label><input type="checkbox" id="penalty" '+(state.penalty?'checked':'')+'> −0.4 per wrong answer</label><p>Optional PSC rule. Not confirmed by Bharatpur. Blanks score zero.</p><label>Mock paper <select id="mock-set"><option value="0">Random</option>'+Array.from({length:20},(_,i)=>'<option value="'+(i+1)+'">Set '+(i+1)+'</option>').join('')+'</select></label>'+btn('Start exam','exam','primary')),
 card('<small>UNTIMED</small><h2>Quick practice</h2><p>Ten questions with immediate explanations and source links.</p>'+btn('Mixed questions','mixed','primary')+link('Choose a chapter →','#study','line')),
 card('<small>PERSONAL SETS</small><h2>Revise</h2><p>'+state.errors.length+' missed · '+state.stars.length+' bookmarked</p>'+btn('Missed questions','errors')+btn('Bookmarks','stars'))])+
 '<h2>Question bank · '+bank.length+'</h2>'+grid(titles.map((x,i)=>card('<small>'+section(i).length+' QUESTIONS</small><h3>'+x+'</h3>'+btn('Practice →','chapter:'+i)))))
}
function begin(qs,exam=false){
 if(!qs.length)return alert('No questions in this list yet.')
 quiz={qs,exam,options:qs.map(q=>shuffle(q.options)),answers:[],flags:new Set()}
 idx=0;draw();if(exam)start(2700,finish)
}
function draw(){
 const {qs,exam,answers,options,flags}=quiz,q=qs[idx],a=answers[idx],reveal=!exam&&a!=null
 show(row('<small>'+titles[q.topic]+' · '+(idx+1)+' / '+qs.length+'</small>'+(exam?'<strong id="clock"></strong>':''))+
 '<div class="split">'+card(row(btn(state.stars.includes(q.id)?'★ Saved':'☆ Save','star')+btn(flags.has(idx)?'Unflag':'Flag','flag'))+
 '<h2>'+esc(q.question)+'</h2>'+options[idx].map((o,j)=>btn('ABCD'[j]+'　'+esc(o),'answer:'+j,'answer '+(reveal&&o===q.answer?'good':a===o?reveal?'bad':'selected':''))).join('')+
 (reveal?'<p>'+(a===q.answer?'Correct. ':'Review. ')+esc(q.explanation)+'</p>'+source(q):'')+
 row((idx?btn('← Previous','go:'+(idx-1)):'')+(exam?btn('Clear','clear'):'')+(idx+1<qs.length?btn('Next →','go:'+(idx+1),'primary'):btn('Submit','submit','primary'))))+
 card('<h3>'+answers.filter(Boolean).length+' answered</h3><div class="numbers">'+qs.map((_,i)=>btn((i+1)+(flags.has(i)?' ⚑':''),'go:'+i,(i===idx?'current ':'')+(answers[i]?'selected':''))).join('')+'</div>'+btn('Finish & review','submit'))+'</div>')
 tick()
}
function finish(){
 stop()
 const {qs,answers,exam}=quiz,r=score(qs,answers,exam&&state.penalty)
 qs.forEach((q,i)=>{
 const ok=answers[i]===q.answer
 state.revisions[q.id]=Date.now()+(ok?3:1)*86400000
 const s=state.stats[q.topic]??=[0,0];s[0]+=Number(ok);s[1]++
 if(ok)state.errors=state.errors.filter(x=>x!==q.id)
 else if(!state.errors.includes(q.id))state.errors.push(q.id)
 })
 record(exam?'Written':'Practice',r.total+'/'+qs.length*2)
 show(heading(exam?'WRITTEN · '+(r.total>=40?'PASS':'BELOW PASS MARK'):'PRACTICE',r.total+' / '+qs.length*2,r.right+' correct · '+r.wrong+' wrong · '+r.blank+' unanswered')+row(btn('Retry misses','errors')+link('New session','#quiz','primary'))+qs.map((q,i)=>card('<small>'+titles[q.topic]+'</small><h3>'+esc(q.question)+'</h3><p class="'+(answers[i]===q.answer?'good':'bad')+'">Your answer · '+esc(answers[i]??'Skipped')+'</p><p>'+esc(q.explanation)+'</p>'+source(q))).join(''))
 quiz=null
}

function layouts(){
 return '<label>Nepali input <select id="layout">'+Object.entries({native:'Nepali Unicode / Romanized',preeti:'Preeti key drill',traditional:'Traditional key drill',romanized:'Romanized key drill'}).map(([v,x])=>'<option value="'+v+'" '+(state.layout===v?'selected':'')+'>'+x+'</option>').join('')+'</select></label><p>Use your Nepali keyboard or type Romanized keys (k → क, ki → कि). For key drills, use a US keyboard. Bharatpur has not specified a layout.</p>'
}
function typing(){
 show(heading('५ मिनेट • FIVE MINUTES','Typing practice','Learn at your own pace with animated hands, or take a five-minute exam in Nepali or English.')+
 grid([card('<small>GUIDED LESSONS</small><h2>Learn Nepali typing</h2><p>Follow the animated 3D hands on the keyboard. Practise each finger, then try stories, letters and Malpot documents.</p>'+link('Learn with 3D hands','tutor.html#learn','primary')+link('Reading room →','tutor.html#library','line')+link('Typing history →','tutor.html#progress','line')),card('<small>200 WORDS · 5 MINUTES</small><h2>नेपाली</h2>'+layouts()+btn('Start Nepali','ne','primary')),card('<small>200 WORDS · 5 MINUTES</small><h2>English</h2><p>Use an English keyboard. The timer begins when you type your first character.</p>'+btn('Start English','en','primary')+btn('Guided drills','englishLesson'))]))
}
let examWords
function examInput(value){
 return ne&&state.layout==='native'?nepaliInput(value):value.normalize('NFC')
}
function examDisplay(value){
 return ne&&state.layout!=='native'?nepaliInput(value,state.layout):value
}
function paintCopy(entry){
 const before=examInput(entry.value.slice(0,entry.selectionStart??entry.value.length))
 const typed=examInput(entry.value).match(/\S+/g)||[]
 const index=(before.match(/\S+\s+/g)||[]).length
 const offset=before.match(/\S+$/)?.[0].length||0
 const cursor='<i id="position" aria-hidden="true"></i>'
 $('#count').textContent=typed.length+' / 200 words'
 $('#copy-line').innerHTML=examWords.map(({text,keys,units},i)=>{
  const value=typed[i]||''
  let html=esc(text)
  if(value===keys)html='<span class="hit">'+html+'</span>'
  else if(value && (i<typed.length-1||/\s$/.test(entry.value)||!keys.startsWith(value))){
   html='<span class="miss">'+esc(examDisplay(value))+'</span>'
  }else if(value){
   const done=units.filter(u=>u.end<=value.length).map(u=>u.text).join('')
   html='<span class="hit">'+esc(done)+'</span>'+esc(text.slice(done.length))
   if(i===index && offset===value.length)html=html.replace('</span>','</span>'+cursor)
  }
  if(i===index && !html.includes(cursor)){
   if(!offset)html=cursor+html
   else if(offset===value.length)html+=cursor
   else html=html.replace('>'+esc(examDisplay(value))+'<','>'+esc(examDisplay(value.slice(0,offset)))+cursor+esc(examDisplay(value.slice(offset)))+'<')
   if(!html.includes(cursor))html+=cursor
  }
  return '<span class="exam-word">'+html+'</span>'
 }).join(' ')+(index>=examWords.length?cursor:'')
 followPosition()
}
function followPosition(){
 const caret=$('#position'), wrap=$('#pass-wrap')
 if(!caret?.getBoundingClientRect||!wrap)return
 const y=caret.getBoundingClientRect().top-wrap.getBoundingClientRect().top
 if(y<12||y>wrap.clientHeight*.68)wrap.scrollTop+=y-wrap.clientHeight*.35
}
function typeTest(isNe){
 ne=isNe;copy=passage(ne)
 const segmenter=new Intl.Segmenter(ne?'ne':'en',{granularity:'grapheme'})
 examWords=copy.trim().split(/\s+/).map(text=>{
  if(ne&&state.layout!=='native')return compile(text,state.layout)
  const units=Array.from(segmenter.segment(text),({segment,index})=>({text:segment,end:index+segment.length}))
  return {text,keys:text,units}
 })
 show(row('<small>'+(ne?'नेपाली · '+state.layout:'ENGLISH')+' · 200 WORDS / 5 MINUTES</small><strong id="clock"></strong>')+card('<p class="news-note">Start typing to begin the timer. Mistakes appear in red. Sources: '+newsLinks.map(x=>'<a target="_blank" rel="noopener" href="'+esc(x[1])+'">'+esc(x[0])+' ↗</a>').join(' · ')+'</p><div class="pass-wrap" id="pass-wrap"><div id="copy-line"></div><textarea autocapitalize="off" autocomplete="off" spellcheck="false" id="entry" aria-label="Type over the 200 word passage" maxlength="3200" placeholder="Start typing over the passage…"></textarea></div>'+row('<span id="count">0 / 200 words</span>'+btn('Finish early','end','primary'))))
 $('#entry').onpaste=e=>e.preventDefault();$('#entry').ondrop=e=>e.preventDefault();$('#entry').focus();waitingForType=true;active=false;$('#clock').textContent='5:00'
 const entry=$('#entry')
 $('#pass-wrap').onclick=()=>entry.focus({preventScroll:true})
 entry.onselectionchange=()=>{if(entry.isConnected)paintCopy(entry)}
 paintCopy(entry)
}
function endType(){
 stop()
 const r=compare(copy,examInput($('#entry').value),ne?state.layout:'native'),m=marks(r.correct,ne),name=ne?'Nepali':'English'
 record(name,r.correct/5+' WPM')
 const recap=card('<h2>'+name+' · '+m+'/5</h2><p>'+r.correct+' correct of '+r.typed+' typed · '+r.correct/5+' correct WPM (fixed 5 min)</p><p>Practice estimate. Unattempted words earn no credit. Expected → entered</p>'+r.missed.map(x=>'<div>'+esc(x[0]+' → '+examDisplay(x[1]))+'</div>').join(''))
 if(full){parts.push({m,recap});if(ne)typeTest(false);else workspace();return}
 show(recap+btn('Back to typing','back'))
}
function labHome(){
 show(heading('PRACTICAL • 50 MARKS','Practical lab','Use your office applications alongside this page. Prepare a folder and open the applications first. The two typing tests run consecutively, then you have 35 minutes for five files.')+
 grid([card('<small>FULL SESSION</small><h2>45-minute mock</h2>'+layouts()+btn('Start practical','full','primary')),card('<small>FILES ONLY</small><h2>Office practice</h2><p>Use fictional records. Check your work against the rubric at the end. The browser cannot inspect your saved Office files.</p><label>Dataset <select id="set">'+Array.from({length:30},(_,i)=>'<option '+(i+1===set?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select></label>'+btn('Start 35 min','files')+btn('Excel & SQL drills','drills')),card('<small>MARKING</small><h2>Practice rubric</h2>'+tasks.map((x,i)=>'<div class="line">'+x+' · '+points[i]+'</div>').join('')+'<p>Self-assessed. Only the typing portion is scored automatically.</p>')]))
}
function workspace(){
 const l=lab(set)
 show(row('<h2>'+l.title+'</h2><strong id="clock"></strong>')+card('<small>FICTIONAL DATA • AMOUNTS IN NPR</small><table><tr><th>Owner</th><th>Tax</th><th>Paid</th><th>Due</th></tr>'+l.rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'<td>?</td></tr>').join('')+'</table>'+btn('Get CSV','csv'))+
 grid(['Create an A4 notice with the title above, आजको मिति, a short Nepali service notice, a bordered table of the four entries, signature line and page number. Save notice.docx.',
 'Compute Due in D2 and fill down. Add a total, use IF for Paid or Pending, highlight positive balances and chart owner vs due. Save tax.xlsx.',
 'Create Payments with ID as primary key and numeric amount fields. Enter four rows. Build a query for Tax > Paid, an entry form and an unpaid report. Save records.accdb in Access or use an equivalent database.',
 'Save three slides as ward.pptx. Include title, a summary chart and next steps. Apply a theme and a transition.',
 'Build a complete HTML page with the title, a heading, table with column headers, link to the municipal site and a labelled input. Use the scratchpad below or your editor.'].map((x,i)=>card('<small>'+points[i]+' MARKS</small><h2>'+tasks[i]+'</h2><p>'+x+'</p>')))+
 card('<h2>HTML scratchpad</h2><textarea spellcheck="false" id="code" aria-label="HTML code"></textarea>'+row(btn('Preview','preview')+btn('Save HTML','download'))+'<iframe sandbox title="HTML preview"></iframe>')+btn('Finish & self-assess','end','primary'))
 start(2100,assess)
}
function assess(){
 stop()
 const l=lab(set),code=$('#code').value
 const rubrics=[
 ['A4 & centered title','Date and notice in Nepali','Four correct records','Borders and alignment','Signature line','Page number and saved file'],
 ['D2 =B2-C2, filled down','Due: '+l.due.join(', '),'=SUM(D2:D5) gives '+l.total,'=IF(D2=0,"Paid","Pending") filled down','Positive balances highlighted','Owner vs due chart and saved file'],
 ['Numeric fields & primary key','Four rows','Query Tax > Paid','Three matches: Asha, Mina, Suman','Form','Report on unpaid entries'],
 ['Title slide','Accurate summary chart','Next steps','Consistent theme','Transition and saved file'],
 ['HTML structure & title','Heading','Headers and four records','Municipal link','Label connected to input']]
 show(heading('UNOFFICIAL RUBRIC','Check your files','Tick completed items only. Skills marks are your own estimate.')+parts.map(p=>p.recap).join('')+
 (code?card('<pre>'+esc(code)+'</pre>'+btn('Save HTML','download')):'')+
 grid(rubrics.map((rs,i)=>card('<h2>'+tasks[i]+'</h2>'+rs.map(r=>'<label class="line"><input class="rubric" type="checkbox" value="'+(points[i]/rs.length)+'"> '+esc(r)+' (+'+points[i]/rs.length+')</label>').join(''))))+btn('Save score','grade','primary'))
}
function oral(){
 const [q,a,category='Getting started']=interview[inter]
 show(heading('INTERVIEW / '+(inter+1)+' OF '+interview.length,'अन्तर्वार्ता अभ्यास','Speak for one minute, then compare your response. These are practice prompts, not official answers.')+
 card('<label>Choose a question<select id="interview-select">'+interview.map(([question],i)=>'<option value="'+i+'" '+(i===inter?'selected':'')+'>'+(i+1)+'. '+esc(question)+'</option>').join('')+'</select></label><small>'+category+'</small><h2>'+q+'</h2>'+row(btn('Start 60 seconds','speak')+'<strong id="clock"></strong>')+'<textarea placeholder="Key points for your answer" aria-label="Answer notes" id="response">'+esc(state.notes['i'+inter]||'')+'</textarea><details><summary>Show suggested points</summary><p>'+a+'</p></details><p>Did you answer directly, use a real example and explain the next step?</p>'+row(btn('Random','random')+btn('Next question →','next','primary'))))
}
function review(){
 const stats=Object.entries(state.stats).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])
 show(heading('YOUR PROGRESS','Review desk','Saved on this browser. Accuracy includes skipped questions in submitted sets.')+row(btn('Mistakes · '+state.errors.length,'errors','primary')+btn('Saved · '+state.stars.length,'stars')+btn('Due reviews · '+due().length,'due')+btn('Export progress','backup')+btn('Restore backup','restore')+'<input type="file" accept="application/json,.json" id="restore-file" hidden>')+
 grid([card('<h2>Weakest first</h2>'+stats.map(([i,[a,b]])=>link(titles[i]+' · '+a+'/'+b,'#study/'+i,'line')).join('')+(stats.length?'':'Submit a quiz to see accuracy.')),card('<h2>Session history</h2>'+state.history.map(x=>'<div class="line">'+esc(x.test)+' · '+esc(x.result)+'<small>'+esc(x.date)+'</small></div>').join(''))]))
}
function download(filename,content){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'application/octet-stream'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function render(){
 stop();quiz=null;full=false;parts=[]
 const [path,num]=location.hash.slice(1).split('/')
 route=path==='bharatpur'?'bharatpur':path==='resources'?'resources':path==='sources'?'sources':Object.hasOwn(nav,path)?path:'home'
 t=titles[Number(num)]?Number(num):0
 $('#nav').innerHTML=Object.entries(nav).map(([k,x])=> (k==='typing'?link('Learn','tutor.html#learn'):'')+link(x,'#'+k,k===route?'selected':'')).join('')
 ;({home,study,quiz:quizHome,typing,lab:labHome,oral,review,bharatpur:guideReader,resources:readingLibrary,sources:sourceDesk})[route]()
}
root.onbeforeinput=e=>{
 if(active&&Date.now()>=deadline){e.preventDefault();tick()}
}
root.oninput=e=>{
 const el=e.target
 if(el.id==='notes')state.notes[t]=el.value
 else if(el.id==='response')state.notes['i'+inter]=el.value
 else if(el.id==='entry'){if(waitingForType&&el.value.trim()){waitingForType=false;start(300,endType)}paintCopy(el);return}
 else return
 save()
}
root.onchange=async e=>{
 const el=e.target
 if(el.id==='restore-file'){
  const file=el.files?.[0];if(!file)return
  try{
   if(file.size>3000000)throw new Error('Backup must be smaller than 3 MB.')
   const value=JSON.parse(await file.text())
   if(!value||!Array.isArray(value.history)||!Array.isArray(value.stars))throw new Error('This is not an Akshar progress backup.')
   if(!confirm('Replace this browser’s exam progress with the backup? Export first if you need to retain both.'))return
   Object.assign(state,cleanProgress(value));save();render()
  }catch(error){alert(error.message)}
  return
 }
 if(el.id==='layout')state.layout=el.value
 if(el.id==='interview-select'){stop();inter=+el.value;oral()}
 if(el.id==='set')set=+el.value
 if(el.id==='day')state.day=+el.value
 if(el.id==='penalty')state.penalty=el.checked
 if(el.dataset.check)state.done[el.dataset.check]=el.checked
 save();if(route==='home')home()
}
root.onclick=e=>{
 const a=e.target.closest('a')
 if(a&&a.hash===location.hash&&a.pathname===location.pathname){e.preventDefault();render();return}
 const b=e.target.closest('[data-act]');if(!b)return
 if(active&&Date.now()>=deadline){tick();return}
 const [action,arg]=b.dataset.act.split(':'),n=+arg
 switch(action){
 case 'library':readingLibrary();break
 case 'scribd':scribdPractice();break
 case 'complete':state.completed[t]=!state.completed[t];save();study();break
 case 'restore':$('#restore-file').click();break
 case 'drills':drills();break
 case 'englishLesson':englishLesson();break
 case 'formulas':case 'examples':checkFormulas(action==='examples');break
 case 'chapter':t=n
 case 'topic':begin(shuffle(section(t)));break
 case 'focus':begin(shuffle(section(t).filter(q=>q.src===arg)));break
 case 'mixed':begin(shuffle(bank).slice(0,10));break
 case 'due':begin(shuffle(due()));break
 case 'exam':begin(paper(Number($('#mock-set')?.value)||undefined),true);break
 case 'errors':case 'stars':begin(shuffle(bank.filter(q=>state[action].includes(q.id))));break
 case 'go':idx=n;draw();break
 case 'flag':if(quiz.flags.has(idx))quiz.flags.delete(idx);else quiz.flags.add(idx);draw();break
 case 'star':{const id=quiz.qs[idx].id;state.stars=state.stars.includes(id)?state.stars.filter(x=>x!==id):[...state.stars,id];save();draw();break}
 case 'answer':if(quiz.exam||quiz.answers[idx]==null)quiz.answers[idx]=quiz.options[idx][n];draw();break
 case 'clear':quiz.answers[idx]=null;draw();break
 case 'submit':if(confirm('Submit now? Skipped questions will be added to review.'))finish();break
 case 'ne':case 'en':typeTest(action==='ne');break
 case 'end':if(confirm('Finish this section now?')){const fn=onEnd||endType;waitingForType=false;stop();fn()}break
 case 'back':render();break
 case 'full':full=true;typeTest(true);break
 case 'files':workspace();break
 case 'csv':download('tax.csv','Owner,Tax,Paid,Due\n'+lab(set).rows.map(r=>r.join(',')+',').join('\n'));break
 case 'preview':$('iframe').srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'">'+$('#code').value;break
 case 'download':download('practice.html',$('#code')?.value??$('pre').textContent);break
 case 'grade':{
 const total=[...document.querySelectorAll('.rubric:checked')].reduce((s,x)=>s+Number(x.value),0)+parts.reduce((s,p)=>s+p.m,0)
 const result=total+'/'+(full?50:40);record(full?'Practical':'Office',result)
 show(heading('SELF-ASSESSED',result,'Saved to your review desk.')+btn('Back to lab','back'));break}
 case 'random':case 'next':stop();inter=(inter+(action==='random'?1+Math.floor(Math.random()*(interview.length-1)):1))%interview.length;oral();break
 case 'speak':start(60,()=>$('#clock').textContent='Time up');break
 case 'backup':download('akshar.json',JSON.stringify(state,null,2));break
 }
}
document.onkeydown=e=>{if(quiz&&/^[1-4]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey)root.querySelectorAll('.answer')[+e.key-1]?.click()}
document.body.classList.toggle('dark',!!state.dark)
$('#theme').onclick=()=>{state.dark=document.body.classList.toggle('dark');save()}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a?.hash==='#screen'){e.preventDefault();root.focus();return}
 if(!a||a.target==='_blank')return
 if((active||quiz)&&!confirm('Leave this session? Unsubmitted work will be lost.')){e.preventDefault();e.stopPropagation();return}
 if(a.pathname===location.pathname&&a.hash===location.hash){e.preventDefault();e.stopPropagation();render()}
},true)
window.onhashchange=render
window.onbeforeunload=e=>{if(active){e.preventDefault();e.returnValue=true}}
document.addEventListener('visibilitychange',tick)
render()


function drills(){
 const data=lab(set)
 show(heading('SKILL PRACTICE','Excel & database drills','Use the fictional payments below. Try formulas using cells, arithmetic, SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, COUNTIF, SUMIF, ABS and ROUND. This is a limited trainer. Confirm unsupported Excel features in the real application.')+
 card('<table><tr><th></th><th>A · Owner</th><th>B · Tax</th><th>C · Paid</th><th>D · Due</th></tr>'+data.rows.map((r,i)=>'<tr><th>'+(i+2)+'</th>'+r.map(x=>'<td>'+x+'</td>').join('')+'<td>'+data.due[i]+'</td></tr>').join('')+'</table>')+
 grid(['Calculate D2 by subtracting Paid from Tax using cell references.','Total D2 through D5 with SUM.','Mean of the four tax amounts with AVERAGE.','Use COUNTIF to count balances greater than zero.','Use IF on D2 to return "Paid" for zero, "Pending" otherwise.','From Payments, select all columns where Tax exceeds Paid. Use SQL.'].map((s,i)=>card('<label>'+s+'<input class="formula" id="f'+i+'" spellcheck="false" placeholder="'+(i===5?'SELECT …':'=')+'"></label><p id="feedback'+i+'"></p>')))+row(btn('Check answers','formulas','primary')+btn('Show examples','examples')+btn('Back to lab','back')))
}
function checkFormulas(examples){
 const data=lab(set)
 const values=[data.due[0],data.total,data.rows.reduce((n,r)=>n+r[1],0)/4,3,'Pending','Asha, Mina, Suman']
 const accepted=[['=B2-C2'],['=SUM(D2:D5)'],['=AVERAGE(B2:B5)'],['=COUNTIF(D2:D5,">0")'],['=IF(D2=0,"Paid","Pending")','=IF(D2>0,"Pending","Paid")'],['SELECT * FROM Payments WHERE Tax > Paid','SELECT * FROM Payments WHERE Paid < Tax']]
 const cells={}
 data.rows.forEach((r,i)=>{cells['A'+(i+2)]=r[0];cells['B'+(i+2)]=r[1];cells['C'+(i+2)]=r[2];cells['D'+(i+2)]=data.due[i]})
 accepted.forEach((choices,i)=>{
  const out=$('#feedback'+i),input=$('#f'+i).value
  if(examples){out.textContent=choices[0]+' → '+values[i];out.className='';return}
  try{
   if(i===5){
    const sql=input.trim().replace(/;$/,'').replace(/\s+/g,' ').toUpperCase()
    const valid=/^SELECT \* FROM PAYMENTS WHERE (TAX\s*>\s*PAID|PAID\s*<\s*TAX)$/.test(sql)
    out.textContent=valid?'Matched · Asha, Mina, Suman':'Use SELECT * FROM Payments with a comparison of Tax and Paid.'
    out.className=valid?'good':'bad';return
   }
   const result=calculate(input,cells)
   const expected=values[i],equal=typeof expected==='number'?Math.abs(result-expected)<0.000001:result===expected
   out.textContent='Result · '+result+(equal?' ✓':' · Expected '+expected)
   out.className=equal?'good':'bad'
  }catch(error){out.textContent=error.message;out.className='bad'}
 })
}
function englishLesson(){
 const lines=['asdf jkl; sad fall ask flask desk salad','top row type write quote quick upper power','move back comma civil box zone next','Ward 12, File 37. Receipt No. 805.','Please confirm the application number before saving the record.','The land record contains the name of the owner, the plot number and the date of registration.']
 show(heading('ENGLISH / GUIDED','Accuracy drills','Copy each line exactly. A green result means every character matches.')+lines.map(x=>card('<h3>'+x+'</h3><input class="formula drill" autocomplete="off" spellcheck="false" aria-label="Copy '+x+'"><p></p>')).join('')+btn('Start five-minute test','en','primary'))
 for(const input of root.querySelectorAll('.drill'))input.oninput=()=>{
 const expected=input.previousElementSibling.textContent
 const result=input.nextElementSibling
 let i=0;while(i<input.value.length&&input.value[i]===expected[i])i++
 result.textContent=i<input.value.length?'Review character '+(i+1):i===expected.length?'Complete':i+' / '+expected.length
 result.className=i<input.value.length?'bad':'good'
 }
}


function due(){return bank.filter(q=>state.revisions[q.id]&&state.revisions[q.id]<=Date.now())}
function sourceDesk(){
 const gaps=['Current events, population and economic indicators','Office procedures, budget, audit and ministry duties','Generations, multimedia and disk structure','Windows settings and accessories','Tables, proofing and document protection','Charts, subtotals and import/export','Validation and indexes','Layouts and graphics','CMS, CSS, RSS and government social media','Topologies, cables and cloud services','IPS and mail filtering','BIOS, connectors and driver installation','Policy details, directives and institutional changes']
 show(heading('BHARATPUR · 14/083/84','Sources & exam rules','The revised municipal notice includes written, practical and interview stages.')+
 card('<h2>Municipal requirements</h2><p>Written · 45 minutes, 20 general knowledge and management questions plus 30 computer questions. Each carries 2 marks. Pass at 40/100.</p><p>Practical · 45 minutes, pass at 25/50. The supplied notice gives no interview marks, keyboard layout or exam date.</p>')+
 card('<h2>Federal practice model</h2><p>10 GK and 10 management questions. The optional 0.4 deduction is off by default. Confirm the applicable marking instructions on exam day.</p><p>Two five-minute typing tests worth five marks each, then 35 minutes for Word, Excel, database, presentation and HTML. Office work is self-assessed.</p>'+link('PSC syllabus · pages 3–7 and 11–12 ↗',sources.psc,'line'))+
 heading('COVERAGE',bank.length+' practice questions','Source comparisons through 16 December 2026. These original questions have no independent certification. Check amendments and recent events before the exam. Each chapter lists areas needing additional study.')+
 grid(titles.map((name,i)=>card('<h3>'+name+' · '+section(i).length+'</h3><p>Study further — '+gaps[i]+'</p>'+link('Study chapter →','#study/'+i,'line')+[...new Set(section(i).map(q=>q.src))].map(k=>'<a class="line source" target="_blank" rel="noopener" href="'+esc(sources[k])+'">'+esc(k)+' · '+new URL(sources[k]).hostname+' ↗</a>').join('')))))
}

function scribdPractice(){
 const word=sources.word,excel='https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel'
 const history='https://ai.stanford.edu/~nilsson/QAI/qai.pdf#page=349'
 const keyRows=[
 ['A1','B','Ctrl+A selects the document contents in Word.',word],
 ['A2','D','Shift+F7 opens the Word thesaurus.',word],
 ['A3','D','Shift+F5 begins at the current slide in desktop PowerPoint for Windows.','https://support.microsoft.com/en-gb/accessibility/powerpoint/use-keyboard-shortcuts-to-deliver-powerpoint-presentations'],
 ['A5','B','Excel stores a formula beginning with =.','https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel'],
 ['A8','C','Refresh updates a PivotTable from its source.','https://support.microsoft.com/en-us/excel/refresh-pivottable-data'],
 ['A9','B','Ctrl+X marks the selection for cutting. It does not shift surrounding cells.',excel],
 ['A12','B','F5 opens Go To in Excel for Windows.',excel],
 ['A15','D','COUNTA counts nonempty cells, including text.',sources.xl],
 ['A16','D','Ctrl+Space selects the worksheet column outside a structured table.',excel],
 ['A18','B','Vacuum tubes characterize first-generation machines.',history],
 ['A20','D','IP identifies an interface on an IP network.',sources.netcore],
 ['A21','C','Fault tolerance allows continued operation following a failure.','https://www.ibm.com/think/topics/distributed-systems'],
 ['A24','A','Sequential and random describe access modes. Indexed describes file organization.','https://www.ibm.com/docs/en/cobol-zos/6.3.0?topic=files-choosing-file-organization-access-mode'],
 ['A26','B','In the memory hierarchy, cache sits logically between the processor and main memory.','https://www.redbooks.ibm.com/redbooks/pdfs/sg247071.pdf#page=107'],
 ['A28','D','Microprocessors characterize the fourth generation.',history],
 ['A34','C','FAT expands to File Allocation Table.','https://learn.microsoft.com/en-US/windows/win32/fileio/exfat-specification'],
 ['B3','A','In relational algebra, selection keeps rows satisfying a condition.','https://publibfp.dhe.ibm.com/epubs/pdf/25122850.pdf#page=51'],
 ['C1','D','A plotter produces physical output.','https://www.ibm.com/docs/en/gddm?topic=reference-gddm-glossary']
 ]
 show(heading('SOURCE PRACTICE · २०७८','Scribd answer sheet','Open the original in another tab. Match the section letter and question number. The upload labels A as Assistant Computer Operator, B as KhullaNote and C as a sample. This is supplementary practice with source-linked explanations, without an official answer key.')+
 card('<a class="primary" target="_blank" rel="noopener" href="https://www.scribd.com/document/973864406/Computer-Operator-Level5-Full-Questions">Open original questions ↗</a><p>Windows desktop Office conventions apply. Only '+keyRows.length+' questions are scored. Other items need clearer wording or stronger evidence. A7 lacks the standard comparison category, A11 repeats an option letter and A35 is incomplete.</p>')+
 '<form id="paper-sheet">'+grid(keyRows.map(([id])=>card('<fieldset><legend>'+id+'</legend>'+row([... 'ABCD'].map(l=>'<label><input type="radio" name="'+id+'" value="'+l+'"> '+l+'</label>').join(''))+'</fieldset><div id="result-'+id+'"></div>')))+
 '<p id="paper-score" role="status"></p><button class="primary" type="submit">Check answers</button></form>'+link('Back to MCQs','#quiz','line'))
 $('#paper-sheet').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  let right=0,blank=0
  for(const [id,answer,note,url] of keyRows){
   const chosen=data.get(id)
   if(!chosen)blank++
   if(chosen===answer)right++
   $('#result-'+id).innerHTML='<p class="'+(chosen===answer?'good':'bad')+'">'+(chosen===answer?'Correct':chosen?'Review':'Skipped')+' · '+answer+' — '+esc(note)+'</p><a class="source" target="_blank" rel="noopener" href="'+esc(url)+'">Check reference ↗</a>'
  }
  $('#paper-score').textContent=right+' / '+keyRows.length+' correct · '+blank+' skipped'
  $('#paper-score').scrollIntoView({block:'center'})
 }
 $('#paper-sheet').onchange=()=>{for(const [id] of keyRows)$('#result-'+id).textContent='';$('#paper-score').textContent=''}
}
