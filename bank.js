import {expandedSources,expandedQuestions} from './expanded-bank.js'
export const sources={
  "psc": "https://psc.gov.np/site_uploads/course/2024020706362365c324e776b76.pdf",
  "hardware": "https://www.ibm.com/think/topics/hardware",
  "word": "https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word",
  "xl": "https://support.microsoft.com/en-us/excel/excel-functions-alphabetical",
  "database": "https://support.microsoft.com/en-us/access/database-basics",
  "ppt": "https://support.microsoft.com/en-us/accessibility/powerpoint/use-keyboard-shortcuts-to-create-powerpoint-presentations",
  "html": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements",
  "sec": "https://www.cyber.gc.ca/en/glossary",
  "con": "https://www.constituteproject.org/constitution/Nepal_2015",
  "charter": "https://giwmscdnone.gov.np/media/files/good-governance-2064_b3qbiar.pdf",
  "geo": "https://whc.unesco.org/en/statesparties/np",
  "sdg": "https://sdgs.un.org/goals",
  "ipconfig": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig",
  "ping": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping",
  "tracert": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert",
  "nslookup": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup",
  "win": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands"
}
export const titles=['सामान्य ज्ञान','सार्वजनिक व्यवस्थापन','Computer fundamentals','Operating systems','Word processing','Spreadsheets','Databases','Presentations','Web & social media','Computer networks','Cyber security','Hardware & maintenance','ICT laws & institutions']
export const weights=[10,10,3,2,4,3,3,2,2,2,3,2,4]
export const bank=[]
// One reviewed pair per item. Distractors come from the same subject and format.
function group(topic,src,prompt,rows,reason){
 const entries=rows.split('|').map(row=>row.split('~'))
 entries.forEach(([answer,term],i)=>{
 const others=entries.map(([value])=>value).filter(value=>value!==answer)
 // Use stable, dispersed distractors rather than always giving the next three numbers.
 let seed=Array.from(term).reduce((v,c)=>(Math.imul(31,v)+c.codePointAt(0))>>>0,17)
 const options=[answer]
 while(options.length<4){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  options.push(others.splice(seed%others.length,1)[0])
 }
 bank.push({id:src+'-'+term,topic,question:prompt.replace('@',term),answer,options,
 explanation:term+' → '+answer+'. '+reason,src:src==='ip'?answer:src})
 })
}
group(0,'con','नेपालको संविधानमा @ कुन धारामा छ?', '१६~सम्मानपूर्वक बाँच्न पाउने हक|१७~स्वतन्त्रताको हक|१८~समानताको हक|१९~सञ्चारको हक|२०~न्याय सम्बन्धी हक|२१~अपराध पीडितको हक|२२~यातना विरुद्धको हक|२३~निवारक नजरबन्द विरुद्धको हक|२४~छुवाछूत तथा भेदभाव विरुद्धको हक|२५~सम्पत्तिको हक|२६~धार्मिक स्वतन्त्रताको हक|२७~सूचनाको हक|२८~गोपनीयताको हक|२९~शोषण विरुद्धको हक|३०~स्वच्छ वातावरणको हक|३१~शिक्षा सम्बन्धी हक|३२~भाषा तथा संस्कृतिको हक|३३~रोजगारीको हक|३४~श्रमको हक|३५~स्वास्थ्य सम्बन्धी हक|३६~खाद्य सम्बन्धी हक|३७~आवासको हक|३८~महिलाको हक|३९~बालबालिकाको हक|४०~दलितको हक|४१~ज्येष्ठ नागरिकको हक|४२~सामाजिक न्यायको हक|४३~सामाजिक सुरक्षाको हक|४४~उपभोक्ताको हक|४५~देश निकाला विरुद्धको हक|४६~संवैधानिक उपचारको हक|४७~मौलिक हकको कार्यान्वयन|४८~नागरिकका कर्तव्य','भाग ३ मा धारा १६–४६ ले हक, ४७ ले कार्यान्वयन र ४८ ले कर्तव्य समेट्छन्।')
group(0,'sdg','Which UN Sustainable Development Goal focuses on @?', '1~ending poverty|2~ending hunger|3~health and well-being|4~quality education|5~gender equality|6~clean water and sanitation|7~affordable and clean energy|8~decent work and economic growth|9~industry, innovation and infrastructure|10~reducing inequalities|11~sustainable cities and communities|12~responsible consumption and production|13~climate action|14~life below water|15~life on land|16~peace, justice and strong institutions|17~partnerships for the goals','This number identifies the goal in the UN 2030 Agenda, not the target year.')
group(0,'geo','UNESCO World Heritage · Which Nepal site matches @?', 'Chitwan National Park~natural site inscribed in 1984|Lumbini~cultural site inscribed in 1997|Kathmandu Valley~cultural site inscribed in 1979|Sagarmatha National Park~natural site inscribed in 1979','Kathmandu and Sagarmatha share a year. The cultural or natural category distinguishes them.')
group(1,'charter','सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन, २०६४ अनुसार @ सम्बन्धी दफा कुन हो?', '१५~समयभित्र निर्णय गर्ने|१६~निर्णयमा पारदर्शिता|१७~निर्णयको आधार र कारण खुलाउने|१८~स्वार्थ बाझिँदा निर्णय नगर्ने|१९~कार्यसम्पादन करार|२०~नागरिक समाज वा सरोकारवालासँग परामर्श|२१~जिम्मेवारी नपन्छाउने|२२~अधिकार प्रत्यायोजन|२३~पदीय वा पेशागत आचरण|२५~नागरिक बडापत्र|२६~घुम्ती सेवा|२७~मनासिब सेवा शुल्क|२८~जनसहभागिता र स्वामित्व|३०~सार्वजनिक सुनुवाइ|३१~गुनासो व्यवस्थापन|३५~प्रवक्ता तोक्ने|३७~सूचना प्रविधिको प्रयोग','दफा १५–१८ निर्णय प्रक्रियासँग सम्बन्धित छन्। सेवा प्रवाहका लागि विशेष गरी २५, ३० र ३१ तुलना गर्नुहोस्।')
group(1,'charter','नागरिक बडापत्रमा “@” ले दफा २५(२) को कुन विषय खुलाउँछ?', 'सेवाको प्रकृति~प्रमाणपत्रको प्रतिलिपि वितरण|सेवा लिने प्रक्रिया~फाराम भरी प्रमाणसहित बुझाउने|लाग्ने अनुमानित समय~तीन कार्यदिन|जिम्मेवार अधिकारी र कक्ष~शाखा प्रमुख, कोठा ५|लाग्ने दस्तुर~रु. १००','उदाहरण काल्पनिक हो। दफा २५(२) मा सेवा, प्रक्रिया, समय, अधिकारी र शुल्क छुट्याइएका छन्।')
group(2,'hardware','Which component is primarily used for @?', 'RAM~temporary workspace for currently active data|CPU~executing the main program instructions|GPU~parallel processing for rendering graphics|SSD~persistent storage using solid-state media|System board~connecting internal components on a main circuit board','Distinguish processing, temporary workspace and persistent storage.')
group(3,'win','Which Windows command is intended to @?', 'copy~copy files without relocating the originals|move~relocate a file between directories|attrib~display or change attributes such as read-only|dir~list files and subdirectories|mkdir~create a directory|cd~change the current directory|type~display a text file in the console|ren~rename a file within its directory','In cmd.exe, append /? to a command to see its syntax.')
group(4,'word','Word for Windows · Which default shortcut will @?', 'Ctrl+B~toggle bold|Ctrl+I~toggle italics|Ctrl+U~toggle underlining|Ctrl+L~align a paragraph left|Ctrl+R~align a paragraph right|Ctrl+E~center a paragraph|Ctrl+S~save the document|Ctrl+P~open print settings|Ctrl+H~open Replace|Ctrl+K~insert a hyperlink|Ctrl+Z~undo the last action|Ctrl+A~select all document content in the main editing area|Ctrl+O~open a document|Ctrl+N~create a blank document','Assumes a US keyboard and the Windows desktop edition. Alignment affects paragraphs, while bold and italics affect characters.')
group(5,'xl','Excel · Which function should you use to @?', 'SUM~add all numeric values in a range without a condition|AVERAGE~compute the arithmetic mean of a numeric range|MAX~find the largest numeric value|MIN~find the smallest numeric value|COUNT~count all numeric cells without a condition in a mixed range|COUNTA~count nonempty cells including text|COUNTIF~count cells matching one condition|SUMIF~total amounts meeting one condition|ROUND~round to a specified number of digits|IF~choose one of two outputs based on a logical test|ABS~return the magnitude of a real number without its sign|TODAY~return the current date without the time','COUNT functions return a count. SUM functions add values. AVERAGE divides a total by the count of numeric values.')
group(6,'database','Access · Which term best matches @?', 'Field~one column such as OwnerName|Record~one row describing a single entry|Table~a stored collection of records organized in columns|Select query~a request that retrieves records meeting criteria|Form~a custom interactive data entry screen|Report~a formatted print layout for grouped results','Tables store records. Queries retrieve selected data, forms support entry and reports organize output.')
group(7,'ppt','PowerPoint for Windows · Which default shortcut can @?', 'Ctrl+M~add a new slide|Ctrl+K~insert a hyperlink|F5~start the slide show from the beginning|Ctrl+G~group selected shapes|Ctrl+D~duplicate a selected shape','In editing view, select the relevant objects before applying an object shortcut.')
group(8,'html','HTML · Which element represents @?', 'a~a hyperlink when given an href|img~an embedded image using src|tr~a table row|th~a table header cell|td~a table data cell|ol~an ordered list|ul~an unordered list|li~one list item|form~a section of controls for submitting information|textarea~a multiline text input|h1~the highest heading level|title~the document title shown in a browser tab','Check the role of the element rather than its default appearance, which CSS can change.')
group(9,'ip','Windows · Which utility is designed to @?', 'ipconfig~show local adapter IP configuration|ping~test reachability using ICMP echo requests and replies|tracert~trace hops toward a destination|nslookup~query a DNS server for a record','A name lookup, path trace and reachability test answer different questions. Blocked ICMP can affect results.')
group(10,'sec','Which security term best describes @?', 'Phishing~a deceptive message impersonating a trusted party to obtain information|Ransomware~malicious software that demands payment to restore access|Firewall~a control filtering network traffic according to rules|Authentication~the general process of checking a claimed identity without specifying how many factors|Multi-factor authentication~explicitly requiring two or more distinct factor categories|Virus~malicious code that replicates by attaching to host files|Anti-virus software~software designed to detect and remove viruses','Identify the specific mechanism described, distinguishing threats from protective controls.')
group(11,'hardware','Which part is the first match for this function — @?', 'PSU~converts mains electricity into usable computer power|Cooling fan~moves air to help prevent overheating|Printer~produces hard copy from digital files|Scanner~digitizes a paper document|Keyboard~enters text through physical keys|Mouse~moves the pointer using a handheld pointing device','For troubleshooting, first isolate the failing function before checking its device, cable and settings.')
group(12,'psc','Federal Computer Operator syllabus §11 · Which BS year is listed for @?', '2072~ICT Policy|2063~Electronic Transaction Act|2075~ITERT Operation and Management Directive|2078~Government Website Development and Management Directive','The listed policy, act and two directives are different instruments. This asks for the syllabus year, not the latest amendment.')
group(12,'psc','In the PSC syllabus, which abbreviation or name corresponds to @?', 'ITERT~Information Technology Emergency Response Team|GIDC~Government Integrated Data Center|NITC~National Information Technology Center|Department of Information Technology~the department listed under item 11.5.2','See §11.3 and §11.5 on page 7. These names follow the syllabus wording.')


