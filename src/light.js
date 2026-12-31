import * as THREE from 'three';
import { clamp, ease } from './course.js';
import { paint, tint } from './geometry.js';

// Light directions point toward the sun, or the strongest bank of lights
// on a night course. Snow, tree shadows, equipment and the rider share it.
const directions=[
  [5.6,4.7,-4.3],[-6,3.55,-3.3],[4.5,6,-3],[5.2,6,-3.7],
  [5.6,6,-3],[-5.8,4.6,-3.5],[-6,4.35,-3.6]
];
const lightIndex=c=>c.region?.light??c.index;
export const sun=c=>directions[lightIndex(c)];
export function illuminate(m,c) {
  const index=lightIndex(c),dusk=index===1||index>=5,night=index===2||index===4;
  const {key,back,ambient}=m;
  key.position.set(...sun(c));
  key.color.set(c.sun);
  key.intensity=night?2.36:dusk?3.67:3.12;
  ambient.color.set(night?'#bcdafe':dusk?'#ffedfc':'#eaf4ff');
  ambient.groundColor.set(night?'#7c9adc':dusk?'#a6b6de':'#b6cefc');
  ambient.intensity=night?1.63:1.94;
  back.position.set(-key.position.x,1.7,2.6);
  back.color.set(night?'#88eaff':dusk?'#c3d9ff':'#e2f3ff');
  back.intensity=night?1.35:1.1;
}

// Coordinates in the original panoramas. A single soft layer catches
// light in distant snow haze, occluded by nearby trees and pipe walls.
const sources=[
  [.8596,.7633,.54,'#ffecd2',.28],
  [.0752,.3644,.72,'#ffa056',.48],
  null,null,
  [.8492,.7179,.39,'#bed8ff',.25],
  [.1903,.4518,.61,'#ffad62',.45],
  [.0777,.7852,.6,'#ffb673',.37]
];
export class Haze {
  constructor(scene) {
    const map=paint(128,128,ctx=>{
      const halo=ctx.createRadialGradient(64,64,0,64,64,64);
      halo.addColorStop(0,'#fff');
      halo.addColorStop(.068,'#ffffffcb');
      halo.addColorStop(.18,'#ffffff6a');
      halo.addColorStop(.49,'#ffffff25');
      halo.addColorStop(1,'#ffffff00');
      ctx.fillStyle=halo;
      ctx.fillRect(0,0,128,128);
    });
    const mat=new THREE.MeshBasicMaterial({map,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false});
    this.mist=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    this.mist.renderOrder=-2;
    scene.add(this.mist);
  }
  update(c,camera,sky){
    const {mist}=this;
    mist.visible=false;
    const source=c.region?c.region.glow:sources[c.index];
    if(!source)return;
    const [u,v,size,color,weight]=source;
    const x=(u-sky.offset.x)/sky.repeat.x-.5;
    const y=(v-sky.offset.y)/sky.repeat.y-.5;
    if(Math.abs(x)>.5+size*.5/camera.aspect || Math.abs(y)>.5+size*.5)return;
    const d=68,h=2*d/camera.projectionMatrix.elements[5];
    mist.visible=true;
    mist.position.set(x*camera.aspect*h,y*h,-d).applyQuaternion(camera.quaternion).add(camera.position);
    mist.quaternion.copy(camera.quaternion);
    mist.scale.setScalar(h*size);
    mist.material.color.set(color);
    mist.material.opacity=weight;
  }
}

// Store broad changes of illumination in vertices. A bank facing away
// from the key light picks up blue skylight, while the opposite face
// catches direct sun. Let overlapping clouds break up long open runs.
export function slopeLight(c,x,s){
  const edge=Math.abs(x);
  const lip=clamp((edge-12.7)*.165,0,1);
  const side=Math.sign(x*sun(c)[0]);
  const drift=.036*Math.sin(.31*x-.097*s)+.034*Math.sin(.17*x+.268*s);
  const cloud=.5+.28*Math.cos(.181*x+.076*s)+.22*Math.sin(.114*x-.126*s);
  const grove=ease(clamp((edge-5)/14,0,1));
  const sky=lightIndex(c)===2?.55:lightIndex(c)===1?.22:.23;
  let shade=sky+drift+cloud*(.11+.13*grove);
  shade+=grove*(.23+.077*Math.sin(s*.31))+(side>0?.44:-.35)*lip;
  if(c.index===1||c.megaPark)shade+=.26*ease(clamp((cloud-.56)*2.6,0,1));
  if(lightIndex(c)===2)shade-=.38*Math.exp(-((s%80-39)**2/250+x*x/110));
  return tint(c.snow,c.shade,clamp(shade,0,1));
}

