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
  assert.equal(await page.getAttribute('#sport','aria-pressed'),'true');
  assert.ok(await page.isHidden('#tilt'));
  assert.equal(await text('best'),'0','old assisted scores stay separate');
  await click('chill');
  await is('home');
  assert.equal(await text('best'),'12,345');
  await key('ArrowLeft');
  assert.equal(await text('trailName'),'Mega Park');
  assert.equal(await text('length'),'2.29 km');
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
  assert.equal(await page.locator('.choice').count(),7);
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
  assert.deepEqual(saved.best,[12345,87,25,0,0,0,0]);
  assert.equal(saved.quality,'Low');
  await page.close();
  console.log('✓ Laptop controls, old scores, course picker, trick previews, big combo, replay, pause and restart');
}

async function halfpipe() {
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const {key,down,up,click,is,label,text}=details(page);
  await page.goto(url+'#halfpipe');
  await key('1'); // Exercise original hold-through-landing assists on Chill.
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
  // Wait for an actual scored landing. The playing flag can be visible
  // before the first scored frame, particularly right after a restart.
  await down('x');
  await page.waitForFunction(()=>!document.getElementById('bank').hidden &&
    document.getElementById('stake').textContent.startsWith('+'));
  await up('x');
  await key('Escape');
  const pending=Number((await text('stake')).replaceAll(',',''));
  const earned=Number((await text('score')).replaceAll(',',''));
  assert.ok(pending>0 && earned>0);
  await click('quit');
  await is('results');
  await label('panelTitle','Endless ride');
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')));
  assert.equal(saved.best[4],0);
  assert.equal(saved.endlessBest,earned+pending);
  await click('otherTrail');
  await is('playing');
  await label('distanceText','Wall 1 / 18');
  await key('Escape');
  await click('quit');
  await click('next');
  await click('next');
  await click('next');
  await label('trailName','Bluebird Peak');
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
  await key('1'); // Exercise original hold-through-landing assists on Chill.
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
  await label('previewName','Gap grind');
  await key('ArrowUp');
  await label('previewName','Nose to flip');
  await key('g');
  await label('previewKeys','G');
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
  assert.deepEqual(saved.best,[150,0,0,0,87654,0,0]);
  await click('homeResults');
  await click('quickPipe');
  await is('playing');
  await label('distanceText','Wall 1 / 18');
  assert.ok(await page.locator('#soloMap').isVisible());
  assert.ok(!(await page.locator('#cityMap').isVisible()));
  await page.close();
  console.log('✓ Two consecutive transfers, replay, separate endless records and returning to the solo pipe');
}

async function railHops() {
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const {key,down,up,click,is,label,text}=details(page);
  await page.goto(url+'#pipe-city');
  await key('1'); // Exercise original hold-through-landing assists on Chill.
  await key('t');
  await key('ArrowDown');
  await label('previewName','Rail hop');
  await click('bookPlay');
  await is('playing');
  await down('g');
  await down('b');
  await label('spaceLabel','Hop');
  await key('ArrowLeft');
  await label('cueText','Hop left');
  assert.match(await text('trickInfo'),/Rail 1\/5/);
  await key('Space');
  await up('g');
  await label('spaceLabel','Charge');
  await key('Space');
  await label('spaceLabel','Ready');
  await label('spaceLabel','Drop');
  await key('ArrowRight');
  await label('cueText','Hop right');
  assert.match(await text('trickInfo'),/Rail 2\/5/);
  await key('v');
  // A gold window can be shorter than a selector retry. Check every frame.
  await page.waitForFunction(()=>document.querySelector('#pumpCue[data-cue=gold]:not([hidden])'));
  await key('g');
  await label('spaceLabel','Charge');
  await label('spaceLabel','Drop');
  assert.match(await text('trickInfo'),/Rail 3\/5/);
  await key('Space');
  await label('spaceLabel','Air boost');
  await label('linkCount','1 wall');
  await up('b');
  assert.match(await text('trickName'),/3 rails/);
  await key('y');
  await is('replay');
  await label('filmName','Pipe 3 → 4 · 3 rails');
  assert.match(await text('filmParts'),/Sky arch.*Backflip.*Switchback.*Frontflip.*Transfer/);
  assert.ok(await page.evaluate(()=>{
    const rect=id=>document.getElementById(id).getBoundingClientRect();
    return rect('filmParts').top>innerHeight*.5 && rect('timeline').bottom<innerHeight;
  }));
  await key('End');
  await key('c');
  await key('Home');
  await key('Escape');
  await is('playing');
  await page.close();
  console.log('✓ Three rails, both targeting arrows, automatic flips, gold hop, drop and one replay');
}
async function railTransfer() {
  const page=await browser.newPage({viewport:{width:1230,height:819}});
  const {key,down,up,click,is,label,text}=details(page);
  await page.goto(url+'#pipe-city');
  await key('1'); // Exercise original hold-through-landing assists on Chill.
  await click('quickCity');
  await is('playing');
  await page.waitForSelector('#grindOffer');
  await key('g');
  await down('b');
  await label('spaceLabel','Charge');
  await key('Space');
  await label('spaceLabel','Ready');
  await label('heightLabel','Grind');
  assert.ok(await page.locator('#railTrack').isVisible());
  assert.match(await text('keyline'),/Nose press/);
  assert.ok(await page.evaluate(()=>{
    const box=id=>document.getElementById(id).getBoundingClientRect();
    const keys=box('keyline');
    return box('speedBlock').right<keys.left && keys.right<=innerWidth && box('pumpCue').bottom<keys.top;
  }));
  await key('v');
  await label('points','Frontflip ready');
  await page.waitForFunction(()=>document.querySelector('#pumpCue[data-cue=gold]:not([hidden])'));
  await key('Space');
  await label('spaceLabel','Air boost');
  await label('linkCount','1 wall');
  await up('b');
  await label('cityRoute','Pipe 4 · 2/5 visited');
  assert.match(await text('trickInfo'),/m grind/);
  await key('y');
  await is('replay');
  assert.match(await text('filmName'),/^Pipe 3 → 4 · Sky arch$/);
  assert.match(await text('filmParts'),/Orbit.*Sky arch.*Nose press.*Handplant.*Frontflip.*Transfer/);
  await page.locator('#timeline').evaluate(el=>{
    el.value=Math.round(el.max*.47);
    el.dispatchEvent(new Event('input'));
  });
  assert.match(await text('filmMove'),/m ·/);
  await key('c');
  await key('End');
  await key('Escape');
  await is('playing');
  await key('Escape');
  await click('quit');
  await is('results');
  assert.match(await text('panelBody'),/1 grind .*1 gold pop/);
  await page.close();
  console.log('✓ Air to grind to frontflip, gold pop, full replay and endless stats');
}

