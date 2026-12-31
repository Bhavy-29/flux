import * as THREE from 'three';
import { box,mats } from './buildings.js';
export class BridgeSystem {
 constructor(scene){this.scene=scene;this.routes=[];this.build();}
 build(){const routes=[{a:[-150,0],b:[-100,0],w:16,y:14,type:'truss'},{a:[150,0],b:[100,0],w:16,y:20,type:'enclosed'},{a:[0,150],b:[0,100],w:14,y:16,type:'energy'},{a:[0,-150],b:[0,-100],w:18,y:12,type:'cargo'}];
 // Core/district centre distances are 250m; clear bridge spans between 150m district edges are 100m.
 for(const r of routes)this.make(r);
 }
 make(r){const [ax,az]=r.a,[bx,bz]=r.b,dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz),ang=Math.atan2(-dz,dx);const g=new THREE.Group();g.position.set((ax+bx)/2,r.y,(az+bz)/2);g.rotation.y=ang;this.scene.add(g);
 box(g,[L,1.2,r.w],[0,-.6,0],mats.steel);for(const s of [-1,1]){box(g,[L,2.8,.8],[0,-2,s*(r.w/2-.5)],mats.dark);box(g,[L,.2,.2],[0,1.45,s*(r.w/2-.5)],mats.steel);for(let x=-L/2;x<=L/2;x+=4){box(g,[.22,1.35,.22],[x,.1,s*(r.w/2-.5)],mats.steel);}}
 for(let x=-L/2+2;x<L/2;x+=4){box(g,[.5,.65,r.w],[x,-1.8,0],mats.dark);if(r.type==='truss'||r.type==='cargo'){for(let s of [-1,1]){const b=box(g,[5,.38,.38],[x+2,-1,s*(r.w/2-.5)],mats.steel);b.rotation.z=s*.42;const c=box(g,[5,.38,.38],[x+2,-1,s*(r.w/2-.5)],mats.steel);c.rotation.z=-s*.42;}}}
 for(let x=-L/2+4;x<L/2;x+=8){box(g,[7.7,.08,r.w-1],[x,.04,0],mats.dark,false);box(g,[.14,.14,r.w],[x,-.05,0],mats.amber,false);}
 for(let x of [-L/2+4,0,L/2-4])box(g,[4,Math.max(1,r.y-1),4],[x,-(r.y-1)/2-.6,0],mats.dark);
 if(r.type==='enclosed'){for(let s of [-1,1])box(g,[L,2.8,.18],[0,2.3,s*(r.w/2-.15)],mats.glass,false);box(g,[L,.35,r.w],[0,3.8,0],mats.steel);}
 if(r.type==='energy')for(let s of [-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,L,12),mats.cyan);c.rotation.z=Math.PI/2;c.position.set(0,2,s*(r.w/2+.7));g.add(c);}
 this.routes.push({x:g.position.x,z:g.position.z,y:r.y,length:L,width:r.w,angle:ang});}
 contains(x,z){for(const b of this.routes){const dx=x-b.x,dz=z-b.z,a=dx*Math.cos(b.angle)-dz*Math.sin(b.angle),c=dx*Math.sin(b.angle)+dz*Math.cos(b.angle);if(Math.abs(a)<=b.length/2&&Math.abs(c)<=b.width/2)return b;}return null;}
}
