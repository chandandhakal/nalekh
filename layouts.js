// Direct-key mappings checked against LTK's published charts (see SOURCES.md).
const common={' ':' ','\n':'\n'};
export const romanized={...common,'`':'़','~':'ऽ','1':'१','2':'२','3':'३','4':'४','5':'५','6':'६','7':'७','8':'८','9':'९','0':'०','!':'!','@':'@','#':'#','$':'रु','%':'%','^':'/','&':'&','*':'*','(':'(',')':')','-':'-','_':'_','=':'\u200d','+':'\u200c',q:'ट',Q:'ठ',w:'ौ',W:'औ',e:'े',E:'ै',r:'र',R:'ृ',t:'त',T:'थ',y:'य',Y:'ञ',u:'ु',U:'ू',i:'ि',I:'ी',o:'ो',O:'ओ',p:'प',P:'फ','[':'इ','{':'ई',']':'ए','}':'ऐ','\\':'ॐ','|':'ः',a:'ा',A:'आ',s:'स',S:'श',d:'द',D:'ध',f:'उ',F:'ऊ',g:'ग',G:'घ',h:'ह',H:'अ',j:'ज',J:'झ',k:'क',K:'ख',l:'ल',L:'ळ',';':';',':':':',"'":"'",'"':'"',z:'ष',Z:'ऋ',x:'ड',X:'ढ',c:'च',C:'छ',v:'व',V:'ँ',b:'ब',B:'भ',n:'न',N:'ण',m:'म',M:'ं',',':',','<':'ङ','.':'।','>':'.','/':'्','?':'?'};
export const traditional={...common,'`':'ञ','~':'॥','1':'१','2':'२','3':'३','4':'४','5':'५','6':'६','7':'७','8':'८','9':'९','0':'०','!':'ज्ञ','@':'ई','#':'घ','$':'द्ध','%':'छ','^':'ट','&':'ठ','*':'ड','(':'ढ',')':'ण','-':'औ','_':'ओ','=':'\u200d','+':'\u200c',q:'त्र',Q:'त्त',w:'ध',W:'ड्ढ',e:'भ',E:'ऐ',r:'च',R:'द्व',t:'त',T:'ट्ट',y:'थ',Y:'ठ्ठ',u:'ग',U:'ऊ',i:'ष',I:'क्ष',o:'य',O:'इ',p:'उ',P:'ए','[':'र्','{':'ृ',']':'े','}':'ै','\\':'्','|':'ं',a:'ब',A:'आ',s:'क',S:'ङ्क',d:'म',D:'ङ्ग',f:'ा',F:'ँ',g:'न',G:'द्द',h:'ज',H:'झ',j:'व',J:'ो',k:'प',K:'फ',l:'ि',L:'ी',';':'स',':':'ट्ठ',"'":'ु','"':'ू',z:'श',Z:'क्क',x:'ह',X:'ह्य',c:'अ',C:'ऋ',v:'ख',V:'ॐ',b:'द',B:'ौ',n:'ल',N:'द्य',m:'ः',M:'ड्ड',',':'ऽ','<':'ङ','.':'।','>':'श्र','/':'र','?':'रु'};
export const preeti={...common,'`':'ञ','~':'ञ्','1':'ज्ञ','!':'१','2':'द्द','@':'२','3':'घ','#':'३','4':'द्ध','$':'४','5':'छ','%':'५','6':'ट','^':'६','7':'ठ','&':'७','8':'ड','*':'८','9':'ढ','(':'९','0':'ण्',')':'०','-':'(','_':')','=':'.','+':'ं',q:'त्र',Q:'त्त',w:'ध',W:'ध्',e:'भ',E:'भ्',r:'च',R:'च्',t:'त',T:'त्',y:'थ',Y:'थ्',u:'ग',U:'ग्',i:'ष्',I:'क्ष्',o:'य',O:'इ',p:'उ',P:'ए','[':'ृ','{':'र्',']':'े','}':'ै','\\':'्','|':'्र',a:'ब',A:'ब्',s:'क',S:'क्',d:'म',D:'म्',f:'ा',F:'ँ',g:'न',G:'न्',h:'ज',H:'ज्',j:'व',J:'व्',k:'प',K:'प्',l:'ि',L:'ी',';':'स',':':'स्',"'":'ु','"':'ू',z:'श',Z:'श्',x:'ह',X:'ह्',c:'अ',C:'ऋ',v:'ख',V:'ख्',b:'द',B:'द्य',n:'ल',N:'ल्',m:'+m',M:'ः','ª':'ङ',',':',','<':'?','.':'।','>':'श्र','/':'र','?':'रु'};
export const layouts={romanized:{name:'Romanized Unicode',short:'Romanized',map:romanized,description:'Sound-based keys · क on K',note:'Enter the consonant before its vowel sign: k + i = कि.'},traditional:{name:'Traditional Unicode',short:'Traditional',map:traditional,description:'LTK layout · क on S',note:'Enter Unicode in reading order: s + l = कि. Halant is the backslash key.'},preeti:{name:'Preeti',short:'Preeti',map:preeti,description:'Legacy font key order · क on S',note:'Preeti uses visual order: l + s = कि. This tutor displays Unicode, but teaches Preeti keystrokes.'}};
const shifted='~!@#$%^&*()_+{}|:"<>?';
const unshifted='`1234567890-=[]\\;\',./';
export function physicalKey(key){const i=shifted.indexOf(key);return i<0?key.toLowerCase():unshifted[i];}
export function needsShift(key){return !!key&&(shifted.includes(key)||/^[A-Z]$/.test(key));}
export function finger(key){if(key===' '||key==='\n')return key===' '?4:8;const base=physicalKey(key);return ['`1qaz','2wsx','3edc','45rfvtgb','','67yhnujm','8ik,','9ol.','0-=p[]\\;\'/'].findIndex(s=>s.includes(base)&&base!=='');}
export const fingerNames=['Left little finger','Left ring finger','Left middle finger','Left index finger','Either thumb','Right index finger','Right middle finger','Right ring finger','Right little finger'];
export const keyLabel=key=>key===' '?'Space':key==='\n'?'Enter':needsShift(key)?`Shift + ${physicalKey(key).toUpperCase()}`:key.toUpperCase();
function reverseMap(map){return Object.entries(map).map(([key,text])=>[text,key]).filter(([s])=>s).sort((a,b)=>b[0].length-a[0].length);}
function encodeDirect(text,entries){let keys='';while(text){const match=entries.find(([s])=>text.startsWith(s));if(!match)throw new Error(`Unsupported character: ${text[0]}`);keys+=match[1];text=text.slice(match[0].length);}return keys;}
const preetiEntries=reverseMap(preeti).filter(([,key])=>key!=='m');
preetiEntries.push(['ो','f]'],['ौ','f}'],['आ','cf'],['ओ','cf]'],['औ','cf}'],['ऊ','pm'],['ई','O{'],['ऐ','P]'],['फ','km'],['झ','em'],['ण','0f'],['ष','if'],['क्ष','If']);
preetiEntries.sort((a,b)=>b[0].length-a[0].length);
export function normalizeText(text){return text.normalize('NFC').replace(/[\u200c\u200d]/g,'').replace(/[\u00a0\u202f]/g,' ').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\r/g,'').replace(/[ \t]+/g,' ').replace(/ *\n */g,'\n').trim();}
export function encodeGrapheme(text,layout){if(layout!=='preeti')return encodeDirect(text,reverseMap(layouts[layout].map));
// Visual Preeti order: short i precedes a cluster; reph follows the remaining cluster.
let prefix='',suffix='';if(text.includes('ि')){prefix='l';text=text.replace('ि','');}if(text.startsWith('र्')&&text.length>2){suffix='{';text=text.slice(2);}return prefix+encodeDirect(text,preetiEntries)+suffix;}
export function compile(text,layout){text=normalizeText(text);let keys='';const units=[...new Intl.Segmenter('ne',{granularity:'grapheme'}).segment(text)].map(({segment})=>{let part,literal=false;try{part=encodeGrapheme(segment,layout);}catch(error){if(/^[,;:!?"'—–-]$/.test(segment)){part=segment;literal=true;}else throw error;}const unit={text:segment,keys:part,literal,start:keys.length,end:keys.length+part.length};keys+=part;return unit;});return {text,keys,units};}
// System Unicode input passes through. US keys use Romanized when no drill is selected.
export function nepaliInput(value,layout='native'){
 const map=layouts[layout==='native'?'romanized':layout].map
 if(layout!=='preeti')return Array.from(value,k=>map[k]??k).join('').normalize('NFC')
 const pairs=Object.fromEntries(preetiEntries.filter(([,key])=>key.length===2).map(([glyph,key])=>[key,glyph]))
 let output=''
 for(let i=0;i<value.length;i++){
  const pair=pairs[value.slice(i,i+2)]
  if(pair){output+=pair;i++}
  else output+=value[i]==='m'?'◌':map[value[i]]??value[i]
 }
 return output.replace(/ि((?:[क-ह]्)*[क-ह])/g,'$1ि')
  .replace(/((?:[क-ह]्)*[क-ह][ा-ौ]*)र्/g,'र्$1').normalize('NFC')
}
