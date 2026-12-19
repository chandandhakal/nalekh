import {checkContent} from './verify-content.mjs'
import {createHash} from 'node:crypto'
await checkContent()
import {mkdir,copyFile} from 'node:fs/promises';
import {lessons} from './content.js';
import {compile,layouts} from './layouts.js';
// Fail deployment if a newly edited passage cannot be typed in a supported layout.
for(const lesson of lessons)for(const layout of Object.keys(layouts))compile(lesson.text,layout);
await mkdir('dist',{recursive:true});
for(const file of ["Bharatpur-MCQ-v1.pdf","expanded-bank.js","pwa.js","manifest.webmanifest","icon.svg","formula.js","learning.js","progress.js","tutor.html","prep.css","prep.js","bank.js","model.js","course.js",'index.html','style.css','app.js','layouts.js','content.js','engine.js','hand-guide.js','hand-renderer.js']) await copyFile(file,`dist/${file}`);
console.log(`Built ${lessons.length} lessons across ${Object.keys(layouts).length} layouts in dist`);

// Package both entry pages for local practice without a web server.
import {readFile,writeFile} from 'node:fs/promises'
import {Script} from 'node:vm'
for(const [page,style,modules] of [
 ['index','prep',['layouts','content','expanded-bank','bank','course','learning','formula','progress','model','prep']],
 ['tutor','style',['layouts','content','engine','hand-renderer','hand-guide','app']]
]){
 let bundle='const registry={}\n'
 for(const name of modules){
  const code=await readFile(name+'.js','utf8')
  const names=[...code.matchAll(/^export (?:const|function|class) (\w+)/gm)].map(m=>m[1])
  const body=code.replace(/^import (\{[^}]+\}) from '\.\/(.+?)\.js';?$/gm,"const $1=registry['$2'];").replace(/^export /gm,'')
  bundle+="registry['"+name+"']=(()=>{\n"+body+"\nreturn {"+names.join(',')+"}})();\n"
 }
 new Script(bundle)
 const original=await readFile(page+'.html','utf8')
 const css=await readFile(style+'.css','utf8')
 const html=original.replace(/<link rel="stylesheet"[^>]+>/,()=>'<style>'+css+'</style>')
 .replace(/<script type="module" src="[^"]+"><\/script>/,()=>'<script type="module">'+bundle.replaceAll('</script','<\\/script')+'</script>')
 .replaceAll('href="./"','href="index.html"')
 await writeFile('dist/'+page+'.html',html)
}

const assets=['./','./Bharatpur-MCQ-v1.pdf','./index.html','./tutor.html','./prep.css','./style.css','./pwa.js','./icon.svg','./manifest.webmanifest']
const digest=createHash('sha256')
for(const file of assets.slice(1))digest.update(await readFile('dist/'+file.slice(2)))
const worker=(await readFile('sw-template.js','utf8')).replace('__VERSION__',digest.digest('hex').slice(0,12)).replace('__FILES__',JSON.stringify(assets))
await writeFile('dist/sw.js',worker)
