import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { makeCourse } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { Mountain } from '../src/world.js';
import { Geo } from '../src/geometry.js';
import { stuntTrack } from '../src/mega-park.js';
import { trackPoint, SECTION } from '../src/mega.js';
import { buildSection } from '../src/scenery.js';

function cameraRig(aspect){
  const camera=new THREE.PerspectiveCamera(60,aspect,.06,265);
  return Object.assign(Object.create(Mountain.prototype),{
    aspect,camera,sky:new THREE.Texture(),settings:{},cameraState:{},aim:new THREE.Vector3(),
    track(){},syncRail(){},placeShadow(){},rider:{update(){}},renderer:{render(){}}
  });
}

// Exercise the production cameras against the actual deck triangles,
// without requiring WebGL or a DOM on the simulation test runner.
test('the board stays in frame and the track never hides the rider during inversions',()=>{
  const c=makeCourse(6);
  const mat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  const tracks=new Map();
  for(const o of c.tracks) {
    const frame=new Geo(),snow=new Geo();
    stuntTrack(frame,snow,o);
    tracks.set(o,[frame.mesh(mat),snow.mesh(mat)]);
  }
  const ray=new THREE.Raycaster();
  for(const aspect of [16/9,390/844]){
    const m=cameraRig(aspect),{camera}=m;
    const r=new Ride(c);
    for(let i=0;!r.finished;i++){
      r.step(FIXED);
      if(i%12)continue;
      m.pose(r,12*FIXED);
      if(!r.rail?.stunt)continue;
      const o=r.rail;
      const {lo,t}=trackPoint(o,r.grind.distance);
      const up=new THREE.Vector3().fromArray(o.path[lo].up).lerp(new THREE.Vector3().fromArray(o.path[lo+1].up),t);
      const base=new THREE.Vector3(r.x,c.slope(r.s)+r.h,-r.s);
      for(const angle of [-1,0,1,2]){
        if(angle>=0)m.renderReplay(r,r.grind.progress*.74,angle,o.hand,null,o);
        const detail=`${o.name} at ${r.time.toFixed(1)} s, camera ${angle}`;
        camera.updateMatrixWorld();
        for(const h of [.1,1.45]){
          const pos=base.clone().addScaledVector(up,h).project(camera);
          assert.ok(Math.abs(pos.x)<.7 && Math.abs(pos.y)<.63,detail);
        }
        const body=base.clone().addScaledVector(up,.84);
        ray.set(camera.position,body.clone().sub(camera.position).normalize());
        ray.far=camera.position.distanceTo(body)-.08;
        assert.ok(ray.far>3,detail);
        assert.equal(ray.intersectObjects(tracks.get(o)).length,0,detail);
      }
    }
  }
});

test('the moving gondola, tunnel, roofs and snow slide leave a clear view on both lines',()=>{
  const mat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  const materials={static:mat,piste:mat,pines:mat,cliff:mat,shade:mat,details:mat};
  const ray=new THREE.Raycaster();
  for(let lap=1;lap<=4;lap++){
    const c=makeCourse(6,{lap}),o=c.routes[0];
    const scenery=buildSection(c,Math.floor(o.s/SECTION),materials);
    for(const high of [false,true]){
      const r=new Ride(c),m=cameraRig(high?390/844:844/390),{camera}=m;
      const positions=[.05,.29,.38,.47,.54,.61,.7,.78,.95];
      while(positions.length && r.s<o.s+o.len && r.time<30){
        const steer=o.s-r.s<39 && o.s>=r.s && !r.rail;
        if(high && r.rail===o && r.grind.progress>.13)r.press('jump');
        r.step(FIXED,{axis:steer?o.hand:0});
        if(!r.rail?.secret || r.grind.progress<positions[0])continue;
        positions.shift();
        m.pose(r,.1);
        scenery.userData.ride?.(r);
        scenery.updateMatrixWorld();
        const {lo,t}=trackPoint(r.rail,r.grind.distance);
        const path=r.rail.path;
        const up=new THREE.Vector3().fromArray(path[lo].up).lerp(new THREE.Vector3().fromArray(path[lo+1].up),t);
        const body=new THREE.Vector3(r.x,c.slope(r.s)+r.h,-r.s).addScaledVector(up,.84);
        for(const angle of [-1,0,1,2]){
          if(angle>=0)m.renderReplay(r,r.grind.progress*.74,angle,o.hand,null,r.rail);
          const detail=`${o.name} ${high?'high':'low'} at ${lo}%, camera ${angle}`;
          camera.updateMatrixWorld();
          const pos=body.clone().project(camera);
          assert.ok(Math.abs(pos.x)<.7 && Math.abs(pos.y)<.7,detail);
          ray.set(camera.position,body.clone().sub(camera.position).normalize());
          ray.far=camera.position.distanceTo(body)-.08;
          assert.ok(!ray.intersectObject(scenery).some(h=>h.object.visible),detail);
        }
      }
      assert.equal(positions.length,0,o.name);
    }
  }
});

