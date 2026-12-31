import * as THREE from 'three';
import { box,cylinder,building,mats } from './buildings.js';
export class GardenDistrict{
 constructor(scene){this.group=new THREE.Group();this.group.position.set(0,0,250);scene.add(this.group);this.plants=[];this.build();}
 build(){const g=this.group;box(g,[300,.7,300],[0,-.35,0],new THREE.MeshStandardMaterial({color:0x253729,roughness:.95}));
 // Botanical dome: segmented curved ribs, base ring and glass panels—not a solid sphere.
 const dome=new THREE.Group();dome.position.set(0,0,0);g.add(dome);const base=new THREE.Mesh(new THREE.TorusGeometry(45,1.5,10,96),mats.steel);base.rotation.x=Math.PI/2;base.position.y=1;dome.add(base);
 for(let i=0;i<16;i++){const a=i*Math.PI/8;const path=[];for(let j=0;j<=12;j++){const p=j/12,ang=p*Math.PI/2;path.push(new THREE.Vector3(Math.sin(ang)*45*Math.cos(a),2+Math.cos(ang)*53,Math.sin(ang)*45*Math.sin(a)));}const curve=new THREE.CatmullRomCurve3(path);const rib=new THREE.Mesh(new THREE.TubeGeometry(curve,24,.55,6,false),mats.steel);rib.castShadow=true;dome.add(rib);}
 for(let i=0;i<12;i++){const a=i*Math.PI/6;const panel=new THREE.Mesh(new THREE.SphereGeometry(53,10,8, a,Math.PI/6,0,Math.PI/2),mats.glass);panel.position.y=2;panel.scale.set(1,.85,1);dome.add(panel);}
 // Three fixed research facilities.
 building(g,{x:-75,z:30,w:55,d:45,h:30,style:'garden',floors:1});building(g,{x:75,z:70,w:65,d:45,h:25,style:'garden',floors:2});
 // Defined garden beds + deterministic varied trees, plant tufts and crystal formations.
 const rng=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 for(let i=0;i<28;i++){const x=(rng(i+1)-.5)*250,z=(rng(i+73)-.5)*250;if(Math.hypot(x,z)<52)continue;const h=5+rng(i+121)*8,r=0.8+rng(i+155)*1.1;cylinder(g,r*.65,r,h/2,[x,h/4,z],new THREE.MeshStandardMaterial({color:0x5c3e29}),8);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(h*.36,1),new THREE.MeshStandardMaterial({color:[0x20734b,0x398354,0x57965d][i%3],roughness:.8}));crown.position.set(x,h*.68,z);crown.scale.set(1,.8,1);crown.castShadow=true;g.add(crown);}
 for(let i=0;i<100;i++){const x=(rng(i+260)-.5)*270,z=(rng(i+380)-.5)*270;if(Math.hypot(x,z)<48)continue;const h=.7+rng(i+510)*2.3;const plant=new THREE.Mesh(new THREE.ConeGeometry(.35+rng(i+620)*.4,h,5),i%4===0?mats.cyan:mats.green);plant.position.set(x,h/2,z);plant.castShadow=true;g.add(plant);if(i%8===0){const glow=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),mats.cyan);glow.position.set(x,h*.85,z);g.add(glow);}}
 for(let i=0;i<12;i++){const x=(rng(i+700)-.5)*240,z=(rng(i+800)-.5)*240,h=1+rng(i+900)*4;const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(h),i%2?mats.cyan:mats.purple);crystal.scale.y=1.6;crystal.position.set(x,h*1.1,z);crystal.castShadow=true;g.add(crystal);}
 // Bounded water channels with banks/pumps; water remains above solid foundation.
 const waterMat=new THREE.MeshPhysicalMaterial({color:0x168fb1,roughness:.16,metalness:.18,transparent:true,opacity:.78});for(let i=0;i<3;i++){const z=-95+i*70;box(g,[180,.5,5],[0,.45,z],mats.dark);const water=new THREE.Mesh(new THREE.BoxGeometry(174,.12,3.8),waterMat);water.position.set(0,.8,z);g.add(water);cylinder(g,1.2,1.2,4,[-90,.8,z],mats.steel);}
 }
}
