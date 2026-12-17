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
export const newsLinks=[
 ['Nepal Rastra Bank macroeconomic report','https://www.nrb.org.np/contents/uploads/2026/12/Current-Macroeconomic-and-Financial-Situation-EnglishBased-on-Four-Months-data-of-2026.27.pdf'],
 ['Nepal News economic brief','https://english.nepalnews.com/s/business/nepal-news-evening-economic-brief-december-16-2026/'],
 ['AP News digital payments in Kathmandu','https://apnews.com/article/c07dbc22de6c6d041cb1c048f769fbbe'],
 ['Kathmandu Post economic measures','https://kathmandupost.com/money/2026/12/01/government-seeks-to-revive-economy-through-sweeping-measures']
]
const newsEnglish=[
'Nepal Rastra Bank has published a four month review of the current fiscal year. The report brings together information about government spending revenue collection prices credit and activity in several parts of the economy. It gives readers a way to compare the latest figures with the same period in the previous year. A report like this is useful for students because it connects numbers with everyday public decisions. Revenue affects the money available for services while expenditure shows how plans are being carried out. Inflation also matters because a change in prices can affect households businesses and public offices. Readers should check the date and the source before repeating a figure in a report. A computer operator may need to enter these figures into a table prepare a short notice or send a summary to another branch. Careful typing is important when a number contains a decimal point or when two similar headings appear together. The best practice is to read the original line twice compare the entry with the source and save the file with a clear name. This passage is an original typing summary based on the linked report.',
'Digital payment services are changing the way many small businesses in Kathmandu receive money. Shops and restaurants can accept a payment through a phone and customers can receive a digital record instead of waiting for change. The change is part of a wider move toward cashless transactions in several emerging economies. It can make a small payment faster but it also creates a need for reliable networks clear receipts and careful account records. A public office handling fees has to explain the process in simple language and keep the payment information secure. Staff should confirm the amount the reference number and the date before filing a receipt. If a network problem occurs the operator should check whether the first request was completed before entering it again. This avoids duplicate entries and saves time for the next visitor. Digital tools do not remove the need for good service. A customer may still need help understanding a message or finding a receipt. Clear instructions patient staff and an accurate register make new technology easier to use. This original summary is prepared for five minute English typing practice from recent reporting.',
'Nepal is discussing measures intended to support economic activity and make government services easier to use. Recent reporting describes proposals involving tax administration domestic production and a single digital system for registration filing assessment and payment. Such changes require cooperation between federal provincial and local offices. A shared system can reduce repeated forms but it also needs clear responsibilities reliable data and protection for personal information. When a new service is introduced the public should be told what documents are required where an application is submitted and how its progress can be checked. Computer operators often help by entering applications preparing letters and keeping an index of files. They must check names dates numbers and attachments before sending a record forward. An incorrect digit can cause a delay even when the rest of a form is complete. Staff should keep a copy of instructions and report an unclear case to the responsible supervisor. Technology works best when it supports a clear procedure and respectful communication. This original passage summarizes recent economic reporting and is written for the Akshar five minute exam.',
'Nepal is receiving renewed attention for infrastructure investment tourism and digital public services. Recent discussions have included large projects new trade possibilities and ways to improve connections between businesses and government. A public announcement about a project can contain many numbers including a budget amount a completion date and the number of participating offices. These details must be copied carefully when a computer operator prepares a notice or updates a register. The operator should keep the title of a document separate from its body and should not replace an unclear figure with a guess. If two sources use different dates the difference should be shown to a supervisor before a final report is sent. Visitors usually want a simple answer about the next step so staff should use plain language and point to the correct counter or online service. Good records help an office explain what happened after a meeting or payment. They also help the public follow progress over time. This is an original typing passage based on recent Nepal reporting and public information discussions.'
]
const newsNepali=[
'नेपाल राष्ट्र बैंकले चालु आर्थिक वर्षको चार महिनाको आर्थिक अवस्थासम्बन्धी समीक्षा सार्वजनिक गरेको छ । प्रतिवेदनमा सरकारी खर्च, राजस्व सङ्कलन, मूल्यवृद्धि, कर्जा र आर्थिक गतिविधिसम्बन्धी तथ्याङ्क समेटिएका छन् । एउटै अवधिको अघिल्लो वर्षसँग तुलना गर्दा अर्थतन्त्रको अवस्था बुझ्न सहज हुन्छ । राजस्वबाट सार्वजनिक सेवा सञ्चालनका लागि रकम जुट्छ भने खर्चबाट स्वीकृत कार्यक्रम कसरी अघि बढिरहेका छन् भन्ने देखिन्छ । मूल्यवृद्धिले घरपरिवार, व्यवसाय र कार्यालयको दैनिक काममा प्रभाव पार्न सक्छ । प्रतिवेदनमा उल्लेख भएको कुनै अङ्क पत्र वा प्रतिवेदनमा राख्नुअघि मिति र स्रोत जाँच गर्नुपर्छ । कम्प्युटर अपरेटरले यस्ता विवरण तालिकामा प्रविष्ट गर्ने, सूचना तयार गर्ने वा अर्को शाखामा सारांश पठाउने काम गर्न सक्छ । दशमलव भएको रकम, कित्ता नम्बर वा मिल्दोजुल्दो शीर्षक टाइप गर्दा विशेष ध्यान दिनुपर्छ । मूल कागजात दुई पटक पढ्ने, प्रविष्ट भएको विवरणसँग तुलना गर्ने र फाइललाई स्पष्ट नामले सुरक्षित गर्ने बानी उपयोगी हुन्छ । यो अनुच्छेद हालको सार्वजनिक आर्थिक प्रतिवेदनमा आधारित मौलिक टाइपिङ अभ्यास हो ।',
'काठमाडौंका धेरै साना व्यवसायमा डिजिटल भुक्तानीको प्रयोग बढ्दै गएको छ । मोबाइलबाट रकम तिर्न सकिने भएपछि ग्राहकले खुद्रा पैसा खोजिरहनु पर्दैन र व्यवसायीले कारोबारको विद्युतीय अभिलेख राख्न सक्छन् । यस्तो सुविधाले सेवा छिटो बनाउन सक्छ, तर भरपर्दो सञ्जाल, स्पष्ट रसिद र सही हिसाब पनि आवश्यक हुन्छ । शुल्क लिने सार्वजनिक कार्यालयले प्रक्रिया सजिलो भाषामा बुझाउनुपर्छ । रकम, सन्दर्भ नम्बर र मिति जाँच गरेपछि मात्र रसिद अभिलेखमा राख्नुपर्छ । सञ्जालमा समस्या आएमा पहिलो अनुरोध सफल भयो कि भएन भन्ने कुरा हेरेर मात्र पुनः प्रविष्टि गर्नुपर्छ । यसो गर्दा एउटै भुक्तानी दुई पटक दर्ता हुने सम्भावना घट्छ । नयाँ प्रविधि आए पनि सेवाग्राहीलाई सन्देश बुझ्न वा रसिद खोज्न सहयोग चाहिन सक्छ । धैर्य गर्ने कर्मचारी, स्पष्ट सूचना र व्यवस्थित रजिस्टरले डिजिटल सेवा विश्वासिलो बनाउँछन् । यो अनुच्छेद हालैका समाचारको भावमा तयार गरिएको मौलिक नेपाली टाइपिङ सामग्री हो ।',
'नेपालमा आर्थिक गतिविधि बढाउन र सरकारी सेवा सहज बनाउन विभिन्न उपायबारे छलफल भइरहेको छ । हालका समाचारमा कर दर्ता, विवरण बुझाउने प्रक्रिया, मूल्याङ्कन र भुक्तानीलाई एउटै डिजिटल प्रणालीसँग जोड्ने योजनाबारे उल्लेख गरिएको छ । यस्तो परिवर्तनका लागि सङ्घ, प्रदेश र स्थानीय कार्यालयबीच जिम्मेवारी स्पष्ट हुनुपर्छ । एउटै प्रणालीले दोहोरिने फाराम घटाउन सक्छ, तर सही तथ्याङ्क, सुरक्षित पहुँच र व्यक्तिको गोपनीयता पनि आवश्यक हुन्छ । नयाँ सेवा सुरु गर्दा कुन कागजात चाहिन्छ, निवेदन कहाँ बुझाउने र प्रगति कसरी हेर्ने भन्ने कुरा नागरिकलाई स्पष्ट बताउनुपर्छ । कम्प्युटर अपरेटरले निवेदन प्रविष्ट गर्ने, पत्र तयार गर्ने र फाइलको सूची राख्ने काममा सहयोग गर्छ । नाम, मिति, नम्बर र संलग्न कागजात जाँच नगरी पठाइएको विवरणले काम ढिला गराउन सक्छ । अस्पष्ट विषय भेटिएमा अनुमान नगरी जिम्मेवार शाखासँग सोध्नुपर्छ । प्रविधि स्पष्ट कार्यविधि र सम्मानपूर्ण व्यवहारसँग जोडिँदा मात्र उपयोगी हुन्छ । यो हालको आर्थिक समाचारमा आधारित मौलिक अभ्यास सामग्री हो ।'
]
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
 const parts=ne?newsNepali:newsEnglish
 const selected=shuffle(parts).slice(0,2)
 return normalizeText(selected.join(' ')).split(/\s+/).slice(0,200).join(' ')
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
