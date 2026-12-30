import * as THREE from 'three';
import { box,cylinder,building,mats } from './buildings.js';
export class ForgeDistrict{
 constructor(scene){this.group=new THREE.Group();this.group.position.set(-250,0,0);scene.add(this.group);this.movers=[];this.build();}
 build(){const g=this.group;box(g,[300,1,280],[0,-.5,0],mats.concrete);
 const main=building(g,{x:-20,z:0,w:100,d:75,h:45,style:'industrial',floors:2});
 const secondary=building(g,{x:-90,z:65,w:65,d:50,h:30,style:'industrial',floors:2});
 building(g,{x:85,z:75,w:55,d:45,h:55,style:'industrial',floors:3});building(g,{x:90,z:-75,w:40,d:30,h:20,style:'industrial',floors:1});
 // Main factory overhead crane: support legs, lattice and trolley.
 for(const x of [-35,35])for(const z of [-32,32])box(g,[4,55,4],[-20+x,27.5,z],mats.dark);
 box(g,[78,3,5],[-20,55,0],mats.steel);box(g,[4,2,8],[-20,57,0],mats.amber);const hook=cylinder(g,.4,.4,12,[-20,48,0],mats.steel,8);this.movers.push({mesh:hook,kind:'hook',base:-20});
 // Smelter: layered refractory shell, furnace aperture and chimney stacks.
 const furnace=box(g,[28,28,28],[85,15,75],mats.dark);box(g,[16,16,.4],[85,16,89.2],mats.amber,false);for(let i=0;i<3;i++)cylinder(g,3,5,50,[65+i*20,58,90],mats.steel);
 // Conveyors with frame, rollers and animated belt texture offset geometry.
 for(let line=0;line<3;line++){const z=-35+line*32;box(g,[56,1.2,7],[-20,8,z],mats.dark);for(let x=-46;x<=6;x+=5)cylinder(g,.5,.5,7,[x,8.7,z],mats.steel,10);for(const x of [-45,5])box(g,[2,6,9],[x,4.5,z],mats.steel);const belt=box(g,[50,.16,5.8],[-20,9,z],line===1?mats.amber:mats.dark,false);this.movers.push({mesh:belt,kind:'belt',base:-20});}
 // Four articulated robotic arms using linked joint groups.
 for(let i=0;i<4;i++){const x=-105+(i%2)*30,z=20+Math.floor(i/2)*30;const mount=cylinder(g,3,4,2,[x,7,z],mats.steel);const pivot=new THREE.Group();pivot.position.set(x,9,z);g.add(pivot);cylinder(pivot,2.1,2.1,8,[0,4,0],mats.amber);box(pivot,[2.5,7,2.5],[0,9,0],mats.steel);const fore=new THREE.Group();fore.position.set(0,12,0);pivot.add(fore);box(fore,[2,10,2],[0,5,0],mats.dark);for(let claw of [-1,1])box(fore,[.5,3,.5],[claw,10,0],mats.steel);this.movers.push({mesh:pivot,kind:'arm',phase:i});}
 // Cooling fans, tanks and attached service pipes.
 for(let i=0;i<4;i++){const x=-115+i*25;const housing=cylinder(g,5,5,2,[x,48,-36],mats.dark,16);const fan=new THREE.Group();fan.position.set(x,48,-34);g.add(fan);for(let b=0;b<4;b++){const blade=box(fan,[7,.45,1],[0,0,0],mats.steel);blade.rotation.y=b*Math.PI/2;}this.movers.push({mesh:fan,kind:'fan'});}
 for(let i=0;i<3;i++){cylinder(g,6,6,18,[100+i*16,10,-80],mats.steel,20);cylinder(g,6.4,6.4,1,[100+i*16,19,-80],mats.amber,20);}
 // Elevated catwalks, visibly supported.
 for(let z of [-55,55]){box(g,[130,1.2,4],[-5,18,z],mats.steel);for(let x=-65;x<60;x+=10){box(g,[1,16,1],[x,9,z],mats.dark);box(g,[1.2,1,5],[x,18.8,z],mats.steel);}}
 // roof vents on buildings
 for(let i=0;i<6;i++)box(g,[5,2,4],[-50+i*12,48,-10],mats.dark);
 }
 update(dt,t){for(const m of this.movers){if(m.kind==='fan')m.mesh.rotation.z+=dt*1.2;else if(m.kind==='arm')m.mesh.rotation.y=Math.sin(t*.45+m.phase)*.45;else if(m.kind==='hook')m.mesh.position.x=m.base+Math.sin(t*.25)*12;else if(m.kind==='belt')m.mesh.position.x=m.base+Math.sin(t*1.5)*.65;}}
}