async function phone() {
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const {text,is,label}=details(page);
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
  assert.equal(await page.locator('[data-hold=grind]').isVisible(),false);
  const visible=await page.locator('[data-hold]:visible').evaluateAll(buttons=>buttons.every(b=>{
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
  await page.tap('[data-hold=grind]');
  await page.waitForFunction(()=>document.querySelector('[data-hold=jump]').textContent==='Charge');
  await page.tap('[data-hold=jump]');
  await page.waitForSelector('#railTrack');
  await page.waitForFunction(()=>document.querySelector('[data-hold=grind]').textContent==='Hop');
  await page.tap('[data-hold=grind]');
  await page.waitForFunction(()=>document.querySelector('[data-hold=jump]').textContent==='Charge');
  await page.waitForFunction(()=>document.getElementById('trickInfo').textContent.includes('Rail 2/5'));
  await page.tap('[data-hold=front]');
  await page.waitForFunction(()=>document.getElementById('points').textContent==='Frontflip ready');
  await page.tap('[data-hold=jump]');
  await page.waitForFunction(()=>document.getElementById('linkCount').textContent==='2 walls');
  assert.equal(await page.locator('#cityRoute').textContent(),'Pipe 1 · 3/5 visited');
  await page.tap('#pause');
  await page.tap('#quit');
  await page.tap('#quickMega');
  await page.waitForSelector('#railTrack');
  await page.tap('#bank');
  await label('bankLabel','On landing');
  const right=await page.locator('#bank').evaluate(b=>b.getBoundingClientRect().right);
  const left=await page.locator('#distance').evaluate(b=>b.getBoundingClientRect().left);
  assert.ok(right<left,'touch bank leaves the distance indicator clear');
  await page.tap('#rewind');
  await is('rewinding');
  await is('playing');
  assert.equal(await page.isVisible('#bank'),false);
  await page.close();
  console.log('✓ Touch controls, rail transfers, flips, boost, rotation, Mega Park, banking and rewind');
}

// Hold requests open to check the lift while both external files are delayed.
async function startup() {
  for(const reduce of [false,true]){
    const page=await browser.newPage({viewport:{width:864,height:351},isMobile:true,hasTouch:true,
      reducedMotion:reduce?'reduce':'no-preference'});
    const {is,key}=details(page);
    const release={};
    const names=['style.css','game.js','cover.webp','wordmark.webp','peak.webp','condensed-heavy.woff2'];
    for(const file of names){
      const gate=new Promise(resolve=>{release[file]=resolve});
      await page.route('**/'+file+'?*',async route=>{await gate;await route.continue()});
    }
    try {
      await page.goto(url+'#bluebird-peak',{waitUntil:'commit'});
      await page.waitForSelector('#startup');
      await page.waitForSelector('#app[inert]',{state:'attached'});
      const gondola=page.locator('#startup .cab').first();
      if(reduce)assert.equal(await gondola.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
      else {
        const x=(await gondola.boundingBox()).x;
        await page.waitForFunction(x=>Math.abs(document.querySelector('.cab').getBoundingClientRect().x-x)>3,x);
      }
      if(reduce) {
        release['game.js']();
        await page.waitForFunction(()=>!document.getElementById('tilt').hidden);
      } else {
        release['style.css']();
        await page.waitForFunction(()=>document.getElementById('skin').sheet?.media.mediaText==='all');
      }
      await key('Enter');
      assert.ok(await page.isVisible('#startup') && await page.isHidden('#play'));
      release['style.css']();release['game.js']();
      await is('home');
      assert.ok(await page.isHidden('#startup'));
      assert.ok(await page.isVisible('#home .summit') && await page.isVisible('#home .title'));
      assert.ok(await page.locator('#quickEndless').evaluate(b=>b.getBoundingClientRect().right<=innerWidth));
      // Drop in with the fonts and both cover images still in flight.
      await page.tap('#play');
      await is('loading');
      assert.ok(await page.isVisible('#loading .loadTrack'));
      release['peak.webp']();
      await is('playing');
      assert.ok(await page.isVisible('#tilt') && await page.isHidden('#loading'));
      for(const releaseFile of Object.values(release))releaseFile();
      await page.waitForLoadState('load');
      await page.tap('#pause');await page.tap('#quit');
      await is('home');
      assert.ok(await page.isVisible('#home .art') && await page.isVisible('#home h1 img'));
      assert.equal(await page.locator('#home .summit, #home .title').count(),0);
    } finally {
      for(const releaseFile of Object.values(release))releaseFile();
      await page.close();
    }
  }
  // A failed download should offer a retry on the same trail.
  for(const file of ['game.js','style.css']){
    const viewport=file==='style.css'?{width:864,height:351}:{width:390,height:844};
    const page=await browser.newPage({viewport,isMobile:true,hasTouch:true});
    const pattern='**/'+file+'?*';
    await page.route(pattern,route=>route.abort());
    await page.goto(url+'#pipe-city');
    await page.waitForSelector('#reload',{timeout:3000});
    assert.match(await page.textContent('#loadMessage'),/Couldn’t load/);
    await page.unroute(pattern);
    await page.tap('#reload');
    await page.waitForSelector('#app:not([inert])');
    assert.equal(await page.textContent('#trailName'),'Pipe City');
    await page.close();
  }
  console.log('✓ Animated first paint, reduced motion, delayed art and fonts, failed downloads and retry');
}

async function firstRide() {
  // Emulate both connection preferences. No speculative request should
  // be required for play, even if the first copy of a texture is corrupt.
  for(const saveData of [false,true]) {
    const page=await browser.newPage({viewport:{width:1140,height:660}});
    await page.addInitScript(saveData=>{
      Object.defineProperty(navigator,'connection',{value:{saveData,effectiveType:'4g'}});
    },saveData);
    const {key,is}=details(page);
    const loads={};
    await page.route('**/media/*.webp*',route=>{
      const name=new URL(route.request().url()).pathname.split('/').pop().split('.')[0];
      loads[name]=(loads[name]||0)+1;
      if(!saveData && name==='snow' && loads.snow===1)
        return route.fulfill({status:200,contentType:'image/webp',body:'invalid'});
      return route.continue();
    });
    await page.goto(url+'#pipe-city');
    await page.evaluate(()=>new Promise(resolve=>requestIdleCallback(()=>resolve())));
    if(!saveData)await page.waitForFunction(()=>performance.getEntriesByType('resource')
      .filter(r=>/\/(pines|snow|shell|surfaces|crowd|pipe-city)\.webp/.test(r.name)).length===6);
    for(const name of ['snow','pines','shell','surfaces','crowd','pipe-city'])assert.equal(loads[name]||0,saveData?0:1);
    await key('Enter');
    await is('playing');
    assert.equal(loads.snow,saveData?1:2);
    assert.equal(loads['pipe-city'],1);
    for(const name of ['pines','shell','surfaces','crowd'])assert.equal(loads[name],1);
    assert.equal(loads.rocks,undefined);
    await page.close();
  }
  console.log('✓ First ride, Data Saver, texture reuse and recovery after an invalid background download');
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
  await key('g');
  await label('cityRoute','Pipe 3 → 4 · 20 m');
  await label('heightLabel','Grind');
  await label('linkCount','1 wall');
  await label('trickName','Sky arch + Backflip');
  await key('Escape');
  await click('quit');
  await click('quickMega');
  await label('trickName','Sky loop');
  await key('q');
  await label('spaceLabel','Jump');
  await label('tip','Go straight for the loop');
  await key('Escape');
  await click('quit');
  await click('quickEndless');
  await is('playing');
  await page.keyboard.down('ArrowLeft');
  await label('spaceLabel','Hop');
  await page.keyboard.up('ArrowLeft');
  await key('Space');
  await label('trickName','Gondola hop');
  assert.equal(await page.locator('#region').textContent(),'Alpine Dawn');
  assert.deepEqual(requests,[]);
  await page.close();
  console.log('✓ Offline HTML, no network requests, reduced motion, halfpipes, automatic flips and Mega Park rewind');
}

// CPU-only Chromium normally takes the software path. Hide the optional
// vendor query on the temporary probe to also compile and draw with GL
// when an emulated WebGL2 context is available.
async function webgl(){
  const page=await browser.newPage({viewport:{width:880,height:495}});
  const {key,is}=details(page);
  await page.addInitScript(()=>{
    if(!window.WebGL2RenderingContext)return;
    const gl=WebGL2RenderingContext.prototype,extension=gl.getExtension;
    gl.getExtension=function(name){
      if(!this.canvas.id && name==='WEBGL_debug_renderer_info')return null;
      return extension.call(this,name);
    };
  });
  await page.goto(url+'#mega-endless');
  if(!await page.evaluate(()=>!!document.createElement('canvas').getContext('webgl2'))){
    console.log('WebGL2 unavailable, skipping accelerated rendering smoke test');
    await page.close();
    return;
  }
  await key('Enter');
  await is('playing');
  assert.ok(await page.locator('#world').evaluate(el=>{
    const gl=el.getContext('webgl2');
    return !!gl && !gl.isContextLost() && gl.getError()===gl.NO_ERROR;
  }));
  await page.close();
  console.log('✓ WebGL2 snow, cliff, forest, rider and stunt track shaders');
}

try {
  await startup();
  await webgl();
  await landings();
  await laptop();
  await carveLine();
  await edgeSave();
  await megaPark();
  await endlessMega();
  await regionalJumps();
  await regionalPhone();
  await endlessPhone();
  await halfpipe();
  await pipeCity();
  await railTransfer();
  await railHops();
  await phone();
  await sidewaysPhone();
  await defaultTiltPhone();
  await tiltPhone();
  await rideTiltButton();
  await firstRide();
  await offline();
  assert.deepEqual(issues,[]);
} finally {
  site.close();
  await browser.close();
}

async function megaPark() {
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const {key,down,up,click,is,label,text}=details(page);
  await page.goto(url+'#mega-park');
  await key('1'); // Exercise original hold-through-landing assists on Chill.
  await label('trailName','Mega Park');
  await key('h');
  await label('panelTitle','Ride Mega Park');
  assert.match(await text('panelBody'),/five seconds/);
  await key('Escape');
  await key('t');
  await label('bookPlay','Ride Mega Park');
  await key('Escape');
  await click('quickMega');
  await is('playing');
  await label('trickName','Sky loop');
  await down('z');
  await down('b');
  await label('cueText','Pop now!');
  await key('Space');
  await label('cueText','Gold exit!');
  await label('spaceLabel','Air boost');
  await up('z');
  await up('b');
  await page.waitForFunction(()=>document.getElementById('stake').textContent.startsWith('+'));
  const stake=await text('stake');
  const before=Number((await text('score')).replaceAll(',',''));
  await key('e');
  await label('bankNote','Banked '+stake);
  // The key event posts the notice immediately. The next HUD frame
  // reflects the full bonus in the score.
  const banked=before+Number(stake.replaceAll(',',''));
  await page.waitForFunction(min=>Number(document.getElementById('score').textContent.replaceAll(',',''))>=min,
    banked,{timeout:1500});
  await key('q');
  await is('rewinding');
  await is('playing');
  await page.waitForSelector('#railTrack');
  assert.ok(Number((await text('score')).replaceAll(',',''))<before);
  await label('bankLabel','Bank on landing');
  await label('stake','');
  await key('Escape');
  assert.equal(await page.locator('#seeLast').count(),0);
  await key('Escape');
  await key('e');
  await label('bankLabel','On landing');
  await key('v');
  await label('points','Frontflip ready');
  await page.waitForSelector('#bankNote');
  assert.match(await text('bankNote'),/^Banked \+/);
  await key('y');
  await is('replay');
  await label('filmName','Sky loop');
  assert.match(await text('filmParts'),/Frontflip|Misty/);
  await key('c');
  await key('Home');
  await key('End');
  await key('Escape');
  await key('Escape');
  await click('rewindPaused');
  await is('playing');
  await label('spaceLabel','Pop');
  await page.close();
  console.log('✓ Mega Park gate, gold exit, bonus, rewind, alternate trick, replay and rewind from pause');
}

async function clockControls(page) {
  // Feed deterministic frame times to the unmodified game. A single
  // tick is shorter than its frame cap so no simulation steps are lost.
  await page.addInitScript(()=>{
    if(!localStorage.getItem('powder.rush.v1'))localStorage.setItem('powder.rush.v1',JSON.stringify({
      trail:6,best:[0,0,0,0,0,0,777],sound:false,quality:'Low',plays:5
    }));
    let t=0,id=0;
    const frames=new Map();
    performance.now=()=>t;
    // Let the browser paint the loading screen before starting the
    // deterministic clock for simulation and replay frames.
    const paint=window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame=callback=>{
      if(document.getElementById('app')?.dataset.state==='loading')return paint(callback);
      frames.set(++id,callback);return id;
    };
    window.cancelAnimationFrame=id=>frames.delete(id);
    window.tick=ms=>{
      const end=t+ms;
      while(t<end){
        t=Math.min(end,t+100);
        const step=[...frames.values()];
        frames.clear();
        for(const fn of step)fn(t);
      }
    };
  });
  const advance=ms=>page.evaluate(ms=>window.tick(ms),ms);
  const click=id=>page.locator('#'+id).evaluate(el=>el.click());
  const ready=()=>page.waitForFunction(()=>document.getElementById('app').dataset.state==='playing',
    null,{polling:50});
  return {advance,click,ready};
}

async function carveLine() {
  const page=await browser.newPage({viewport:{width:1152,height:648}});
  const {key,down,up,text}=details(page);
  const {advance,ready}=await clockControls(page);
  await page.goto(url+'#bluebird-peak');
  assert.equal(await text('trailName'),'Bluebird Peak');
  await key('Enter');
  await ready();
  let at=0;
  const to=async t=>{await advance(t-at);at=t};
  // Carve a shallow S into the first jump and steer just long enough
  // in midair to land on the line of the rail on the right.
  await to(200);await down('ArrowRight');
  await to(733);await up('ArrowRight');await down('ArrowLeft');
  await to(1733);await up('ArrowLeft');await down('ArrowRight');
  await to(2433);await up('ArrowRight');
  await to(3360);
  assert.equal(await text('spaceLabel'),'Pop');
  assert.ok(await page.locator('#spaceLabel').evaluate(el=>el.parentElement.classList.contains('ready')));
  await key('Space');
  await to(3560);
  assert.equal(await text('pickup'),'Perfect pop!');
  assert.equal(await text('spaceLabel'),'Air boost');
  await down('b');await down('z');
  await to(3967);await down('ArrowRight');
  await to(4200);await up('ArrowRight');
  await to(5520);
  assert.equal(await text('landAction'),'Release tricks!');
  await up('b');await up('z');
  await to(6060);
  assert.match(await text('trickInfo'),/Perfect \+25%/);
  await to(7000);
  assert.equal(await text('trickName'),'Boardslide');
  await key('Space');
  await to(7130);await key('v');await key('z');
  await to(7950);
  assert.match(await text('trickName'),/Misty/);
  await to(8900);
  assert.ok(!await page.locator('#rushLabel').evaluate(el=>el.hidden));
  assert.equal(await text('combo'),'×6','the third link is doubled by Rush');
  await page.close();
  console.log('✓ Keyboard S-turn, timed pop, diagonal Sport landing, boardslide and Misty');
}

async function edgeSave() {
  for(const touch of [false,true]){
    const viewport=touch?{width:390,height:820}:{width:1152,height:648};
    const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch});
    const {key,down,up,text}=details(page);
    const {advance,ready}=await clockControls(page);
    await page.goto(url+'#bluebird-peak');
    await key('h');
    assert.match(await text('panelBody'),/Save a skid/);
    await key('Escape');
    await key('Enter');
    await ready();
    let at=0;
    const to=async t=>{await advance(t-at);at=t};
    async function cork(reverse){
      await to(3030);await key('Space');
      await to(3150);await down('z');await down('x');await down('b');
      if(reverse){await to(4320);await down('ArrowLeft')}
      await to(5280);await up('z');await up('x');await up('b');
      await to(5340);
      if(reverse)await up('ArrowLeft');
      await down('ArrowRight');
      await to(5490);
      assert.equal(await text('landAction'),'Ease off arrows');
      await to(5600);await up('ArrowRight');
      await to(5800);
    }
    await cork(false);
    assert.equal(await text('landAction'),'Tap ← to save');
    assert.equal(await page.getAttribute('#hud','data-counter'),'left');
    assert.match(await text('trickInfo'),/° skid/);
    assert.equal(await text('bankLabel'),'Bank on save');
    if(touch){
      await page.setViewportSize({width:932,height:430});
      const meter=await page.locator('#landing').boundingBox();
      const spin=await page.locator('[data-hold=spin]').boundingBox();
      assert.ok(meter.x>932/2 && meter.y+meter.height<spin.y);
      await page.setViewportSize(viewport);
      const pad=await page.locator('[data-hold=left]').boundingBox();
      await page.touchscreen.tap(pad.x+pad.width/2,pad.y+pad.height/2);
    }else{
      const meter=await page.locator('#landing').boundingBox();
      assert.ok(meter.x>viewport.width/2 && meter.x+meter.width<viewport.width);
      await key('ArrowLeft');
    }
    await to(5930);
    assert.equal(await text('landAction'),'Straightening');
    await to(6260);
    assert.match(await text('trickInfo'),/Saved!.*° skid/);
    assert.match(await text('trickName'),/Triple Cork/);
    assert.equal(await page.getAttribute('#hud','data-counter'),null);
    if(!touch){
      await key('y');await key('End');
      assert.match(await text('filmStats'),/Saved \d+°/);
      assert.equal(await text('filmMove'),'Saved!');
      await key('Escape');await ready();
    }
    await key('Space');
    await to(6400);await key('z');await key('v');
    await to(7760);
    assert.match(await text('trickName'),/Misty/);
    assert.equal(await text('combo'),'×2');
    if(!touch){
      await key('r');await ready();at=0;
      await cork(true);
      assert.equal(await text('trickName'),'Caught an edge!');
      assert.match(await text('trickInfo'),/Board off!/);
      assert.match(await text('landAction'),/m tumble/);
      await key('y');await advance(100);await key('End');
      assert.match(await text('filmStats'),/Caught an edge/);
      assert.match(await text('filmParts'),/s to stop/);
      await key('Escape');await ready();
      await key('q');await advance(500);await ready();
      assert.ok(await page.locator('#trick').isHidden());
      assert.ok(await page.locator('#landing').isHidden());
    }
    await page.close();
  }
  console.log('✓ Keyboard and touch countersteering, saved Cork into Misty, edge catch, replay and rewind');
}

async function landscapePhone() {
  const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
  const {text}=details(page);
  const {advance,ready}=await clockControls(page);
  const input=await page.context().newCDPSession(page);
  let at=0;
  const to=async ms=>{await advance(ms-at);at=ms};
  const control=action=>page.locator('[data-hold="'+action+'"]');
  // Use real captured touch pointers so moving over another button
  // exercises hit testing, cancellation and release on the original pad.
  const fingers=new Map();
  async function touch(type,action,id=1,x=.5,y=.5){
    if(type==='touchCancel')fingers.clear();
    if(action){
      const box=await control(action).boundingBox();
      fingers.set(id,{id,x:box.x+box.width*x,y:box.y+box.height*y});
    }
    const touchPoints=type==='touchEnd'?[fingers.get(id)]:[...fingers.values()];
    await input.send('Input.dispatchTouchEvent',{type,touchPoints});
    if(type==='touchEnd')fingers.delete(id);
  }
  const held=()=>page.locator('[data-hold].down').evaluateAll(list=>list.map(el=>el.dataset.hold));
  const tap=async selector=>{
    const {x,y,width,height}=await page.locator(selector).boundingBox();
    await page.touchscreen.tap(x+width/2,y+height/2);
  };
  return {page,input,text,to,control,touch,held,tap,ready};
}

async function sidewaysPhone() {
  const {page,text,to,control,touch,held,tap,ready}=await landscapePhone();
  await page.goto(url+'#bluebird-peak');
  await tap('#play');
  await ready();
  await to(3030);await touch('touchStart','jump');await touch('touchEnd');
  await to(3150);await touch('touchStart','spin');
  await to(3500);await touch('touchMove','flip');
  assert.deepEqual(await held(),['flip']);
  await to(3875);await touch('touchMove','wild');
  await to(4140);await touch('touchMove','jump');
  assert.equal(await control('jump').textContent(),'Boost','sliding past Jump does not spend the boost');
  await to(4530);await touch('touchMove','spin');
  await to(5200);await touch('touchEnd');
  assert.deepEqual(await held(),[]);
  await to(5340);await touch('touchStart','right');
  await to(5790);
  assert.equal(await text('landAction'),'Tap ← to save');
  await touch('touchMove','left');
  assert.deepEqual(await held(),['left']);
  await to(5860);await touch('touchEnd');
  assert.deepEqual(await held(),[]);
  await to(6240);
  assert.match(await text('trickInfo'),/Saved!/);
  assert.match(await text('trickName'),/Cork.*Orbit/);
  await touch('touchStart','left');await touch('touchStart','spin',2);
  await touch('touchMove','right');
  assert.deepEqual(await held(),['right','spin']);
  await touch('touchEnd',null,2);
  assert.deepEqual(await held(),['right']);
  await touch('touchCancel');
  assert.deepEqual(await held(),[]);
  await page.close();
  console.log('✓ Landscape touch-only cork, trick slides, skid recovery, release and cancellation');
}

async function defaultTiltPhone() {
  const {page,input,tap,ready,control,to}=await landscapePhone();
  // Simulate browsers that stream readings without a permission gesture.
  await page.addInitScript(()=>{
    delete DeviceOrientationEvent.requestPermission;
    delete DeviceMotionEvent.requestPermission;
  });
  await input.send('Emulation.setDeviceMetricsOverride',{mobile:true,width:864,height:351,deviceScaleFactor:1,
    screenOrientation:{type:'landscapePrimary',angle:90}});
  const lean=beta=>input.send('DeviceOrientation.setDeviceOrientationOverride',{alpha:0,beta,gamma:-43});
  await page.goto(url+'#bluebird-peak');
  // Don't calibrate the whole run to the angle of the phone on the menu.
  await lean(16);await page.waitForSelector('#tilt.enabled');
  await lean(0);await tap('#play');await ready();await to(150);
  assert.ok(await page.isVisible('#trim') && await control('left').isHidden());
  assert.equal(await page.isVisible('#panel'),false);
  await lean(16);
  await page.waitForFunction(()=>{
    window.tick(50);
    return Number(document.querySelector('#trim').style.getPropertyValue('--lean'))>.2;
  },null,{polling:20});
  await tap('#tilt');await tap('#tiltOff');await ready();
  await page.reload();await lean(0);await tap('#play');await ready();await to(250);
  assert.ok(await control('left').isVisible() && await page.isHidden('#trim'),'Remember Use arrows');
  await tap('#tilt');await page.waitForSelector('#tiltLive');await tap('#rideTilt');await ready();
  await page.reload();await lean(1);await page.waitForSelector('#tilt.enabled');
  await tap('#quickCity');await ready();
  assert.ok(await control('grind').isVisible() && await control('left').isHidden(),'Re-enable across visits');
  await page.close();

  const gated=await landscapePhone();
  await gated.page.addInitScript(()=>{
    window.requests=[];
    DeviceOrientationEvent.requestPermission=()=>{
      window.requests.push(navigator.userActivation.isActive);
      return new Promise(resolve=>window.answerMotion=resolve);
    };
  });
  const requests=()=>gated.page.evaluate(()=>window.requests);
  await gated.page.goto(url+'#bluebird-peak');
  assert.equal(await gated.text('tilt'),'Auto tilt');
  await gated.tap('#chill');assert.deepEqual(await requests(),[]);
  await gated.tap('#quickEndless');
  assert.deepEqual(await requests(),[true]);
  assert.equal(await gated.page.getAttribute('#app','data-state'),'loading');
  await gated.page.evaluate(()=>window.answerMotion('granted'));
  await gated.ready();
  assert.ok(await gated.control('right').isVisible(),'Permission alone does not prove motion support');
  await gated.touch('touchStart','right');await gated.touch('touchStart','spin',2);
  await gated.page.evaluate(()=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{beta:0,gamma:0})));
  assert.deepEqual(await gated.held(),['right','spin']);
  await gated.touch('touchEnd');
  assert.ok(await gated.control('right').isVisible(),'Keep the layout stable while a thumb is down');
  await gated.touch('touchEnd',null,2);
  await gated.page.waitForSelector('#trim');
  assert.ok(await gated.control('right').isHidden());assert.deepEqual(await gated.held(),[]);
  await gated.tap('#pause');await gated.tap('#resume');await gated.ready();
  assert.deepEqual(await requests(),[true]);
  await gated.page.close();
  console.log('✓ Automatic tilt, real steering, saved arrow choice and first-tap permission on an endless run');
}

