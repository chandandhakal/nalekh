import {mkdir,copyFile} from 'node:fs/promises';
import {lessons} from './content.js';
import {compile,layouts} from './layouts.js';
// Fail deployment if a newly edited passage cannot be typed in a supported layout.
for(const lesson of lessons)for(const layout of Object.keys(layouts))compile(lesson.text,layout);
await mkdir('dist',{recursive:true});
for(const file of ['index.html','style.css','app.js','layouts.js','content.js','engine.js','hand-guide.js','hand-renderer.js']) await copyFile(file,`dist/${file}`);
console.log(`Built ${lessons.length} lessons across ${Object.keys(layouts).length} layouts in dist`);
