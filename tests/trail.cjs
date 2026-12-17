const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const {spawn}=require('node:child_process')
let server
async function check(width,offline,gl){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:[gl?'--enable-unsafe-swiftshader':'--disable-webgl']})
 try{
 const p=await browser.newPage({viewport:{width,height:width<600?844:768},offline,hasTouch:width<600,reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(10000)
 const click=id=>width<600?p.tap('#'+id):p.click('#'+id)
 const snap=async name=>{if(process.env.BG_SHOTS){await p.waitForTimeout(180);await p.screenshot({path:process.env.BG_SHOTS+'/'+name+width+'.png'})}}
 await p.goto(offline?pathToFileURL('Pulau-Hujan.html').href:'http://127.0.0.1:18994/v4.5.2/')
 await click('learn')
 assert.equal(await p.locator('.station').count(),14)
 assert.equal(await p.locator('dialog[open]').count(),0)
 await click('nextWave');await p.waitForFunction(()=>document.getElementById('riverScroll').scrollLeft>5)
 await click('prevWave');await p.waitForFunction(()=>document.getElementById('riverScroll').scrollLeft<3)
 await click('bubble1')
 const answers=[0,1,0,1,0,1,1,0,1,0,0,1,1]
 for(let n=1;n<=13;n++){
  await p.waitForSelector('#trial1')
  assert.ok((await p.innerText('.labHeader')).includes((n+1)+' / 14'))
  assert.equal(await p.locator('#answer0').count(),0)
  await click('trial1')
  await click('floodView')
  if(n===1||n===9||n===13)await snap('experiment'+n)
  if(n===1){await click('trialZoom');await click('floodView')}
  const count=await p.locator('#trialButtons button').count()
  for(let i=2;i<count;i++)await click('trial'+i)
  const correct=answers[n-1]
  if(n===1){
   await click('answer'+(1-correct));assert.match(await p.innerText('#response'),/Coba lagi/)
   assert.equal(await p.locator('#toTrail').count(),0)
  }
  await click('answer'+correct)
  assert.match(await p.innerText('#response'),/Tepat/)
  assert.ok(await p.evaluate(()=>{const d=document.querySelector('dialog');return d.scrollWidth<=d.clientWidth+1}))
  if(n===2||n===11)await snap('result'+n)
  if(n<13)await click('goNext')
  else await click('toTrail')
 }
 assert.match(await p.innerText('#journeyCount'),/13 \/ 14/)
 assert.equal(await p.evaluate(()=>localStorage.getItem('bgIslands45')),null)
 await p.reload();await click('learn')
 assert.equal(await p.locator('.station.done').count(),13)
 await click('jump');await p.waitForSelector('#next')
 for(let i=0;i<3;i++)await click('next')
 await click('guess0')
 for(let i=0;i<4;i++){
  await click('lessonAction');await click('run');await click('skip');await click('restart')
 }
 assert.match(await p.innerText('#journeyCount'),/14 \/ 14/)
 await snap('finished')
 await click('jump');await p.waitForSelector('#slot0');await click('x')
 assert.equal(await p.evaluate(()=>localStorage.getItem('bgIslands45')),null)
 await p.waitForSelector('#build')
 assert.deepEqual(errors,[])
 console.log(width,'OK',offline?'offline':'server',gl?'webgl':'plan')
 }finally{await browser.close()}
}
async function run(){
 server=spawn(process.env.BG_PYTHON||'python',['-B','backend/server.py'],{env:{...process.env,BG_PORT:'18994'},windowsHide:true,stdio:['ignore','pipe','ignore']})
 await new Promise((ok,fail)=>{server.stdout.once('data',ok);server.on('exit',()=>fail(Error('server')))})
 await check(1366,true,true)
 await check(390,false,false)
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server?.kill())
