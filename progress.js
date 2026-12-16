export function cleanProgress(raw) {
 const base={day:0,done:{},errors:[],stars:[],history:[],notes:{},stats:{},penalty:false,layout:'native',dark:false,completed:{},revisions:{}}
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return base
 const safeObject=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{}
 base.day=Number.isInteger(raw.day)&&raw.day>=0&&raw.day<15?raw.day:0
 for(const name of ['errors','stars'])base[name]=Array.isArray(raw[name])?[...new Set(raw[name].filter(x=>typeof x==='string'&&x.length<500))]:[]
 for(const [k,v] of Object.entries(safeObject(raw.done)))if(/^\d{1,2}-\d$/.test(k)&&v===true)base.done[k]=true
 for(const [k,v] of Object.entries(safeObject(raw.notes)))if(/^(i)?\d{1,3}$/.test(k)&&typeof v==='string')base.notes[k]=v.slice(0,20000)
 for(const [k,v] of Object.entries(safeObject(raw.stats)))if(/^\d{1,2}$/.test(k)&&Number(k)<13&&Array.isArray(v)&&v.length===2&&v.every(n=>Number.isSafeInteger(n)&&n>=0)&&v[0]<=v[1])base.stats[k]=v
 for(const [k,v] of Object.entries(safeObject(raw.completed)))if(/^\d{1,2}$/.test(k)&&Number(k)<13&&v===true)base.completed[k]=true
 for(const [k,v] of Object.entries(safeObject(raw.revisions)))if(typeof v==='number'&&Number.isFinite(v)&&v>=0)base.revisions[k]=v
 if(Array.isArray(raw.history))base.history=raw.history.filter(x=>x&&['test','result','date'].every(k=>typeof x[k]==='string'&&x[k].length<=100)).slice(0,500).map(({test,result,date})=>({test,result,date}))
 base.penalty=raw.penalty===true;base.dark=raw.dark===true
 if(['native','preeti','traditional','romanized'].includes(raw.layout))base.layout=raw.layout
 return base
}
