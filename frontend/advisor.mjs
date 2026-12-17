import {N,C,items,keyAt,buildings,channels,cells,start,edit,affected,rootAt,clearDrains} from './island.mjs'
// The learner ranks interventions. Only the water solver can supply the displayed results.
export function evaluateCity(map,event){
 const sim=start(map,event)
 while(sim.t<60)sim.step()
 const homes=affected(map,sim.water)
 const exposed=new Set()
 for(let i=0;i<C;i++)if(sim.water[i]>=20&&buildings.includes(keyAt(map,i)))exposed.add(rootAt(map,i))
 let excess=0
 sim.water.forEach((d,i)=>{if(!channels.includes(keyAt(map,i)))excess+=Math.max(0,d-20)})
 return {water:sim.water,exposed,homes,wet:sim.wet,peak:sim.peak,excess,loss:4*homes+sim.wet+excess/500}
}
export const tryAction=(map,i,k)=>k==='clear'?clearDrains(map):edit(map,i,k)
export const actions=['clear','garden','well','tree','forest']
export function candidates(map,base,event){
 const kinds=map.map((_,i)=>keyAt(map,i))
 const available=i=>['grass','concrete'].includes(map[i])
 const choices=[]
 const clogged=map.flatMap((k,i)=>k==='drain'?[i]:[])
 for(let i=0;i<C;i++){
  if(!available(i)&&map[i]!=='drain')continue
  const x=i%N,y=Math.floor(i/N)
  let wet=0,risk=0,near=0,deep=0,drains=0
  for(let v=Math.max(0,y-2);v<=Math.min(N-1,y+2);v++)
   for(let u=Math.max(0,x-2);u<=Math.min(N-1,x+2);u++){
    const j=v*N+u,d=base.water[j]
    if(channels.includes(kinds[j]))continue
    if(d>=20)wet++
    if(d>=20&&buildings.includes(kinds[j]))risk++
    if(Math.abs(d-20)<10)near++
    if(kinds[j]==='clear')drains++
    deep+=Math.max(0,d-20)
   }
  for(const k of actions){
   if((k==='clear')!==(map[i]==='drain')||k==='clear'&&i!==clogged[0])continue
   const zone=k==='clear'?clogged:cells(i,k)
   if(!zone.length||k!=='clear'&&!zone.every(available))continue
   const soak=zone.reduce((sum,j)=>sum+items[k][2]-items[map[j]][2],0)
   const features=[event,actions.indexOf(k),x,y,Math.min(x,y,N-x-1,N-y-1),base.water[i],wet,risk,near,drains,deep,soak,zone.filter(j=>base.water[j]>=20).length,zone.length,zone.reduce((sum,j)=>sum+base.water[j],0)]
   choices.push({i,k,features})
  }
 }
 return choices
}
export function predictGain(model,f){
 let score=model.mean
 for(let node of model.trees){
  while(Array.isArray(node))node=f[node[0]]<=node[1]?node[2]:node[3]
  score+=node
 }
 return score
}
export async function advise(map,event,model,active=()=>true){
 const base=evaluateCity(map,event)
 const options=[]
 if(!base.wet)return {base,options}
 const all=candidates(map,base,event)
 for(const a of all)a.score=predictGain(model,a.features)
 all.sort((a,b)=>b.score-a.score)
 // Reserve trials for each intervention so a single type cannot dominate the shortlist.
 const shortlist=actions.flatMap(k=>all.filter(a=>a.k===k).slice(0,4))
 for(const {i,k} of shortlist){
  if(!active())return null
  const after=evaluateCity(tryAction(map,i,k),event)
  if([...after.exposed].every(id=>base.exposed.has(id))&&after.wet<=base.wet&&after.peak<=base.peak&&after.loss<base.loss&&
   (after.homes<base.homes||after.wet<base.wet||after.excess<base.excess-1)){
   options.push({i,k,after})
  }
  await new Promise(resolve=>setTimeout(resolve,0))
 }
 options.sort((a,b)=>a.after.loss-b.after.loss)
 return {base,options:options.filter((a,n)=>options.findIndex(b=>b.k===a.k)===n).slice(0,3)}
}