export function pipeLight(c,x,h,angle,s){
  const [sx,sy]=sun(c);
  // Trace the sunlight over the nearest lip. The edge of the cast
  // shadow sweeps up the opposite wall as the sun gets lower.
  const clear=h+(26-x*Math.sign(sx))*sy/Math.abs(sx)-18;
  const visible=ease(clamp((clear+4)/8,0,1));
  const normal=Math.cos(angle)*sy-Math.sin(angle)*sx;
  const direct=clamp(normal/Math.hypot(sx,sy),0,1);
  const lamp=lightIndex(c)===4?.18*Math.cos(s*.157-x*.058):0;
  const shade=.92-(.2+.69*direct)*visible+lamp+.035*Math.sin(s*.32+x*.25);
  return tint(c.snow,c.shade,clamp(shade,0,1));
}

// Red holds the relief of corduroy and windblown snow, green the
// underlying crust, blue a second, wider field of old cuts. Separate
// scales hide the repeat and mip filtering quiets distant glints.
export function snowShader(shader,light) {
  shader.uniforms.sunVector={value:light.position};
  shader.vertexShader='varying vec3 toCamera;\n'+shader.vertexShader.replace(
    '#include <project_vertex>', `#include <project_vertex>
      toCamera=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;`);
  shader.fragmentShader='varying vec3 toCamera; uniform vec3 sunVector;\n'+shader.fragmentShader.replace(
    '#include <map_fragment>',`
      vec2 uv=vMapUv*vec2(sign(sunVector.x),1.);
      vec3 closeSnow=texture2D(map,uv).rgb;
      vec3 cut=texture2D(map,uv*vec2(.56,.43)+vec2(uv.y*.076,uv.x*.042)).rgb;
      float relief=dot(closeSnow.rg-vec2(.667),vec2(.98,.31))+(cut.b-.667)*.68;
      vec3 view=normalize(toCamera);
      vec3 sun=normalize(sunVector);
      float grain=smoothstep(.757,.977,closeSnow.r+cut.g*.3-.2);
      float rim=max(0.,dot(view,-sun));
      diffuseColor.rgb*=1.+relief*vec3(1.24,1.09,.87);
      diffuseColor.rgb+=grain*grain*(.45+rim*.88);
    `);
}

// Interleaved steel, powder-coated panels, retaining walls and timber.
// A grazing reflection follows the camera across each curved grind.
// Use the geometric normal so static batches need no normal buffers.
export function parkShader(shader,light) {
  shader.uniforms.sunVector={value:light.position};
  shader.vertexShader='varying vec3 parkPosition;\n'+shader.vertexShader.replace(
    '#include <project_vertex>', `#include <project_vertex>
      // mvPosition already includes per-instance transforms.
      parkPosition=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`);
  shader.fragmentShader='varying vec3 parkPosition; uniform vec3 sunVector;\n'+shader.fragmentShader.replace(
    '#include <map_fragment>',`
      if(vMapUv.x>0.) {
        vec3 albedo=texture2D(map,vMapUv).rgb;
        if(vMapUv.y>.5)albedo*=vMapUv.x<.5?1.76:1.24;
        diffuseColor.rgb*=albedo;
      }
    `).replace('#include <color_fragment>',`#include <color_fragment>
      vec3 geomN=normalize(cross(dFdx(parkPosition),dFdy(parkPosition)));
      vec3 incident=normalize(sunVector);
      float key=dot(incident,geomN);
      vec3 lit=mix(vec3(.69,.79,.96), vec3(1.1,1.04,1.), smoothstep(-.34,.8,key));
      diffuseColor.rgb*=lit;
      if(vMapUv.x>0. && vMapUv.y>.5) {
        vec3 viewDir=normalize(cameraPosition-parkPosition);
        float rim=pow(1.-clamp(dot(geomN,viewDir),0.,1.),3.);
        float shine=pow(max(0.,dot(reflect(-incident,geomN),viewDir)),23.);
        vec3 bounce=mix(vec3(.38,.51,.82),vec3(1.,.83,.68),max(0.,key));
        float gloss=vMapUv.x<.5?1.:.24;
        diffuseColor.rgb+=bounce*gloss*(.034+.46*rim+shine*.71);
      }
    `);
}
