import * as THREE from 'three';
import { WORLD } from '../../../shared/constants.js';
import { box,mats } from './buildings.js';
export function buildTerrain(scene){
 const root=new THREE.Group();scene.add(root);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(WORLD.size,WORLD.size,1,1),new THREE.MeshStandardMaterial({color:0x18212b,roughness:.92,metalness:.14}));ground.rotation.x=-Math.PI/2;ground.position.y=-.18;ground.receiveShadow=true;root.add(ground);
 const districtMats=[0x202a35,0x34312b,0x213326,0x1b2635,0x293039].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.76,metalness:.24}));
 const specs=[{x:0,z:0,w:300,d:300},{x:-250,z:0,w:300,d:280},{x:0,z:250,w:300,d:300},{x:250,z:0,w:320,d:300},{x:0,z:-250,w:300,d:300}];
 specs.forEach((s,i)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(s.w,.7,s.d),districtMats[i]);p.position.set(s.x,-.05,s.z);p.receiveShadow=true;root.add(p);});
 // Main axial roads and transition aprons, continuous and level with the district surfaces.
 const roadMat=new THREE.MeshStandardMaterial({color:0x343b43,roughness:.82,metalness:.2});
 for(const [x,z,w,d] of [[-250,0,200,14],[250,0,200,14],[0,250,14,200],[0,-250,14,200]]){const r=new THREE.Mesh(new THREE.BoxGeometry(w,.35,d),roadMat);r.position.set(x,.52,z);r.receiveShadow=true;root.add(r);}
 // Central sector paving seams, fixed deterministic grid.
 for(let x=-144;x<=144;x+=12)for(let z=-144;z<=144;z+=12){if((x+z)%24===0)box(root,[.07,.03,8],[x,.37,z],mats.dark,false);}
 return root;
}
