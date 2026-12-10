// Small, dependency-free WebGL renderer for articulated, translucent teaching hands.
// Geometry uses keyboard-local pixels; positive Z is height above the keys.
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const mul=(a,s)=>a.map(v=>v*s);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const skin=[.73,.57,.46], blue=[.43,.62,.71], red=[.76,.40,.33];
const mix=(a,b,t)=>a.map((v,i)=>v*(1-t)+b[i]*t);

export function solveFinger(root, tip, lengths, side=1) {
  // Fixed-length FABRIK chain. Initial raised knuckles choose a natural typing arch.
  const distance=Math.hypot(...sub(tip,root));
  const total=lengths.reduce((a,b)=>a+b,0);
  if(distance>=total*.995){const direction=unit(sub(tip,root));const result=[root];for(const length of lengths)result.push(add(result.at(-1),mul(direction,length)));return result;}
  const points=[root,...lengths.map((_,i)=>{
    const t=(i+1)/lengths.length;
    return [root[0]+(tip[0]-root[0])*t+Math.sin(t*Math.PI)*side*total*.025,root[1]+(tip[1]-root[1])*t,root[2]+(tip[2]-root[2])*t+Math.sin(t*Math.PI)*total*.30];
  })];
  for(let iteration=0;iteration<24;iteration++){
    points[points.length-1]=[...tip];
    for(let i=points.length-2;i>=0;i--)points[i]=add(points[i+1],mul(unit(sub(points[i],points[i+1])),lengths[i]));
    points[0]=[...root];
    for(let i=1;i<points.length;i++)points[i]=add(points[i-1],mul(unit(sub(points[i],points[i-1])),lengths[i-1]));
    if(Math.hypot(...sub(points.at(-1),tip))<.04)break;
  }
  return points;
}

