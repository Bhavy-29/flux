import * as THREE from 'three';
export class ThirdPersonCamera {
  constructor(camera){this.camera=camera;this.yaw=0;this.pitch=-0.2;this.distance=6;this.target=new THREE.Vector3();this.desired=new THREE.Vector3();}
  look(dx,dy){this.yaw-=dx*0.0025;this.pitch=Math.max(-0.95,Math.min(0.55,this.pitch-dy*0.002));}
  update(player,dt){this.target.set(player.position.x,player.position.y+1.35,player.position.z);const horizontal=Math.cos(this.pitch)*this.distance;this.desired.set(this.target.x+Math.sin(this.yaw)*horizontal,this.target.y+Math.sin(-this.pitch)*this.distance,this.target.z+Math.cos(this.yaw)*horizontal);const alpha=1-Math.exp(-dt*9);this.camera.position.lerp(this.desired,alpha);this.camera.lookAt(this.target);}
}