async function rideTiltButton() {
  const {page,input,text,tap,to,ready,control,touch,held}=await landscapePhone();
  await input.send('Emulation.setDeviceMetricsOverride',{mobile:true,width:864,height:351,deviceScaleFactor:1,
    screenOrientation:{type:'landscapeSecondary',angle:270}});
  await page.addInitScript(()=>{
    DeviceOrientationEvent.requestPermission=async()=>{
      window.requestedByTap=navigator.userActivation.isActive;
      return 'granted';
    };
  });
  await page.goto(url+'#bluebird-peak');
  await input.send('DeviceOrientation.setDeviceOrientationOverride',{alpha:0,beta:0,gamma:42});
  await tap('#tilt');await page.waitForSelector('#tiltLive');await tap('#tiltOff');
  await page.reload();
  await tap('#play');await ready();
  assert.equal(await page.evaluate(()=>window.requestedByTap),undefined,'Arrow preference skips the prompt');
  const arrows=page.locator('#touch [data-hold=left]:visible,#touch [data-hold=right]:visible');
  assert.equal(await arrows.count(),2);
  const normal=await control('spin').boundingBox();
  await to(3030);await tap('[data-hold=jump]');
  await to(3170);await touch('touchStart','spin');await to(3500);
  const score=await text('score'),distance=await text('distanceText');
  await touch('touchEnd');
  await tap('#tilt');
  await page.waitForSelector('#tiltLive');
  assert.equal(await page.evaluate(()=>window.requestedByTap),true);
  assert.equal(await text('rideTilt'),'Resume');
  await to(8500);
  assert.equal(await page.getAttribute('#app','data-state'),'paused');
  assert.equal(await text('score'),score);
  assert.equal(await text('distanceText'),distance);
  await tap('#centerTilt');await tap('#rideTilt');await ready();
  assert.equal(await page.getAttribute('#tilt','aria-label'),'Tilt steering on');
  assert.equal(await text('score'),score);
  assert.deepEqual(await held(),[]);
  const larger=await control('spin').boundingBox();
  assert.ok(larger.width>1.3*normal.width && larger.height>1.2*normal.height);
  // Hit opposite corners outside the old center-sized targets with both thumbs.
  await touch('touchStart','spin',1,.13,.78);await touch('touchStart','flip',2,.87,.22);
  await to(8870);assert.deepEqual(await held(),['spin','flip']);
  await touch('touchEnd',null,2);await touch('touchEnd');
  // Changing the emulated viewport rotates the screen but Chromium
  // sends no new gravity sample. Model a working sensor during layout
  // checks, even on runners that need over three seconds to resize.
  await page.evaluate(()=>{
    window.levelSensor=setInterval(()=>window.dispatchEvent(
      new DeviceOrientationEvent('deviceorientation',{beta:0,gamma:innerWidth>innerHeight?42:0})
    ),100);
  });
  for(const [width,height] of [[864,351],[780,360],[667,375],[568,320],[320,568],[390,844]]) {
    await page.setViewportSize({width,height});
    assert.equal(await arrows.count(),0);
    for(const name of ['spin','grab','flip','front','wild','jump']){
      const b=await control(name).boundingBox();
      assert.ok(b && b.width>=64 && b.height>=50 && b.x>=0 && b.x+b.width<=width && b.y>=0 && b.y+b.height<=height,
        'Thumb-sized '+name+' at '+width+'×'+height);
      assert.ok(['spin','grab'].includes(name)?b.x+b.width<width/2:b.x>width/2,'Thumb side for '+name);
    }
    const box=await page.locator('#tilt').boundingBox();
    assert.ok(box && box.x>=0 && box.x+box.width<=width && box.y+box.height<=height);
    for(const id of ['distance','score','sound','rewind','pause']){
      const b=await page.locator('#'+id).boundingBox();
      assert.ok(!b || box.x+box.width<=b.x || box.x>=b.x+b.width || box.y+box.height<=b.y || box.y>=b.y+b.height,
        'Tilt must clear '+id+' at '+width+'×'+height);
    }
  }
  await page.evaluate(()=>clearInterval(window.levelSensor));
  await tap('#tilt');await page.waitForSelector('#tiltLive');
  await tap('#tiltOff');await ready();
  assert.ok(await page.isHidden('#trim'));
  assert.equal(await arrows.count(),2);
  await touch('touchStart','right');assert.deepEqual(await held(),['right']);await touch('touchEnd');
  assert.equal(await page.getAttribute('#tilt','aria-label'),'Tilt steering');
  await tap('#tilt');await page.waitForSelector('#tiltLive');
  await tap('#close');await ready();
  await page.close();
  console.log('✓ Midair Tilt setup, resume, separate trick buttons, toolbar fit and return to arrows');
}

