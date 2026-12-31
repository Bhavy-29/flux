import * as THREE from 'three';
import { mats,box,cylinder } from './world/buildings.js';

export function makeCharacter(color=0x3c5364){
 const root=new THREE.Group(),
 armor=new THREE.MeshPhysicalMaterial({color,metalness:.68,roughness:.3,clearcoat:.45}),
 joint=new THREE.MeshStandardMaterial({color:0x10151d,metalness:.75,roughness:.34}),
 visor=new THREE.MeshPhysicalMaterial({color:0x43eaff,emissive:0x0584a4,emissiveIntensity:1.3,metalness:.35,roughness:.15});

 const pelvis=box(root,[.42,.24,.25],[0,.93,0],joint);
 const torso=new THREE.Group();
 torso.position.y=1.13;
 root.add(torso);
 cylinder(torso,.23,.29,.54,[0,.27,0],armor,8);
 box(torso,[.54,.16,.32],[0,.47,0],armor);

 for(const s of [-1,1]){
  const shoulder=box(torso,[.2,.22,.25],[s*.34,.43,0],armor);
  shoulder.rotation.z=s*.12;
  const arm=new THREE.Group();
  arm.position.set(s*.36,.33,0);
  torso.add(arm);
  cylinder(arm,.105,.13,.35,[0,-.18,0],armor,8);
  cylinder(arm,.075,.105,.32,[0,-.52,0],joint,8);
  box(arm,[.13,.12,.16],[0,-.72,-.01],armor);
  arm.userData.side=s;
  root.userData.arms??=[];
  root.userData.arms.push(arm);
 }

 const head=new THREE.Group();
 head.position.set(0,.75,0);
 torso.add(head);
 const helmet=new THREE.Mesh(new THREE.SphereGeometry(.18,16,12),armor);
 helmet.scale.set(1,1.12,1.05);
 head.add(helmet);
 box(head,[.27,.09,.035],[0,.01,-.17],visor,false);
 cylinder(torso,.08,.11,.34,[0,.22,-.24],mats.cyan,10);

 root.userData.legs=[];
 for(const s of [-1,1]){
  const leg=new THREE.Group();
  leg.position.set(s*.13,.88,0);
  root.add(leg);
  cylinder(leg,.105,.13,.38,[0,-.2,0],armor,8);
  const knee=box(leg,[.19,.15,.2],[0,-.4,-.025],joint);
  cylinder(leg,.08,.11,.38,[0,-.59,0],armor,8);
  box(leg,[.17,.1,.28],[0,-.79,-.05],joint);
  leg.userData.side=s;
  root.userData.legs.push(leg);
 }
 root.userData.torso=torso;
 root.userData.visor=visor;
 return root;
}

export class PlayerSystem{
 constructor(scene,input,physics,cameraRig,net){
  this.scene=scene;
  this.input=input;
  this.physics=physics;
  this.cameraRig=cameraRig;
  this.net=net;
  this.mesh=makeCharacter();
  this.mesh.position.set(-18,0,-18);
  scene.add(this.mesh);
  this.velocityY=0;
  this.grounded=true;
  this.yaw=0;
  this.pitch=-.2;
  this.energy=0;
  this.score=0;
  this.lastNet=0;
  this.cooldowns={};
  this.jumpCount=0;
  this.jumpForce=8.5;
 }

 update(dt,t){
  const look=this.input.consumeLook();
  this.cameraRig.look(look.x,look.y);
  this.yaw=this.cameraRig.yaw;
  this.mesh.rotation.y=this.yaw;

  const move=this.input.move(),len=Math.hypot(move.x,move.z);
  if(len>1){move.x/=len;move.z/=len;}

  const sprint=this.input.down('ShiftLeft')||this.input.down('ShiftRight'),
        speed=sprint?9:(len>.05?7:4.5);

  const sin=Math.sin(this.yaw),cos=Math.cos(this.yaw),
        dx=(move.x*cos-move.z*sin)*speed*dt,
        dz=(move.x*sin+move.z*cos)*speed*dt;

  this.physics.move(this.mesh.position,dx,dz);

  const targetGround = this.physics.getGroundHeight(this.mesh.position.x, this.mesh.position.z);

  // Jump logic
  if(this.input.down('Space') && this.grounded){
   this.velocityY = this.jumpForce;
   this.grounded = false;
  }

  // Gravity & Vertical movement
  this.velocityY -= 25 * dt;
  this.mesh.position.y += this.velocityY * dt;

  // Ground collision
  if(this.mesh.position.y <= targetGround){
   this.mesh.position.y = targetGround;
   this.velocityY = 0;
   this.grounded = true;
  } else if (this.mesh.position.y > targetGround + 0.5) {
   this.grounded = false;
  }

  const walking=len>.08;
  this.mesh.userData.legs.forEach((l,i)=>{l.rotation.x=walking?Math.sin(t*10+i*Math.PI)*.48:0;});
  this.mesh.userData.arms.forEach((a,i)=>{a.rotation.x=walking?Math.sin(t*10+i*Math.PI+Math.PI)*.35:0;});

  this.cameraRig.update(this.mesh,dt);

  if(t-this.lastNet>.05){
   this.net?.sendMove(this.mesh.position,this.yaw);
   this.lastNet=t;
  }
 }
}
