/* Run with a locally installed Playwright/Chromium and a static server:
   BASE_URL=http://127.0.0.1:8000 node tests/smoke-test.cjs
   Optional: CHROMIUM_PATH=/path/to/chromium, SCREENSHOTS=1 */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
  const base=(process.env.BASE_URL||'http://127.0.0.1:8000').replace(/\/$/,'');
  const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
  const errors=[];const bad=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)bad.push(r.status()+': '+r.url());});
  const visit=async name=>{const r=await page.goto(base+'/'+name);assert.equal(r.status(),200);assert(await page.locator('h1').isVisible());};
  const screenshot=async name=>{if(process.env.SCREENSHOTS)await page.screenshot({path:path.join(__dirname,'../docs/screenshots',name+'.png'),fullPage:true});};
  await visit('index.html');await screenshot('home');
  await page.locator('#search').fill('ICU');await page.locator('[data-site-search] button').click();
  assert(await page.locator('[data-search-results] a').filter({hasText:'ICU'}).isVisible());
  await visit('finddoctor.html');assert.equal(await page.locator('.doctor-card').count(),8);await screenshot('directory');
  await page.locator('#department-filter').selectOption('dermatologist');assert.equal(await page.locator('.doctor-card').count(),2);
  await page.locator('#doctor-search').fill('Emily');assert.equal(await page.locator('.doctor-card').count(),1);
  await page.locator('.doctor-card a').click();assert.equal(await page.locator('#specialty').inputValue(),'dermatologist');assert.equal(await page.locator('#doctor').inputValue(),'emily-d');
  await screenshot('appointment');
  const future=new Date();future.setDate(future.getDate()+7);
  const date=[future.getFullYear(),String(future.getMonth()+1).padStart(2,'0'),String(future.getDate()).padStart(2,'0')].join('-');
  await page.locator('#name').fill('Demo User');await page.locator('#email').fill('demo@example.com');await page.locator('#phone').fill('0000000000');await page.locator('#date').fill(date);
  await page.locator('form[data-demo] button').click();assert.match(await page.locator('.form-status').textContent(),/No actual appointment/);
  await visit('package.html');assert.equal(await page.locator('.package-card').count(),5);await screenshot('packages');
  await page.locator('details summary').first().click();assert(await page.locator('details[open] li').first().isVisible());
  await page.locator('input[type=date]').first().fill(date);await page.locator('.package-form button').first().click();assert.match(await page.locator('.form-status').first().textContent(),/No appointment/);
  for(const name of ['icubooking.html','inquary.html','signup.html','login.html','aboutus.html'])await visit(name);
  await visit('icubooking.html');await page.locator('#name').fill('Sample');await page.locator('#email').fill('sample@example.com');await page.locator('#phone').fill('0000000000');await page.locator('#hospital').selectOption({label:'Hospital 1 (demo)'});await page.locator('input[value=ICU]').check();await page.locator('#date').fill(date);await page.locator('form button').click();assert.match(await page.locator('.form-status').textContent(),/No bed/);
  await visit('inquary.html');await page.locator('#name').fill('Sample');await page.locator('#email').fill('sample@example.com');await page.locator('#message').fill('Fictional message');await page.locator('form button').click();assert.match(await page.locator('.form-status').textContent(),/No message/);
  await visit('signup.html');await page.locator('#name').fill('Sample');await page.locator('#email').fill('sample@example.com');await page.locator('#password').fill('example123');await page.locator('form button').click();assert.match(await page.locator('.form-status').textContent(),/No credentials/);
  await visit('login.html');await page.locator('#email').fill('sample@example.com');await page.locator('#password').fill('example123');await page.locator('form button').click();assert.match(await page.locator('.form-status').textContent(),/No credentials/);
  await page.setViewportSize({width:390,height:844});
  for(const name of ['index.html','finddoctor.html','doctorbooking.html','package.html','icubooking.html','inquary.html','signup.html','login.html','aboutus.html']) {
    await visit(name);assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),name+' overflows mobile viewport');
    if(name==='index.html')await screenshot('mobile-home');
  }
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  await browser.close();console.log('PASS: all nine pages, search, filters, appointment prefill, all demo forms, package details and mobile widths.');
})().catch(e=>{console.error(e);process.exit(1);});
