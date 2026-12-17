import assert from 'node:assert/strict'
import {template,edit,start,valid,target,affected,cells} from '../frontend/island.mjs'
import {tryAction,evaluateCity,advise} from '../frontend/advisor.mjs'
import {learner} from '../frontend/advisor-model.mjs'
import {bank} from '../frontend/quiz.mjs'
assert.equal(bank.length,10)
for(const q of bank)for(let j=1;j<=2;j++){
 assert.ok(!/[0-9%+×=]/.test(q[j]))
 assert.equal(new Set(q[j+2]).size,3)
}
const blocked=edit(template('blank'),target,'drain')
const clean=edit(blocked,target,'clear')
const simulate=a=>{
 const s=start(a,1)
 while(s.t<60)s.step()
 assert.ok(Math.abs(s.input-s.exit-s.absorbed-s.stored)<1e-6)
 return s
}
const dirty=simulate(blocked),ready=simulate(clean)
assert.equal(dirty.exit,0)
assert.ok(ready.exit>0&&ready.stored<dirty.stored&&ready.water[target]<dirty.water[target])
console.log('Blocked / clean discharge and local residual water',dirty.exit,ready.exit,dirty.water[target],ready.water[target])
for(const a of [template(),blocked,template('blank')]){
 for(let event=0;event<3;event++){
  const before=a.slice(),{base,options}=await advise(a,event,learner)
  assert.deepEqual(before,a)
  if(!base.wet)assert.equal(options.length,0)
  if(event===1)assert.ok(options.length>0)
  for(const {i,k,after} of options){
   for(const j of cells(i,k))assert.ok(k==='clear'?a[j]==='drain':['concrete','grass'].includes(a[j]))
   const plan=tryAction(a,i,k)
   if(k==='clear')assert.ok(!plan.includes('drain'))
   assert.ok(valid(plan))
   const actual=evaluateCity(plan,event)
   assert.equal(actual.loss,after.loss)
   assert.equal(affected(plan,actual.water),after.homes)
   assert.ok(actual.loss<base.loss&&actual.wet<=base.wet&&actual.peak<=base.peak)
   assert.ok([...actual.exposed].every(j=>base.exposed.has(j)))
  }
  if(a[82]==='drain'&&event===1)console.log('Village',base.wet,base.homes,options.map(x=>[x.k,x.i,x.after.wet,x.after.homes]))
 }
}
console.log('Advisor and quiz checks passed')
