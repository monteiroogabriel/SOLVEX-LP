import {chromium} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
await mkdir('output/brand-refined/Mockups',{recursive:true});
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:2,reducedMotion:'reduce'});
 await page.goto('http://localhost:3010/',{waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);await page.locator('.scene-fallback img').waitFor({state:'visible'});await page.locator('.scene-fallback img').evaluate(image=>image.decode());
 await page.screenshot({path:'output/brand-refined/Mockups/Landing_ES_HD.png'});
 await page.evaluate(()=>{
  const nav=['Projects','Services','About us','Contact'];document.querySelectorAll('.desktop-nav a').forEach((a,i)=>a.childNodes[0].textContent=nav[i]);
  document.querySelector('.header-cta').childNodes[0].textContent="Let's talk ";
  document.querySelector('.hero-description').textContent='We create digital experiences and technology solutions designed to transform your business.';
  document.querySelector('.hero-actions .button').childNodes[0].textContent="Let's talk about your project ";
  document.querySelector('.hero-actions .text-link').childNodes[0].textContent='Explore our work ';
 });
 await page.screenshot({path:'output/brand-refined/Mockups/Landing_EN_Concept_HD.png'});
 await page.close();
 const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,reducedMotion:'reduce'});
 await mobile.goto('http://localhost:3010/',{waitUntil:'domcontentloaded'});await mobile.evaluate(()=>document.fonts.ready);await mobile.locator('.scene-fallback img').evaluate(image=>image.decode());await mobile.screenshot({path:'output/brand-refined/Mockups/Landing_Mobile_HD.png'});
 console.log('ES/EN hero previews 3200 × 2000; mobile 1170 × 2532. EN is a design preview, not a published translation.');
}finally{await browser.close();}
