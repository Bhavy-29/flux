import { io } from 'https://cdn.jsdelivr.net/npm/socket.io-client@4.8.1/+esm';
import * as THREE from 'three';
import { makeCharacter } from './player.js';
export class NetworkSystem{
 constructor(onState,onToast){this.onState=onState;this.onToast=onToast;this.socket=io({transports:['websocket','polling'],autoConnect:false});this.remote=new Map();this.connected=false;this.bind();}
 bind(){this.socket.on('connect',()=>{this.connected=true;this.onState({connected:true});});this.socket.on('connect_error',e=>this.onState({connected:false,error:e.message}));this.socket.on('disconnect',()=>{this.connected=false;this.onState({connected:false});});this.socket.on('roomState',s=>{this.roomId=s.roomId;this.onState({connected:true,...s});for(const p of s.players)if(p.id!==this.socket.id)this.ensure(p);});this.socket.on('playerMoved',p=>{const r=this.ensure(p);r.userData.target.set(p.x,p.y,p.z);r.userData.yaw=p.yaw;});this.socket.on('playerLeft',({id})=>{const r=this.remote.get(id);if(r){this.scene?.remove(r);this.remote.delete(id);}});this.socket.on('matchStarted',m=>this.onState({status:'playing',...m}));this.socket.on('matchEnded',m=>this.onState({status:'ended',...m}));this.socket.on('energyCollected',e=>this.onState({energyEvent:e}));this.socket.on('abilityUsed',a=>this.onState({abilityEvent:a}));}
 attachScene(scene){this.scene=scene;}
 connect(name,done){this.socket.connect();this.socket.once('connect',()=>this.socket.emit('joinMatch',{name},done));this.socket.once('connect_error',()=>done({ok:false,error:'Could not connect to local match server.'}));}
 ensure(p){if(!this.scene||p.id===this.socket.id)return null;let r=this.remote.get(p.id);if(!r){r=makeCharacter(0x9a3955);r.position.set(p.x,p.y,p.z);r.userData.target=new THREE.Vector3(p.x,p.y,p.z);r.userData.yaw=p.yaw;this.scene.add(r);this.remote.set(p.id,r);}return r;}
 sendMove(pos,yaw){if(this.connected)this.socket.volatile.emit('move',{x:pos.x,z:pos.z,yaw});}
 useAbility(ability){if(this.connected)this.socket.emit('ability',{ability});}
 collect(id,value){return new Promise(resolve=>this.socket.emit('collectEnergy',{pickupId:id,value},resolve));}
 update(dt){for(const r of this.remote.values()){r.position.lerp(r.userData.target,1-Math.exp(-dt*14));r.rotation.y=r.userData.yaw;}}
}
