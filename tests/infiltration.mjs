import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {C,template,start,clearDrains,coverage,affected} from '../frontend/island.mjs'
import {relativeRate,soilFactor} from '../frontend/infiltration.mjs'
import {infiltrationModel} from '../frontend/infiltration-model.mjs'
const report=JSON.parse(readFileSync('ai/infiltration-evaluation.json','utf8'))
assert.deepEqual(infiltrationModel,report.final)
assert.equal(report.fitIntervals,60)
assert.ok(report.crossSite.mae<report.crossSite.constantMeanMAE)
assert.equal(relativeRate(0),1)
assert.equal(relativeRate(5),1)
assert.equal(relativeRate(30),relativeRate(60))
assert.ok(relativeRate(30)>0&&relativeRate(30)<relativeRate(15))
assert.ok(Math.abs(Array.from({length:240},(_,i)=>soilFactor(i/4)).reduce((x,y)=>x+y,0)/240-1)<1e-10)
function run(m,e,learned=true){
 const s=start(m,e,learned)
 let prev=Infinity
 const log=[]
 while(s.t<60){
  s.step()
  assert.ok(s.water.every(d=>Number.isFinite(d)&&d>=-1e-10))
  assert.ok(Math.abs(s.input-s.exit-s.absorbed-s.stored)<1e-6)
  assert.ok(s.capacity>=0&&s.capacity<=prev+1e-9)
  prev=s.capacity
  if([5,15,30,60].includes(s.t))log.push({minute:s.t,wet:coverage(s.wet),retained:s.stored/C,absorbed:s.absorbed/C,capacity:s.capacity})
 }
 return {s,log}
}
const village=template(),grass=template('blank')
const results=[]
for(let e=0;e<3;e++){
 for(const k of ['road','concrete','drain','clear','well','river','house']){
  const a=Array(C).fill(k)
  assert.deepEqual(run(a,e).s.water,run(a,e,false).s.water)
 }
 const {s,log}=run(village,e),before=run(village,e,false)
 assert.equal(s.capacityLog.length,61)
 assert.notDeepEqual(s.water,before.s.water)
 results.push({weather:s.name,constant:before.log,regression:log,homes:affected(village,s.water)})
}
const heavy=run(grass,1),drizzle=run(grass,0)
assert.ok(heavy.s.capacity<drizzle.s.capacity)
assert.ok(Math.abs(heavy.s.absorbed/C-38)<1e-8)
assert.ok(heavy.log[1].absorbed>run(grass,1,false).log[1].absorbed)
const clean=clearDrains(village)
assert.ok(run(clean,1).s.exit>run(village,1).s.exit)
assert.equal(run(clean,1).s.wet,547)
const offline=readFileSync('Pulau-Hujan.html','utf8')
for(const name of ['infiltrationModel','soilFactor','capacityLog','bgIslands45','Tanya Ruru','Putar benda'])assert.ok(offline.includes(name))
for(const name of ['forecastCity','Rencana hemat','bgIslands46','planCity','floodModel'])assert.ok(!offline.includes(name))
console.log(JSON.stringify(results,null,2))
