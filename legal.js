const $=s=>document.querySelector(s);
const CP='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-dasharray="2 6" opacity=".5"/><g class="nd"><path class="nb" d="M50 10L62 50H38Z"/><path class="na" d="M50 90L62 50H38Z"/></g><circle cx="50" cy="50" r="5" fill="currentColor"/></svg>';
document.querySelector('.lg').innerHTML=CP;
const cv=$('#bg'),cx=cv.getContext('2d'),P=Array.from({length:140},()=>({x:Math.random(),y:Math.random(),z:Math.random()*.9+.1,r:Math.random()*1.6+.6}));let W,H,col='#5ee7ff';
function draw(){W=cv.width=innerWidth;H=cv.height=innerHeight;const n=Math.min(140,W*H/11000|0),S_=P.slice(0,n).map(p=>({...p,x:p.x*W,y:p.y*H}));cx.clearRect(0,0,W,H);cx.fillStyle=cx.strokeStyle=col;for(const p of S_){cx.globalAlpha=.45+.5*p.z;cx.beginPath();cx.arc(p.x,p.y,p.r*(.6+p.z),0,6.3);cx.fill();for(const q of S_){const l=Math.hypot(p.x-q.x,p.y-q.y);if(l<105){cx.globalAlpha=(1-l/105)*.3;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}}
const upd=()=>{col=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||col;draw()};
upd();addEventListener('resize',draw);matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>setTimeout(upd,60));
addEventListener('pointermove',e=>{const dx=e.clientX-innerWidth/2,dy=e.clientY-innerHeight/2;document.querySelectorAll('.nd').forEach(n=>n.style.transform='rotate('+(Math.atan2(dy,dx)*180/Math.PI+90)+'deg)')},{passive:true});
$('#th').onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark';setTimeout(upd,60)};
