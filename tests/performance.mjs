// Fixed resolution and inputs make successive builds comparable on one
// machine. Measure the 3D scene without the DOM, frame limiter or audio.
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { site } from '../tools/serve.mjs';

const executablePath=process.env.CHROME_PATH || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const bundle=await build({
  stdin:{resolveDir:process.cwd(),contents:`
    import { Mountain } from './src/world.js';
    import { makeCourse, trails } from './src/course.js';
    import { Ride, FIXED } from './src/ride.js';
    window.game = { Mountain, makeCourse, trails, Ride, FIXED };
  `},
  write:false,bundle:true,format:'iife',minify:true
});
const browser=await chromium.launch({executablePath});
try {
  site.listen(0,'127.0.0.1');
  await once(site,'listening');
  const page=await browser.newPage({viewport:{width:1024,height:576}});
  const url=`http://127.0.0.1:${site.address().port}/powder-rush/`;
  await page.route(url,route=>route.fulfill({contentType:'text/html',
    body:'<style>body{margin:0}canvas{width:100%;height:100%}</style><canvas></canvas>'}));
  await page.goto(url);
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  const setup=await page.evaluate(()=>{
    const canvas=document.querySelector('canvas');
    window.mountain=new game.Mountain(canvas,{quality:'High',lowMotion:false},file=>'media/'+file);
    return {renderer:mountain.software?'Software':'WebGL with synchronous readback',
      size:canvas.width+' × '+canvas.height,courseCount:game.trails.length};
  });
  console.log(setup.renderer,setup.size);
  const rows=[];
  for(let i=0;i<=setup.courseCount+1;i++) {
    rows.push(await page.evaluate(async i=>{
      const {makeCourse,Ride,trails,FIXED}=game;
      const hops=i===trails.length;
      const mixed=i===trails.length+1;
      const c=mixed?makeCourse(trails.findIndex(t=>t.megaPark),{lap:1}):
        makeCourse(hops?trails.findIndex(t=>t.id==='pipe-city'):i);
      const r=new Ride(c,(name,detail)=>mountain.event(r,name,detail));
      const gl=mountain.software?null:mountain.renderer.getContext();
      const pixel=new Uint8Array(4);
      const keys={grind:c.pipes>1,wild:true,spin:true};
      const times=[];
      let triangles=0;
      await mountain.prepare(c);
      // Include a full loop, canyon flight and corkscrew in the sample.
      // Run through the first three walls and the transition to lap two.
      const frames=mixed?915:hops||c.megaPark?360:139;
      for(let frame=-12;frame<frames;frame++){
        for(let sub=0;sub<8;sub++) {
          if(r.pipe) {
            keys.left=r.pipe.direction<0;
            keys.right=!keys.left;
            if((hops||mixed&&r.grind?.number===1) && r.grind?.next && r.grind.progress>.52)r.press('grind');
          }else if(mixed)keys.left=keys.right=false;
          r.step(FIXED,keys);
        }
        const then=performance.now();
        mountain.render(r,FIXED*8);
        // Wait for GPU work instead of just timing command submission.
        if(gl)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
        const elapsed=performance.now()-then;
        if(frame<0)continue;
        times.push(elapsed);
        triangles+=mountain.renderer.info.render.triangles;
      }
      times.sort((a,b)=>a-b);
      const percentile=p=>times[Math.floor(p*times.length)].toFixed(1);
      return {trail:(mixed?'Endless ':'')+c.name+(hops?' · hops':''),frames:times.length,
        'mean ms':(times.reduce((a,b)=>a+b,0)/times.length).toFixed(2),
        'median ms':percentile(.5),'p95 ms':percentile(.95),triangles:Math.round(triangles/times.length)};
    },i));
  }
  console.table(rows);
} finally {
  site.close();
  await browser.close();
}
