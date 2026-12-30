import * as THREE from 'three';
import { buildTerrain } from './terrain.js';
import { BridgeSystem } from './bridges.js';
import { ReactorComplex } from './reactor.js';
import { ForgeDistrict } from './forge.js';
import { GardenDistrict } from './garden.js';
import { SkylineDistrict } from './skyline.js';
import { DocksDistrict } from './docks.js';
import { box,mats } from './buildings.js';
export class WorldSystem{
 constructor(scene){this.scene=scene;this.terrain=buildTerrain(scene);this.reactor=new ReactorComplex(scene);this.forge=new ForgeDistrict(scene);this.garden=new GardenDistrict(scene);this.skyline=new SkylineDistrict(scene);this.docks=new DocksDistrict(scene);this.bridges=new BridgeSystem(scene);this.buildLinks();}
 buildLinks(){// Raised service conduits and supported light pylons make district transitions legible.
 for(const [a,b] of [[[-150,0],[-100,0]],[[150,0],[100,0]],[[0,150],[0,100]],[[0,-150],[0,-100]]]){const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ang=Math.atan2(-dz,dx);for(let x=-L/2;x<=L/2;x+=20){const p=new THREE.Group();p.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);p.rotation.y=ang;this.scene.add(p);box(p,[.45,4,.45],[x,2,0],mats.dark);box(p,[.4,.35,.4],[x,4.1,0],mats.cyan);}}}
 update(dt,time){this.reactor.update(dt);this.forge.update(dt,time);this.docks.update(dt,time);}
}
