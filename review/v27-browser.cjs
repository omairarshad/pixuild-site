// Serve the SPA locally with route fallback. Supply localhost URL and standalone file path.
// Both mail routes are intercepted before the first page loads.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const {pathToFileURL}=require('node:url')
const [base,file]=process.argv.slice(2)
if(!['localhost','127.0.0.1'].includes(new URL(base).hostname))throw Error('Local review only')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 const p=await b.newPage({viewport:{width:1440,height:900}})
 p.setDefaultTimeout(6000)
 const wait=ms=>p.waitForTimeout(ms)
 const el=s=>p.locator(s).first()
 const go=async url=>{await p.goto(url,{waitUntil:'domcontentloaded'});await wait(1800)}
 const jump=(selector,y)=>el(selector).evaluate((n,y)=>scrollTo({top:scrollY+n.getBoundingClientRect().top-y,behavior:'instant'}),y)
 let count=0,errors=0,calls=[],success=false
 const check=(label,value)=>{console.log(value?'PASS':'FAIL',++count,label);if(!value)errors++}
 p.on('pageerror',e=>check(e.message,false))
 await p.route('**/send-*.php*',async r=>{
  calls.push([r.request().url(),r.request().postData()])
  await wait(450)
  await r.fulfill({status:success?200:503,json:{ok:success}})
 })
 await go(base)
 const hero=el('pixuild-cinematic-hero')
 let prev=-1
 for(const n of [0,25,50,75,100,50,0]){
  await hero.evaluate((h,n)=>scrollTo({top:(h.offsetHeight-innerHeight)*n/100,behavior:'instant'}),n)
  await wait(420)
  const time=await el('.px-film-art video').evaluate(v=>v.currentTime)
  const visible=await el('.px-film-copy').evaluate(c=>[c,c.querySelector('h1 span'),...c.querySelectorAll('a')].every(n=>{
    const r=n.getBoundingClientRect(),s=getComputedStyle(n)
    return s.opacity==='1'&&s.clipPath==='none'&&r.bottom<=innerHeight&&r.top>=0&&r.width>0
  }))
  check('hero '+n+'% readable, frame '+time,visible&&time!==prev)
  prev=time
 }
 await el('.px-film-secondary').click();await wait(1200)
 check('enquiry CTA',await el('#contact').evaluate(n=>n.getBoundingClientRect().top<innerHeight))
 const form=el('.px9-enquiry')
 const cdp=await p.context().newCDPSession(p)
 await cdp.send('Autofill.enable')
 const root=(await cdp.send('DOM.getDocument')).root
 const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#name'})
 const {node}=await cdp.send('DOM.describeNode',{nodeId})
 await cdp.send('Autofill.trigger',{fieldId:node.backendNodeId,address:{fields:[{name:'NAME_FULL',value:'Example Test'},{name:'EMAIL_ADDRESS',value:'test@example.org'}]}})
 await wait(300)
 check('Chrome autofill',await el('#name').inputValue()==='Example Test'&&await el('#email').inputValue()==='test@example.org')
 await el('#name').fill('Example')
 await p.keyboard.press('Tab')
 check('tab to email',await el('#email').evaluate(e=>e===document.activeElement))
 check('autofill hints',await form.evaluate(f=>['name','email','organization'].every(a=>f.querySelector('[autocomplete='+a+']'))))
 await el('#email').fill('test@example.org');await el('#need').fill('Web')
 await el('#details').fill('Testing');await el('#consultation').selectOption('yes')
 async function attempt(f){
   const button=f.locator('button[type=submit]')
   const before=calls.length
   await button.click();await f.evaluate(n=>n.requestSubmit());await wait(90)
   check('busy blocks second submit',await button.isDisabled()&&calls.length===before+1)
   await wait(600)
 }
 await attempt(form)
 check('enquiry failure fallback',await el('.px24-mail-fallback').isVisible())
 check('enquiry contract',calls[0][0].endsWith('send-enquiry.php')&&['name','email','company','need','details','consultation','website'].every(k=>calls[0][1].includes('name="'+k+'"')))
 success=true;await attempt(form)
 check('enquiry acknowledgement',await p.getByText('Thanks. Enquiry submitted.').isVisible())
 await el('.v27-link').click();await wait(800)
 const url=base+'website-lottery/nominate'
 check('CTA route and metadata',p.url()===url&&(await p.title()).includes('Nominate'))
 await go(url)
 const nom=el('.v27-form')
 check('direct route',await nom.isVisible())
 check('single canonical URL',await p.locator('link[rel=canonical]').count()===1&&(await el('link[rel=canonical]').getAttribute('href')).endsWith('/website-lottery/nominate'))
 await nom.locator('button').click()
 check('required fields',await nom.locator(':invalid').count()===3)
 const fill=async()=>{for(const k of ['business','town','reason'])await el('#nom-'+k).fill('Sample')}
 await fill()
 for(const k of ['site','social','email']){
  const input=el('#nom-'+k)
  await input.fill(k==='email'?'invalid':'ftp://example.org')
  check('reject '+k,await input.evaluate(n=>!n.checkValidity()));await input.fill('')
 }
 success=false;await attempt(nom)
 check('failure retains details',await nom.locator('[role=alert]').isVisible()&&await el('#nom-town').inputValue()==='Sample')
 success=true;await attempt(nom)
 check('no website needed',await el('.v27-thanks').isVisible()&&calls.at(-1)[0].endsWith('send-nomination.php'))
 check('no details in route',p.url()===url)
 await el('.v27-nom header a').click();await wait(1800)
 check('return to campaign',await el('#website-lottery').evaluate(n=>Math.abs(n.getBoundingClientRect().top)<170))
 await go(pathToFileURL(file).href)
 await el('.v27-link').click();await wait(700);await fill()
 await nom.locator('button').click()
 check('preview prevents submission',calls.length===4&&await nom.locator('[role=status]').isVisible())
 await p.setViewportSize({width:390,height:580});await go(base)
 check('mobile fallback',await hero.evaluate(n=>n.classList.contains('px-film-static')))
 await jump('.v26-study',480);await wait(300)
 const state=()=>p.locator('.p25-process li').evaluateAll(items=>items.map(n=>n.dataset.play))
 let states=await state()
 check('individual entry '+JSON.stringify(states),states[0]==='on'&&states.slice(1).every(s=>s==='paused'))
 check('unseen clocks at zero',await p.locator('.v26-study').evaluateAll(ns=>ns.slice(1).every(n=>n.getAnimations({subtree:true}).every(a=>!a.currentTime))))
 for(let i=2;i<=4;i++){
   await jump('.p25-process li:nth-child('+i+') svg',480)
   await wait(250)
   check('mobile stage '+i,(await state())[i-1]==='on')
 }
 await jump('#work',40);await wait(350)
 check('pause offscreen',(await state())[0]==='paused')
 await jump('.v26-study',120);await wait(2600)
 await el('.v27-replay').focus();await p.keyboard.press('Enter');await wait(250)
 check('keyboard replay',await el('.v26-study').evaluate(n=>n.getAnimations({subtree:true}).some(a=>a.playState==='running'&&a.currentTime<650)))
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.setViewportSize({width:1440,height:900});await go(base)
 check('reduced bridge',await hero.evaluate(n=>n.classList.contains('px-film-static')))
 check('all completed without animation',await p.locator('.v26-study').evaluateAll(ns=>ns.length===4&&ns.every(n=>!n.getAnimations({subtree:true}).length)))
 await p.emulateMedia({reducedMotion:'no-preference'});await go(base)
 await jump('.p25-process ol',130)
 const shots=async()=>Promise.all([0,1,2,3].map(i=>p.locator('.v26-study').nth(i).screenshot()))
 const start=await shots();await wait(1480);const mid=await shots();await wait(2560);const end=await shots()
 for(let i=0;i<4;i++)check('diagram pixels change twice '+i,!start[i].equals(mid[i])&&!mid[i].equals(end[i]))
 console.log(count-errors+'/'+count+' passed')
 await b.close();process.exitCode=errors?1:0
})().catch(e=>{console.error(e);process.exit(1)})
