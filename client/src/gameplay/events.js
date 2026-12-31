export class WorldEvents{
 constructor(onEvent){this.onEvent=onEvent;this.events=['GRAVITY SURGE','MAGNETIC STORM','BLACKOUT','ENERGY RAIN','CORE INSTABILITY','PLATFORM COLLAPSE','LASER PROTOCOL','WORLD SPLIT'];this.next=35;this.active=null;}
 update(seconds){if(this.active&&seconds>=this.active.ends){this.onEvent({type:'recovery',name:this.active.name});this.active=null;}if(!this.active&&seconds>=this.next){const name=this.events[Math.floor(seconds/35)%this.events.length];this.active={name,ends:seconds+18};this.onEvent({type:'warning',name});setTimeout(()=>this.onEvent({type:'active',name}),5000);this.next=seconds+45;}}
}