async function tiltPhone() {
  const {page,input,text,to,control,touch,held,tap,ready}=await landscapePhone();
  // Drive the browser's actual orientation events, including a sideways
  // screen and two independently captured thumbs. No keyboard shortcuts.
  const lean=async beta=>{
    await input.send('DeviceOrientation.setDeviceOrientationOverride',{alpha:0,beta,gamma:-42});
    await page.waitForFunction(b=>Math.abs(window.measuredBeta-b)<.01,beta,{polling:20});
  };
  await input.send('Emulation.setDeviceMetricsOverride',{mobile:true,width:844,height:390,deviceScaleFactor:1,
    screenOrientation:{type:'landscapePrimary',angle:90}});
  await page.goto(url+'#bluebird-peak');
  await input.send('DeviceOrientation.setDeviceOrientationOverride',{alpha:0,beta:0,gamma:-42});
  await tap('#tilt');
  const meter=async()=>Number(await page.getAttribute('#tiltDial','aria-valuenow'));
  await page.waitForSelector('#tiltLive',{state:'visible'});
  await page.evaluate(()=>{
    window.addEventListener('deviceorientation',e=>{window.measuredBeta=e.beta??NaN});
  });
  await lean(-12);
  const normal=await meter();
  assert.ok(normal<0 && normal>-100);
  await tap('[data-range=quick]');assert.ok(await meter()<normal);
  await tap('[data-range=normal]');
  await lean(11);assert.ok(await meter()>0);
  await lean(0);await tap('#centerTilt');assert.equal(await meter(),0);
  await tap('#rideTilt');await ready();
  // The menu and the run have separate sensor listeners. Chrome only
  // sends a reading when its override changes. Give the new listener a
  // level reading before rendering the first five seconds of the run.
  await lean(1);await lean(0);
  const spin=await control('spin').boundingBox(),flip=await control('flip').boundingBox();
  assert.ok(spin.x+spin.width<320 && flip.x>524,'trick buttons on opposite sides');
  await to(3030);await tap('[data-hold=jump]');
  await to(3150);await touch('touchStart','spin');await touch('touchStart','flip',2);
  await to(3510);assert.deepEqual(await held(),['spin','flip']);
  assert.match(await text('trickName'),/Cork/);
  await to(4110);await touch('touchMove','wild',2);
  await to(5250);await touch('touchEnd',null,2);await touch('touchEnd');
  await to(5340);await lean(24);await to(5500);
  assert.equal(await text('landAction'),'Level your phone');
  await to(5790);assert.equal(await text('landAction'),'Tilt ← to save');
  await lean(-15);await to(5880);await lean(0);
  assert.equal(await text('landAction'),'Straightening');
  await to(6250);
  assert.match(await text('trickInfo'),/Saved!/);assert.match(await text('trickName'),/Cork.*Orbit/);
  await tap('[data-hold=jump]');await to(6350);
  await touch('touchStart','spin');await touch('touchStart','front',2);
  await to(6800);await touch('touchEnd',null,2);await touch('touchEnd');await to(7780);
  assert.equal(await text('combo'),'×2');assert.match(await text('trickName'),/Misty/);
  await lean(-14);await to(7960);
  const level=()=>page.locator('#trim').evaluate(el=>Number(el.style.getPropertyValue('--lean')));
  assert.ok(await level()<0);
  await tap('#trim');await to(8040);assert.equal(await level(),0);
  await tap('#pause');await tap('#quit');await tap('#chill');await tap('#quickCity');await ready();
  await to(8050);
  assert.equal(await page.textContent('#pumpCue > kbd'),'Tilt');
  const grind=await control('grind').boundingBox();
  assert.ok(grind.x===spin.x && grind.y+grind.height<spin.y,'Grind above Spin');
  await tap('[data-hold=grind]');await to(13700);
  assert.equal(await control('grind').textContent(),'Hop');
  assert.deepEqual(await control('spin').boundingBox(),spin,'Tricks stay put on rails');
  await tap('#pause');await tap('#pauseSettings');await tap('#tiltOption');
  await tap('#tiltOff');await tap('#resume');await ready();
  assert.ok(await page.isHidden('#trim'));
  assert.ok((await control('spin').boundingBox()).x>422);
  await page.close();

  const denied=await landscapePhone();
  await denied.page.addInitScript(()=>{
    window.requests=0;
    DeviceOrientationEvent.requestPermission=async()=>{window.requests++;return 'denied'};
  });
  await denied.page.goto(url+'#bluebird-peak');
  assert.equal(await denied.page.evaluate(()=>window.requests),0);
  await denied.tap('#play');await denied.ready();
  assert.ok(await denied.control('left').isVisible() && await denied.page.isHidden('#trim'));
  await denied.tap('#pause');await denied.tap('#quit');await denied.tap('#play');await denied.ready();
  assert.equal(await denied.page.evaluate(()=>window.requests),1,'No permission loop on retry');
  await denied.tap('#tilt');
  assert.match(await denied.text('tiltHelp'),/Motion access is off/);
  assert.equal(await denied.page.evaluate(()=>window.requests),2);
  await denied.tap('#tiltOff');await denied.ready();
  assert.ok(await denied.page.isHidden('#trim'));
  await denied.touch('touchStart','left');assert.deepEqual(await denied.held(),['left']);
  await denied.page.close();
  console.log('✓ Tilt calibration, two-thumb cork and counter-tilt, mid-run switch and denied motion access');
}

