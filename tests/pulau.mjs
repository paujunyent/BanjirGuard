import assert from 'node:assert/strict'
import {template,clearDrains,start,C,items,cells,expand,edit,valid,size,target,keyAt,affected,N,rootAt} from '../frontend/island.mjs'
function check(a,e){
 const s=start(a,e)
 for(let t=1;t<=60;t++){
  s.step()
  assert.equal(t,s.t)
  assert.ok(s.water.every(x=>x>=-1e-9&&Number.isFinite(x)))
  assert.ok(Math.abs(s.input-s.exit-s.absorbed-s.stored)<1e-6)
 }
 return s
}
for(let i=0;i<3;i++){
 for(let k of Object.keys(items))check(Array(C).fill(k),i)
 for(let a of ['tour','blank','village'])check(template(a),i)
}
const a=edit(template('tour'),target,'drain'),v=check(a,1)
const tree=edit(a,target-1,'tree'),t=check(tree,1)
const cleaned=clearDrains(tree),d=check(cleaned,1)
assert.equal(tree.filter(x=>x==='drain').length,5)
assert.equal(cleaned.filter(x=>x==='clear').length,5)
assert.equal(cleaned.includes('drain'),false)
assert.ok(t.absorbed>v.absorbed&&d.exit>t.exit&&d.wet<t.wet)
const revised=edit(cleaned,target+N,'garden')
const w=check(revised,1)
// With declining infiltration the garden cuts retained volume, but the same
// area still crosses the 20 mm threshold at minute 60.
assert.equal(d.wet,w.wet)
assert.ok(w.absorbed>d.absorbed&&w.stored<d.stored)
assert.deepEqual([v,t,d,w].map(x=>x.wet),[552,552,547,547])
console.log([v,t,d,w].map(s=>[s.wet,s.absorbed/C,s.exit/C]))
assert.deepEqual(w.water,check(revised,1).water)
assert.ok(check(template(),2).wet>0)
assert.ok(check(template(),0).wet<check(template(),1).wet)
console.log('Uji neraca air, aliran, latihan dan cuaca lulus.',v.wet,w.wet)

assert.equal(N,25)
assert.equal(C,625)
const blank=template('blank')
for(const a of [template(),blank,template('tour')])assert.ok(valid(a))
for(const [k,dimensions] of Object.entries({tower:[2,2],garden:[3,2],rice:[4,2],hill:[4,2],field:[2,3],shop:[2,1]}))assert.deepEqual(size(k),dimensions)
for(const k of Object.keys(items)){
 const [x,y]=size(k),last=(N-y)*N+N-x
 const m=edit(blank,last,k)
 assert.ok(valid(m),k)
 assert.equal(cells(last,k).length,x*y)
 for(const j of cells(last,k)){
  assert.equal(keyAt(m,j),k)
  assert.equal(rootAt(m,j),last)
  assert.deepEqual(edit(m,j,'erase'),blank)
  assert.ok(valid(edit(m,j,'house')))
 }
 if(x>1)assert.equal(edit(blank,last+1,k),null)
 if(y>1)assert.equal(edit(blank,last+N,k),null)
 if(k!=='grass'){
  const moved=edit(m,0,k,C-1)
  assert.ok(valid(moved));assert.equal(moved[0],k)
  assert.equal(moved[C-1],'grass')
 }
}
const blocks=edit(edit(blank,0,'tower'),2,'school')
assert.equal(affected(blocks,Array(C).fill(20)),2)
const water=Array(C).fill(0);water[N+1]=20
assert.equal(affected(blocks,water),1)
assert.equal(edit(blocks,1,'tower',0),null)
assert.deepEqual(edit(blocks,2,'tower',0),edit(edit(blank,0,'school'),2,'tower'))
const broken=blocks.slice();broken[1]='grass'
assert.equal(valid(broken),false)
const old=Array(121).fill('house');old[0]='garden'
assert.ok(valid(expand(old)));assert.equal(old.length,121)
console.log('Validasi peta, tapak, pindah, hapus, gedung terdampak dan migrasi lulus.',Object.keys(items).length,'jenis')