Object.assign(sources,{
  "ntb": "https://ntb.gov.np/en/plan-your-trip/about-nepal/geography",
  "chart": "https://digitallibrary.un.org/record/4079829/files/25-00005_un_system_chart_march_2025_english.pdf#page=1",
  "cs": "https://giwmscdnone.gov.np/media/pdf_upload/305_kk0njjc.pdf#page=1",
  "rti": "https://giwmscdnone.gov.np/media/pdf_upload/rti-act-2007_r5yzccq.pdf#page=6",
  "nic": "https://nic.gov.np/files/new_files/constitution-of-nepal.pdf#page=1"
})
group(0,'ntb','नेपालको @ कुन जिल्लामा पर्छ?', 'चितवन~बीसहजारी ताल|कपिलवस्तु~जगदीशपुर जलाशय|कैलाली~घोडाघोडी ताल|सोलुखुम्बु~गोक्यो ताल क्षेत्र|डोल्पा~फोक्सुण्डो ताल|मुगु~रारा ताल','नेपाल पर्यटन बोर्डको भूगोल विवरणमा ताल र जिल्ला सँगै दिइएका छन्। नक्सामा स्थान पनि हेर्नुहोस्।')
group(0,'chart','UN system · Which agency has a mandate focused on @?', 'ICAO~international civil aviation|IMO~international maritime matters|ILO~labour standards|ITU~telecommunications|UNESCO~education, science and culture|UNIDO~industrial development|UPU~international postal services|WHO~world health|WIPO~intellectual property|WMO~weather and meteorology|FAO~food and agriculture|IFAD~financing agricultural development','The agency name in the UN system chart identifies its area of work.')
group(0,'con','संविधानको भाग १ मा @ कुन धाराको मुख्य विषय हो?', '१~मूल कानून|२~सार्वभौमसत्ता र राजकीयसत्ता|३~राष्ट्र|४~नेपाल राज्य|५~राष्ट्रिय हित|६~राष्ट्रभाषा|७~सरकारी कामकाजको भाषा|८~राष्ट्रिय झण्डा|९~राष्ट्रिय गान लगायतका राष्ट्रिय चिन्ह','धारा ६ र ७ मा राष्ट्रभाषा र सरकारी कामकाजको भाषा छुट्टाछुट्टै छन्।')
group(0,'nic','नेपालको संविधानमा @ कुन अनुसूचीमा छ?', '१~राष्ट्रिय झण्डा बनाउने तरिका|२~राष्ट्रिय गान|३~निशान छाप|४~प्रदेश र सम्बन्धित जिल्लाहरू|५~संघको अधिकारको सूची|६~प्रदेशको अधिकारको सूची|७~संघ र प्रदेशको साझा अधिकारको सूची|८~स्थानीय तहको अधिकारको सूची|९~संघ, प्रदेश र स्थानीय तहको साझा अधिकारको सूची','धारा ८, ९ र ५६–५७ हेर्नुहोस्। ७ मा दुई तह र ९ मा तीन तहको साझा अधिकार छ।')
group(1,'nic','नेपालको संविधानमा @ सम्बन्धी धारा कुन हो?', '२४०~महालेखा परीक्षकको पद|२४१~महालेखा परीक्षकको काम, कर्तव्य र अधिकार|२४२~लोक सेवा आयोगको गठन|२४३~लोक सेवा आयोगको काम, कर्तव्य र अधिकार','प्रत्येक निकायको गठन वा पदको व्यवस्थापछिको धाराले काम, कर्तव्य र अधिकार समेट्छ।')
group(1,'cs','निजामती सेवा नियमावली, २०५० को स्रोतमा @ सम्बन्धी नियम कुन हो?', '१६~नियुक्तिको प्रक्रिया|१७~नियुक्तिपत्र दिने वा रद्द गर्ने|२७~विशेषज्ञ पदमा कार्यरत कर्मचारीको सरुवा|२८~विशेषज्ञ पदमा कार्यरत कर्मचारीको बढुवा|५५~कार्यालय समय, समयपालन र हाजिरी|५६~भैपरी आउने र पर्व बिदा|६१~अध्ययन बिदा|६२~असाधारण बिदा','नियम २७ र २८ विशेषज्ञ पदसम्बन्धी परिच्छेदमा छन्। सामान्य सरुवा र बढुवाका सबै व्यवस्था यिनै दुई नियममा सीमित छैनन्। ऐनको दफा र नियमावलीको नियम अलग हुन्।')
group(1,'rti','सूचनाको हक सम्बन्धी ऐन, २०६४ मा @ सम्बन्धी दफा कुन हो?', '६~सूचना अधिकारीको व्यवस्था|७~सूचना प्राप्त गर्ने कार्यविधि|१०~पुनरावेदन|११~आयोगको व्यवस्था|१८~पदको शपथ|१९~आयोगको काम, कर्तव्य र अधिकार|२०~अधिकार प्रत्यायोजन|२५~वार्षिक प्रतिवेदन|२७~सूचनाको वर्गीकरण|२८~सूचनाको संरक्षण|२९~सूचनादाताको संरक्षण|३०~व्यक्तिगत सूचना उपलब्ध गराउने|३१~सूचनाको दुरुपयोग गर्न नहुने','ऐनमा सूचना प्राप्त गर्ने प्रक्रिया र आयोगको अधिकार छुट्टाछुट्टै छन्। संविधानको धारा २७ सँग दफा २७ नझुक्किनुहोस्।')
group(1,'charter','कार्यालयको उदाहरणमा सबैभन्दा उपयुक्त अवधारणा कुन हो? @', 'अधिकार प्रत्यायोजन~तोकिएको अधिकार मातहतका अधिकारीलाई दिने|स्वार्थको द्वन्द्व~निर्णयमा आफ्नै व्यक्तिगत हित जोडिएको अवस्था|नागरिक बडापत्र~सेवा, समय र शुल्कको विवरण सबैले देख्ने गरी राख्ने|सार्वजनिक सुनुवाइ~सरोकारवालालाई बोलाएर सेवा प्रवाहका विषयमा खुला छलफल गर्ने|गुनासो व्यवस्थापन~उजुरी पेटिकाका सुझाव हेरेर सुधारको पहल गर्ने|प्रवक्ता~कार्यालयका गतिविधिबारे सार्वजनिक जानकारी दिन तोकिएको अधिकारी','सुशासन ऐनका दफा १८, २२, २५, ३०, ३१ र ३५ का भूमिका तुलना गर्नुहोस्।')


