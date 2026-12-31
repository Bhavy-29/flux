import * as THREE from 'three';
import { RendererSystem } from './renderer.js';
import { InputSystem } from './input.js';
import { PhysicsSystem } from './physics.js';
import { ThirdPersonCamera } from './camera.js';
import { WorldSystem } from './world/world.js';
import { PlayerSystem } from './player.js';
import { AbilitySystem } from './abilities.js';
import { NetworkSystem } from './network.js';
import { CollectiblesSystem } from './gameplay/collectibles.js';
import { WorldEvents } from './gameplay/events.js';
import { Hud } from './ui/hud.js';

const viewport=document.getElementById('viewport'),hud=new Hud();let renderer,world,input,physics,cameraRig,player,abilities,network,collectibles,events,started=false,endsAt=0;
function fail(error){console.error('FLUX boot error:',error);const box=document.getElementById('error-screen');box.hidden=false;box.textContent=`FLUX could not start: ${error.message||error}`;}
try{renderer=new RendererSystem(viewport);world=new WorldSystem(renderer.scene);input=new InputSystem(renderer.renderer.domElement);physics=new PhysicsSystem();cameraRig=new ThirdPersonCamera(renderer.camera);network=new NetworkSystem(state=>{if(state.connected){document.getElementById('connection-status').textContent='Connected · real players only';document.querySelector('.status-dot').classList.add('online');}if(state.error)document.getElementById('connection-status').textContent=`Server unavailable: ${state.error}`;if(state.players)hud.setPlayers(state.players.length);if(state.status==='playing'&&state.endsAt)endsAt=state.endsAt;if(state.event==='energyEvent'){}if(state.energyEvent)hud.announce(`${state.energyEvent.playerId===network.socket.id?'Energy secured':'Energy fragment collected'} · ${state.energyEvent.energy} FLUX`);if(state.status==='ended')hud.announce(`MATCH COMPLETE · ${state.results?.[0]?.name||'No winner'}`);if(state.abilityEvent&&state.abilityEvent.playerId!==network.socket.id)hud.announce(`${state.abilityEvent.ability.toUpperCase()} ACTIVATED`);},text=>hud.announce(text));network.attachScene(renderer.scene);player=new PlayerSystem(renderer.scene,input,physics,cameraRig,network);abilities=new AbilitySystem(renderer.scene,player,physics,network);collectibles=new CollectiblesSystem(renderer.scene,network,v=>{player.energy+=v;player.score+=v;hud.setEnergy(player.energy);});events=new WorldEvents(e=>hud.announce(`${e.type==='warning'?'WARNING':'EVENT'} · ${e.name}`), renderer, player);
 document.getElementById('enter-world').addEventListener('click',()=>{if(started)return;network.connect('Flux Runner',result=>{if(!result?.ok){document.getElementById('connection-status').textContent=result?.error||'Connection failed';return;}started=true;hud.show();});});
 document.getElementById('leave-match').addEventListener('click',()=>location.reload());
 addEventListener('keydown',e=>{if(!started)return;const map={KeyQ:'dash',KeyE:'shield',KeyF:'magnet',KeyR:'shockwave'};if(map[e.code])abilities.use(map[e.code],performance.now()/1000);});
 let last=performance.now(),elapsed=0;function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000);last=t;elapsed+=dt;if(started){player.update(dt,elapsed);network.update(dt);abilities.update(dt);collectibles.update(dt,elapsed,player);events.update(elapsed);if(endsAt)hud.setClock(endsAt-Date.now());if(input.down('ShiftLeft')||input.down('ShiftRight')){} }world.update(dt,elapsed);renderer.render();}requestAnimationFrame(frame);
 document.getElementById('enter-world').disabled=false;document.getElementById('enter-world').textContent='JOIN LIVE MATCH';document.getElementById('connection-status').textContent='Ready · live server required';
}catch(error){fail(error);}
