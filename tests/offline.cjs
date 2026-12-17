const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict')
async function main(){
 for(const webgl of [true,false]){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:[webgl?'--enable-unsafe-swiftshader':'--disable-webgl']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:720},offline:true})
 page.setDefaultTimeout(5000)
 page.on('pageerror',e=>{throw e})
 await page.goto(pathToFileURL('Pulau-Hujan.html').href)
 for(const k of ['build','slot0','village','right','plus','minus','g1','p-tree','run','w2'])await page.click('#'+k)
 await page.waitForTimeout(1700)
 assert.equal(await page.getAttribute('#world','data-mode'),webgl?'3d':'plan')
 if(process.env.BG_SHOTS)await page.screenshot({path:process.env.BG_SHOTS+'/off'+webgl+'.png'})
 await page.click('#skip')
 assert.match(await page.innerText('#modal'),/%/)
 console.log('offline',webgl,'OK')
 }finally{await browser.close()}
 }
}
main().catch(e=>{console.error(e);process.exitCode=1})
