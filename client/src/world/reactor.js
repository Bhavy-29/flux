import * as THREE from 'three';
import { box,cylinder,mats } from './buildings.js';
export class ReactorComplex{
 constructor(scene){this.group=new THREE.Group();scene.add(this.group);this.rotors=[];this.build();}
 build(){const g=this.group;
 cylinder(g,92,95,5,[0,2.5,0],mats.concrete,64);cylinder(g,78,80,2,[0,6,0],mats.dark,64);cylinder(g,72,72,1.6,[0,8,0],mats.steel,64);
 // Radial foundation ribs, plate segmentation, perimeter guardrail.
 for(let i=0;i<24;i++){
    const a=i*Math.PI/12,x=Math.sin(a),z=Math.cos(a);
    const rib=box(g,[70,1.3,2],[x*38,8.6,z*38],mats.steel);
    rib.rotation.y=a;
    // Structural bolts micro-detail
    for(let j=-30; j<=30; j+=15) box(g,[.6,2,.6],[x*38+Math.cos(a)*j, 9.5, z*38+Math.sin(a)*j],mats.dark);
    const plate=box(g,[18,.12,5],[x*62,8.9,z*62],i%3?mats.dark:mats.steel);
    plate.rotation.y=a;
 }
 const ringSpecs=[{r:60,t:3,y:65,s:.025},{r:47.5,t:2.5,y:52,s:-.036},{r:35,t:2,y:40,s:.052}];
 for(const q of ringSpecs){const rotor=new THREE.Group();rotor.position.y=q.y;for(let i=0;i<24;i++){const a=i*Math.PI/12;const seg=box(rotor,[q.r*.48,q.t,2.2],[Math.cos(a)*q.r,0,Math.sin(a)*q.r],i%3===0?mats.cyan:mats.steel);seg.rotation.y=-a;}const tor=new THREE.Mesh(new THREE.TorusGeometry(q.r,q.t/2,12,96),mats.dark);tor.rotation.x=Math.PI/2;rotor.add(tor);rotor.userData.speed=q.s;g.add(rotor);this.rotors.push(rotor);}
 // Four 90m braced towers with landings.
 for(let i=0;i<4;i++){const a=i*Math.PI/2,x=Math.sin(a)*48,z=Math.cos(a)*48,tower=new THREE.Group();tower.position.set(x,0,z);g.add(tower);for(const ox of [-5,5])for(const oz of [-4,4])box(tower,[1.3,90,1.3],[ox,53,oz],mats.steel);for(let y=15;y<=83;y+=17){box(tower,[12,.65,10],[0,y,0],mats.dark);for(const side of [-1,1]){const brace=box(tower,[12,1,1],[0,y+8.5,side*4],mats.steel);brace.rotation.z=side*.72;}}cylinder(tower,.5,.5,84,[0,52,0],mats.cyan,8);}
 // Suspended sphere, mechanical containment rings, transfer arms and visible energy conduits.
 const orb=new THREE.Mesh(new THREE.SphereGeometry(11,48,32),new THREE.MeshPhysicalMaterial({color:0x27ddff,emissive:0x04bddd,emissiveIntensity:3.4,roughness:.14,metalness:.18,clearcoat:1}));orb.position.set(0,55,0);orb.castShadow=true;g.add(orb);this.orb=orb;
 for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.sin(a),z=Math.cos(a);const arm=box(g,[42,2.5,3],[x*31,55,z*31],mats.steel);arm.rotation.y=a;const emitter=new THREE.Mesh(new THREE.SphereGeometry(2.1,12,8),mats.cyan);emitter.position.set(x*53,55,z*53);g.add(emitter);}
 for(let i=0;i<4;i++){const a=i*Math.PI/2,x=Math.sin(a),z=Math.cos(a);const pipe=new THREE.Mesh(new THREE.CylinderGeometry(2,2,65,16),mats.cyan);pipe.position.set(x*78,28,z*78);pipe.rotation.x=Math.PI/2;pipe.rotation.z=a;g.add(pipe);for(let y=10;y<65;y+=10)box(g,[5,.6,5],[x*78,y,z*78],mats.steel);}
 // Six circular service landings, all tied to structural tower positions.
 for(const y of [12,22,35,48,65,78]){const tor=new THREE.Mesh(new THREE.TorusGeometry(43+(y%3)*3,.65,8,96),mats.steel);tor.rotation.x=Math.PI/2;tor.position.y=y;g.add(tor);}
 }
 update(dt){for(const r of this.rotors)r.rotation.y+=r.userData.speed*dt;this.orb.material.emissiveIntensity=3.1+Math.sin(performance.now()*.0014)*.45;}
}
