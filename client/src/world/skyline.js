import * as THREE from 'three';
import { box,building,mats } from './buildings.js';
export class SkylineDistrict{
 constructor(scene){this.group=new THREE.Group();this.group.position.set(250,0,0);scene.add(this.group);this.build();}
 tower(x,z,w,d,h,style='urban',floors){const b=building(this.group,{x,z,w,d,h,style,floors:floors||Math.max(3,Math.floor(h/4))});const roofY=h+8;box(b,[w*.55,3,d*.45],[0,roofY,0],mats.dark);for(let i=0;i<3;i++)box(b,[1.2,12,1.2],[-w*.2+i*w*.2,roofY+7,0],mats.steel);return b;}
 build(){box(this.group,[320,.8,300],[0,-.4,0],mats.concrete);this.tower(10,0,35,35,160,'urban',40);this.tower(-60,70,25,25,125,'urban',31);this.tower(80,-70,25,25,115,'urban',29);
 const medium=[[-105,-25,24,22,72],[105,50,26,24,88],[-20,-110,24,26,95],[10,110,24,26,66]];for(const [x,z,w,d,h] of medium)this.tower(x,z,w,d,h);
 const small=[[-120,40,15,18,42],[-100,105,17,18,52],[120,-5,16,18,35],[115,-110,18,16,48],[-5,-145,16,18,38],[50,125,17,17,54]];for(const [x,z,w,d,h] of small)this.tower(x,z,w,d,h);
 // Skybridges with structural end piers and rails at navigable heights.
 const links=[[-60,70,10,0,42], [10,0,80,-70,42], [-20,-110,10,-145,38], [80,-70,105,50,35], [-105,-25,-60,70,28]];
 for(const [x1,z1,x2,z2,y] of links){const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz),a=Math.atan2(-dz,dx),bridge=new THREE.Group();bridge.position.set((x1+x2)/2,y,(z1+z2)/2);bridge.rotation.y=a;this.group.add(bridge);box(bridge,[L,1,7],[0,0,0],mats.steel);for(let s of [-1,1]){box(bridge,[L,.2,.2],[0,1.1,s*3.3],mats.dark);for(let x=-L/2;x<L/2;x+=4)box(bridge,[.2,1,.2],[x,.5,s*3.3],mats.steel);}for(const x of [-L/2+1,L/2-1])box(bridge,[2,y-5,2],[x,-(y-5)/2,0],mats.dark);}
 }
}
