import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const label=process.argv[2]||'baseline';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.addInitScript(()=>{
 window.__sceneMetrics={raf:0,drawCalls:0,longTasks:[],readyAt:null};
 const nativeRAF=window.requestAnimationFrame;
 window.requestAnimationFrame=function(callback){return nativeRAF.call(window,time=>{window.__sceneMetrics.raf++;callback(time);});};
 for(const name of ['drawElements','drawArrays']){const native=WebGL2RenderingContext.prototype[name];WebGL2RenderingContext.prototype[name]=function(...args){window.__sceneMetrics.drawCalls++;return native.apply(this,args);};}
 new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__sceneMetrics.longTasks.push(Math.round(entry.duration));}).observe({type:'longtask',buffered:true});
 new MutationObserver(()=>{if(!window.__sceneMetrics.readyAt&&document.querySelector('.motion-toggle'))window.__sceneMetrics.readyAt=Math.round(performance.now());}).observe(document,{subtree:true,childList:true});
});
await page.goto('http://localhost:3010/',{waitUntil:'domcontentloaded'});
await page.waitForSelector('.motion-toggle',{timeout:20000});
await page.screenshot({path:`.reference/performance/${label}-hero.png`});
await page.evaluate(()=>{window.__sceneMetrics.raf=0;window.__sceneMetrics.drawCalls=0;});
await page.waitForTimeout(5000);
const active=await page.evaluate(()=>({...window.__sceneMetrics,jsBytes:performance.getEntriesByType('resource').filter(e=>e.name.includes('.js')).reduce((n,e)=>n+e.encodedBodySize,0)}));
await page.locator('#contacto').scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await page.evaluate(()=>{window.__sceneMetrics.raf=0;window.__sceneMetrics.drawCalls=0;});
await page.waitForTimeout(2000);
const offscreen=await page.evaluate(()=>({raf:window.__sceneMetrics.raf,drawCalls:window.__sceneMetrics.drawCalls}));
const result={label,active,offscreen};console.log(JSON.stringify(result));await writeFile(`.reference/performance/${label}.json`,JSON.stringify(result,null,2));await browser.close();
