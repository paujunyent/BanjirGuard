// Chrome checks for both WebGL and the offline plan renderer.
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict')
async function verify(webgl){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:[webgl?'--enable-unsafe-swiftshader':'--disable-webgl']})
 try{
  const p=await browser.newPage({viewport:{width:1280,height:768},offline:true})
  const failures=[]
  p.on('pageerror',e=>failures.push(String(e)))
  await p.addInitScript(()=>{
   window.tones=0;window.presses=0
   const start=OscillatorNode.prototype.start
   OscillatorNode.prototype.start=function(...args){window.tones++;return start.apply(this,args)}
   document.addEventListener('click',e=>{if(e.target.closest('button:not(:disabled)'))window.presses++},true)
  })
  p.setDefaultTimeout(12000)
  await p.goto(pathToFileURL('Pulau-Hujan.html').href)
  const click=id=>p.click('#'+id)
  const snap=async name=>{if(process.env.BG_SHOTS&&webgl)await p.screenshot({path:process.env.BG_SHOTS+'/'+name+'.png'})}
  assert.deepEqual(await p.locator('#playmenu button').allTextContents(),['Belajar main','Bangun kota','Kuis'])
  assert.equal(await p.locator('[href*="lab.html"]').count(),0)
  await p.focus('#quiz');await p.keyboard.press('Enter')
  await click('startTest');await snap('quiz')
  for(const j of [1,0,2,2,1,0,1,2,0,1]){await click('opt'+j);await click('continueQuiz')}
  await click('practice');await click('slot0');await click('empty')
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.bgIslands45)[0])
  const r=await p.locator('#world').boundingBox()
  const point=(x,y,turn,plan=false)=>{
   const a=(plan?0:.62)+turn*Math.PI/2
   const u=Math.min(r.width/(plan?26:37),r.height/(plan?26:24.5))
   return [r.x+r.width/2+u*(x*Math.cos(a)-y*Math.sin(a)),r.y+r.height/2+u*(x*Math.sin(a)+y*Math.cos(a))*(plan?1:Math.sin(.67))]
  }
  const wait=async turn=>p.waitForFunction(t=>document.getElementById('world').dataset.turn===String(t),turn*90)
  await click('p-tower')
  await p.mouse.click(...point(0,0,0,!webgl))
  const baseline=await saved()
  assert.equal(baseline[312],'tower');for(const j of [313,337,338])assert.equal(baseline[j],'@312')
  for(let turn=1;turn<=4;turn++){
   await click('right');await wait(turn%4)
   assert.deepEqual(await saved(),baseline)
   await p.mouse.click(...point(-6,4,turn,!webgl))
   assert.equal((await saved())[406],'tower')
   await click('undo');assert.deepEqual(await saved(),baseline)
  }
  await click('plan');await click('left');await wait(3)
  await click('erase');await p.mouse.click(...point(1,1,3,true))
  assert.ok((await saved()).every(k=>k==='grass'))
  await click('undo');assert.deepEqual(await saved(),baseline)
  await click('g1');await click('p-rice')
  await p.mouse.click(...point(12,12,3,true))
  assert.deepEqual(await saved(),baseline)
  await p.mouse.click(...point(9,11,3,true))
  assert.equal((await saved())[624],'@596')
  await click('home');await click('quiz');await click('startTest')
  for(const j of [2,1,0,1,0,2,2,0,1,2]){await click('opt'+j);await click('continueQuiz')}
  assert.match(await p.innerText('#exam'),/Awal 10 → Akhir 10/)
  await click('keep');await click('x')
  const [presses,tones]=await p.evaluate(()=>[window.presses,window.tones])
  assert.ok(presses>40);assert.equal(presses,tones)
  await click('sound');await click('build');await click('x')
  assert.equal(await p.evaluate(()=>window.tones),tones+1)
  await p.reload();await click('quiz')
  assert.match(await p.innerText('#exam'),/1 pasangan tersimpan/)
  assert.equal(await p.evaluate(()=>window.tones),0)
  await click('x');await click('sound')
  assert.equal(await p.evaluate(()=>window.tones),1)
  assert.deepEqual(failures,[])
  console.log(webgl?'3D':'Plan','camera, footprints, undo, quiz, saved scores, mute and',presses,'button tones OK')
 }finally{await browser.close()}
}
verify(true).then(()=>verify(false)).catch(e=>{console.error(e);process.exitCode=1})
