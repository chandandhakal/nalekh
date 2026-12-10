import http from 'node:http';
import {readFile} from 'node:fs/promises';
const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js','/layouts.js':'layouts.js','/content.js':'content.js','/engine.js':'engine.js','/hand-guide.js':'hand-guide.js','/hand-renderer.js':'hand-renderer.js'};
http.createServer(async(req,res)=>{const file=files[req.url?.split('?')[0]];if(!file){res.writeHead(404).end('Not found');return;}try{res.setHeader('Content-Type',file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':'text/html');res.end(await readFile(file));}catch{res.writeHead(500).end('Unable to load');}}).listen(5173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:5173'));
