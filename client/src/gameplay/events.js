export class WorldEvents{
 constructor(onEvent, renderer, player){
  this.onEvent=onEvent;
  this.renderer=renderer;
  this.player=player;
  this.events=['GRAVITY SURGE','MAGNETIC STORM','BLACKOUT','ENERGY RAIN','CORE INSTABILITY','PLATFORM COLLAPSE','LASER PROTOCOL','WORLD SPLIT'];
  this.next=35;
  this.active=null;
 }

 update(seconds){
  if(this.active && seconds >= this.active.ends){
   this.onEvent({type:'recovery', name:this.active.name});
   this.resetEffects();
   this.active=null;
  }

  if(!this.active && seconds >= this.next){
   const name=this.events[Math.floor(seconds/35)%this.events.length];
   this.active={name, ends:seconds+18};
   this.onEvent({type:'warning', name});

   setTimeout(()=>{
    this.onEvent({type:'active', name});
    this.applyEffects(name);
   }, 5000);

   this.next=seconds+45;
  }
 }

 applyEffects(name){
  if(!this.renderer) return;
  if(name === 'BLACKOUT'){
   this.renderer.renderer.toneMappingExposure = 0.5;
  } else if(name === 'GRAVITY SURGE' && this.player){
   this.player.jumpForce = 12.0; // Higher jumps during gravity surge
  } else if(name === 'CORE INSTABILITY'){
   this.renderer.renderer.toneMappingExposure = 1.8;
  }
 }

 resetEffects(){
  if(!this.renderer) return;
  this.renderer.renderer.toneMappingExposure = 1.12;
  if(this.player){
   this.player.jumpForce = 8.5;
  }
 }
}
