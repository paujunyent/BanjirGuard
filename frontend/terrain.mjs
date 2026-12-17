// Sumbu x,y membentang di tanah. z ke atas. Unit gambar tidak mewakili meter.
import {camera,city as fallback} from './city.mjs'
export {camera}
camera.tilt=.59
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const vertex=`#version 300 es
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 center;
layout(location=3) in vec3 size;
layout(location=4) in vec3 pigment;
uniform vec4 axes;
uniform vec3 viewport;
out vec3 color;
void main(){
 vec3 pos=center+vertex*size;
 float u=dot(pos.xy,vec2(axes.x,-axes.y));
 float v=dot(pos.xy,axes.yx);
 float height=pos.z*axes.w-v*axes.z;
 float depth=v*axes.w+pos.z*axes.z;
 gl_Position=vec4((u*viewport.z+viewport.x)/320.,(height*viewport.z-viewport.y)/225.,-depth/25.,1.);
 vec3 n=normalize(normal/size);
 color=pigment*(.74+.33*max(0.,dot(n,normalize(vec3(-.55,.48,.9))))+.08*n.z);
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
function createRenderer(){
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
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST)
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
  for(let k=0;k<3;k++)attr(k+2,36,12*k,1)
  return data=>{
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW)
   gl.drawArraysInstanced(gl.TRIANGLES,0,geom.length/6,data.length/9)
  }
 })
 return (ctx,scene)=>{
  if(gl.isContextLost())throw Error('Konteks grafis terputus')
  const {angle,tilt,x,y,zoom}=camera
  gl.uniform4f(axes,Math.cos(angle),Math.sin(angle),Math.sin(tilt),Math.cos(tilt))
  gl.uniform3f(view,x,y+3,35*zoom)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  batches.forEach((draw,i)=>draw(scene[i]))
  ctx.drawImage(canvas,0,0,640,450)
 }
}

function neighborhood(p,water,tick,mark,time,seed){
 const scene=[[],[],[]]
 function box(x,y,z,w,d,h,color,kind=0){
  scene[kind].push(x,y,z,w,d,h,(color>>16)/255,((color>>8)&255)/255,(color&255)/255)
 }
 const tile=(x,y,z,w,d,col)=>box(x,y,z,w,d,.014,col)
 box(0,0,-.95,11.8,11.8,.21,0x31635d)
 box(0,0,-.74,11.8,11.8,.66,0xb68a58)
 box(0,0,-.08,11.8,11.8,.08,0x97cf70)
 tile(0,-4.54,.01,11.8,2.02,0x488979)
 tile(0,-4.54,.03,11.8,1.7,0x1595c5)
 for(let j=0;j<29;j++)tile((j*7.23+time*.34)%11.2-5.6,-5.25+j%8*.2,.05,.2+j%4*.1,.034,0x87daed)
 for(const [z,d,col] of [[.06,1.78,0xdeddd1],[.084,1.31,0x4c6171]]){
  tile(0,1,z,11.8,d,col);tile(0,0,z+.003,d,11.8,col)
 }
 for(let j=-5;j<=5;j++){
  if(j!==0)tile(j,1,.105,.46,.048,0xffe59e)
  if(j!==1)tile(0,j,.106,.048,.46,0xffe59e)
 }
 for(let j=-2;j<=2;j++)tile(j*.218,2.19,.109,.115,.46,0xfff9ee)
 const drain=.09+p.d*.008
 tile(.87,1.16,.116,drain+.09,9.46,0x243d48)
 tile(.87,1.16,.134,drain,9.46,0x219cbb)
 for(let j=0;j<12;j++){
  const flow=tick&&p.d&&p.r>p.g*.2
  tile(.87,5.66-(j*.76+(flow?time*1.62:0))%9.1,.152,drain*.78,.17,flow?0xb4f8ff:0x487a88)
 }
 for(const k of [-1,1]){
  box(k*.74,-4.54,.1,.095,2.09,.115,0xffb543)
  box(k*.74,-4.54,.48,.076,2.09,.065,0xffbb42)
  for(let j=0;j<5;j++)box(k*.74,-5.56+j*.51,.18,.07,.07,.35,0xffdf9a)
 }
 function house(x,y,w,d,h,school=false){
  tile(x+.09,y-.13,.025,w+.31,d+.34,0x75ab60)
  box(x,y,.05,w+.08,d+.08,.14,0xd6c6a8)
  box(x,y,.19,w,d,h,school?0xffefbc:0xffedd3)
  for(const k of [-1,1]){
   box(x,y+k*d*.5,.19,.37,.049,.73,0x694e39)
   for(const i of [-1,1]){
    const u=x+i*w*.31
    box(u,y+k*d*.5,.5,w*.2,.05,.4,0x30627a)
    box(u,y+k*d*.5,.5,.028,.058,.4,0xfff2d9)
    box(x+k*w*.5,y+i*d*.23,.51,.04,.28,.4,0x2c637f)
   }
  }
  box(x,y,h+.18,w+.26,d+.26,.095,0xb13f26)
  box(x,y,h+.27,w+.26,d+.26,.65,0xeb6337,1)
  box(x,y,h+.9,w*.7,.08,.06,0xaf402e)
  if(school){
   box(x,y+d/2,1.16,1.23,.06,.29,0x285580)
   for(let i=-1;i<=1;i++)box(x+i*.42,y+d/2+.05,1.22,.27,.025,.13,0xf8e9ae)
  }
 }
 house(-3.26,-1.85,3.18,1.56,1.42,true)
 house(2.23,-1.9,1.48,1.52,.96);house(4.38,-1.72,1.51,1.6,1.3)
 house(-4.28,3.04,1.77,1.45,1.02);house(-2.12,3.75,1.42,1.81,1.22)
 tile(-3.36,-.55,.035,3.68,.92,0xe7c48e)
 box(-1.65,-.38,.04,.047,.047,2.15,0xfffbee)
 for(let i=0;i<2;i++)box(-1.3,-.38,1.75+i*.21,.69,.04,.215,i?0xdd3730:0xffffff)
 function tree(x,y,k){
  tile(x+.06,y-.07,.024,.65*k,.57*k,0x6ca355)
  box(x,y,.042,.16,.16,.79*k,0x795134)
  box(x,y,.46*k,.96*k,.98*k,1.38*k,0x23935b,2)
  box(x-.15,y+.09,.91*k,.79*k,.77*k,.99*k,0x69b849,2)
 }
 for(const [x,y,k] of [[-5.37,-2.76,.91],[-5.28,-.28,.86],[-1.46,-3.06,.82],[3.36,-.23,.82],[5.42,-2.93,.86],[-5.1,4.92,1],[-3.66,4.84,.89],[-1.33,5.25,.8],[5.43,5.24,.76]])tree(x,y,k)
 if(p.g>20){
  tile(3.16,3.86,.04,3.8,3.31,0x6cbd58)
  tile(3.16,3.86,.06,3.8,.35,0xffda94);tile(3.16,3.86,.063,.37,3.31,0xffda94)
  for(const [a,b] of [[2,2.84],[4.37,2.94],[2,4.81],[4.17,4.94]])tree(a,b,.85+p.g/225)
  for(let i=0;i<10;i++)box(1.6+i*.32,3.46,.079,.12,.1,.18,i%2?0xf77a44:0xffdb56)
 }else{
  tile(3.16,3.86,.04,3.8,3.31,0xb5bbb9)
  for(let j=0;j<5;j++)tile(1.72+j*.71,3.86,.063,.041,2.49,0xf4f6df)
 }
 if(water>0){
  const fraction=water/(water+18),z=.116+fraction*.77
  const span=.48+fraction*2.51
  box(0,1,.11,11.78,span,z-.11,0x299cde)
  box(0,1.17,.11,span,9.4,z-.108,0x36b3eb)
  for(let j=0;j<26;j++){
   const a=((j*7.3+time*.72)%11.3)-5.65,b=((seed+j*17)%31/31-.5)*span
   tile(a,1+b,z+.01,.23,.032,0x8de0ff)
   tile(b,a*.8+1.2,z+.012,.028,.22,0x96e6ff)
  }
 }
 if(mark.includes('p'))for(let i=0;i<10;i++)for(const k of [-1,1]){
  tile(3.16+k*1.95,2.34+i*.34,.11,.105,.22,0xffdc24)
  tile(1.41+i*.39,3.86+k*1.69,.11,.27,.105,0xffdc24)
 }
 if(mark.includes('d'))for(let i=0;i<22;i++)for(const k of [-1,1])tile(.87+k*(drain/2+.05),-3.31+.42*i,.19,.069,.29,0xffdb37)
 return scene
}

let renderGL
const objects=[
 ['Sekolah',-3.26,-1.85,1.42,'Atap dan halaman kedap membatasi peresapan air.'],
 ['Sungai',-3.28,-4.54,0,'Model tidak memasukkan luapan atau arus balik dari hilir.'],
 ['Jembatan',0,-4.54,.31,'Jembatan menghubungkan jalan di kedua tepi sungai.'],
 ['Saluran',.87,1.6,.16,'Kapasitas saluran membatasi air yang keluar tiap jam.'],
 ['Halaman',3.16,3.86,.4,'Bandingkan halaman beton dengan taman yang memberi ruang bagi air untuk meresap.'],
 ['Rumah',3.1,-1.84,1,'Sisa air menunjukkan rata-rata kawasan. Kedalaman di rumah ini tidak diketahui.'],
 ['Permukiman',-3.24,3.7,1,'Luas tanah terbuka dapat menyusut ketika permukiman semakin padat.']
]
export function objectAt(canvas,event){
 const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/640,r.height/450)
 const X=(event.clientX-r.left-r.width/2)/scale-camera.x,Y=(event.clientY-r.top-r.height/2)/scale-camera.y
 const {angle,zoom,tilt,flat}=camera,c=Math.cos(angle),s=Math.sin(angle)
 let best=Infinity,result
 for(const [name,x,y,z,desc] of objects){
  const size=zoom*(flat?30:35)
  const d=Math.hypot(X-size*(x*c-y*s),Y-3-size*((x*s+y*c)*(flat?.81:Math.sin(tilt))-z*(flat?.16:Math.cos(tilt))))
  if(d<best){best=d;result=[name,desc]}
 }
 return best<85*zoom?result:null
}
export function city(canvas,p,water,tick,mark,running,phase=tick,seed=7){
 const ctx=canvas.getContext('2d')
 const t=reduced.matches?0:phase*.16
 if(renderGL===undefined)try{renderGL=createRenderer()}catch{renderGL=null}
 if(!renderGL||camera.flat){
  camera.flat=true
  fallback(canvas,p,water,tick,mark,false)
  canvas.dataset.renderer='2d'
 }else{
  ctx.clearRect(0,0,640,450)
  try{
   renderGL(ctx,neighborhood(p,water,tick,mark,t,seed))
   canvas.dataset.renderer='webgl2'
  }catch{
   renderGL=null
   return city(canvas,p,water,tick,mark,running,phase,seed)
  }
 }
 if(running&&p.r&&!reduced.matches){
  ctx.save();ctx.strokeStyle='#218ada96';ctx.lineWidth=1.75;ctx.beginPath()
  for(let j=0;j<Math.min(215,30+3*p.r);j++){
   const jitter=Math.sin((j+1)*127.1+seed*31.7)*43758.5453
   const shift=Math.sin((j+1)*311.7+seed*11.3)*19128.779
   const y=((shift-Math.floor(shift))*470+t*(325+j%5*15))%470-20
   const x=((jitter-Math.floor(jitter))*640-y*.19+640)%640
   ctx.moveTo(x,y);ctx.lineTo(x-3,y+16)
  }
  ctx.stroke();ctx.restore()
 }
}