export class HandRenderer {
  constructor(stage){
    this.canvas=document.createElement('canvas');
    this.canvas.id='hand-canvas';this.canvas.setAttribute('aria-hidden','true');
    this.gl=this.canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
    if(!this.gl)return;
    const gl=this.gl;
    const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
    try{
      const vertex=shader(gl.VERTEX_SHADER,`attribute vec3 position;attribute vec3 normal;attribute vec4 color;uniform vec2 viewport;varying vec3 n;varying vec4 c;void main(){gl_Position=vec4(position.x/viewport.x*2.0-1.0,1.0-position.y/viewport.y*2.0,-position.z/300.0,1.0);n=normal;c=color;}`);
      const fragment=shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 n;varying vec4 c;void main(){vec3 N=normalize(n);vec3 L=normalize(vec3(-0.45,-0.65,1.0));float diffuse=max(dot(N,L),0.0);float spec=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.0),32.);vec3 lit=c.rgb*(0.56+0.48*diffuse)+vec3(0.24)*spec;gl_FragColor=vec4(lit,c.a);}`);
      this.program=gl.createProgram();gl.attachShader(this.program,vertex);gl.attachShader(this.program,fragment);gl.linkProgram(this.program);
      if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw Error('Hand shader link failed');
      this.buffer=gl.createBuffer();gl.useProgram(this.program);gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
      for(const [name,size,offset] of [['position',3,0],['normal',3,12],['color',4,24]]){const loc=gl.getAttribLocation(this.program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,40,offset);}
      this.viewport=gl.getUniformLocation(this.program,'viewport');
      gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      stage.append(this.canvas);stage.classList.add('has-3d-hands');this.ready=true;
      this.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ready=false;this.canvas.hidden=true;stage.classList.remove('has-3d-hands');});
    }catch{this.ready=false;}
  }
  begin(width,height){
    if(!this.ready)return;
    const ratio=Math.min(devicePixelRatio||1,2);
    if(this.canvas.width!==Math.round(width*ratio)||this.canvas.height!==Math.round(height*ratio)){this.canvas.width=Math.round(width*ratio);this.canvas.height=Math.round(height*ratio);}
    this.width=width;this.height=height;this.meshes=[];
  }
  vertex(position,normal,color){return [...position,...normal,...color];}
  surface(rows,color){
    const data=[];
    for(let r=0;r<rows.length-1;r++)for(let c=0;c<rows[r].length-1;c++){
      const a=rows[r][c],b=rows[r+1][c],d=rows[r][c+1],e=rows[r+1][c+1];
      // Only camera-facing triangles: no dark back surfaces through translucent skin.
      for(const triangle of [[a,b,d],[d,b,e]]){
        if(triangle.reduce((sum,v)=>sum+v.n[2],0)<-.05)continue;
        for(const v of triangle)data.push(...this.vertex(v.p,v.n,color));
      }
    }
    const depth=rows.flat().reduce((sum,v)=>sum+v.p[2],0)/rows.flat().length;
    this.meshes.push({data,depth});
  }
  ellipsoid(center,radii,color,angle=0){
    const rows=[];const cs=Math.cos(angle),sn=Math.sin(angle);
    for(let lat=0;lat<=12;lat++){
      const phi=Math.PI*lat/12, row=[];
      for(let lon=0;lon<=24;lon++){
        const theta=2*Math.PI*lon/24;
        const q=[Math.sin(phi)*Math.cos(theta),Math.sin(phi)*Math.sin(theta),Math.cos(phi)];
        const local=q.map((v,i)=>v*radii[i]);
        const normal=unit(q.map((v,i)=>v/radii[i]));
        row.push({p:[center[0]+local[0]*cs-local[1]*sn,center[1]+local[0]*sn+local[1]*cs,center[2]+local[2]],n:[normal[0]*cs-normal[1]*sn,normal[0]*sn+normal[1]*cs,normal[2]]});
      }rows.push(row);
    }this.surface(rows,color);
  }
  palm({x,y,width,height,z,angle,side}){
    if(!this.ready)return;
    // A broad metacarpal volume, a thumb mound, and a gently tapered wrist.
    const color=[...skin,.62];
    this.ellipsoid([x,y+height*.57,2],[width*.48,height*.7,1],[.25,.30,.34,.065],angle);
    this.ellipsoid([x,y+height*.68,z*.60],[width*.28,height*.48,z*.56],color,angle);
    this.ellipsoid([x,y,z],[width*.50,height*.63,z*.72],color,angle);
    const sign=side===0?1:-1;
    this.ellipsoid([x+sign*width*.29,y+height*.17,z*.88],[width*.23,height*.38,z*.67],color,angle+sign*.18);
  }
  finger(id,root,tip,radius,length,active,shift,wrong,press,lift){
    if(!this.ready)return;
    const thumb=id===4||id===9;
    const lengths=thumb?[length*.54,length*.46]:[length*.44,length*.32,length*.24];
    const chain=solveFinger(root,tip,lengths,id<5?-1:1);
    const points=[];
    for(let i=0;i<chain.length-1;i++)for(let step=0;step<6;step++){
      const t=step/6;points.push(add(mul(chain[i],1-t),mul(chain[i+1],t)));
    }points.push(chain.at(-1));
    const rows=[];
    points.forEach((point,i)=>{
      const t=i/(points.length-1);
      const tangent=unit(sub(points[Math.min(i+1,points.length-1)],points[Math.max(0,i-1)]));
      const across=unit(cross(tangent,[0,0,1]));
      const up=unit(cross(across,tangent));
      const r=radius*(1-.25*t);
      const row=[];
      for(let ring=0;ring<=16;ring++){
        const theta=ring/16*Math.PI*2;
        const normal=add(mul(across,Math.cos(theta)),mul(up,Math.sin(theta)));
        row.push({p:add(point,mul(normal,r)),n:normal});
      }rows.push(row);
    });
    const tint=wrong?mix(skin,red,.55):active?mix(skin,blue,.38):shift?mix(skin,blue,.18):skin;
    const color=[...tint,active?.72:.62];
    this.surface(rows,color);
    // Rounded tips and knuckles hide the seams of the three anatomical segments.
    chain.slice(1).forEach((joint,i)=>{const r=radius*(1-.25*(i+1)/(chain.length-1));this.ellipsoid(joint,[r,r,r],color);});
    const end=chain.at(-1),prev=chain.at(-2),direction=unit(sub(end,prev));
    const nail=add(add(end,mul(direction,-radius*.28)),[0,0,radius*.72]);
    this.ellipsoid(nail,[radius*.54,radius*.68,radius*.16],[.94,.85,.79,.66],Math.atan2(direction[1],direction[0])+Math.PI/2);
    if(active&&press>.15)this.ellipsoid([tip[0],tip[1],1],[radius*.72,radius*.72,.5],[...blue,press*.18]);
  }
  end(){
    if(!this.ready)return;
    const gl=this.gl;gl.viewport(0,0,this.canvas.width,this.canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(this.program);gl.uniform2f(this.viewport,this.width,this.height);
    this.meshes.sort((a,b)=>a.depth-b.depth);
    const data=new Float32Array(this.meshes.flatMap(mesh=>mesh.data));
    gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
    // Resolve the nearest skin surface before blending. Internal joints and palm
    // volumes must not show through as stacked transparent circles.
    gl.colorMask(false,false,false,false);
    gl.drawArrays(gl.TRIANGLES,0,data.length/10);
    gl.colorMask(true,true,true,true);
    gl.depthMask(false);
    gl.drawArrays(gl.TRIANGLES,0,data.length/10);
    gl.depthMask(true);
  }
}
