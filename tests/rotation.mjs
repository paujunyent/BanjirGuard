import assert from 'node:assert/strict'
import {items,template,canTurn,turned,edit,turnInPlace,valid,coverage,cells,pieceAt,keyAt,affected,start,expand,size,buildings} from '../frontend/island.mjs'
const empty=template('blank'),rotatable=Object.keys(items).filter(canTurn)
assert.deepEqual([0,1,545,546,551,595,625].map(coverage),['0%','0,2%','87,2%','87,4%','88,2%','95,2%','100%'])
for(const key of rotatable){
 const orig=edit(empty,312,key)
 let a=orig
 for(let q=1;q<=4;q++){
  const k=turned(key,q)
  a=turnInPlace(a,cells(312,a[312]).at(-1))
  assert.ok(valid(a))
  assert.deepEqual(expand(JSON.parse(JSON.stringify(a))),a)
  assert.deepEqual(size(k),q%2?size(key).reverse():size(key))
  const zone=cells(312,k)
  assert.equal(a.filter(x=>x!=='grass').length,zone.length)
  for(const i of zone){assert.equal(pieceAt(a,i),k);assert.equal(keyAt(a,i),key)}
  const wet=empty.map(()=>0)
  for(const i of zone)wet[i]=20
  assert.equal(affected(a,wet),+buildings.includes(key))
  const moved=edit(a,101,k,zone.at(-1))
  assert.ok(valid(moved));assert.equal(moved[101],k);assert.equal(moved[312],'grass')
  assert.deepEqual(edit(a,zone.at(-1),'erase'),empty)
  const sim=start(a,1)
  while(sim.t<60)sim.step()
  assert.ok(Number.isFinite(sim.stored))
  if(q===2||q===4){
   const ref=start(orig,1)
   while(ref.t<60)ref.step()
   assert.deepEqual(sim.water,ref.water)
  }
 }
 assert.deepEqual(a,orig)
}
const blocked=edit(edit(empty,0,'shop'),25,'house'),copy=blocked.slice()
assert.equal(turnInPlace(blocked,1),null)
assert.deepEqual(blocked,copy)
assert.equal(turnInPlace(edit(empty,600,'shop'),601),null)
assert.equal(turnInPlace(empty,312),null)
assert.equal(edit(empty,312,'shop~4'),null)
assert.equal(edit(empty,312,'drain~1'),null)
assert.equal(edit(empty,312,'shop~1~1'),null)
console.log(rotatable.length,'rotatable types × 4 angles, coverage, movement, collisions, water and saves OK')
