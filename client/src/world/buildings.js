import * as THREE from 'three';
import { EngineeringDetailSystem } from './EngineeringDetailSystem.js';
import { applyWear } from './WearSystem.js';

export const mats={
    steel:new THREE.MeshStandardMaterial({color:0x252d38,metalness:.78,roughness:.42}),
    dark:new THREE.MeshStandardMaterial({color:0x111923,metalness:.7,roughness:.55}),
    concrete:new THREE.MeshStandardMaterial({color:0x50555a,metalness:.15,roughness:.85}),
    glass:new THREE.MeshPhysicalMaterial({color:0x5e9bad,metalness:.25,roughness:.18,transparent:true,opacity:.38,transmission:.25}),
    cyan:new THREE.MeshStandardMaterial({color:0x3aeaff,emissive:0x087e9c,emissiveIntensity:1.8,metalness:.35,roughness:.22}),
    amber:new THREE.MeshStandardMaterial({color:0xffa242,emissive:0xa63700,emissiveIntensity:1.5}),
    green:new THREE.MeshStandardMaterial({color:0x4aa967,roughness:.8}),
    purple:new THREE.MeshStandardMaterial({color:0xb44cff,emissive:0x4c087e,emissiveIntensity:.8})
};

// Apply procedural wear to materials
Object.values(mats).forEach(m => applyWear(m));

export function box(parent,size,pos,mat=mats.steel,shadow=true){const m=new THREE.Mesh(new THREE.BoxGeometry(...size),mat);m.position.set(...pos);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m;}
export function cylinder(parent,r1,r2,h,pos,mat=mats.steel,segments=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),mat);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
export function building(parent,{x=0,y=0,z=0,w=40,d=30,h=20,style='industrial',floors=3,glass=true}={}){
 const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);const frame=style==='urban'?mats.dark:mats.steel, wall=style==='garden'?mats.glass:(style==='urban'?mats.dark:mats.concrete);
 const mainBox = box(g,[w,h,d],[0,h/2+2,0],wall,false);
 EngineeringDetailSystem.addStructuralDetails(mainBox, g);
 box(g,[w+4,2,d+4],[0,1,0],mats.dark);
 for(const sx of [-1,1])for(const sz of [-1,1])box(g,[.9,h+2,.9],[sx*(w/2-.6),h/2+2,sz*(d/2-.6)],frame);
 for(let f=1;f<floors;f++){let yy=2+h*f/floors;box(g,[w+1,.35,d+1],[0,yy,0],frame);for(let xx=-w/2+3;xx<w/2-2;xx+=5){box(g,[2.5,2.3,.12],[xx,yy+1.4,d/2+.08,],glass,false);}}
 for(let side of [-1,1]){box(g,[w+2,.5,.9],[0,h+2,side*(d/2+.4)],frame);box(g,[.9,.5,d+2],[side*(w/2+.4),h+2,0],frame);}
 for(let xw=-w/2+4;xw<w/2;xw+=8)box(g,[.12,h,.12],[xw,h/2+2,d/2+.15],mats.cyan,false);
 // roof plant/mechanical housing and accessible front door opening marker
 box(g,[w*.35,2,d*.3],[0,h+3,0],mats.dark);
 return g;
}
