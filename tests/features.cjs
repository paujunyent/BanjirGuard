const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {spawn}=require('child_process')
let server,browser
async function run(){
 server=spawn(process.env.BG_PYTHON||'python',['-B','backend/server.py'],{env:{...process.env,BG_PORT:'18989'},windowsHide:true,stdio:['ignore','pipe','inherit']})
 await new Promise((ok,fail)=>{server.stdout.once('data',ok);server.on('exit',()=>fail(Error('server')))})
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
 for(const width of [390,1280]){
 const online=width===390
 const p=await browser.newPage({viewport:{width,height:online?844:768},offline:!online,hasTouch:online})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(10000)
 await p.addInitScript(()=>{
  window.samples=[]
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){
   const data=this.buffer.getChannelData(0)
   let rms=0,cross=0
   for(let i=0;i<data.length;i++){
    rms+=data[i]**2
    if(i&&data[i]*data[i-1]<0)cross++
   }
   if(this.loop)window.samples.push([Math.sqrt(rms/data.length),cross/this.buffer.duration])
   return start.apply(this,args)
  }
 })
 const res=await p.goto(online?'http://127.0.0.1:18989/v4.5.2/':pathToFileURL('Pulau-Hujan.html').href)
 if(online)assert.equal(res.headers()['cache-control'],'no-store')
 const click=id=>online?p.tap('#'+id):p.click('#'+id)
 const shot=async n=>{await p.waitForTimeout(240);if(process.env.BG_SHOTS)await p.screenshot({path:process.env.BG_SHOTS+'/'+n+width+'.png'})}
 const audio=async name=>assert.equal(await p.getAttribute('body','data-audio'),name)
 const city=()=>p.evaluate(()=>JSON.parse(localStorage.bgIslands45)[0])
 await click('build');await audio('sun');await click('slot0');await click('dialogBack');await click('slot0');await click('empty')
 await click('g2');await click('p-drain')
 const r=await p.locator('#world').boundingBox()
 const center=()=>online?p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2):p.mouse.click(r.x+r.width/2,r.y+r.height/2)
 await center()
 assert.equal((await city())[312],'drain')
 await shot('blocked')
 await click('plan');await p.waitForTimeout(160)
 await p.mouse.click(r.x+r.width/2+Math.min(r.width,r.height)/26*3,r.y+r.height/2)
 assert.equal((await city()).filter(k=>k==='drain').length,2)
 await click('trash');await shot('clean')
 assert.equal((await city()).filter(k=>k==='clear').length,2)
 await click('undo');assert.equal((await city()).filter(k=>k==='drain').length,2)
 assert.equal(await p.locator('#advisor .ruru').count(),1)
 await click('advisor');await p.waitForTimeout(2000);await shot('owl');await click('advice1')
 await p.waitForSelector('#option0');await p.waitForTimeout(2300);await shot('options')
 const initial=await city()
 const cleanup=await p.locator('.option').allTextContents()
 const cleanupOption=cleanup.findIndex(text=>text.includes('Bersihkan semua'))
 assert.ok(cleanupOption>=0)
 await click('option'+cleanupOption)
 assert.deepEqual(await city(),initial)
 await click('accept')
 assert.equal((await city()).filter(k=>k==='clear').length,2)
 await click('undo')
 assert.deepEqual(await city(),initial)
 await click('advisor');await click('advice1');await p.waitForSelector('#option0')
 const choice=await p.locator('.option').allTextContents()
 const n=choice.findIndex(x=>x.includes('Tambahkan'))
 assert.ok(n>=0)
 await click('option'+n);await shot('preview')
 assert.deepEqual(await city(),initial)
 await click('accept');assert.notDeepEqual(await city(),initial)
 await click('undo');assert.deepEqual(await city(),initial)
 for(const [i,name] of ['drizzle','heavy','river'].entries()){
  await click('run');await click('w'+i);await audio(name)
  if(i===0){
   await click('advisor');await p.waitForSelector('.talk');await audio('off')
   await p.waitForSelector('#thinking',{state:'detached'})
   await click('dialogBack');await p.waitForFunction(()=>document.body.dataset.audio==='drizzle')
  }
  await click('pause');await audio('off');await click('pause');await audio(name)
  await click('sound');await audio('off');await click('sound');await audio(name)
  if(i===1){await click('skip');await audio('sun');await click('afterAI');await p.waitForSelector('#option0');await click('x')}
  else await click('back')
  await audio('sun')
 }
 await click('back');await click('quiz');await click('startTest')
 assert.match(await p.innerText('#question'),/selokan/)
 await click('opt0');await shot('wrong')
 const color=id=>p.locator('#'+id).evaluate(e=>getComputedStyle(e).backgroundColor)
 assert.equal(await color('opt0'),'rgb(255, 226, 226)')
 assert.equal(await color('opt1'),'rgb(207, 246, 217)')
 assert.equal(await p.locator('.answers button:disabled').count(),3)
 await click('dialogBack');await click('quiz')
 assert.equal(await p.locator('#feedback').count(),1)
 await click('continueQuiz');await click('opt0');await shot('right')
 assert.equal(await color('opt0'),'rgb(207, 246, 217)')
 assert.equal(await p.locator('.wrongChoice').count(),0)
 await click('dialogBack');await p.waitForSelector('#build')
 const samples=await p.evaluate(()=>window.samples)
 const unique=[...new Map(samples.map(x=>[x[1],x])).values()]
 assert.equal(unique.length,4);assert.ok(unique.every(([r])=>r>0&&r<1))
 assert.deepEqual(errors,[])
 console.log(width,'OK • RMS / crossings per second',unique)
 await p.close()
 }
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.kill()})