async function regionalJumps() {
  const page=await browser.newPage({viewport:{width:1024,height:576}});
  const {key,text}=details(page);
  const {advance,click,ready}=await clockControls(page);
  const surfaces=[];
  page.on('request',req=>{
    const key=req.url().match(/media\/(magma|glaze)\.webp/);
    if(key)surfaces.push(key[1]);
  });
  await page.goto(url+'#mega-endless/caldera');
  await key('1');
  assert.equal(await text('length'),'Caldera');
  assert.equal(await text('trailName'),'Endless Mega Park');
  await key('Enter');await ready();
  assert.equal(await text('region'),'Caldera');
  await advance(2500);
  assert.match(await text('tip'),/Boost at the third ring/);
  assert.deepEqual(surfaces,['magma']);
  await advance(7200);
  assert.match(await text('tip'),/Boost now/);
  assert.ok(await page.locator('#keyline .vent').isVisible());
  await key('Space');await advance(140);
  assert.equal(await text('spaceLabel'),'Used');
  assert.match(await text('trickName'),/Eruption/);
  await advance(5100);
  assert.match(await text('trickInfo'),/Eruption/);
  await key('y');await advance(180);
  assert.match(await text('filmName'),/Lava River/);
  await key('Home');await key('End');await key('Escape');await ready();
  await key('Escape');await click('quit');
  assert.match(await text('panelBody'),/1 signature/);
  await click('homeResults');await key('r');
  assert.equal(await text('panelTitle'),'Choose a region');
  assert.equal(await page.locator('.drop').count(),6);
  assert.equal(await page.locator('#region5 b').count(),1);
  await key('ArrowLeft');await key('Enter');await ready();
  assert.equal(await text('region'),'Frozen Falls');
  await advance(5900);
  assert.deepEqual(surfaces,['magma','glaze']);
  assert.equal(await text('trickName'),'Waterfall grind');
  assert.equal(await text('cueText'),'Pop on gold');
  await advance(3820);
  assert.equal(await text('cueText'),'Pop now!');
  await key('Space');await advance(120);
  assert.equal(await text('cueText'),'Gold exit!');
  await advance(900);
  assert.match(await text('trickName'),/Ice slingshot/);
  await advance(5350);
  assert.match(await text('trickInfo'),/Ice slingshot/);
  await key('Escape');await click('quit');
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')).masteredJumps),48);
  await page.close();
  console.log('✓ Regional deep links, eruption timing, waterfall pop, replays and saved signature badges');
}