Object.assign(sources,{
  "eta": "https://tepc.gov.np/assets/upload/acts/12the-electronic-transaction-act55.pdf#page=3",
  "food": "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
  "regional": "https://www.bimstec.org/history",
  "org": "https://saarc-sec.org/index.php/resources/publications/65-compilation-of-saarc-charterconventionsagreements-1985-2016/file#page=19",
  "hist": "https://trade.ntb.gov.np/wp-content/uploads/2023/04/cultural-treasures-of-nepal-inside.pdf#page=3",
  "economy": "https://npc.gov.np/content/6462/the-sixteenth-plan--fical-year-2024-25-2028-29-/",
  "science": "https://science.nasa.gov/solar-system/planets/",
  "us": "https://www.un.org/en/about-us/un-charter"
})
group(12,'eta','Electronic Transactions Act 2063 · Which section deals with @?', '4~legal recognition of an electronic record|5~legal recognition of a digital signature|8~secured electronic records|9~secured digital signatures|10~attribution of a record to an originator|13~appointment of the Controller|14~duties and powers of the Controller|15~requirement to obtain a certifying authority licence|16~application for a certifying authority licence','Sections 4 and 5 address legal recognition. Sections 8 and 9 address secure status. The Controller and licensing provisions follow separately.')
group(0,'science','Which planet orbits the Sun in position @, counting outward?', 'Mercury~1|Venus~2|Earth~3|Mars~4|Jupiter~5|Saturn~6|Uranus~7|Neptune~8','The first four are rocky planets. The next two are gas giants, followed by two ice giants.')
function item(topic,src,question,choices,note){
 const options=choices.split('|'),answer=options[0]
 bank.push({topic,src,id:src+'-'+question,question,options,answer,explanation:answer+'. '+note})
}
item(0,'hist','नेपाल मण्डल भनेर चिनिने उपत्यका कुन हो?','काठमाडौं|पोखरा|दाङ|सुर्खेत','नेपाल पर्यटन बोर्डको ऐतिहासिक परिचयमा यो नाम काठमाडौं उपत्यकाका लागि प्रयोग गरिएको छ।')
item(0,'hist','काठमाडौंको मालिगाउँमा सन् १९९२ मा फेला परेको मूर्ति कुन राजाको थियो?','जय वर्मा|मानदेव|अंशुवर्मा|पृथ्वीनारायण शाह','नेपाल पर्यटन बोर्डले उक्त मूर्तिमाथिको अभिलेखको चर्चा गरेको छ।')
item(0,'hist','काठमाडौं उपत्यका विजय गर्ने गोरखाका राजा को थिए?','पृथ्वीनारायण शाह|रणबहादुर शाह|महेन्द्र मल्ल|जयस्थिति मल्ल','गोरखाका राजाले उपत्यकालाई आफ्नो राज्यमा समावेश गरे।')
item(0,'economy','राष्ट्रिय योजना आयोगको सोह्रौँ योजनाको आर्थिक वर्ष अवधि कुन हो?','2024/25–2028/29|2022/23–2026/27|2023/24–2027/28|2025/26–2029/30','आयोगको अंग्रेजी प्रकाशनमा पाँच आर्थिक वर्षको यही अवधि छ।')
item(0,'org','पहिलो सार्क शिखर सम्मेलन सन् १९८५ मा कहाँ भयो?','ढाका|काठमाडौं|दिल्ली|इस्लामाबाद','बंगलादेशको राजधानीमा ७–८ डिसेम्बरमा सम्मेलन भयो।')
item(0,'regional','नेपालसँगै फेब्रुअरी २००४ मा BIMSTEC प्रवेश गर्ने देश कुन हो?','भुटान|म्यानमार|भारत|थाइल्यान्ड','म्यानमार सन् १९९७ मै प्रवेश गरेको थियो। नेपाल र भुटान पछि थपिए।')
item(0,'regional','BIMSTEC स्थापनासँग सम्बन्धित घोषणा कुन हो?','बैंकक घोषणा|ढाका घोषणा|कोलम्बो घोषणा|काठमाडौं घोषणा','६ जुन १९९७ मा सुरु भएको समूहको प्रारम्भिक नाम BIST-EC थियो।')
item(0,'regional','BIST-EC का चार प्रारम्भिक सदस्यमा कुन देश थिएन?','नेपाल|बंगलादेश|श्रीलंका|थाइल्यान्ड','भारतसहित बाँकी तीन देश संस्थापक सदस्य थिए।')
item(0,'food','Which group contains only minerals?','Iron, zinc, iodine|Iron, vitamin A, zinc|Vitamin C, zinc, iodine|Calcium, vitamin K, iron','Vitamins and minerals are both micronutrients. Vitamins A, C and K are not minerals.')
item(0,'food','Which mineral is deliberately added to iodized salt?','Iodine|Iron|Zinc|Calcium','Iodization is a food fortification measure to address iodine deficiency.')
item(1,'rti','दफा ७(१) अनुसार सूचनाका लागि निवेदन कसलाई दिइन्छ?','सम्बन्धित सूचना अधिकारी|लेखा प्रमुख|जिल्ला न्यायाधीश|महालेखा परीक्षक','सूचना मागको कारणसहित सम्बन्धित निकायको सूचना अधिकारीसमक्ष निवेदन दिइन्छ।')
item(1,'rti','दफा ७(४) अनुसार व्यक्तिको जीउज्यानको सुरक्षासँग सम्बन्धित सूचना कति समयभित्र दिनुपर्छ?','२४ घण्टा|७ दिन|१५ दिन|३० दिन','जीउज्यानको सुरक्षासँग जोडिएको मागमा विशेष समयसीमा छ।')
item(1,'rti','दफा ७(२) अनुसार तत्काल दिन नसकिने सामान्य सूचना निवेदन परेको कति दिनभित्र दिनुपर्छ?','१५ दिन|३ दिन|३० दिन|४५ दिन','तत्काल दिन सकिने सूचना तत्कालै दिनुपर्छ। जीउज्यानको सुरक्षाका लागि अलग व्यवस्था छ।')
item(1,'charter','सुशासन ऐनको दफा ३१ अनुसार उजुरी पेटिका कहाँ राख्ने?','सबैले देख्ने स्थानमा|बन्द भण्डारमा|प्रमुखको घरमा|गोप्य अभिलेख कक्षमा','गुनासो व्यवस्थापनका लागि सेवाग्राहीले देख्न सक्ने स्थान चाहिन्छ।')
item(12,'eta','Under section 14, who issues a licence to a Certifying Authority?','Controller|Subscriber|Originator|Recipient','The Controller licenses authorities. A licensed authority can issue digital signature certificates.')
item(12,'eta','Under section 2, who has obtained a certificate under section 31(3)?','Subscriber|Controller|Tribunal|Auditor','The Act defines a subscriber by receipt of the certificate, rather than the act of issuing it.')


