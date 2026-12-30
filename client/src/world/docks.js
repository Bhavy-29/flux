import * as THREE from 'three';
import { box,cylinder,building,mats } from './buildings.js';
export class DocksDistrict{
 constructor(scene){this.group=new THREE.Group();this.group.position.set(0,0,-250);scene.add(this.group);this.movers=[];this.build();}
 build(){const g=this.group;box(g,[300,.8,300],[0,-.4,0],mats.concrete);building(g,{x:0,z:-10,w:100,d:65,h:30,style:'industrial',floors:1});
 // Organized container blocks, exact container proportions and corrugated ribs.
 const sizes=[[6,3,3],[12,3,3],[18,3,3]],colors=[0x315c70,0x73513d,0x385d49,0x5d466e,0x9a6339];let idx=0;
 const rows=[[-100,-100],[-55,-100],[-100,100],[-55,100],[55,-100],[100,-100],[55,100],[100,100]];
 for(const [rx,rz] of rows){for(let i=0;i<3;i++){const s=sizes[(idx+i)%3],mat=new THREE.MeshStandardMaterial({color:colors[(idx+i)%colors.length],metalness:.62,roughness:.57});const x=rx+i*22,z=rz;box(g,[s[0],s[1],s[2]],[x,s[1]/2,z],mat);for(let xx=-s[0]/2+.35;xx<s[0]/2;xx+=.7)box(g,[.045,s[1]-.12,s[2]+.05],[x+xx,s[1]/2,z],mats.dark,false);for(let sx of [-1,1])for(let sz of [-1,1])box(g,[.28,s[1]+.15,.28],[x+sx*(s[0]/2-.2),s[1]/2,z+sz*(s[2]/2-.2)],mats.steel);idx++;}}
 // Two gantry cranes with paired legs, overhead truss, trolley and hanging hook.
 const crane=(x,z,h,span)=>{const cg=new THREE.Group();cg.position.set(x,0,z);g.add(cg);for(let sx of [-1,1])for(let sz of [-1,1])box(cg,[3,h,3],[sx*span/2,h/2,sz*5],mats.dark);box(cg,[span+8,3,8],[0,h,0],mats.steel);for(let xx=-span/2;xx<=span/2;xx+=8){box(cg,[.6,3,8],[xx,h,0],mats.dark);if(xx<span/2){const b=box(cg,[8,1,1],[xx+4,h-1,4],mats.steel);b.rotation.z=.45;}}const trolley=new THREE.Group();trolley.position.set(0,h-2,0);cg.add(trolley);box(trolley,[8,2,7],[0,0,0],mats.amber);const cable=cylinder(trolley,.14,.14,12,[0,-7,0],mats.dark,8);const hook=cylinder(trolley,.7,.2,1.5,[0,-13,0],mats.amber,10);this.movers.push({mesh:trolley,kind:'trolley',span});for(let sx of [-1,1])for(let sz of [-1,1])box(cg,[1,4,1],[sx*span/2,5,sz*5],mats.steel);};
 crane(-70,-10,45,70);crane(75,-40,38,60);
 // Rail lines, supported loading platforms and lift.
 for(let z of [-125,-95,95,125]){box(g,[250,.25,.35],[0,.3,z],mats.dark);box(g,[250,.25,.35],[0,.3,z+2],mats.steel);for(let x=-120;x<120;x+=8)box(g,[.5,.4,3],[x,.15,z+1],mats.dark);}
 const lift=box(g,[16,1,12],[0,2,80],mats.amber);this.movers.push({mesh:lift,kind:'lift'});
 }
 update(dt,t){for(const m of this.movers){if(m.kind==='trolley')m.mesh.position.x=Math.sin(t*.18)*m.span*.38;else if(m.kind==='lift')m.mesh.position.y=2+Math.max(0,Math.sin(t*.28))*8;}}
}
