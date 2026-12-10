import test from 'node:test';
import assert from 'node:assert/strict';
import {compile,layouts,finger,physicalKey,needsShift,normalizeText} from './layouts.js';
import {lessons} from './content.js';
import {TypingSession} from './engine.js';

test('reference words use the correct keys in three distinct layouts',()=>{
 const cases=[['नेपाल','nepal','g]kfn','g]kfn'],['कि','ki','sl','ls'],['कर्म','kr/m','s[d','sd{'],['कार्य','kar/y','sf[o','sfo{'],['फूल','PUl','K"n','km"n'],['१२३','123','123','!@#'],['ङ','<','<','ª']];
 for(const [text,...expected] of cases)Object.keys(layouts).forEach((layout,i)=>assert.equal(compile(text,layout).keys,expected[i],`${layout}: ${text}`));
});
test('every course and literary passage compiles in every supported layout',()=>{
 for(const lesson of lessons)for(const layout of Object.keys(layouts)){const result=compile(lesson.text,layout);assert.equal(result.units.map(u=>u.text).join(''),normalizeText(lesson.text));assert.equal(result.units.map(u=>u.keys).join(''),result.keys);assert.ok(result.keys.length);for(const unit of result.units)for(const key of unit.keys)assert.ok(key==='ª'||finger(key)>=0,`${lesson.id} ${layout}: ${key}`);}
});
test('Preeti short i moves before the entire consonant cluster',()=>{assert.equal(compile('मित्र','preeti').keys,'ldq');assert.equal(compile('शिक्षा','preeti').keys,'lzIff');});
test('Unicode conjuncts and vowel signs remain single highlighted clusters',()=>{const result=compile('कि क्र','romanized');assert.equal(result.units[0].text,'कि');assert.equal(result.units[0].keys,'ki');assert.equal(result.units.at(-1).text,'क्र');});
test('unmapped literary punctuation is explicitly marked as tutor assistance',()=>{const result=compile('क,','traditional');assert.equal(result.units.at(-1).literal,true);assert.equal(compile('क,','romanized').units.at(-1).literal,false);});
test('symbol keys and uppercase letters get correct physical Shift guidance',()=>{assert.equal(physicalKey('{'),'[');assert.equal(physicalKey('"'),"'");assert.equal(finger('K'),6);assert.equal(finger('<'),6);assert.equal(finger('!'),0);assert.equal(needsShift('!'),true);assert.equal(needsShift('k'),false);});
test('guided mistakes do not advance and still count against accuracy',()=>{let now=0;const s=new TypingSession(compile('कम','romanized'),{clock:()=>now});s.input('x');assert.equal(s.position,0);s.input('k');now=2000;s.input('m');assert.equal(s.done,true);assert.equal(s.accuracy,67);assert.equal(s.correct,2);assert.equal(s.wpm,12);assert.equal(s.mistakes.k,1);});
test('test mode retains errors and backspace permits correction',()=>{let now=0;const s=new TypingSession(compile('कलम','romanized'),{strict:false,clock:()=>now});s.input('x');assert.equal(s.position,1);assert.equal(s.correct,0);s.backspace();s.input('k');s.input('l');now=3000;s.input('m');assert.equal(s.correct,3);assert.equal(s.errors,1);assert.equal(s.accuracy,75);});
test('pause time is excluded and results freeze after completion',()=>{let now=0;const s=new TypingSession(compile('कम','romanized'),{clock:()=>now});s.input('k');now=1000;s.pause();now=11000;assert.equal(s.elapsed,1);s.resume();now=12000;s.input('m');assert.equal(s.elapsed,2);now=20000;assert.equal(s.elapsed,2);assert.equal(s.wpm,12);});
test('timed session stops at its exact deadline and ignores late keys',()=>{let now=0;const s=new TypingSession(compile('कमल','romanized'),{duration:60,clock:()=>now});s.input('k');now=61000;s.input('m');assert.equal(s.done,true);assert.equal(s.position,1);assert.equal(s.elapsed,60);assert.equal(s.result().completed,false);});
test('paused sessions cannot accept input or erase keys',()=>{let now=0;const s=new TypingSession(compile('कमल','romanized'),{clock:()=>now});s.input('k');now=200;s.pause();s.input('m');s.backspace();assert.equal(s.position,1);});

// Geometry checks protect against stretched fingers and unstable joint solutions.
test('3D finger joints preserve anatomical segment lengths',async()=>{
 const {solveFinger}=await import('./hand-renderer.js');
 for(const target of [[5,-65,7],[30,-45,8],[-20,-35,10]]){
  const lengths=[35,25,19],root=[0,0,20];
  const joints=solveFinger(root,target,lengths);
  lengths.forEach((length,i)=>assert.ok(Math.abs(Math.hypot(...joints[i+1].map((v,k)=>v-joints[i][k]))-length)<.001));
  assert.ok(Math.hypot(...joints.at(-1).map((v,i)=>v-target[i]))<.3);
 }
});
test('3D fingers never stretch to reach beyond their length',async()=>{
 const {solveFinger}=await import('./hand-renderer.js');
 const joints=solveFinger([0,0,10],[100,-150,0],[30,24,18]);
 assert.ok(joints.flat().every(Number.isFinite));
 assert.ok(Math.abs(Math.hypot(...joints.at(-1).map((v,i)=>v-[0,0,10][i]))-72)<.001);
});
