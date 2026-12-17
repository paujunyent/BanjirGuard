import assert from 'node:assert/strict'
import {lessons,experiment} from '../frontend/trail.mjs'
import {valid,affected,start,template,C} from '../frontend/island.mjs'
const saved=template()
let total=0
assert.equal(lessons.length,14)
for(let n=1;n<lessons.length;n++){
 const rows=await experiment(n)
 assert.ok(rows.length>=3)
 const [base,a,b]=rows
 for(const {map,values,sim} of rows){
  assert.ok(valid(map),lessons[n][0])
  const run=start(map,sim.event)
  while(run.t<60)run.step()
  assert.deepEqual(values,[run.wet,affected(map,run.water),run.absorbed/C,run.exit/C])
  assert.ok(Math.abs(run.input-run.absorbed-run.exit-run.stored)<1e-6)
  total++
 }
 if(n===1)assert.ok(base.values[2]<a.values[2]&&a.values[2]<b.values[2])
 if(n===3)assert.ok(a.map.includes('drain')&&!b.map.includes('drain')&&b.values[3]>a.values[3])
 if(n===9)assert.deepEqual(a.values,b.values)
 if(n===10)assert.ok(b.values[1]>base.values[1])
 if(n===11)assert.ok(a.values[1]>b.values[1])
 if(n===12)assert.deepEqual(rows.map(r=>r.sim.event),[0,1,2])
 if(n===13)assert.ok(b.values[0]<=a.values[0]&&a.values[0]<base.values[0])
}
assert.deepEqual(saved,template())
console.log(total,'experiments match the solver, all maps valid')