test('grind entrances and airborne gates keep the rider visible in play and every replay angle',()=>{
  const mat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  const materials={static:mat,piste:mat,pines:mat,cliff:mat,shade:mat,details:mat};
  const ray=new THREE.Raycaster();
  for(const startRegion of [0,1,2,3,4,5]){
    const c=makeCourse(6,{lap:1,startRegion});
    const gap=c.gaps[0];
    const sections=new Set([gap.start,gap.s].map(s=>Math.floor(s/SECTION)));
    const scenery=[...sections].map(i=>buildSection(c,i,materials));
    for(const high of [false,true]){
      const r=new Ride(c),m=cameraRig(high?390/844:844/390),{camera}=m;
      const marks=gap.jump.grind?[.21,.47,.55,.58,.6,.64,.76,.83,.98].map(u=>gap.start+u*gap.jump.grind):[];
      marks.push(...[-17,-8,-4,-1,0,2,4,7,10,13,16,21,32].map(d=>gap.gate+d));
      let frame=0;
      while(marks.length && r.time<29){
        if(high && r.rail?.runIn && r.grind.progress>.18 && r.rail.high)r.press('jump');
        if(high && r.air?.gap && !r.air.boosted && r.air.t>.6)r.press('jump');
        r.step(FIXED,r.air?.gap?{spin:true,grab:true,flip:true}:{});
        // Follow through the downhill compression between sample points.
        if(r.time-frame>=4*FIXED || r.s>=marks[0]){
          m.pose(r,r.time-frame);
          frame=r.time;
        }
        if(r.s<marks[0])continue;
        marks.shift();
        for(const group of scenery){
          group.userData.obstacle?.(r,false);
          group.updateMatrixWorld();
        }
        const body=new THREE.Vector3(r.x,c.slope(r.s)+r.h,-r.s);
        if(r.rail){
          const {lo,t}=trackPoint(r.rail,r.grind.distance),path=r.rail.path;
          body.addScaledVector(new THREE.Vector3().fromArray(path[lo].up).lerp(new THREE.Vector3().fromArray(path[lo+1].up),t),.84);
        }else body.y+=.85;
        for(const angle of [-1,0,1,2]){
          if(angle>=0)m.renderReplay(r,(r.s-gap.start)/(gap.end-gap.start),angle,-1);
          camera.updateMatrixWorld();
          const pos=body.clone().project(camera);
          const detail=gap.name+' at '+r.s.toFixed(1)+' m, camera '+angle;
          assert.ok(Math.abs(pos.x)<.67 && Math.abs(pos.y)<.68,detail);
          ray.set(camera.position,body.clone().sub(camera.position).normalize());
          ray.far=camera.position.distanceTo(body)-.18;
          assert.ok(!ray.intersectObjects(scenery).some(hit=>hit.object.visible),detail);
        }
      }
      assert.equal(marks.length,0,gap.name);
    }
  }
});
