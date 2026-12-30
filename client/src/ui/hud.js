export class Hud{
 constructor(){this.root=document.getElementById('hud');this.notice=document.getElementById('notice');this.energy=document.getElementById('energy-value');this.clock=document.getElementById('match-clock');this.district=document.getElementById('district-label');}
 show(){this.root.hidden=false;document.getElementById('boot').hidden=true;}
 setEnergy(v){this.energy.textContent=String(v);}
 setPlayers(n){const el=document.getElementById('player-count');if(el)el.textContent=String(n);}
 setClock(ms){const s=Math.max(0,Math.ceil(ms/1000));this.clock.textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
 announce(text){this.notice.textContent=text;this.notice.hidden=false;clearTimeout(this.timer);this.timer=setTimeout(()=>this.notice.hidden=true,3000);}
}