Object.assign(sources,{
 refs:'https://support.microsoft.com/en-us/excel/switch-between-relative-and-absolute-references',
 merge:'https://support.microsoft.com/en-us/word/use-mail-merge-to-personalize-letters',
 design:'https://support.microsoft.com/en-us/access/database-design-basics',
 breaks:'https://support.microsoft.com/en-us/word/insert-a-section-break'
})
item(4,'merge','A clerk needs 40 letters with the same layout but different names. Which Word feature is intended for this?','Mail Merge|Word Count|Track Changes|Thesaurus','Mail Merge combines a main document with a recipient data source.')
item(4,'merge','Which part of a mail merge supplies names and addresses?','Recipient data source|Page margins|Header style|Printer driver','The recipient list contains the variable values inserted in the letter.')
item(4,'merge','Before completing a letter merge, what should you check with Preview Results?','Actual recipient details in the merged letters|The CPU model|Network cable length|The document password strength','Inspect records before printing so that field placement and recipient data are correct.')
item(4,'merge','A field called FirstName is inserted into a main document. During the merge it is replaced with what?','The current recipient’s value|The filename extension|The page margin width|The printer name','A merge field takes its value from the corresponding field of the data source.')
item(4,'breaks','Which Word break starts a new section on the same page?','Continuous|Next Page|Odd Page|Even Page','A continuous section break can separate formatting without forcing a new page.')
item(4,'breaks','Which Word break starts the next section on the following page?','Next Page|Continuous|Line break|Column break','Next Page creates a section boundary and a new page.')
item(4,'breaks','You need different columns within one page. Which section break is designed for this?','Continuous|Next Page|Odd Page|Even Page','A section can use a different column arrangement while staying on the same page.')
item(4,'breaks','A section should begin on the next odd-numbered page. Which break fits?','Odd Page|Even Page|Continuous|Line break','Word advances to an odd page for the next section, adding intervening space when required.')
item(5,'refs','In Excel, copying =B2 one row down changes it to which formula?','=B3|=$B$2|=C2|=B1','A relative row reference moves with the formula.')
item(5,'refs','Copy =$B$2 two columns right and one row down. What is the copied formula?','=$B$2|=$D$3|=D3|=$B$3','Both the column and the row are fixed by dollar signs.')
item(5,'refs','Copy =$B2 one row down and one column right. What is the result?','=$B3|=$C3|=$B2|=C$2','The column is fixed. The row changes relative to the copied position.')
item(5,'refs','Copy =B$2 one row down and one column right. What is the result?','=C$2|=B$3|=$C$3|=B$2','The row is fixed. The column changes relative to the copied position.')
item(5,'refs','Which Excel reference fixes the row while allowing the column to change?','B$2|$B2|$B$2|B2','The dollar sign immediately before 2 fixes row 2.')
item(5,'refs','Which Excel reference fixes the column while allowing the row to change?','$B2|B$2|$B$2|B2','The dollar sign immediately before B fixes column B.')
item(6,'design','Which attribute is least suitable as a unique key for people?','Personal name|A generated unique ID|A unique record number|A unique database identifier','Names may be shared by different people and may change.')
item(6,'design','An owner has several payments. Where should the OwnerID be placed to connect each payment to its owner?','In the Payments table as a foreign key|Only in the report heading|Only in the form caption|Only in the database filename','The key on the one side is stored on the many side to identify the related owner.')
item(6,'design','Why separate owner details from individual payment records?','To avoid repeating the same owner details in every payment|To remove the need for a primary key|To prevent all queries|To require duplicate names','Separating subjects reduces redundant data and inconsistency during updates.')
item(6,'design','After drafting tables and relationships, what is a useful design check?','Test with sample records and typical queries|Delete all keys|Replace every number with a picture|Put all fields in one long text column','Sample operations expose missing fields and relationship problems before real use.')

Object.assign(sources,expandedSources)
bank.push(...expandedQuestions)
