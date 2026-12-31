export class InputSystem {
  constructor(canvas) {
    this.canvas=canvas;this.keys=new Set();this.lookX=0;this.lookY=0;this.pointer=false;this.joy={x:0,z:0};this.touchLook=false;
    addEventListener('keydown',e=>{this.keys.add(e.code);if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();});
    addEventListener('keyup',e=>this.keys.delete(e.code));
    addEventListener('blur',()=>this.keys.clear());
    canvas.addEventListener('click',()=>{if(!matchMedia('(pointer:coarse)').matches)canvas.requestPointerLock?.().catch?.(()=>{});});
    addEventListener('mousemove',e=>{if(document.pointerLockElement===canvas){this.lookX+=e.movementX;this.lookY+=e.movementY;}});
    canvas.addEventListener('touchstart',e=>{for(const t of e.changedTouches){this.touches.set(t.identifier,{x:t.clientX,y:t.clientY,lastX:t.clientX,lastY:t.clientY,startX:t.clientX,startY:t.clientY});}},{passive:false});
    this.touches=new Map();
    canvas.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){const p=this.touches.get(t.identifier);if(!p)continue;const dx=t.clientX-p.lastX,dy=t.clientY-p.lastY;p.lastX=t.clientX;p.lastY=t.clientY;if(p.startX<innerWidth*.42){this.joy.x=Math.max(-1,Math.min(1,(t.clientX-p.startX)/55));this.joy.z=Math.max(-1,Math.min(1,(t.clientY-p.startY)/55));}else{this.lookX+=dx*1.6;this.lookY+=dy*1.6;}}},{passive:false});
    const end=e=>{for(const t of e.changedTouches)this.touches.delete(t.identifier);if(!this.touches.size)this.joy={x:0,z:0};};canvas.addEventListener('touchend',end);canvas.addEventListener('touchcancel',end);
  }
  consumeLook(){const v={x:this.lookX,y:this.lookY};this.lookX=0;this.lookY=0;return v;}
  move(){return {x:(this.keys.has('KeyD')?1:0)-(this.keys.has('KeyA')?1:0)+this.joy.x,z:(this.keys.has('KeyS')?1:0)-(this.keys.has('KeyW')?1:0)+this.joy.z};}
  down(code){return this.keys.has(code);}
}
