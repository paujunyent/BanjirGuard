export const base={r:30,h:1,d:8,g:20}
export function step(w,r,g,k,d,h){
 const rain=r*h,a=w+rain,i=Math.min(a,k*g*h),o=Math.min(a-i,d*h)
 return [rain,i,o,a-i-o]
}
export function budget(p,t){
 let v=[0,0,0,0]
 for(let n=0;n<t;n++)v=step(v[3],p.r,p.g/100,20,p.d,p.h/24).map((x,j)=>x+(j===3?0:v[j]))
 return v.map(x=>+x.toFixed(8))
}
export const missions=[['Selamatkan Kota dari Banjir!',30,20,8,6],['Kampung rindang',30,20,8,12,'p'],['Saluran terbuka',30,20,4,16,'d'],['Permukiman padat',30,0,8,16,'p'],['Hujan lebat',46,20,8,22]]
export function mission(i,moves){
 const [,r,g,d,goal,only]=missions[i],a={r,g,d,h:1},b={...a}
 let cash=100
 for(let k of moves){
  if(only&&k!==only)return null
  if(k==='p'){cash-=40;b.g+=30}else if(k==='d'){cash-=60;b.d+=6}else return null
  if(cash<0||b.g>100)return null
 }
 return {a,b,cash,goal}
}
