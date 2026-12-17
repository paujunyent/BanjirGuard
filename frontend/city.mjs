// Geometri lokal. Proyeksi ortografis bersama, tanpa WebGL.
export const camera={angle:.63,zoom:1,x:0,y:0,flat:false}
const roofs=['#ee7551','#ce5238','#fa9555','#b74335']
export function city(canvas,p,water,tick,mark,running){
 const W=640,H=450,c=canvas.getContext('2d'),{angle,zoom,x,y,flat}=camera
 const scale=zoom*(flat?30:36),co=Math.cos(angle),si=Math.sin(angle)
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)
 const project=([u,v,z=0])=>[W/2+x+scale*(u*co-v*si),H*.51+y+scale*((u*si+v*co)*(flat?.81:.55)-z*(flat?.16:.835))]
 const poly=(pts,color,line,width=1)=>{
  c.beginPath();pts.map(project).forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));c.closePath();c.fillStyle=color;c.fill()
  if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
 }
 function box(u,v,z,w,h,l,top,left='#62806b',right='#465f61'){
  const q=[[u-w/2,v-h/2,z],[u+w/2,v-h/2,z],[u+w/2,v+h/2,z],[u-w/2,v+h/2,z]]
  const t=q.map(([a,b])=>[a,b,z+l])
  q.forEach((a,i)=>{let j=(i+1)%4,b=q[j]
   if((b[0]-a[0])*co-(b[1]-a[1])*si<0)poly([a,b,t[j],t[i]],i%2?right:left)
  });poly(t,top)
 }
 const tile=(u,v,w,h,col,z=.02)=>box(u,v,z,w,h,0,col)
 box(0,0,-.85,11.8,11.8,.85,'#a5d880','#bc9061','#907553')
 box(0,0,-1,11.8,11.8,.16,'#0000','#6f9b88','#517978')
 tile(0,-4.55,11.8,2.15,'#77b984');tile(0,-4.55,11.8,1.65,'#259fd1')
 for(let j=0;j<23;j++)tile((j*37%109)/10-5.4,-5.15+j%5*.29,.45,.045,'#9de8ff')
 tile(0,0,1.75,11.8,'#d2d9c9');tile(0,1,11.8,1.75,'#d2d9c9')
 tile(0,0,1.25,11.8,'#576679');tile(0,1,11.8,1.25,'#576679')
 for(let j=-5;j<6;j++){tile(j,1,.42,.055,'#fff7bc');tile(0,j,.055,.42,'#fff7bc')}
 tile(.84,1.15,.22,9.5,'#325066');tile(.84,1.15,.12,9.5,'#58cada')
 for(let j=0;j<5;j++)tile(-.44+j*.22,2.1,.12,.47,'white')
 for(let j of [-1,1])box(j*.73,-4.55,.04,.12,2,.29,'#ffe873','#e8a339','#c88529')
 for(let j of [-1,1])for(let k of [-1,1])tile(3.21*j,1+2.45*k,4.22,2.85,'#8ac769')
 tile(3.12,3.88,3.88,3.36,p.g<=20?'#b9bebb':'#79bc54')
 if(p.g<=20)for(let j=0;j<4;j++)tile(2+j*.75,4,.05,2.4,'#f7f4dc')
 else {tile(3.1,3.8,3.84,.4,'#f5d995');tile(3,3.8,.4,3.36,'#f5d995')}
 const objects=[]
 function tree(u,v,l=1){
  tile(u-.16,v+.1,.8,.6,'#53854a77')
  objects.push([u,v,()=>{
   box(u,v,0,.16,.16,l,'#764e36','#896340','#653f28')
   for(let k=0;k<3;k++)box(u,v,l*(.43+k*.32),l*(.86-k*.19),l*(.86-k*.19),l*.43,['#50a857','#64be57','#98d458'][k],'#298354','#17674b')
  }])
 }
 function house(u,v,w,h,l,school=false){
  tile(u-.14,v+.15,w+.33,h+.24,'#436b563f')
  objects.push([u,v,()=>{
   box(u,v,0,w,h,l,'#fff','#fff1cb','#edc98f')
   for(const sign of [-1,1]){
    if(co*sign>0){
     for(let i=-1;i<=1;i++)box(u+i*w*.3,v+sign*h*.501,i?.4:0,.35,.02,i?.42:.79,'#428aae','#396684','#35536d')
     if(school){let [a,b]=project([u,v+sign*h*.52,l-.22]);c.fillStyle='#163354';c.textAlign='center';c.font='bold 12px system-ui';c.fillText('SD 01',a,b)}
    }
    if(si*sign>0)for(let j of [-.25,.25])box(u+sign*w*.502,v+j*h,.4,.02,.31,.43,'#fff','#24617d','#385777')
   }
   const r=w/2+.12,s=h/2+.13
   for(const sign of [-1,1]){
    poly([[u-r,v+sign*s,l],[u+r,v+sign*s,l],[u+r*.65,v,l+.69],[u-r*.65,v,l+.69]],sign>0?roofs[0]:roofs[2])
    if(si*sign>0)poly([[u+sign*r,v-s,l],[u+sign*r,v+s,l],[u+sign*r*.65,v,l+.69]],roofs[1])
   }
  }])
 }
 house(-3.23,-1.66,3.25,1.67,1.58,true)
 house(2.15,-1.93,1.55,1.52,1.05);house(4.34,-1.7,1.56,1.7,1.44)
 house(-4.26,3,1.78,1.4,1.15);house(-2.09,3.72,1.45,1.97,1.36)
 for(let pt of [[-5.28,-2.8],[-5,-.22],[-1.41,-3.1],[3.2,-.21],[5.41,-2.9],[-5,4.95],[-3.64,4.73],[-1.25,5.27],[5.46,5.25]])tree(...pt,.86)
 if(p.g>20)for(let pt of [[1.9,2.84],[4.3,2.9],[2,4.88],[4.2,4.93]])tree(...pt,1.14)
 objects.push([-1.56,-.26,()=>{box(-1.56,-.26,0,.05,.05,2,'white','white','white')
 for(let j=0;j<2;j++)box(-1.21,-.26,1.6+j*.21,.69,.03,.21,'white',j?'#df3431':'white',j?'red':'white')}])
 if(water>0){
  const f=Math.min(1,water/24)
  tile(0,1,11.78,.25+f*2.5,'rgba(14,159,245,'+(.38+.51*f)+')')
  tile(0,1.2,.24+f*2.1,9,'#56cfffaa')
 }
 if(tick&&p.d&&p.r>p.g/100*20)for(let j=0;j<7;j++)tile(.84,5-(j*1.2+tick*.21)%8.5,.15,.32,'white')
 objects.sort(([a,b],[d,e])=>(a-d)*si+(b-e)*co).forEach(o=>o[2]())
 for(const field of mark){
  c.setLineDash([9,5]);poly(field==='d'?[[.69,-3],[1,-3],[1,5],[.69,5]]:[[1.15,2.15],[5.12,2.15],[5.12,5.55],[1.15,5.55]],'#0000','#ffde39',4);c.setLineDash([])
 }
 if(running&&p.r&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  c.strokeStyle='#298ad980';c.lineWidth=2;c.beginPath()
  for(let j=0;j<105;j++){let a=(97*j+7)%620,b=(j*71+tick*27)%425;c.moveTo(a,b);c.lineTo(a-4,b+13)}c.stroke()
 }
}