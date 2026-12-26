import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { makeCourse } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { Mountain } from '../src/world.js';
import { Geo } from '../src/geometry.js';
import { stuntTrack } from '../src/mega-park.js';
import { trackPoint } from '../src/mega.js';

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
    const camera=new THREE.PerspectiveCamera(60,aspect,.06,265);
    const m=Object.assign(Object.create(Mountain.prototype),{
      aspect,camera,sky:new THREE.Texture(),settings:{},cameraState:{},aim:new THREE.Vector3(),
      track(){},syncRail(){},placeShadow(){},rider:{update(){}},renderer:{render(){}}
    });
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
