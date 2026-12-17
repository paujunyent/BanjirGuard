const {chromium}=require('playwright'),{spawn}=require('node:child_process'),assert=require('node:assert/strict')
const server=spawn(process.env.BG_PYTHON||'python',['-B','backend/server.py'],{env:{...process.env,BG_PORT:'18979'},windowsHide:true,stdio:['ignore','pipe','ignore']})
let browser
async function verify(){
 await new Promise((ok,fail)=>{server.stdout.once('data',ok);server.on('error',fail);server.on('exit',()=>fail(new Error('server')))})
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
 const errors=[]
 for(const [width,height] of [[1366,768],[390,844],[820,1180]]){
 const p=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500})
 p.on('pageerror',e=>{errors.push(String(e));console.error(e.message)})
 p.setDefaultTimeout(12000)
 const click=id=>p.click('#'+id)
 const snap=async name=>{await p.waitForTimeout(220);if(process.env.BG_SHOTS)await p.screenshot({path:process.env.BG_SHOTS+'/'+name+width+'.png'})}
 await p.goto('http://127.0.0.1:18979/')
 await snap('title')
 assert(await p.evaluate(()=>{let c=document.querySelector('#world');return c.getContext('2d').getImageData(c.width/2,c.height/2,1,1).data[3]>0}),'Island visible')
 await click('quiz');await click('startTest');await snap('question');await click('x')
 await click('learn');await snap('trail');await click('bubble0');await snap('learn')
 assert.match(await p.innerText('#title'),/Bubu/)
 for(let i=0;i<3;i++)await click('next')
 await click('guess1')
 await snap('tour')
 for(let j=0;j<4;j++){
  await snap('guide'+j)
  if(j===0){
   const r=await p.locator('#world').boundingBox()
   await p.mouse.click(r.x+r.width/2,r.y+r.height/2)
  }else if(j===1){await p.focus('#world');await p.keyboard.press('Enter')}
  else await click('lessonAction')
  if(j===2){await click('undo');await click('lessonAction')}
  await click('run')
  if(j===0){await p.waitForTimeout(850);await click('pause');await snap('rain')}
  await click('skip');await snap('report'+j)
  assert.match(await p.innerText('#modal'),[/88,3%/,/sekitar akar/,/87,5%/,/lebih dangkal/][j])
  assert.match(await p.innerText('#soilPct'),/dari awal/)
  if(j===0){
   await p.locator('#modal summary').click()
   assert.match(await p.innerText('.soilReport'),/Regresi linear/)
   assert.equal(await p.locator('.soilReport polyline').count(),1)
   await snap('soil')
  }
  await click('restart')
 }
 assert.match(await p.innerText('#journeyCount'),/1 \/ 14/);await click('back');await click('build');await click('slot0');await click('empty')
 await click('p-shop')
 const c=await p.locator('#world').boundingBox()
 const point=[c.x+c.width/2,c.y+c.height/2]
 const key=()=>p.evaluate(()=>JSON.parse(localStorage.bgIslands45)[0])
 if(width>500){
 const a=await p.locator('#p-shop').boundingBox()
 await p.mouse.move(a.x+18,a.y+18);await p.mouse.down();await p.mouse.move(...point,{steps:8});await p.mouse.up()
 }else await p.touchscreen.tap(...point)
 assert.equal((await key())[312],'shop')
 await snap('edit')
 if(width>500){
  const u=Math.min(c.width/37,c.height/24.5)
  await p.mouse.move(point[0],point[1]-u*.34)
  await p.mouse.down();await p.mouse.move(point[0]+u*1.63,point[1]+u*.72,{steps:6});await p.mouse.up()
  assert.equal((await key())[314],'shop');await click('undo')
 }
 await click('undo');assert.equal((await key())[312],'grass')
 await click('g2');await click('p-drain');await click('plan');await p.waitForTimeout(100)
 await p.mouse.click(...point);assert.equal((await key())[312],'drain')
 await p.reload();await click('build');await click('slot0');assert.equal((await key())[312],'drain')
 await click('run');await click('w2');await click('skip');await click('see');await snap('overflow');await click('return')
 await click('new');await click('yes');await click('village');await snap('village');await click('run');await snap('weather');await click('w1');await click('skip');await click('see');await snap('flood')
 await p.close()
 console.log(width,'OK')
 }
 assert.deepEqual(errors,[])
}
verify().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();server.kill()})
