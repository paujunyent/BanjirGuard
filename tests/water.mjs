import {budget,step,base,mission} from '../frontend/water.mjs'
function check(v){if(!v)throw Error('Uji gagal')}
check(step(0,30,.5,20,8,1).join()==='30,10,8,12')
check(step(0,0,0,0,0,1).join()==='0,0,0,0')
check(step(0,30,0,0,0,1)[3]===30)
for(let i=0;i<=24;i++){
 const [r,f,d,w]=budget(base,i)
 check(Math.abs(r-f-d-w)<1e-7&&w>=0&&budget({...base},i)[3]===w)
}
for(let i=0;i<5;i++){
 const moves=[['p','d'],['p'],['d'],['p'],['p','d']][i]
 const x=mission(i,moves)
 check(budget(x.b,24)[3]<=x.goal)
 check(!mission(i,['p','d','p']))
 check(mission(i,moves.slice(0,0)).cash===100)
}
console.log('Uji air dan misi lulus.')
check(step(0,30,0,0,0,1)[3]===30)
check(step(0,2,.5,20,8,1)[2]===0)
check(step(5,0,0,0,2,1)[3]===3)
check(!mission(0,['d','d']))
check(!mission(2,['p']))
check(!mission(3,['d']))
