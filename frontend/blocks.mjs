const vertex=`#version 300 es
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 center;
layout(location=3) in vec3 size;
layout(location=4) in vec3 pigment;
layout(location=5) in float turn;
vec2 orient(vec2 a){
 if(turn==1.)return vec2(-a.y,a.x);
 if(turn==2.)return -a;
 if(turn==3.)return vec2(a.y,-a.x);
 return a;
}
uniform vec4 axes;
uniform vec3 viewport; uniform vec2 bounds;
out vec3 color;
void main(){
 vec3 offset=vertex*size;
 vec3 pos=center+vec3(orient(offset.xy),offset.z);
 float u=dot(pos.xy,vec2(axes.x,-axes.y));
 float v=dot(pos.xy,axes.yx);
 float height=pos.z*axes.w-v*axes.z;
 float depth=v*axes.w+pos.z*axes.z;
 gl_Position=vec4((u*viewport.z+viewport.x)/bounds.x,(height*viewport.z-viewport.y)/bounds.y,-depth/25.,1.);
 vec3 n=normalize(normal/size);n.xy=orient(n.xy);
 color=pigment*(.73+.34*max(0.,dot(n,normalize(vec3(-.65,-.15,.95))))+.08*n.z);
}`
const frag=`#version 300 es
precision highp float;
in vec3 color;
out vec4 outputColor;
void main(){outputColor=vec4(color,1.);}`
function geometry(kind){
 const data=[]
 function tri(a,b,c){
  const [i,j,k]=b.map((n,h)=>n-a[h]),[x,y,z]=c.map((n,h)=>n-a[h])
  const normal=[j*z-k*y,k*x-i*z,i*y-j*x]
  for(const v of [a,b,c])data.push(...v,...normal)
 }
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
 const low=[[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]]
 const high=low.map(([x,y])=>[x,y,1])
 if(kind===2){
  const ring=(z,r,a)=>Array.from({length:7},(_,i)=>[r*Math.cos(a+2*i*Math.PI/7),r*Math.sin(a+2*i*Math.PI/7),z])
  const mid=ring(.4,.5,0),up=ring(.77,.36,.37)
  for(let i=0;i<7;i++){
   const j=(i+1)%7
   tri([0,0,0],mid[j],mid[i]);quad(mid[i],mid[j],up[j],up[i]);tri(up[i],up[j],[0,0,1])
  }
 }else{
  quad(...low.slice().reverse())
  if(kind===1){
   const r=[-.31,0,1],s=[.31,0,1]
   quad(low[0],low[1],s,r);quad(low[2],low[3],r,s)
   tri(low[1],low[2],s);tri(low[3],low[0],r)
  }else{
   quad(...high)
   for(let i=0;i<4;i++){const j=(i+1)%4;quad(low[i],low[j],high[j],high[i])}
  }
 }
 return new Float32Array(data)
}
export function createRenderer(){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true})
 if(!gl)return null
 const ratio=Math.min(2,Math.max(1.5,devicePixelRatio))
 canvas.width=640*ratio;canvas.height=450*ratio
 gl.viewport(0,0,canvas.width,canvas.height)
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,frag]]){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 const axes=gl.getUniformLocation(program,'axes'),view=gl.getUniformLocation(program,'viewport')
 const batches=[0,1,2].map(kind=>{
  const vao=gl.createVertexArray()
  gl.bindVertexArray(vao)
  const geom=geometry(kind)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,geom,gl.STATIC_DRAW)
  function attr(i,stride,offset,divisor){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,stride,offset);gl.vertexAttribDivisor(i,divisor)
  }
  attr(0,24,0,0);attr(1,24,12,0)
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  for(let k=0;k<3;k++)attr(k+2,40,12*k,1)
  gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,1,gl.FLOAT,false,40,36);gl.vertexAttribDivisor(5,1)
  return data=>{
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW)
   gl.drawArraysInstanced(gl.TRIANGLES,0,geom.length/6,data.length/10)
  }
 })
 return (ctx,scene,camera)=>{
  if(gl.isContextLost())throw Error('Konteks grafis terputus')
  const {angle,tilt,x,y,zoom}=camera
  gl.uniform4f(axes,Math.cos(angle),Math.sin(angle),Math.sin(tilt),Math.cos(tilt))
  const {width:w,height:h}=ctx.canvas; if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)} gl.uniform2f(gl.getUniformLocation(program,"bounds"),w/2,h/2); gl.uniform3f(view,x-w/2,y-h/2,zoom)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  batches.forEach((draw,i)=>draw(scene[i]))
  ctx.drawImage(canvas,0,0)
 }
}



