// Jalankan dari direktori proyek. Bergantung pada Playwright dan Chrome.
const { chromium }=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {spawn}=require('node:child_process')
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bg-check-'))
const server=spawn(process.env.BG_PYTHON||'python',['-B','backend/server.py'],{env:{...process.env,BG_DB:path.join(tmp,'test.sqlite'),BG_PORT:'18972'},windowsHide:true,stdio:['ignore','pipe','ignore']})
const base='http://127.0.0.1:18972'
let browser
async function verify(){
 await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject);server.once('exit',()=>reject(Error('Server gagal')))})
 browser=await chromium.launch({channel:'chrome',headless:true})
 const errors=[]
 for(const [width,height] of [[1366,768],[1920,1080],[820,1180],[390,844]]){
 const t=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',acceptDownloads:true})
 t.on('pageerror',e=>errors.push(e.message));t.setDefaultTimeout(8000)
 const click=id=>t.click('#'+id),fit=async()=>assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Melebar '+width)
 const shot=async name=>{if(process.env.BG_SHOTS)await t.screenshot({path:path.join(process.env.BG_SHOTS,name+width+'.png'),fullPage:true})}
 await t.goto(base+'/lab.html');await fit();await shot('home')
 await t.press('#begin','Enter');await t.selectOption('#guess','1');await click('apply')
 await fit();await shot('active');if(width===390)assert(await t.locator('#c1').isVisible())
 await click('view');await click('view');await click('run')
 await t.waitForFunction(()=>document.querySelector('#status').textContent.includes('Berjalan'))
 await click('pause');assert.match(await t.innerText('#status'),/Dijeda|Siap/)
 await click('run');await t.waitForSelector('#ans1')
 assert.match(await t.innerText('#status'),/A 18 mm .*B 12 mm/)
 await shot('result');await click('ans1');assert.match(await t.innerText('#result'),/Tepat/)
 await click('save');await t.fill('#title','Uji '+width);await click('confirm');await t.waitForSelector('#pop',{state:'hidden'})
 await click('n4');await t.waitForSelector('[id^="open"]')
 const [download]=await Promise.all([t.waitForEvent('download'),t.locator('[id^="export"]').first().click()])
 assert.equal(JSON.parse(fs.readFileSync(await download.path(),'utf8')).state.outputs[1][3],12)
 await t.locator('[id^="open"]').first().click();await t.reload();await t.waitForSelector('#ans1')
 assert.match(await t.innerText('#status'),/B 12 mm/)
 await click('n1');await t.waitForSelector('#before')
 assert.equal(await t.innerText('#before'),'0,45')
 await t.selectOption('#score','0');await t.waitForFunction(()=>document.querySelector('#after')?.textContent==='0,4')
 await fit();await shot('ai')
 await click('n2');await click('try');await click('up');await fit()
 await click('n3');await click('park');await click('drain');assert(await t.isDisabled('#park'));await click('undo');assert(!await t.isDisabled('#drain'));await click('drain')
 await fit()
 if(width===1366){
 await click('run');await click('ans3');assert.match(await t.innerText('#result'),/Misi tuntas/)
 await click('n0');await t.selectOption('#mode','1');await t.selectOption('#guess','1');await click('apply');await click('run');await click('ans2');assert.match(await t.innerText('#result'),/Tepat/)
 await click('n6');await click('startTest')
 for(let i=0;i<10;i++){await click('opt0');await click('continueQuiz')}
 await click('practice');await click('n6');await click('startTest')
 for(let i=0;i<10;i++){await click('opt'+[2,1,0,1,0,2,2,0,1,2][i]);await click('continueQuiz')}
 await click('keep');await t.waitForSelector('#erase0')
 assert.match(await t.innerText('#main'),/Persentase benar menurut topik/)
 const [q]=await Promise.all([t.waitForEvent('download'),click('download')])
 assert.equal(JSON.parse(fs.readFileSync(await q.path())).pairs[0].post.score,10)
 t.once('dialog',d=>d.accept());await click('erase0');assert.equal(await t.locator('#erase0').count(),0)
 }
 await click('n4')
 const latest=t.locator('[id^="rename"]').first()
 t.once('dialog',d=>d.accept('Ubah judul'))
 await latest.click()
 await t.getByText('Ubah judul',{exact:true}).first().waitFor()
 t.once('dialog',d=>d.accept())
 await t.locator('[id^="del"]').first().click()
 await t.getByText('Ubah judul',{exact:true}).first().waitFor({state:'hidden'})
 await click('n5');await click('level');await t.waitForSelector('#chart');await fit();await click('n6');await fit();await t.close()
 console.log('Lulus',width,height)
 }
 assert.deepEqual(errors,[])
}
verify().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();server.kill()})