async function regionalPhone() {
  const {page,text,to,touch,control,tap,ready}=await landscapePhone();
  await page.goto(url+'#mega-endless/regions');
  assert.equal(await text('panelTitle'),'Choose a region');
  await page.goto(url+'#mega-endless/frozen-falls');
  await page.waitForFunction(()=>document.getElementById('length').textContent==='Frozen Falls',null,{polling:20});
  assert.equal(await text('length'),'Frozen Falls');
  await tap('#chill');await tap('#chooseRegion');
  for(const [w,h] of [[568,320],[375,667],[864,351]]){
    await page.setViewportSize({width:w,height:h});
    const visible=await page.locator('.drop').evaluateAll(list=>list.filter(b=>{
      const box=b.getBoundingClientRect();
      return box.left>=0 && box.right<=innerWidth && box.top>=0 && box.bottom<=innerHeight;
    }).length);
    assert.equal(visible,6);
  }
  await tap('#region2');await ready();
  assert.equal(await text('region'),'Moonlit Forest');
  await to(5740);
  assert.equal(await control('jump').textContent(),'Hop');
  assert.equal(await text('cueText'),'High branch');
  await tap('[data-hold=jump]');await to(6100);
  assert.equal(await text('trickName'),'High branch');
  assert.equal(await control('jump').textContent(),'Pop');
  await touch('touchStart','spin');await to(9060);
  await touch('touchStart','jump',2);await touch('touchEnd',null,2);
  await to(9210);
  assert.equal(await text('cueText'),'Gold exit!');
  await to(10100);await touch('touchEnd');await to(14700);
  assert.match(await text('trickInfo'),/Branch hop/);
  await page.close();
  console.log('✓ Region picker on three phone sizes, high cedar hop and a two-thumb exit');
}

