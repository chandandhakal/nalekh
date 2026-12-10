export class TypingSession {
 constructor(compiled,{duration=0,strict=true,clock=()=>performance.now()}={}){this.compiled=compiled;this.duration=duration;this.strict=strict;this.clock=clock;this.typed=[];this.attempts=0;this.errors=0;this.mistakes={};this.started=null;this.ended=null;this.pausedAt=null;this.pausedMs=0;this.done=false;this.lastWrong=false;}
 get position(){return this.typed.length;}
 get expected(){return this.compiled.keys[this.position];}
 get elapsed(){if(this.started===null)return 0;return Math.max(0,((this.ended??this.pausedAt??this.clock())-this.started-this.pausedMs)/1000);}
 get remaining(){return Math.max(0,this.duration-this.elapsed);}
 get correct(){return this.typed.reduce((n,k,i)=>n+Number(k===this.compiled.keys[i]),0);}
 get accuracy(){return this.attempts?Math.round((this.attempts-this.errors)/this.attempts*100):100;}
 get wpm(){return this.elapsed?Math.round(this.correct/5/(Math.max(1,this.elapsed)/60)):0;}
 tick(){if(!this.done&&this.started!==null&&this.pausedAt===null&&this.duration&&this.elapsed>=this.duration)this.finish(true);return this.done;}
 input(key){if(this.done||this.pausedAt!==null)return false;if(this.tick())return false;if(this.started===null)this.started=this.clock();this.attempts++;this.lastWrong=key!==this.expected;if(this.lastWrong){this.errors++;this.mistakes[this.expected]=(this.mistakes[this.expected]||0)+1;}if(!this.lastWrong||!this.strict)this.typed.push(key);if(this.position===this.compiled.keys.length)this.finish();return true;}
 backspace(){if(this.done||this.pausedAt!==null)return;this.tick();if(this.done)return;this.typed.pop();this.lastWrong=false;}
 pause(){if(!this.done&&this.started!==null&&this.pausedAt===null){this.tick();if(!this.done)this.pausedAt=this.clock();}}
 resume(){if(this.pausedAt!==null){this.pausedMs+=this.clock()-this.pausedAt;this.pausedAt=null;}}
 finish(timed=false){this.ended=timed?this.started+this.pausedMs+this.duration*1000:this.clock();this.done=true;}
 result(){return {wpm:this.wpm,accuracy:this.accuracy,seconds:Math.round(this.elapsed),correct:this.correct,attempts:this.attempts,errors:this.errors,completed:this.position===this.compiled.keys.length,mistakes:{...this.mistakes}};}
}
