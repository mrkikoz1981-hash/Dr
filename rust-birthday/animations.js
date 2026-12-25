// actor: [emoji, x0, y0, x1, y1, delay(s), size]  — координаты в % экрана
const SCENES={
door:['Door camping… ждём',[['🚪',60,48,60,48,0,90],['🧍',15,55,48,58,0],['🏃',63,55,90,55,2.4]]],
boost:['Teammate boost',[['🏠',60,42,60,42,0,110],['🧎',20,58,52,58,0],['🧗',10,56,52,47,1],['🤸',52,47,63,35,2.3]]],
chest:['Сортируем сундук. Опять.',[['🧰',42,55,42,55,0,90],['🪵',10,25,32,70,.3],['🪨',80,20,46,70,.9],['⚙️',15,80,60,70,1.5]]],
died:['YOU DIED. Ресурсы потеряны.',[['💀',42,40,42,40,0,100],['🎒',45,55,90,85,1]]],
raid:['RAID INITIATED',[['🏰',62,42,62,42,0,120],['🧍',8,56,22,56,0],['🚀',24,54,64,48,1.2],['💥',60,40,60,40,2.6,150],['💨',62,45,66,20,2.9,90]]],
monument:['Лутаем РТ',[['🏭',55,40,55,40,0,130],['🚶',5,58,55,58,0],['📦',58,58,8,78,2],['🔩',60,56,18,78,2.4]]],
airdrop:['Airdrop!',[['✈️',-10,22,110,22,0,70],['🪂',45,22,45,55,1.1],['🎁',45,32,45,65,1.1]]],
build:['Строим базу',[['🟫',35,66,35,66,0],['🟫',50,66,50,66,.3],['🧱',35,20,35,57,.8],['🧱',50,20,50,57,1.3],['🏠',41,10,41,42,2,90]]],
inventory:['Inventory',[['🎒',42,30,42,30,0,90],['🔫',42,32,15,65,.4],['🪓',42,32,40,65,.8],['🩹',42,32,65,65,1.2]]],
birthday:['LEVEL 18 UNLOCKED',[['🧰',42,55,42,55,0,100],['🎆',42,55,12,20,.5],['🎁',42,55,75,25,.8],['🎉',42,55,45,18,1.1]]]};
function playScene(name){return new Promise(done=>{const s=document.getElementById('scene'),[t,list]=SCENES[name];
s.className=name==='died'?'dead':'';s.innerHTML=`<b>${t}</b>`;s.style.display='block';
list.forEach(([e,x,y,a,b,d,size])=>{const el=document.createElement('span');el.textContent=e;if(size)el.style.fontSize=size+'px';s.append(el);
el.animate([{left:x+'%',top:y+'%',opacity:0},{opacity:1,offset:.1},{left:a+'%',top:b+'%',opacity:1}],{duration:1200,delay:d*1000,fill:'both',easing:'ease-in-out'})});
const end=()=>{clearTimeout(timer);s.style.display='none';done()},timer=setTimeout(end,4200);s.onclick=end})}
function fireworks(){const c=document.getElementById('fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;let p=[],n=0;
(function f(){g.clearRect(0,0,c.width,c.height);
if(n%35===0&&n<700){const x=Math.random()*c.width,y=Math.random()*c.height*.6,h=20+Math.random()*40;for(let i=0;i<50;i++){const a=Math.random()*7,v=Math.random()*4;p.push({x,y,h,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:80})}}
p=p.filter(q=>q.l-->0);p.forEach(q=>{q.x+=q.vx;q.y+=q.vy+=.04;g.fillStyle=`hsla(${q.h},90%,60%,${q.l/80})`;g.fillRect(q.x,q.y,4,4)});
if(++n<800)requestAnimationFrame(f)})()}