async function endlessPhone() {
  const {page,input,text,to,control,touch,tap,ready}=await landscapePhone();
  await page.addInitScript(()=>{
    delete DeviceOrientationEvent.requestPermission;
    delete DeviceMotionEvent.requestPermission;
    addEventListener('deviceorientation',e=>window.measuredBeta=e.beta??NaN);
  });
  await input.send('Emulation.setDeviceMetricsOverride',{mobile:true,width:864,height:351,deviceScaleFactor:1,
    screenOrientation:{type:'landscapePrimary',angle:90}});
  const lean=async beta=>{
    await input.send('DeviceOrientation.setDeviceOrientationOverride',{alpha:0,beta,gamma:-43});
    await page.waitForFunction(b=>Math.abs(window.measuredBeta-b)<.01,beta,{polling:20});
  };
  await page.goto(url+'#mega-endless');
  await lean(0);await page.waitForSelector('#tilt.enabled');
  await tap('#chill');await tap('#play');await ready();
  await to(300);
  assert.ok(await control('left').isHidden());
  await lean(-23);await to(2800);
  assert.equal(await text('cueText'),'Hop to gondola');
  assert.equal(await control('jump').textContent(),'Hop');
  assert.equal(await text('prize'),'+5k');
  await lean(0);await tap('[data-hold=jump]');
  await touch('touchStart','spin');await to(4650);
  assert.equal(await text('trickName'),'Gondola hop');
  assert.equal(await page.locator('#dareGoal .done').count(),1);
  await to(6800);
  assert.equal(await text('cueText'),'Pop now!');
  await touch('touchStart','jump',2);await touch('touchEnd',null,2);
  await to(10950);
  assert.match(await text('trickInfo'),/Gold exit/);
  assert.equal(await text('prize'),'5k → 10k');
  assert.equal(await text('darePlace'),'Canyon');
  await touch('touchEnd');await to(12300);
  await touch('touchStart','flip');await to(15100);
  assert.equal(await page.locator('#dareGoal .done').count(),2);
  await to(17000);await touch('touchEnd');
  assert.equal(await text('prize'),'10k → 20k');
  assert.equal(await text('dareGoal'),'Link 2 rails');
  const stake=await text('stake'),combo=await text('linkMoves');
  await tap('#bank');await to(17300);
  assert.equal(await text('prize'),'+5k');
  assert.equal(await text('bankNote'),'Banked '+stake);
  assert.equal(await text('linkMoves'),combo);
  await tap('#pause');
  assert.match(await text('panelBody'),/1\/4 secret routes/);
  await page.locator('#quit').evaluate(el=>el.click());
  assert.match(await text('panelBody'),/Skywire/);
  assert.match(await text('panelBody'),/1 high line/);
  assert.match(await text('panelBody'),/Secured \+10,000/);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')).secretRoutes),1);
  await page.close();
  console.log('✓ Tilt into Skywire, two-thumb gold exit, doubled canyon prize, cash-out and saved discovery');
}

async function endlessMega() {
  const page=await browser.newPage({viewport:{width:1024,height:576}});
  const {key,down,text}=details(page);
  const {advance,click,ready}=await clockControls(page);
  const landscapes=[];
  page.on('request',req=>{
    const sky=req.url().match(/media\/(whiteout|moonwood|afterglow|icefalls|caldera)\.webp/);
    if(sky)landscapes.push(sky[1]);
  });
  const count=async()=>parseInt(await text('linkMoves'),10);
  await page.goto(url+'#mega-endless');
  await key('1'); // Exercise original hold-through-landing assists on Chill.
  assert.equal(await text('trailName'),'Endless Mega Park');
  assert.equal(await text('best'),'0');
  await key('h');
  assert.match(await text('panelBody'),/Chain the rails/);
  await key('Escape');
  await key('Enter');
  await ready();
  await down('b');
  await down('z');
  await advance(300);
  assert.equal(await text('region'),'Alpine Dawn');
  assert.equal(await text('dareGoal'),'Spin');
  assert.deepEqual(landscapes,[],'future skies do not delay the first drop');
  await advance(18100);
  assert.deepEqual(landscapes,['whiteout'],'load just one lap ahead');
  assert.match(await text('distanceText'),/^Lap 1/);
  assert.equal(await text('factor'),'×2');
  const landed=await count();
  assert.ok(landed>20);
  await advance(8300);
  assert.equal(await text('heightLabel'),'Grind');
  assert.match(await text('trickInfo'),/Rail 1\/5/);
  await key('g');
  await advance(2600);
  assert.match(await text('trickInfo'),/Rail 2\/5/);
  await advance(20700);
  assert.match(await text('distanceText'),/^Lap 2/);
  assert.equal(await text('region'),'Whiteout');
  assert.equal(await text('factor'),'×5');
  assert.ok(await count()>landed+40);
  assert.ok(await page.locator('#cityMap').isHidden());
  const combo=await text('linkMoves');
  const stake=await text('stake');
  await key('q');
  await advance(500);
  assert.match(await text('distanceText'),/^Lap 1/);
  assert.equal(await text('region'),'Alpine Dawn');
  assert.equal(await text('factor'),'×4');
  assert.ok(await page.locator('#cityMap').isVisible());
  await advance(5000);
  assert.equal(await text('region'),'Whiteout');
  assert.equal(await text('stake'),stake);
  assert.equal(landscapes.filter(sky=>sky==='whiteout').length,1,'rewind reuses the sky');
  assert.equal(await text('linkMoves'),combo);
  await key('e');
  await advance(100);
  assert.equal(await text('linkMoves'),combo);
  assert.match(await text('bankNote'),/^Banked/);
  await key('y');
  await advance(100);
  await key('End');
  await key('Home');
  await key('Escape');
  await ready();
  await key('Escape');
  assert.match(await text('quit'),/save score/);
  await click('quit');
  assert.equal(await text('panelTitle'),'Endless ride');
  assert.match(await text('panelBody'),/2 crossing rails/);
  const save=await page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')));
  assert.equal(save.best[6],777);
  assert.equal(save.megaCombo,parseInt(combo,10));
  assert.ok(save.megaBest>100000);
  await click('homeResults');
  assert.equal(await text('best'),save.megaBest.toLocaleString('en-US'));
  assert.equal(await text('level'),'Best combo');
  assert.equal(await text('length'),save.megaCombo.toLocaleString('en-US'));
  await click('trailInfo');
  await click('course6');
  await click('goEndless');
  await ready();
  await advance(200);
  await key('r');
  await ready();
  await advance(100);
  assert.match(await text('distanceText'),/^Lap 1/);
  await key('Escape');
  await click('quit');
  await click('otherTrail');
  await ready();
  assert.equal(await text('distanceText'),'2,290 m');
  assert.ok(await page.isHidden('#dare') && await page.isHidden('#region'));
  await key('Escape');
  await click('quit');
  assert.equal(await text('best'),'777');
  await click('quickEndless');
  await ready();
  assert.match(await text('distanceText'),/^Lap 1/);
  await page.close();
  console.log('✓ Endless Mega Park, automatic catches, rail hops, uninterrupted laps, rewind, replay and separate records');
}

