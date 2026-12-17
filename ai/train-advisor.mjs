// Run from the project root with Node. No packages or network required.
import {writeFileSync} from 'node:fs'
import {template,edit,N,C} from '../frontend/island.mjs'
import {actions,tryAction,candidates,evaluateCity,predictGain} from '../frontend/advisor.mjs'
let seed=4217
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const pick=a=>a[Math.floor(rand()*a.length)]
function city(n){
 let a=template(n%3===0?'village':'blank')
 const paved=rand()*.68
 for(let i=0;i<C;i++)if(a[i]==='grass'&&rand()<paved)
  a[i]=pick(['house','house','concrete','concrete','road','tree','well'])
 for(let j=0;j<18;j++){
  const i=Math.floor(rand()*C)
  if(['grass','concrete','house'].includes(a[i]))a[i]=pick(['drain','drain','clear','tree'])
 }
 for(let j=0;j<3;j++){
  const i=Math.floor(rand()*(C-3*N-3))
  if(i%N<N-3)for(let k=0;k<9;k++)a=edit(a,i+k%3+N*Math.floor(k/3),pick(['grass','concrete']))
 }
 return a
}
const train=[],test=[]
for(let n=0;n<120;n++){
 const map=city(n),event=n%5===0?0:n%2?1:2
 const base=evaluateCity(map,event),all=candidates(map,base,event)
 for(const k of actions){
  const list=all.filter(a=>a.k===k)
  for(let j=0;j<4&&list.length;j++){
   const a=list.splice(Math.floor(rand()*list.length),1)[0]
   const y=base.loss-evaluateCity(tryAction(map,a.i,k),event).loss
   ;(n<96?train:test).push({x:a.features,y})
  }
 }
}
// Least-squares gradient boosting with CART regression trees and fixed shrinkage.
const mean=rows=>rows.reduce((s,r)=>s+r.y,0)/rows.length
const model={mean:mean(train),trees:[]}
function fit(rows,depth){
 const sum=rows.reduce((s,r)=>s+r.err,0),n=rows.length
 let best=sum*sum/n,split
 if(depth)for(let f=0;f<rows[0].x.length;f++){
  const sorted=rows.slice().sort((a,b)=>a.x[f]-b.x[f])
  let left=0
  for(let j=1;j<=n-12;j++){
   left+=sorted[j-1].err
   if(j<12||sorted[j-1].x[f]===sorted[j].x[f])continue
   const score=left*left/j+(sum-left)**2/(n-j)
   if(score>best+1e-8){best=score;split=[f,sorted[j-1].x[f]]}
  }
 }
 if(!split)return .12*sum/n
 const [f,t]=split
 return [f,t,fit(rows.filter(r=>r.x[f]<=t),depth-1),fit(rows.filter(r=>r.x[f]>t),depth-1)]
}
for(let t=0;t<48;t++){
 for(const r of train)r.err=r.y-predictGain(model,r.x)
 model.trees.push(fit(train,4))
}
const mae=fn=>test.reduce((s,r)=>s+Math.abs(fn(r)-r.y),0)/test.length
const report={seed:4217,trainCities:96,testCities:24,train:train.length,test:test.length,mae:mae(r=>predictGain(model,r.x)),meanBaseline:mae(()=>model.mean)}
console.log(report)
writeFileSync('ai/advisor-evaluation.json',JSON.stringify(report,null,2)+'\n')
writeFileSync('frontend/advisor-model.mjs','export const learner='+JSON.stringify(model)+'\n')
