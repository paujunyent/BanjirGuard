import {soilKinds,soilFactor} from './infiltration.mjs'
// Equal-area cells. Vertical quantities are mm of water per cell.
// [label, group, infiltration (mm/h), ground offset (mm), explanation]
export const items={
 grass:['Rumput',1,38,0,'Tanah berumput menyerap sebagian air.'],
 house:['Rumah',0,2,0,'Air dari atap jatuh ke tanah di petak ini.'],
 school:['Sekolah',0,3,0,'Bisakah kamu menjaga halaman sekolah tetap kering?'],
 shop:['Toko',0,2,0,'Tambahkan taman di dekat atap toko.'],
 tower:['Apartemen',0,1,0,'Atapnya lebar. Siapkan jalan keluar untuk air.'],
 road:['Jalan',0,0,0,'Jalan rapat membuat air mengalir ke tetangga.'],
 concrete:['Beton',0,0,0,'Air tidak meresap melalui beton di permainan ini.'],
 field:['Lapangan',0,22,0,'Lapangan masih bisa menyerap sebagian air.'],
 beach:['Pasir',1,55,0,'Air mudah meresap di pasir dalam percobaan ini.'],
 tree:['Pohon',1,76,0,'Tanah di sekitar akar bisa menyerap lebih banyak air.'],
 garden:['Taman',1,95,-5,'Taman cekung menangkap air agar sempat meresap.'],
 rice:['Sawah',1,46,-16,'Sawah rendah bisa menampung air.'],
 hill:['Bukit',1,38,95,'Air mengalir turun dari bukit.'],
 pond:['Kolam',2,12,-160,'Kolam menampung air sampai penuh.'],
 river:['Sungai',2,0,-70,'Sambungkan sungai sampai tepi pulau untuk membuang air.'],
 bridge:['Jembatan',2,0,-70,'Air mengalir di bawah jembatan seperti di sungai.'],
 drain:['Selokan',2,0,-12,'Sampah menyumbat kisi. Tekan tombol sampah untuk membersihkan semua selokan.'],
 wall:['Tanggul',2,0,145,'Tanggul membelokkan air. Periksa sisi lainnya juga!'],
 hospital:['RS',0,3,0,'Jaga agar akses rumah sakit tidak tergenang.'],
 market:['Pasar',0,4,0,'Atap kios membatasi air yang meresap.'],
 bus:['Halte',0,2,0,'Coba tambahkan selokan di dekat halte.'],
 forest:['Hutan',1,88,8,'Tanah berhutan menyerap air di area yang luas.'],
 orchard:['Kebun',1,62,0,'Tanah di sela pohon buah membantu resapan.'],
 play:['Area main',1,43,0,'Pasir di bawah ayunan membantu resapan.'],
 basin:['Waduk',2,8,-230,'Waduk menampung aliran di cekungan luas.'],
 marsh:['Rawa',2,48,-52,'Tanah rendah menampung aliran dan menyerap sebagian air.'],
 well:['Sumur',2,135,-18,'Sumur resapan membantu air masuk ke tanah di satu petak.'],
 clear:['Selokan bersih',3,0,-12,'Air dapat keluar melalui kisi yang bersih.']
}
export const N=25,C=N*N,MID=(N-1)/2,xy=i=>[i%N-MID,Math.floor(i/N)-MID]
export const target=MID*N+MID,source=6
export const sizes={tower:[2,2],garden:[3,2],rice:[4,2],hill:[4,2],field:[2,3],shop:[2,1],
 school:[2,2],hospital:[3,2],market:[3,2],bus:[2,1],forest:[3,3],orchard:[3,2],play:[2,2],basin:[3,3],marsh:[2,2]}
