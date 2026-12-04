(()=>{ "use strict";
const KEY='cc-adventure-v1.checkpoint', MUTE='cc-adventure-v1.muted';
const pages=['./index.html','./lichter-chaos.html','./krampus-express.html','./backstreet-elves.html','./das-letzte-packerl.html'];
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function set(k,v){try{localStorage.setItem(k,String(v));return true}catch{return false}}
function checkpoint(){const n=Number(get(KEY));return Number.isInteger(n)&&n>=0&&n<=5?n:0}
function save(n){return set(KEY,n)}
function complete(n){if(checkpoint()<n)save(n)}
let timer=null, interval=null, box=null;
function cancel(){clearTimeout(timer);clearInterval(interval);timer=interval=null;if(box)box.remove();box=null}
function go(n){cancel();location.href=pages[n]||pages[0]}
function advance(n,label,seconds=5,host=document.querySelector('main')){cancel();complete(n);box=document.createElement('div');box.className='cc-next';const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>go(n);const p=document.createElement('small');let remaining=seconds;p.textContent='Weiter in '+remaining+' s';box.append(b,p);host.append(box);interval=setInterval(()=>{remaining--;p.textContent='Weiter in '+Math.max(0,remaining)+' s'},1000);timer=setTimeout(()=>go(n),seconds*1000);}
window.CC={checkpoint,save,complete,go,advance,cancel,muted:()=>get(MUTE)==='1',mutePref:()=>get(MUTE),setMuted:v=>set(MUTE,v?'1':'0')};
})();