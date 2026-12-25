import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { once } from 'node:events';
import { site } from '../tools/serve.mjs';

// Use the production build under a project subpath. The simulation has no
// browser test hooks. All these checks drive public controls and read the UI.
const path=process.env.CHROME_PATH || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({executablePath:path});
site.listen(0,'127.0.0.1');
await once(site,'listening');
const url=`http://127.0.0.1:${site.address().port}/powder-rush/`;
const issues=[];
function details(page) {
  page.setDefaultTimeout(10000);
  page.on('pageerror',e=>issues.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')issues.push(msg.text())});
  page.on('response',response=>{
    if(!response.ok()&&response.status()!==304)issues.push(response.status()+' '+response.url().slice(0,120));
  });
  return {
    key:key=>page.keyboard.press(key),
    down:key=>page.keyboard.down(key),
    up:key=>page.keyboard.up(key),
    click:id=>page.locator('#'+id).click(),
    text:id=>page.locator('#'+id).textContent(),
    is:state=>page.waitForSelector(`#app[data-state="${state}"]`),
    label:(id,value)=>page.waitForFunction(([id,val])=>document.getElementById(id)?.textContent===val,[id,value])
  };
}

async function laptop() {
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const {key,down,up,click,text,is,label}=details(page);
  await page.addInitScript(()=>localStorage.setItem('powder.rush.v1',JSON.stringify({best:[12345,87,25],trail:0,plays:3})));
  await page.goto(url);
  await is('home');
  assert.equal(await text('best'),'12,345');
  await key('ArrowLeft');
  assert.equal(await text('trailName'),'Pipe City');
  assert.equal(await text('length'),'20 walls');
  await key('ArrowLeft');
  assert.equal(await text('trailName'),'Halfpipe');
  assert.equal(await text('length'),'18 walls');
  await key('ArrowLeft');
  assert.equal(await text('trailName'),'Big Air');
  assert.equal(await text('best'),'0');
  await click('trailInfo');
  assert.equal(await page.locator('.choice').count(),6);
  await click('course1');
  await key('Escape');
  assert.equal(await text('trailName'),'Ember Pass');
  await key('h');
  await click('helpBook');
  await label('previewName','Orbit');
  await key('6');
  await label('previewName','Handstand');
  await page.waitForFunction(()=>{
    const ctx=document.querySelector('#screen canvas').getContext('2d');
    return ctx.getImageData(5,5,1,1).data[2]>0;
  });
  await click('bookMotion');
  assert.equal(await page.locator('#bookMotion').getAttribute('aria-label'),'Play demo');
  await key('ArrowRight');
  await label('previewName','Cork');
  await key('ArrowRight');
  await label('previewName','Boardslide');
  await key('ArrowDown');
  await label('previewName','Rail 360');
  await click('bookPlay');
  await is('playing');
  for(const k of ['b','z','v'])await down(k);
  await label('spaceLabel','Air boost');
  await page.waitForFunction(()=>/Orbit/.test(document.getElementById('trickName').textContent));
  await key('Space');
  await label('spaceLabel','Used');
  await page.waitForFunction(()=>/Misty/.test(document.getElementById('trick').textContent));
  await key('4');
  await label('spaceLabel','Jump');
  for(const k of ['b','z','v'])await up(k);
  assert.match(await text('trickInfo'),/moves/i);
  await key('y');
  await is('replay');
  await key('Space');
  const score=await text('score');
  assert.match(await text('filmParts'),/Misty/);
  await key('c');
  await label('angleName','Side');
  await key('End');
  await key('Home');
  await label('filmClock','0.00 s');
  await key('ArrowRight');
  assert.notEqual(await text('filmClock'),'0.00 s');
  assert.equal(await text('score'),score);
  await click('exitReplay');
  await is('playing');
  await key('p');
  await is('paused');
  await click('seeLast');
  await is('replay');
  await key('Escape');
  await is('paused');
  await click('pauseSettings');
  await page.selectOption('#quality','Low');
  await click('opt-lowMotion');
  await click('saveOptions');
  await key('t');
  await label('previewName','Orbit');
  await key('t');
  await is('playing');
  await key('r');
  await is('playing');
  await key('Escape');
  await is('paused');
  await click('quit');
  await is('home');
  assert.equal(await text('trailName'),'Big Air');
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')));
  assert.deepEqual(saved.best,[12345,87,25,0,0,0]);
  assert.equal(saved.quality,'Low');
  await page.close();
  console.log('✓ Laptop controls, old scores, course picker, trick previews, big combo, replay, pause and restart');
}

async function halfpipe() {
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const {key,down,up,click,is,label,text}=details(page);
  await page.goto(url+'#halfpipe');
  await label('trailName','Halfpipe');
  await key('Enter');
  await is('playing');
  await label('distanceText','Wall 1 / 18');
  await key('ArrowLeft');
  await down('b');
  await down('x');
  await label('spaceLabel','Air boost');
  await key('Space');
  await label('spaceLabel','Used');
  await label('distanceText','Wall 2 / 18');
  await label('linkCount','1 wall');
  assert.ok(Number(await text('heightValue'))>7);
  await key('ArrowRight');
  await label('spaceLabel','Air boost');
  await label('linkCount','2 walls');
  await up('b');
  await up('x');
  await key('y');
  await is('replay');
  assert.match(await text('filmStats'),/ m$/);
  await key('c');
  await label('angleName','Side');
  await key('End');
  await key('Escape');
  await is('playing');
  await key('Escape');
  await click('pauseHelp');
  await label('panelTitle','Ride the pipe');
  await key('Escape');
  await click('quit');
  await is('home');
  await click('guide');
  await label('bookPlay','Ride Halfpipe');
  await key('Escape');
  await click('quickPipe');
  await is('playing');
  await label('distanceText','Endless  ·  Wall 1');
  await key('r');
  await is('playing');
  await label('distanceText','Endless  ·  Wall 1');
  await key('Escape');
  await click('quit');
  await is('results');
  await label('panelTitle','Endless ride');
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')));
  assert.equal(saved.best[4],0);
  assert.ok(saved.endlessBest>0);
  await click('otherTrail');
  await is('playing');
  await label('distanceText','Wall 1 / 18');
  await key('Escape');
  await click('quit');
  await click('next');
  await click('next');
  await click('play');
  await is('playing');
  assert.equal(await page.locator('#pipeHud').isVisible(),false);
  assert.equal(await page.locator('#pumpCue').isVisible(),false);
  await label('spaceLabel','Jump');
  await page.close();
  console.log('✓ Halfpipe link, two-wall combo, wall replay, endless mode, score isolation and switching trails');
}

async function pipeCity() {
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const {key,down,up,click,is,label,text}=details(page);
  await page.addInitScript(()=>localStorage.setItem('powder.rush.v1',JSON.stringify({
    best:[150,0,0,0,87654],trail:4,endlessBest:123456
  })));
  await page.goto(url+'#pipe-city');
  await label('trailName','Pipe City');
  await key('h');
  await label('panelTitle','Ride Pipe City');
  await click('okHow');
  await is('playing');
  await label('distanceText','Wall 1 / 20');
  await down('ArrowRight');
  await down('b');
  await down('x');
  await label('cityRoute','Pipe 3 → 4 · 20 m');
  assert.ok(await page.locator('#cityMap').isVisible());
  assert.ok(!(await page.locator('#soloMap').isVisible()));
  await label('distanceText','Wall 2 / 20');
  await label('cityRoute','Pipe 4 · 2/5 visited');
  await label('linkCount','1 wall');
  await label('cityRoute','Pipe 4 → 5 · 20 m');
  await up('ArrowRight');
  await label('linkCount','2 walls');
  await label('cityRoute','Pipe 5 · 3/5 visited');
  await up('b');
  await up('x');
  await key('y');
  await is('replay');
  await label('filmName','Pipe 4 → 5 · 20 m');
  assert.match(await text('filmParts'),/Transfer/);
  await key('Home');
  await key('c');
  await key('End');
  await key('c');
  await key('Escape');
  await is('playing');
  await key('Escape');
  await click('quit');
  await click('guide');
  await label('bookPlay','Ride Pipe City');
  await key('Escape');
  await click('quickCity');
  await is('playing');
  await label('distanceText','Endless  ·  Wall 1');
  await down('ArrowLeft');
  await label('cityRoute','Pipe 3 → 2 · 20 m');
  await up('ArrowLeft');
  await label('linkCount','1 wall');
  await key('Escape');
  await click('quit');
  await is('results');
  assert.match(await text('panelBody'),/2 \/ 5 pipes visited/);
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')));
  assert.ok(saved.cityBest>0);
  assert.equal(saved.endlessBest,123456);
  assert.deepEqual(saved.best,[150,0,0,0,87654,0]);
  await click('homeResults');
  await click('quickPipe');
  await is('playing');
  await label('distanceText','Wall 1 / 18');
  assert.ok(await page.locator('#soloMap').isVisible());
  assert.ok(!(await page.locator('#cityMap').isVisible()));
  await page.close();
  console.log('✓ Two consecutive transfers, replay, separate endless records and returning to the solo pipe');
}

async function phone() {
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const {text,is}=details(page);
  await page.goto(url+'#big-air');
  assert.equal(await text('trailName'),'Big Air');
  await page.tap('#play');
  await is('playing');
  await page.tap('[data-hold=jump]');
  await page.tap('[data-hold=wild]');
  await page.waitForFunction(()=>document.getElementById('trickName').textContent==='Orbit');
  await page.tap('[data-hold=jump]');
  await page.waitForFunction(()=>document.querySelector('[data-hold=jump]').textContent==='Used');
  await page.tap('#pause');
  await is('paused');
  await page.tap('#pauseBook');
  await page.setViewportSize({width:844,height:390});
  await page.tap('#bookPlay');
  await is('playing');
  const visible=await page.locator('[data-hold]').evaluateAll(buttons=>buttons.every(b=>{
    const {left,right,bottom,top}=b.getBoundingClientRect();
    return left>=0&&right<=innerWidth&&top>0&&bottom<=innerHeight;
  }));
  assert.equal(visible,true);
  await page.tap('#pause');
  await page.tap('#quit');
  await page.tap('#quickPipe');
  await is('playing');
  await page.tap('[data-hold=left]');
  await page.tap('[data-hold=jump]');
  await page.waitForFunction(()=>document.querySelector('[data-hold=jump]').textContent==='Boost');
  await page.tap('[data-hold=wild]');
  await page.waitForFunction(()=>/Orbit/.test(document.getElementById('trickName').textContent));
  await page.tap('[data-hold=jump]');
  await page.waitForFunction(()=>document.querySelector('[data-hold=jump]').textContent==='Used');
  await page.setViewportSize({width:390,height:844});
  await page.waitForFunction(()=>document.getElementById('linkCount').textContent==='1 wall');
  await page.tap('#pause');
  await page.tap('#quit');
  await page.tap('#quickCity');
  await is('playing');
  await page.tap('[data-hold=left]');
  await page.waitForFunction(()=>document.querySelector('[data-hold=jump]').textContent==='Boost');
  await page.tap('[data-hold=left]');
  await page.waitForFunction(()=>document.getElementById('cityRoute').textContent==='Pipe 3 → 2 · 20 m');
  await page.waitForFunction(()=>document.getElementById('cityRoute').textContent==='Pipe 2 · 2/5 visited');
  await page.close();
  console.log('✓ Touch transfer, jump, wild trick, boost, pause, rotate and resume');
}

async function offline() {
  const page=await browser.newPage({viewport:{width:1024,height:620},reducedMotion:'reduce'});
  const {key,click,is,label}=details(page);
  const requests=[];
  page.on('request',r=>{if(!r.url().startsWith('data:'))requests.push(r.url().slice(0,120))});
  await page.context().setOffline(true);
  await page.setContent(readFileSync('dist/Powder-Rush.html','utf8'));
  await is('home');
  await key('t');
  await label('previewName','Orbit');
  await click('bookMotion');
  await key('Escape');
  await key('Enter');
  await is('playing');
  await key('Space');
  await key('x');
  await label('trickName','Backflip');
  await key('Escape');
  await is('paused');
  await click('quit');
  await click('trailInfo');
  await click('course4');
  await click('goEndless');
  await is('playing');
  await label('distanceText','Endless  ·  Wall 1');
  await key('ArrowRight');
  await label('spaceLabel','Air boost');
  await key('v');
  await label('trickName','Frontflip');
  await key('Escape');
  await click('quit');
  await is('results');
  await click('homeResults');
  await click('quickCity');
  await is('playing');
  await page.keyboard.down('ArrowRight');
  await label('cityRoute','Pipe 3 → 4 · 20 m');
  await label('linkCount','1 wall');
  assert.deepEqual(requests,[]);
  await page.close();
  console.log('✓ Standalone HTML, no network requests, reduced motion, backflip and endless frontflip');
}

try {
  await laptop();
  await halfpipe();
  await pipeCity();
  await phone();
  await offline();
  assert.deepEqual(issues,[]);
} finally {
  site.close();
  await browser.close();
}
