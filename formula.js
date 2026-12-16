// Small offline evaluator for teaching. No eval, scripts, external links or macros.
export function calculate(formula,cells={}){
 if(typeof formula!=='string'||!formula.startsWith('=')||formula.length>2000)throw new Error('Start a formula with = (maximum 2,000 characters).')
 const input=formula.slice(1),tokens=[]
 const re=/\s*("(?:[^"]|"")*"|(?:\d*\.\d+|\d+\.?\d*)(?:[eE][+-]?\d+)?|\$?[A-Za-z]+\$?\d+|[A-Za-z_][A-Za-z_0-9]*|<=|>=|<>|[+\-*/^=<>(),;:])/y
 let end=0,m
 while(end<input.length){
  if(!input.slice(end).trim())break
  re.lastIndex=end;m=re.exec(input)
  if(!m)throw new Error('Unsupported symbol near '+input.slice(end,end+15))
  tokens.push(m[1]);end=re.lastIndex
  if(tokens.length>500)throw new Error('Formula is too complex.')
 }
 let at=0,depth=0
 const peek=()=>tokens[at],take=()=>tokens[at++]
 const expect=t=>{if(take()!==t)throw new Error('Expected '+t)}
 function atom(){
  if(++depth>30)throw new Error('Too many nested expressions.')
  const t=take();let n
  if(t==='+'||t==='-')n={op:'unary',sign:t,child:atom()}
  else if(t==='('){n=expr(0);expect(')')}
  else if(t?.startsWith('"'))n={value:t.slice(1,-1).replaceAll('""','"')}
  else if(t&&/^\d|^\.\d/.test(t))n={value:Number(t)}
  else if(t&&/^\$?[A-Za-z]+\$?\d+$/.test(t)){
   const name=t.replaceAll('$','').toUpperCase()
   if(peek()===':'){
    take();const other=take()
    if(!/^\$?[A-Za-z]+\$?\d+$/.test(other||''))throw new Error('A range needs two cell references.')
    n={range:[name,other.replaceAll('$','').toUpperCase()]}
   }else n={cell:name}
  }else if(t&&/^[A-Za-z_]/.test(t)){
   const name=t.toUpperCase()
   if(['TRUE','FALSE'].includes(name)&&peek()!=='(')n={value:name==='TRUE'}
   else{
    expect('(');const args=[]
    if(peek()!==')'){
     do{args.push(expr(0));if(![',',';'].includes(peek()))break;take()}while(true)
    }
    expect(')');n={fn:name,args}
   }
  }else throw new Error('Expected a number, cell or function.')
  depth--;return n
 }
 const precedence={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'+':2,'-':2,'*':3,'/':3,'^':4}
 function expr(min){
  let left=atom()
  while(precedence[peek()]>=min){
   const op=take(),p=precedence[op];left={op,left,right:expr(p+1)}
  }
  return left
 }
 const tree=expr(0);if(at!==tokens.length)throw new Error('Unexpected '+peek())
 const numeric=v=>{if(v===null)return 0;if(typeof v==='number'&&Number.isFinite(v))return v;throw new Error('A numeric value is required.')}
 const norm=v=>typeof v==='string'?v.toLocaleLowerCase():v
 function cmp(a,b,op){
  if(a===null)a=0;if(b===null)b=0
  const same=norm(a)===norm(b)
  if(op==='=')return same;if(op==='<>')return !same
  return op==='<'?norm(a)<norm(b):op==='>'?norm(a)>norm(b):op==='<='?norm(a)<=norm(b):norm(a)>=norm(b)
 }
 function get(name){return Object.hasOwn(cells,name)?cells[name]:null}
 function value(node){
  if('value'in node)return node.value
  if(node.cell)return get(node.cell)
  if(node.range){
   const parse=s=>{const [,col,row]=s.match(/^([A-Z]+)(\d+)$/);return [Array.from(col).reduce((v,c)=>v*26+c.charCodeAt(0)-64,0),Number(row)]}
   const [c1,r1]=parse(node.range[0]),[c2,r2]=parse(node.range[1])
   if(![c1,c2,r1,r2].every(Number.isSafeInteger)||c1<1||c2>16384||r2>1048576||r1<1||r2<r1||c2<c1||(r2-r1+1)*(c2-c1+1)>500)throw new Error('Use an ascending range of at most 500 cells.')
   const column=n=>{let s='';while(n){n--;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26)}return s}
   const values=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)values.push(get(column(c)+r))
   return values
  }
  if(node.op){
   if(node.op==='unary')return (node.sign==='-'?-1:1)*numeric(value(node.child))
   const a=value(node.left),b=value(node.right)
   if(['=','<>','<','>','<=','>='].includes(node.op))return cmp(a,b,node.op)
   const x=numeric(a),y=numeric(b)
   if(node.op==='/'&&y===0)throw new Error('Division by zero.')
   return ({'+':()=>x+y,'-':()=>x-y,'*':()=>x*y,'/':()=>x/y,'^':()=>x**y})[node.op]()
  }
  const n=node.fn,args=node.args
  if(n==='IF'){
   if(args.length!==3)throw new Error('IF needs three arguments.')
   return value(args[value(args[0])?1:2])
  }
  const v=args.map(value),flat=v.flat(),numbers=v.flatMap((x,i)=>args[i].cell?(typeof x==="number"?[x]:[]):Array.isArray(x)?x.filter(y=>typeof y==='number'):x===null?[0]:typeof x==='boolean'?[Number(x)]:typeof x==='number'?[x]:typeof x==='string'&&x.trim()!==''&&Number.isFinite(Number(x))?[Number(x)]:[])
  const count=(min,max=min)=>{if(v.length<min||v.length>max)throw new Error(n+' has the wrong number of arguments.')}
  switch(n){
   case 'SUM':return numbers.reduce((a,b)=>a+b,0)
   case 'AVERAGE':if(!numbers.length)throw new Error('No numeric cells to average.');return numbers.reduce((a,b)=>a+b,0)/numbers.length
   case 'MIN':return numbers.length?Math.min(...numbers):0
   case 'MAX':return numbers.length?Math.max(...numbers):0
   case 'COUNT':return numbers.length
   case 'COUNTA':return flat.filter(x=>x!==null).length
   case 'ABS':count(1);return Math.abs(numeric(v[0]))
   case 'ROUND':{count(2);const x=numeric(v[0]),places=numeric(v[1]),factor=10**places;return Math.sign(x)*Math.round((Math.abs(x)+Number.EPSILON)*factor)/factor}
   case 'AND':return flat.every(Boolean)
   case 'OR':return flat.some(Boolean)
   case 'COUNTIF':case 'SUMIF':{
    count(2,n==='SUMIF'?3:2)
    const range=Array.isArray(v[0])?v[0]:[v[0]],criterion=v[1],sumRange=v[2]===undefined?range:Array.isArray(v[2])?v[2]:[v[2]]
    if(n==='SUMIF'&&sumRange.length!==range.length)throw new Error('Ranges must have the same size.')
    const match=String(criterion).match(/^(<=|>=|<>|=|<|>)?(.*)$/),op=match[1]||'=',raw=match[2]
    if(raw==='')throw new Error('Blank criteria require checking in Excel.');
    if(/[*?~]/.test(raw))throw new Error('Wildcard criteria are not supported by this trainer.')
    const testValue=raw.trim()!==''&&Number.isFinite(Number(raw))?Number(raw):raw
    return range.reduce((total,x,i)=>total+(cmp(x,testValue,op)?n==='COUNTIF'?1:typeof sumRange[i]==='number'?sumRange[i]:0:0),0)
   }
   default:throw new Error('Function '+n+' is not supported in this trainer.')
  }
 }
 const result=value(tree)
 if(Array.isArray(result))throw new Error('Use a function to reduce the range to a single result.')
 if(typeof result==='number'&&!Number.isFinite(result))throw new Error('Result is outside the supported range.')
 return result
}
