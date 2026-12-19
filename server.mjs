import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve,sep} from 'node:path'
const dir=process.argv.includes('--dist')?'dist':'.'
const port=Number(process.env.PORT||5173)
const root=resolve(dir)
const types={'.pdf':'application/pdf','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'}
const allowed=new Set(['Bharatpur-MCQ-v1.pdf','index.html','tutor.html','prep.css','prep.js','bank.js','expanded-bank.js','course.js','model.js','learning.js','formula.js','progress.js','app.js','style.css','layouts.js','content.js','engine.js','hand-guide.js','hand-renderer.js','pwa.js','manifest.webmanifest','icon.svg','sw.js'])
http.createServer(async(req,res)=>{
 try{
  const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html'
  const path=resolve(root,name)
  if(!allowed.has(name)||!path.startsWith(root+sep)){res.writeHead(404).end('Not found');return}
  const body=await readFile(path)
  res.writeHead(200,{'Content-Type':types[extname(name)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'})
  res.end(body)
 }catch{res.writeHead(404).end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port+' ('+dir+')'))