// Old saves have plain keys. Only a rotated object's anchor gets a ~1, ~2 or ~3 suffix.
export const plain=k=>typeof k==='string'&&k.includes('~')?k.split('~')[0]:k
export const quarter=k=>typeof k==='string'&&k.includes('~')?Number(k.split('~')[1]):0
export const canTurn=k=>Object.hasOwn(sizes,plain(k))||buildings.includes(plain(k))||plain(k)==='bridge'
export function turned(k,steps=1){
 if(!canTurn(k))return k
 const n=((quarter(k)+steps)%4+4)%4
 return plain(k)+(n?'~'+n:'')
}
const legalKey=k=>typeof k==='string'&&(Object.hasOwn(items,k)||/^[a-z]+~[123]$/.test(k)&&canTurn(k))
export function size(k){
 const [w,h]=sizes[plain(k)]||[1,1]
 return quarter(k)%2?[h,w]:[w,h]
}
// Flood coverage uses the whole board, including permanent water in the denominator.
export const coverage=wet=>(100*wet/C).toLocaleString('id-ID',{maximumFractionDigits:1})+'%'
export const channels=['river','bridge','pond','basin','marsh']
export const buildings=['house','school','tower','shop','market','hospital','bus']
// An object's north-west cell owns its label. All other cells refer to that index.
export const rootAt=(a,i)=>a[i]?.startsWith?.('@')?Number(a[i].slice(1)):i
export const pieceAt=(a,i)=>a[rootAt(a,i)]
export const keyAt=(a,i)=>plain(pieceAt(a,i))
export function cells(i,k){
 const [w,h]=size(k)
 if(!Number.isInteger(i)||i<0||i%N+w>N||i+(h-1)*N>=C)return []
 return Array.from({length:w*h},(_,j)=>i+j%w+Math.floor(j/w)*N)
}
function stamp(a,i,k){
 for(const j of cells(i,k))a[j]=j===i?k:'@'+i
}
export function valid(a){
 if(!Array.isArray(a)||a.length!==C)return false
 const seen=new Set()
 for(let i=0;i<C;i++){
  if(seen.has(i))continue
  if(!legalKey(a[i]))return false
  const area=cells(i,a[i])
  if(!area.length)return false
  for(const j of area){
   if(seen.has(j)||j!==i&&a[j]!=='@'+i)return false
   seen.add(j)
  }
 }
 return seen.size===C
}
// Atomic edits. A drag to another object can swap equal rectangles.
export function edit(a,i,k,from=-1){
 if(k==='erase')k='grass'
 const area=cells(i,k)
 if(!area.length||!legalKey(k))return null
 const old=rootAt(a,from),dest=rootAt(a,i),other=a[dest]
 const hit=new Set(area.map(j=>rootAt(a,j)))
 const swap=from>=0&&old!==dest&&other!=='grass'&&dest===i&&size(k).join()===size(other).join()
 if(from>=0&&!swap&&[...hit].some(j=>j!==old&&a[j]!=='grass'))return null
 if(from>=0)hit.add(old)
 const next=a.slice()
 for(const r of hit)for(const j of cells(r,a[r]))next[j]='grass'
 if(swap)stamp(next,old,other)
 stamp(next,i,k)
 return next
}
// Preserve the north-west corner. A turn must never demolish a neighbour.
export function turnInPlace(a,i){
 const root=rootAt(a,i),k=a[root]
 if(!canTurn(k))return null
 const next=turned(k),zone=cells(root,next)
 if(!zone.length||zone.some(j=>rootAt(a,j)!==root&&a[j]!=='grass'))return null
 return edit(a,root,next,root)
}
export function affected(a,water){
 const wet=new Set()
 for(let i=0;i<C;i++)if(water[i]>=20&&buildings.includes(keyAt(a,i)))wet.add(rootAt(a,i))
 return wet.size
}
export function expand(a){
 if(valid(a))return a
 if(!Array.isArray(a)||a.length!==121||!a.every(k=>typeof k==='string'&&Object.hasOwn(items,k)))return null
 const result=Array(C).fill('grass')
 // Preserve object counts, prioritising larger footprints near the original coordinates.
 const area=k=>size(k)[0]*size(k)[1]
 const indices=Array.from(result.keys())
 for(const i of [...a.keys()].sort((i,j)=>area(a[j])-area(a[i]))){
  if(a[i]==='grass')continue
  const dist=j=>(j%N-2*(i%11)-1)**2+(Math.floor(j/N)-2*Math.floor(i/11)-1)**2
  const j=indices.sort((p,q)=>dist(p)-dist(q)||p-q).find(j=>{
   const zone=cells(j,a[i]);return zone.length&&zone.every(x=>result[x]==='grass')
  })
  if(j===undefined)return null
  stamp(result,j,a[i])
 }
 return result
}
export const storms=[
 ['Gerimis',18,0,'Hujan kecil. Ke mana air menghilang?'],
 ['Hujan deras',88,0,'Begitu banyak air turun. Mana yang lebih basah, beton atau rumput?'],
 ['Sungai meluap',42,5200,'Ada kiriman air dari arah tanda Hulu. Buat jalan air ke tepi pulau.']
]
export function template(mode='village'){
 const a=Array(C).fill('grass')
 if(mode==='blank')return a
 const put=(x,y,k)=>{
  const i=y*N+x
  if(!cells(i,k).length||cells(i,k).some(j=>a[j]!=='grass'&&size(keyAt(a,j)).some(d=>d>1)))throw Error('Tapak kampung bertumpuk di '+x+','+y)
  stamp(a,i,k)
 }
 for(let y=0;y<N;y++){
  put(source,y,'river')
  for(const x of [9,17])put(x,y,'road')
 }
 for(const y of [5,11,18])for(let x=0;x<N;x++)put(x,y,x===source?'bridge':'road')
 for(let x=0;x<N;x++)if(a[C-N+x]==='grass')put(x,24,'beach')
 for(const [k,points] of Object.entries({
  hill:[[0,0],[11,0],[20,0]],forest:[[1,13],[21,20]],rice:[[1,6],[1,8],[1,19],[1,21]],
  garden:[[1,2],[12,7],[20,8],[18,15],[13,20]],orchard:[[21,3],[10,16]],marsh:[[3,16]],
  tower:[[10,3],[13,3],[15,8],[19,6],[21,12],[18,20]],hospital:[[18,12]],school:[[10,7],[15,15]],
  shop:[[7,4],[10,10],[18,10],[7,12],[15,19],[22,17]],market:[[11,12],[18,3]],field:[[23,6],[14,12]],
  bus:[[13,6],[19,17],[2,12]],play:[[10,19]],basin:[[10,21]],pond:[[4,12],[8,23]],
  house:[[4,4],[1,4],[7,2],[8,3],[10,1],[12,4],[16,3],[16,4],[24,4],[7,6],[8,7],[7,9],[8,10],[11,6],[12,9],[13,10],[14,9],[19,9],[24,10],[0,12],[5,14],[8,14],[7,16],[10,13],[16,13],[18,14],[20,14],[23,14],[16,17],[13,17],[8,19],[7,21],[13,22],[15,23],[16,22],[20,22],[23,19]],
  tree:[[4,1],[5,3],[0,4],[7,0],[8,2],[10,2],[15,0],[16,2],[18,1],[19,2],[24,1],[3,10],[5,7],[8,8],[10,6],[11,9],[15,6],[19,8],[22,7],[0,14],[4,14],[5,16],[7,13],[8,17],[10,15],[14,16],[16,12],[21,14],[23,16],[5,21],[7,19],[8,22],[12,19],[14,23],[16,20],[19,23],[22,19],[24,21]],
  drain:[[7,3],[16,10],[10,12],[18,17],[14,19]]
 }))for(const [x,y] of points)put(x,y,k)

 if(mode==='tour')for(let y=12;y<=14;y++)for(let x=10;x<=15;x++)stamp(a,y*N+x,'concrete')
 return a
}
export const clearDrains=map=>map.map(k=>k==='drain'?'clear':k)
export function start(map,event=1,useRegression=true){
 map=map.map((_,i)=>keyAt(map,i))
 const [name,rain,upstream]=storms[event]
 const level=map.map((k,i)=>items[k][3]+(N-1-Math.floor(i/N))*2)
 const water=new Float64Array(C),next=new Float64Array(C)
 const near=map.map((_,i)=>[i%N?i-1:-1,i%N<N-1?i+1:-1,i-N,i+N].filter(j=>j>=0&&j<C))
 const soakRate=map.map(k=>items[k][2]/240)
 const soil=map.map(k=>useRegression&&soilKinds.has(k))
 const exposure=new Float64Array(C)
 const soilCells=soil.filter(Boolean).length
 const initialCapacity=soakRate.reduce((sum,r,i)=>sum+(soil[i]?r*240*soilFactor(0):0),0)/(soilCells||1)
 const outlet=map.map((k,i)=>k==='clear'?560/240:near[i].length<4&&(!upstream||i!==source)&&['river','bridge'].includes(k)?2300/240:0)
 const flow=new Int16Array(C)
 const s={water,flow,soilCells,initialCapacity,capacity:initialCapacity,capacityLog:[initialCapacity],level,event,name,rain,upstream,t:0,input:0,absorbed:0,exit:0,peak:0,wet:0,stored:0}
 // One simulated minute. Four conservative substeps, simultaneous fluxes.
 s.step=()=>{
  if(s.t>=60)return
  s.t++
  for(let b=0;b<4;b++){
   s.input+=(rain*C+upstream)/240
   for(let i=0;i<C;i++){
    let v=water[i]+(rain+(i===source?upstream:0))/240
    // Full capacity use advances wet exposure by 15 seconds. Light rain
    // advances it only in proportion to the water that could enter the soil.
    const limit=soil[i]?soakRate[i]*soilFactor(exposure[i]):soakRate[i]
    const soak=Math.min(v,limit)
    if(soil[i]&&limit>0)exposure[i]+=.25*soak/limit
    s.absorbed+=soak
    v-=soak
    // Boundary channels connect to the sea. Other edges are closed.
    const d=Math.min(v,outlet[i])
    s.exit+=d
    water[i]=v-d
   }
   next.set(water)
   for(let i=0;i<C;i++){
    const surface=level[i]+water[i]
    let biggest=0;flow[i]=0
    for(const j of near[i]){
     const flux=Math.min(water[i]/4,Math.max(0,surface-level[j]-water[j])*.18)
     if(flux>biggest){biggest=flux;flow[i]=j-i}
     next[i]-=flux;next[j]+=flux
    }
   }
   water.set(next)
  }
  if(soilCells){
   let total=0
   for(let i=0;i<C;i++)if(soil[i])total+=soakRate[i]*240*soilFactor(exposure[i])
   s.capacity=total/soilCells
   s.capacityLog.push(s.capacity)
  }
  s.stored=water.reduce((a,b)=>a+b,0)
  s.wet=water.filter((w,i)=>w>=20&&!channels.includes(map[i])).length
  s.peak=Math.max(s.peak,s.wet)
 }
 return s
}