async function landings() {
  const page=await browser.newPage({viewport:{width:1024,height:576}});
  const {key,down,up,text}=details(page);
  const {advance,click,ready}=await clockControls(page);
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('powder.rush.v1')));
  await page.goto(url+'#mega-endless');
  assert.equal(await page.getAttribute('#sport','aria-pressed'),'true');
  await key('Enter');
  await ready();
  await down('b');
  await down('z');
  await advance(8870);
  assert.equal(await text('landAction'),'Release tricks!');
  await advance(1600);
  assert.equal(await text('trickName'),'Wipeout!');
  assert.match(await text('trickInfo'),/Release/);
  assert.match(await text('trickInfo'),/Board off!/);
  const distance=parseInt(await text('landAction'));
  assert.ok(distance>10);
  assert.match(await text('landTime'),/impacts/);
  await up('b');
  await up('z');
  await key('y');
  await advance(300);
  assert.equal(await text('filmName'),'Wipeout');
  assert.match(await text('filmParts'),/m tumble.*impacts.*s to stop/);
  assert.ok(parseInt(await text('filmParts'))>distance,'instant replay includes the rest of the fall');
  await page.locator('#timeline').evaluate(el=>{
    el.value=300;
    el.dispatchEvent(new Event('input'));
  });
  assert.equal(await text('filmMove'),'Board off!');
  await key('End');
  assert.equal(await text('filmMove'),'Wipeout!');
  await key('c');
  assert.equal(await text('angleName'),'Side');
  await key('Escape');
  assert.equal(parseInt(await text('landAction')),distance,'the real ride stays on the same physics tick');
  await key('q');
  await advance(500);
  await ready();
  await down('b');
  await down('z');
  await advance(3650);
  assert.equal(await text('landAction'),'Release tricks!');
  await up('b');
  await up('z');
  await advance(550);
  assert.match(await text('trickInfo'),/Perfect \+25%/);
  await key('Escape');
  await click('quit');
  assert.match(await text('panelBody'),/1 perfect landing.*0 wipeouts/);
  assert.equal(await page.locator('#seeFall').count(),0);
  const results=await saved();
  assert.ok(results.records.sport.megaCombo>10);
  assert.ok(results.records.sport.megaBest>9000);
  assert.equal(results.records.pro.megaBest,0);
  assert.equal(results.megaBest,0);
  assert.equal(results.best[6],777);
  await click('homeResults');
  await key('3');
  assert.equal(await text('best'),'0');
  assert.equal(await text('modeLabel'),'Pro');
  await key('Enter');
  await ready();
  await advance(8900);
  await key('v');
  await advance(130);
  assert.equal(await text('landAction'),'Space · Boost!');
  await key('Space');
  await advance(1720);
  assert.equal(await text('landAction'),'Tap ↓ now!');
  await key('s');
  await advance(400);
  assert.match(await text('trickInfo'),/Perfect/);
  await key('Escape');
  await click('quit');
  const pro=await saved();
  assert.ok(pro.records.pro.megaBest>3000 && pro.records.pro.megaCombo>0);
  assert.deepEqual(pro.records.sport,results.records.sport);
  await click('retry');
  await ready();
  await advance(100);
  await key('Escape');
  await click('pauseLevel');
  assert.match(await text('panelBody'),/restarts this ride/);
  await click('pick-sport');
  await ready();
  await advance(100);
  assert.equal(await text('modeLabel'),'Sport');
  assert.match(await text('distanceText'),/^Lap 1/);
  await down('b');
  await down('z');
  await advance(9900);
  await up('b');
  await up('z');
  for(let i=0;i<65 && await text('landTime')!=='Stopped';i++)await advance(100);
  assert.equal(await text('landTime'),'Stopped');
  assert.equal(await text('speed'),'0');
  const resting=await text('landAction');
  await advance(150);
  assert.equal(await text('landAction'),resting);
  assert.equal(await text('speed'),'0');
  await key('Escape');
  await click('quit');
  assert.match(await text('seeFall'),/Replay \d+ m tumble/);
  await click('seeFall');
  assert.equal(await text('filmName'),'Wipeout');
  await key('End');
  assert.equal(await text('filmMove'),'Wipeout!');
  await key('Escape');
  await click('homeResults');
  assert.equal(await text('best'),results.records.sport.megaBest.toLocaleString('en-US'));
  await click('settings');
  await click('changeDifficulty');
  await click('pick-pro');
  assert.equal((await saved()).difficulty,'pro');
  assert.equal(await text('best'),pro.records.pro.megaBest.toLocaleString('en-US'));
  await page.close();

  const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const touch=details(phone),clock=await clockControls(phone);
  await phone.goto(url+'#mega-endless');
  await clock.click('pro');
  await clock.click('play');
  await clock.ready();
  await clock.advance(9320);
  assert.equal(await touch.text('landAction'),'Tap Land now!');
  for(const viewport of [{width:667,height:375},{width:390,height:844}]){
    await phone.setViewportSize(viewport);
    assert.ok(await phone.evaluate(()=>{
      const pads=[...document.querySelectorAll('[data-hold],#speedBlock')];
      return ['stomp','landing'].every(id=>{
        const box=document.getElementById(id).getBoundingClientRect();
        return pads.every(pad=>{
          const p=pad.getBoundingClientRect();
          return box.right<=p.left || p.right<=box.left || box.bottom<=p.top || p.bottom<=box.top;
        });
      });
    }),'touch controls leave room for the landing cue');
  }
  const target=await phone.locator('#stomp').boundingBox();
  assert.ok(target && target.width>=44 && target.height>=44);
  await phone.touchscreen.tap(target.x+target.width/2,target.y+target.height/2);
  await clock.advance(50);
  assert.equal(await touch.text('landAction'),'Perfect!');
  await clock.advance(200);
  assert.match(await touch.text('trickInfo'),/Perfect/);
  await phone.close();
  console.log('✓ Difficulty selection, Sport fall, replay, rewind, Pro boost rescue, touch landing and separate records');
}
