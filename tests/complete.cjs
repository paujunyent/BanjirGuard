// Uji terhadap salinan sementara. Tidak mengubah model atau basis data pemakai.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const assert=require('node:assert/strict'),{spawn}=require('node:child_process')
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'banjir-test-'))
for(const d of ['backend','frontend','ai/models','ai/evaluation']){
 fs.cpSync(path.resolve(d),path.join(tmp,d),{recursive:true})
}
const modelPath=path.join(tmp,'ai/models/model.json')
const model=JSON.parse(fs.readFileSync(modelPath))
const url='http://127.0.0.1:18973'
let browser,server
async function launch(){
 server=spawn(process.env.BG_PYTHON||'python',['-B','backend/server.py'],{cwd:tmp,windowsHide:true,env:{...process.env,BG_PORT:'18973',BG_DB:path.join(tmp,'local.sqlite')},stdio:['ignore','pipe','ignore']})
 await new Promise((ok,fail)=>{server.stdout.once('data',ok);server.once('error',fail);server.once('exit',()=>fail(Error('Server gagal')))})
}
async function stop(){
 if(server&&server.exitCode===null&&!server.killed)await new Promise(ok=>{server.once('exit',ok);server.kill()})
}
async function run(){
 await launch()
 browser=await chromium.launch({channel:'chrome',headless:true})
 const t=await browser.newPage({viewport:{width:1366,height:768}})
 const errors=[]
 t.on('pageerror',e=>errors.push(e.message))
 t.setDefaultTimeout(13000)
 const click=id=>t.click('#'+id),txt=id=>t.innerText('#'+id)
 const shot=async n=>{if(process.env.BG_SHOTS)await t.screenshot({path:path.join(process.env.BG_SHOTS,n+'.png'),fullPage:true})}
 const save=async title=>{await click('save');await t.fill('#title',title);await click('confirm');await t.waitForSelector('#pop',{state:'hidden'})}
 const finish=async()=>{await click('run');await t.waitForSelector('#ans0')}
 const state=()=>t.evaluate(()=>JSON.parse(localStorage.bg))
 await t.goto(url+'/lab.html')
 assert.equal(await t.getAttribute('#c0','data-renderer'),'webgl2')
 const pixel=()=>t.evaluate(()=>document.querySelector('#c0').toDataURL())
 assert(await t.evaluate(()=>document.querySelector('#c0').toDataURL()===document.querySelector('#c1').toDataURL()))
 const original=await pixel()
 assert(await t.locator('#c0').evaluate(el=>el.getContext('2d').getImageData(315,223,8,8).data.some(n=>n>0)))
 await click('right');assert.notEqual(original,await pixel())
 await click('tilt');await click('plus');await click('cam');assert.equal(original,await pixel())
 await t.locator('#c0').click();await t.waitForSelector('#pop[open]');await t.keyboard.press('Escape')
 await click('intro');await t.keyboard.press('Escape');await click('begin')
 assert(await t.isDisabled('#run'))
 await t.selectOption('#guess','1');await click('apply')
 const p=(await state()).params
 assert.deepEqual(Object.keys(p[0]).filter(k=>p[0][k]!==p[1][k]),['g'])
 await click('run')
 await t.waitForFunction(()=>JSON.parse(localStorage.bg).tick>=4)
 const storm=await pixel()
 await t.waitForFunction(()=>JSON.parse(localStorage.bg).tick>=9)
 assert.notEqual(storm,await pixel())
 await shot('rain')
 await click('pause')
 const paused=await state()
 await t.reload()
 assert.equal((await state()).tick,paused.tick)
 await finish()
 assert.deepEqual((await state()).outputs,[[30,4,8,18],[30,10,8,12]])
 await save('Taman')
 await click('repeat');await t.waitForSelector('#ans0')
 assert.deepEqual((await state()).outputs[1],[30,10,8,12])
 await click('reset');assert.equal((await state()).tick,0)
 await t.selectOption('#mode','1');await t.selectOption('#guess','1');await click('apply')
 await finish();assert.deepEqual((await state()).outputs[1],[30,4,14,12])
 await save('Saluran')
 await click('n4')
 await t.check('input[value="1"]');await t.check('input[value="2"]');await click('diff')
 assert.match(await txt('content'),/Meresap/);assert.match(await txt('content'),/Saluran/)
 await shot('compare');await t.keyboard.press('Escape')
 console.log('3D, kamera, objek, hujan, jeda, ulang, dua kota, dua putaran dan perbandingan lulus')
 for(const adult of [false,true]){
  await click('n2')
  if(adult)await click('level')
  for(let i=0;i<8;i++){
   await click('l'+i);await click('try')
   const correct=[0,2,5,7].includes(i)?'up':'down'
   await click(correct==='up'?'down':'up');assert.match(await txt('quiz'),/Coba lagi/)
   await click(correct);assert.match(await txt('quiz'),/Tepat/)
   await t.press('#slider','ArrowRight');assert.equal(await txt('obs'),'')
   await click('default');await click('try')
  }
 }
 for(let i=0;i<3;i++){
  await t.selectOption('#kampung',String(i))
  assert.equal(await t.locator('#forum tr').count(),4)
 }
 await shot('lesson')
 console.log('8 modul dalam dua mode lulus')
 await click('n3')
 for(let i=0;i<5;i++){
  await t.selectOption('#mi',String(i))
  const moves=[['park','drain'],['park'],['drain'],['park'],['drain','park']][i]
  const initial=await state()
  await click(moves[0]);await click('undo')
  assert.deepEqual((await state()).params,initial.params)
  assert.equal((await state()).budget,100)
  for(const m of moves)await click(m)
  const cash=(await state()).budget
  if(cash===0){assert(await t.isDisabled('#park'));assert(await t.isDisabled('#drain'))}
  await finish()
  await click('ans0');assert.match(await txt('result'),/Coba lagi/)
  await click('ans'+[3,1,2,1,3][i])
  assert.match(await txt('result'),/Misi tuntas/)
  assert.match(await txt('badges'),new RegExp((i+1)+'/5'))
 }
 await shot('missions')
 console.log('5 misi, anggaran, pemulihan dan lencana lulus')
 await click('n1');await t.waitForSelector('#before')
 assert(Math.abs(+(await txt('before')).replace(',','.')-model.reference)<.0005)
 for(const i of [0,11,19]){
  await t.selectOption('#feat',String(i));await t.waitForSelector('#before')
  await t.selectOption('#score','0');await t.selectOption('#score','1')
  await t.waitForFunction(i=>JSON.parse(localStorage.bg).ai?.after[i]===1,i)
  const {ai}=await state()
  assert.equal(ai.after.filter((x,j)=>x!==ai.before[j]).length,1)
  assert(Math.abs(+(await txt('after')).replace(',','.')-ai.b)<.0005)
 }
 await click('saveai');await t.fill('#title','Profil');await click('confirm');await t.waitForSelector('#pop',{state:'hidden'})
 await click('n4');await click('open3');await t.waitForSelector('#after')
 assert.equal((await state()).ai.after[19],1)
 await click('n5')
 for(const k of ['prediksi','residu','permutasi']){
  await click('plot-'+k)
  await t.waitForFunction(k=>{const im=document.querySelector('#chart');return im.src.endsWith(k)&&im.complete&&im.naturalWidth>0},k)
 }
 await shot('dashboard')
 await t.setViewportSize({width:390,height:844})
 await t.waitForSelector('#chart')
 assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await t.setViewportSize({width:1366,height:768})
 console.log('Profil AI, pemulihan dan tiga grafik lulus')
 await stop()
 fs.writeFileSync(modelPath,JSON.stringify({...model,version:'versi-uji'}))
 await launch();await t.goto(url+'/lab.html');await click('n4');await click('open3')
 assert.match(await txt('content'),/Hasil historis/)
 await stop()
 fs.renameSync(modelPath,modelPath+'.off')
 await launch()
 const f=await browser.newPage({viewport:{width:390,height:844}})
 f.on('pageerror',e=>errors.push(e.message))
 await f.addInitScript(()=>{
  const context=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind==='webgl2'?null:context.call(this,kind,...args)}
 })
 await f.goto(url+'/lab.html')
 assert.equal(await f.getAttribute('#c1','data-renderer'),'2d')
 await f.click('#n1');await f.getByText('Model AI belum tersedia',{exact:true}).waitFor()
 await f.click('#n0');await f.selectOption('#mode','2')
 await f.fill('#r','0');await f.press('#r','Tab')
 await f.click('#run');await f.waitForSelector('#ans0',{timeout:12000})
 assert.deepEqual(await f.evaluate(()=>JSON.parse(localStorage.bg).outputs),[[0,0,0,0],[0,0,0,0]])
 assert.deepEqual(errors,[])
 console.log('Perubahan versi, model hilang, tanpa WebGL dan hujan nol lulus')
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();await stop()})

