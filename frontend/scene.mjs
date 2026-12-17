import {createRenderer} from './blocks.mjs'
import {N,C,xy,items,source,size,rootAt,keyAt,MID,channels,quarter,plain,canTurn} from './island.mjs'
let gl
try{gl=createRenderer()}catch{}
const colors={grass:0x99d85b,house:0x94cb55,school:0xf4ce88,shop:0xf9d28b,tower:0xd2d8d3,road:0x617890,concrete:0xc7d1d5,field:0x60bf72,tree:0x8ece52,garden:0x74c86b,rice:0x9fcc4c,hill:0x84c552,beach:0xffdc91,pond:0x13bdd7,river:0x13aae3,bridge:0x13aae3,drain:0x42677b,wall:0x8d9ca5,hospital:0xc0ded5,market:0xffcf88,bus:0x98aeb9,forest:0x5dbd53,orchard:0xbfdc64,play:0xffd674,basin:0x077ac1,marsh:0x4dbda4,well:0x93cc8a,clear:0x167994}
const glyph='🌱 🏠 🏫 🏪 🏢 🛣️ ◻️ ⚽ 🏖️ 🌳 🌷 🌾 ⛰️ 💧 🌊 🌉 🗑️ 🧱 🏥 🛍️ 🚏 🌲 🍊 🛝 🌀 🌿 ⛲ ▤'.split(' ')
const shade=(c,t)=>(((c>>16)+t)<<16)+((((c>>8)&255)+t)<<8)+(c&255)+t
const asCSS=c=>'#'+c.toString(16).padStart(6,'0')
function model(scene,token,X,Y,z,i,grid,icon=false){
 const k=plain(token),turn=quarter(token),cos=[1,0,-1,0][turn],sin=[0,1,0,-1][turn]
 const [W,D]=size(k),H=k==='tower'?1.55:k==='hill'?1.95:k==='school'?1.17:1
 const box=(u,v,h,w,d,t,c,j=0)=>scene[j].push(X+cos*u*W-sin*v*D,Y+sin*u*W+cos*v*D,z+h*H,w*W,d*D,t*H,(c>>16)/255,((c>>8)&255)/255,(c&255)/255,turn)
 const tile=(x,y,a,w,d,c)=>box(x,y,a,w,d,.013,c)
 const leaf=(x,y,h,w,t,c)=>box(x,y,h,w,w,t,c,2)
 const trim=0xfff6d7,wood=0x9c5838,blue=0x234764
 let col=colors[k]
 if(k==='grass')col=shade(col,i%2?-5:2)
 box(0,0,-.085,grid?.966:1,grid?.966:1,.085,col)
 function tree(x,y,s){
  if(W>1||D>1){
   box(x,y,.01,.11*s/W,.11*s/D,.55*s/H,wood)
   box(x,y,.32*s/H,.64*s/W,.64*s/D,.68*s/H,0x168d59,2)
   box(x-.02,y,.54*s/H,.57*s/W,.57*s/D,.67*s/H,[0x68bc35,0x30b35b,0x94d141][Math.abs(Math.round(x*100))%3],2)
   return
  }
  const top=[0x68bc35,0x12aa70,0x94d141][i%3]
  tile(x+.06,y+.03,.005,.48*s,.42*s,0x61a64c)
  box(x,y,0,.102*s,.102*s,.64*s,wood)
  leaf(x,y,.31*s,.68*s,.74*s,0x168d59)
  leaf(x-.05*s,y-.06*s,.53*s,.59*s,.69*s,top)
  leaf(x+.19*s,y,.49*s,.32*s,.43*s,0x3db95f)
 }
 if(k==='tree'){tree(-.08,0,1.03+(i%4)*.07);tree(.25,.21,.53)}
 if(k==='grass'){
  for(let n=0;n<3;n++)tile((i*37%55)/100-.31+.067*n,(i*13%57)/100-.26+.023*(n%2),.003,.042,.067,n===1?0xc4ea64:0x76bd45)
 }
 if(k==='hill'){
  box(0,0,0,.97,.97,.31,0x70b546)
  box(0,0,.31,.76,.76,.15,0xade05b)
  box(.1,-.09,.46,.46,.42,.09,0xbadd58)
  tree(-.41,.31,1.1);tree(-.28,.39,.86);tree(.4,-.32,1.02)
 }
 if(k==='garden'){
  tile(0,0,.01,.16,1,0xffe2a0);tile(0,0,.011,1,.16,0xffe2a0)
  tree(-.31,-.24,1.01);tree(-.16,-.3,.72)
  for(let n=0;n<10;n++)leaf((n%5)*.15-.32,.18+.15*(n%2),.02,.09,.22,[0xff703f,0xffdd36,0xff6ea1][n%3])
  box(.27,-.21,.04,.3,.13,.09,wood)
 }
 if(k==='rice'){
  tile(0,0,.01,.95,.92,0x6abda3)
  for(let y of [-.24,.24])for(let n=-5;n<=5;n++)box(n*.085,y,.03,.06,.38,.1,n%2?0x6da647:0xe4dc4a)
  tile(0,0,.04,.98,.06,0xe1bd70)
 }
 if(k==='forest'||k==='orchard'){
  for(let n=-1;n<=1;n++)for(let j of (k==='forest'?[-1,0,1]:[-.75,.75])){
   const x=n*.31+j*.028,y=j*.31
   tree(x,y,k==='forest'?1.08+(n+j+2)*.11:.91)
   if(k==='orchard')for(let sign of [-1,1])box(x+sign*.056,y+.089,.69,.054,.081,.16,0xff9026,2)
  }
 }
 if(k==='play'){
  for(const x of [-.31,.31])for(const y of [-.16,.16])box(x,y,0,.042,.04,1,0x2377bf)
  box(0,0,1,.76,.39,.09,0xff6243)
  for(const x of [-.15,.15]){
   for(const j of [-1,1])box(x+j*.074,0,.28,.014,.016,.74,blue)
   box(x,0,.22,.2,.1,.07,0xf9b313)
  }
 }
 if(k==='well'){
  tile(0,0,.01,.7,.7,0x168bc2)
  for(let n of [-1,1]){
   box(n*.32,0,.01,.1,.74,.19,trim);box(0,n*.32,.01,.61,.1,.19,trim)
  }
  for(let n=-1;n<=1;n++)box(0,n*.16,.19,.7,.045,.045,blue)
 }
 if(k==='basin'||k==='marsh'){
  for(let j=0;j<14;j++)tile((j*11%17-8)*.05,(j*7%19-9)*.047,.012,.14,.021,0x89e7ef)
  if(k==='marsh')for(let j=0;j<18;j++)box(((j*9)%19-9)*.046,j%2?.31:-.32,.034,.042,.04,.17+(j%4)*.08,j%3?0x73a841:0xffda58)
  else for(let j=-2;j<=2;j++)box(j*.17,.42,.02,.15,.105,.23,0xa7b9b7)
 }
 if(k==='hospital'){
  box(0,0,0,.86,.65,1.23,0xfff9e4);box(0,0,1.23,.89,.69,.08,0x40b5bc)
  for(let sign of [-1,1]){
   for(let x of [-.31,-.17,.17,.31])for(let h of [.26,.78])box(x,.33*sign,h,.094,.02,.28,0x337a9d)
   box(0,sign*.34,0,.16,.06,.52,blue)
   box(0,sign*.34,.68,.055,.05,.46,0xee4441);box(0,sign*.34,.84,.15,.05,.14,0xee4441)
  }
  box(0,0,1.32,.14,.47,.035,trim);box(0,0,1.32,.32,.2,.035,trim)
 }
 if(k==='market'){
  for(let j=-1;j<=1;j++)for(let sign of [-1,1]){
   const x=j*.31,y=sign*.24
   box(x,y,.02,.26,.29,.32,wood)
   for(let n of [-1,1])box(x+n*.11,y,.32,.021,.026,.42,wood)
   for(let n=-2;n<=2;n++)box(x+n*.059,y,.73,.059,.38,.1,n%2?trim:[0xfd7140,0x089da0,0xffab00][j+1])
  }
 }
 if(k==='bus'){
  for(let n of [-1,1])box(n*.36,-.23,.005,.04,.07,.89,blue)
  box(0,-.06,.88,.86,.68,.078,0x1f8ee0)
  box(0,-.18,.23,.74,.24,.095,0xff9d15)
  box(.41,.32,0,.028,.05,.78,blue);box(.41,.32,.76,.12,.065,.23,0xffdb29)
 }
 if(k==='beach')for(let n=-1;n<=1;n++)tile(n*.22,n%2*.23,.01,.1,.07,0xfff4ce)
 if(k==='road'){
  const vert=icon||!(i%N<N-1&&['road','bridge'].includes(plain(model.map[i+1]))||i%N>0&&['road','bridge'].includes(plain(model.map[i-1])))
  for(let n of [-1,1]){
   tile(vert?n*.44:0,vert?0:n*.44,.012,vert?.12:1,vert?1:.12,0xcecec6)
   tile(vert?0:n*.24,vert?n*.24:0,.015,vert?.045:.25,vert?.25:.045,0xffecab)
  }
  if(!grid&&!vert&&i%9===4){
   box(0,.13,.04,.39,.25,.13,0xffb226)
   box(0,.13,.17,.23,.22,.105,0xffe9bf)
   for(let x of [-.13,.13])box(x,.13,.02,.072,.27,.08,blue)
  }
 }
 if(k==='field'){
  for(let n of [-1,0,1])tile(0,n*.38,.01,.76,.017,trim)
  for(let n of [-1,1]){tile(n*.38,0,.01,.026,.77,trim);box(0,n*.4,.02,.29,.036,.23,trim)}
  leaf(.13,.03,.04,.105,.1,0xffffff)
 }
 if(k==='concrete')for(let a of [-1,1])for(let b of [-1,1])tile(a*.24,b*.24,.005,.45,.45,0xdfe3df)
 if(k==='wall')for(let n=0;n<3;n++)for(let a of [-1,1])for(let b of [-1,1])box(a*.245,b*.245,.22*n,.47,.47,.215,n%2?0xa9b7bd:0xb9c8c7)
 if(k==='river'||k==='pond'||k==='bridge'){
  for(let n=0;n<4;n++)tile(((i+n*3)%7-3)*.094,n*.21-.36,.005,.2,.037,0x8bfcff)
  if(k==='pond'){leaf(.22,.14,.021,.31,.04,0x3eaf62);leaf(.19,.15,.058,.13,.11,0xffafdd)}
  if(k==='bridge'){
   for(let a of [-1,1]){
    box(a*.39,0,.02,.1,.64,.2,wood)
    box(0,a*.33,.36,1,.05,.055,0xff7436)
    for(let n of [-.43,0,.43])box(n,a*.33,.14,.045,.045,.23,0xffb64a)
   }
   for(let n=-3;n<=3;n++) box(n*.145,0,.14,.135,.67,.05,0xffbe68)
  }
 }
 if(k==='drain'||k==='clear'){
  tile(0,0,.01,.78,.78,0x12bce0)
  for(let n=-2;n<=2;n++)box(n*.16,0,.028,.072,.84,.055,0xd7e3e6)
  if(k==='drain'){
   box(-.18,-.14,.095,.34,.29,.25,0xf56827)
   box(.16,.14,.09,.27,.41,.24,0xffdb31)
   box(.23,-.24,.09,.19,.27,.28,0x8753b6)
   box(-.18,.22,.09,.24,.18,.21,0xeef5ec)
   box(-.18,.32,.13,.12,.09,.13,0xdf353b)
  }
 }
 if(['house','school','shop','tower'].includes(k)){
  const tall=k==='tower',school=k==='school',shop=k==='shop'
  const h=tall?1.73:school?.86:shop?.57:.56
  const roof=school?0xe54136:shop?0x009d98:[0xff6432,0xf34335,0x367dc7,0xf39b28][i%4]
  tile(.02,.015,.005,.93,.88,0x738d5b)
  box(0,0,.015,.83,.77,.081,0xdec29e)
  box(0,0,.09,.74,.65,h,tall?0xcdecfa:school?0xffdc67:shop?0xffbd77:0xffeed0)
  for(let n of [-1,1]){
   box(0,.33*n,.1,.14,.035,.34,wood)
   for(let j=0;j<(tall?5:school?2:1);j++)for(let p of [-1,1]){
    box(.218*p,.33*n,.235+j*.312,.15,.024,.17,blue)
    tile(.218*p,.345*n,.215+j*.312,.184,.053,trim)
    box(.375*n,p*.15,.235+j*.312,.024,.15,.17,0x347493)
   }
  }
  box(0,0,h+.085,.88,.8,.056,tall?blue:roof)
  if(!tall&&!shop){
   box(0,0,h+.14,.91,.85,.347,roof,1)
   box(0,0,h+.467,.59,.056,.054,0x973d31)
   if(!school)box(-.23,-.14,h+.2,.11,.11,.29,wood)
  }else if(shop){
   for(let m=-3;m<=3;m++)box(m*.11,.36,.461,.111,.21,.087,m%2?0xff5548:trim)
   box(0,0,h+.15,.44,.09,.19,trim)
  }else box(-.11,0,h+.15,.41,.37,.13,0x32acb9)
  if(school){
   box(.42,.39,.05,.028,.028,1.56,trim)
   for(let j=0;j<2;j++)box(.235,.39,1.35+j*.12,.36,.025,.12,j?0xf04136:0xffffff)
  }
 }
}
const plane=(cam,x,y,z)=>[cam.x+cam.zoom*(x*Math.cos(cam.angle)-y*Math.sin(cam.angle)),cam.y+cam.zoom*((x*Math.sin(cam.angle)+y*Math.cos(cam.angle))*Math.sin(cam.tilt)-z*Math.cos(cam.tilt))]
export function project(cam,i,z=0){return plane(cam,...xy(i),z)}
export function pick(canvas,cam,x,y){
 const r=canvas.getBoundingClientRect(),a=((x-r.left)*canvas.width/r.width-cam.x)/cam.zoom,b=((y-r.top)*canvas.height/r.height-cam.y)/cam.zoom/Math.sin(cam.tilt)
 const c=Math.cos(cam.angle),s=Math.sin(cam.angle),X=Math.round(a*c+b*s)+MID,Y=Math.round(-a*s+b*c)+MID
 return X>=0&&X<N&&Y>=0&&Y<N?Y*N+X:-1
}
function flat(ctx,k,x,y,U,wet=false,mark=false){
 ctx.fillStyle=wet?'#2e9ce0':asCSS(colors[k])
 ctx.fillRect(x-U*.49,y-U*.49,U*.98,U*.98)
 ctx.font=U*.56+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
 if(k!=='grass')ctx.fillText(glyph[Object.keys(items).indexOf(k)],x,y)
 if(mark){ctx.strokeStyle='#ffd431';ctx.lineWidth=3;ctx.strokeRect(x-U*.47,y-U*.47,U*.94,U*.94)}
}
const icons={}
export function thumb(k){
 if(icons[k])return icons[k]
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=c.height=112
 const parts=[[],[],[]]
 model(parts,k,0,0,0,0,false,true)
 const [w,d]=size(k),base=plain(k),height=base==='tower'?3.15:base==='school'?1.9:base==='forest'?1.8:1.2
 const zoom=Math.min(74,105/(w*.84+d*.55),102/((w*.55+d*.84)*.6+height*.81))
 if(gl)gl(ctx,parts,{angle:.58,tilt:.64,zoom,x:56,y:56+height*.36*zoom})
 else{
  ctx.translate(56,56);ctx.rotate(quarter(k)*Math.PI/2)
  flat(ctx,base,0,0,100)
 }
 return icons[k]=c.toDataURL()
}
export const supports3D=()=>!!gl
export function draw(canvas,cam,map,focus,storm,home,time,animate,preview){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,U=cam.zoom
 ctx.clearRect(0,0,w,h)
 const a=[[],[],[]],add=(x,y,z,dx,dy,dz,c,type=0)=>a[type].push(x,y,z,dx,dy,dz,(c>>16)/255,((c>>8)&255)/255,(c&255)/255,0)
 model.map=map
 const f=!gl||cam.flat
 if(f){cam.angle=cam.turn*Math.PI/2;cam.tilt=Math.PI/2}
 canvas.dataset.mode=f?'plan':'3d'
 if(!f){
  add(0,0,-.85,N,N,.2,0x518b8e)
  add(0,0,-.67,N,N,.42,0xc88250)
  add(0,0,-.37,N,N,.26,0xffcf89)
  add(0,0,-.15,N,N,.115,0x679c47)
  for(let n=0;n<165;n++){
   let edge=n%2?1:-1,t=n%3===1,q=(n*4.71)%(N+1)-(N+1)/2,r=edge*(N/2+.27+(n%7)*.17)
   add(t?r:q,t?q:r,-.84,t?.06:.46,t?.4:.06,.025,0xc4f7ff)
  }
 }
 for(let i=0;i<C;i++){
  const [x,y]=xy(i),d=storm?.water[i]||0,k=keyAt(map,i)
  if(f){
   const [u,v]=project(cam,i)
   ctx.fillStyle=d>=20&&!channels.includes(k)?'#2e9ce0':asCSS(colors[k])
   ctx.fillRect(u-U*.48,v-U*.48,U*.96,U*.96)
   continue
  }
  if(i===rootAt(map,i)){
   const [sx,sy]=size(map[i])
   model(a,map[i],x+(sx-1)/2,y+(sy-1)/2,0,i,!home&&!storm)
  }
  const excess=d+Math.min(0,items[k][3])
  if(excess>1||d>=20&&(k==='drain'||k==='clear')){
   const height=.033+Math.min(.65,Math.max(excess,1)*.005)
   const scale=Math.min(1,.29+Math.max(excess,1)*.041)
   const base=k==='hill'?1.07:k==='wall'?.66:0
   add(x,y,base+.006,scale,scale,height,d>=20?0x138adf:0x5acdf1)
   const dir=storm.flow[i]
   const phase=animate?(time*1.2+i*.319)%1-.5:0
   const dx=dir===1?1:dir===-1?-1:0,dy=dir===N?1:dir===-N?-1:0
   add(x+dx*phase*.65*scale,y+dy*phase*.65*scale,base+height+.008,dy?.042:scale*.21,dy?scale*.21:.042,.013,0xc5faff)
  }else if(storm&&channels.includes(k)){
   add(x-.18,y+(animate?(time+i*.613)%1-.5:0)*.75,.027,.18,.056,.018,0xb2ffff)
  }
 }
 if(!f){
  if(home){
   for(const [x,y] of [[8,14],[-14,3]]){
    add(x,y,-.83,.94,.4,.2,0xe35833)
    add(x,y,-.64,.045,.045,1.02,0x6b4b36)
    for(let j=0;j<7;j++)add(x+.195-j*.026,y,-.53+j*.115,.39-j*.052,.05,.115,0xfff6df)
    add(x-.15,y,.27,.29,.05,.14,0xffbe28)
   }
  }
  if(animate&&storm?.rain){
   const frac=x=>x-Math.floor(x)
   for(let n=0;n<storm.rain*12;n++){
    const x=frac(Math.sin(n*34.9)*1327)*N-N/2,y=frac(Math.cos(n*7.3)*1938)*N-N/2
    add(x,y,frac(n*.618-time*1.51)*4,.044,.044,.39,0xc4eeff)
   }
  }
  try{gl(ctx,a,cam)}catch{gl=null;return draw(canvas,cam,map,focus,storm,home,time,animate,preview)}
 }
 if(f){
  ctx.textAlign='center';ctx.textBaseline='middle'
  for(let i=0;i<C;i++)if(rootAt(map,i)===i&&map[i]!=='grass'){
   const [sx,sy]=size(map[i]),[x,y]=xy(i),[u,v]=plane(cam,x+(sx-1)/2,y+(sy-1)/2,0)
   ctx.font=(U*.68*Math.min(sx,sy))+'px sans-serif'
   ctx.save()
   ctx.translate(u,v)
   const angle=(quarter(map[i])+cam.turn)*Math.PI/2
   if(canTurn(map[i]))ctx.rotate(angle)
   ctx.fillText(glyph[Object.keys(items).indexOf(plain(map[i]))],0,0)
   ctx.restore()
  }
 }
 if(preview||storm?.upstream){
  const {index:first,key,ok}=preview||{index:source,key:'river',ok:true}
  for(const index of (preview?.all?map.flatMap((k,i)=>k==='drain'?[i]:[]):[first])){
  const [x,y]=xy(index),[sx,sy]=size(key)
  ctx.save()
  ctx.beginPath()
  for(const [u,v] of [[0,0],[sx,0],[sx,sy],[0,sy]])ctx.lineTo(...plane(cam,x+u-.5,y+v-.5,0))
  ctx.closePath()
  ctx.fillStyle=preview?.selected?'#ffdf401a':ok?'#ffdf405e':'#ff373771';ctx.fill()
  ctx.strokeStyle=ok?'#955900':'#81142f';ctx.lineWidth=5;ctx.stroke()
  ctx.strokeStyle=ok?'#ffe038':'#ff6554';ctx.lineWidth=3;ctx.stroke()
  if(ok&&canTurn(key)){
   const [ax,ay]=[[0,1],[-1,0],[0,-1],[1,0]][quarter(key)]
   const px=x+(sx-1)/2+ax*sx*.5,py=y+(sy-1)/2+ay*sy*.5
   ctx.beginPath()
   for(const [dx,dy] of [[-.2,0],[0,.24],[.2,0]])ctx.lineTo(...plane(cam,px+ay*dx+ax*dy,py-ax*dx+ay*dy,0))
   ctx.closePath();ctx.strokeStyle='#124775';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#fff';ctx.fill()
  }
  ctx.restore()
  }
 }
 if(f&&animate){
  ctx.beginPath();ctx.strokeStyle='#e5fcff';ctx.lineWidth=1.5
  for(let n=0;n<storm.rain*2;n++){
   const x=(n*57.94)%w,y=(n*147+time*412)%h
   ctx.moveTo(x,y);ctx.lineTo(x-3,y+12)
  }
  ctx.stroke()
 }
 if(storm?.upstream){
  const [x,y]=project(cam,source,1.03)
  ctx.fillStyle='#004b83';ctx.font='bold '+Math.max(13,U*.31)+'px sans-serif';ctx.textAlign='center';ctx.fillText('Hulu ↓',x,y)
 }
}
