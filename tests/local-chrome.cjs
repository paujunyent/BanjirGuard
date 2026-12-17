// Use only file URLs and the local development server in browser tests.
const {chromium}=require('playwright')
const launch=chromium.launch.bind(chromium)
chromium.launch=async options=>{
 const browser=await launch({...options,args:[...(options.args||[]),'--disable-background-networking','--disable-component-update','--disable-sync','--disable-breakpad','--no-first-run','--disable-domain-reliability','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--no-proxy-server']})
 const page=browser.newPage.bind(browser)
 browser.newPage=async settings=>{
  const p=await page(settings)
  await p.route('**/*',route=>{
   const url=new URL(route.request().url())
   if(url.protocol==='file:'||url.hostname==='127.0.0.1')return route.continue()
   return route.abort()
  })
  return p
 }
 return browser
}
