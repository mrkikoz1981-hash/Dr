let AC;
function noise(d,f0,f1,g,w=0){const t=AC.currentTime+w,b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
const s=AC.createBufferSource(),f=AC.createBiquadFilter(),v=AC.createGain();s.buffer=b;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);v.gain.setValueAtTime(g*vol,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(v).connect(AC.destination);s.start(t)}
function tone(f0,f1,d,type,g,w=0){const t=AC.currentTime+w,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);v.gain.setValueAtTime(g*vol,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+d)}
const SYNTH={explosion(){noise(1.8,1800,50,1);tone(110,28,1.2,'sine',1)},rocket(){noise(1.2,400,4000,.5)},
door(){tone(90,190,.6,'sawtooth',.15);noise(.15,900,200,.6,.55)},death(){tone(220,45,1.6,'sawtooth',.3);tone(233,47,1.6,'sawtooth',.2)},
loot(){tone(700,1100,.08,'square',.12);noise(.1,3000,800,.3)},notification(){tone(660,660,.12,'triangle',.3);tone(990,990,.2,'triangle',.3,.12)},
step(){noise(.09,600,100,.5)},hit(){noise(.2,1500,150,.9);tone(160,60,.2,'square',.3)},plane(){tone(85,70,4,'sawtooth',.18);noise(4,300,200,.3)},
thud(){tone(90,40,.3,'sine',.9);noise(.25,700,100,.5)},chime(){[523,659,784,1047].forEach((f,i)=>tone(f,f,.6,'triangle',.25,i*.13))}};
function SFX(n){if(muted)return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const a=new Audio(`assets/sounds/${n}.mp3`);a.volume=vol;a.play().catch(()=>SYNTH[n]&&SYNTH[n]())}

let g;const k=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),mix=(a,b,p)=>a+(b-a)*p;
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},O=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()};
const P=(c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach((v,i)=>i%2||g[i?'lineTo':'moveTo'](v,p[i+1]));g.fill()};
const L=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((v,i)=>i%2||g[i?'lineTo':'moveTo'](v,p[i+1]));g.stroke()};
const T=(s,x,y,size,c)=>{g.font=`700 ${size}px Oswald,sans-serif`;g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)};
function world(t){const s=g.createLinearGradient(0,0,0,470);s.addColorStop(0,'#0b1020');s.addColorStop(1,'#5a3d2b');R(-20,-20,400,680,s);O(290,90,26,'#e8dfc0');
for(let i=0;i<30;i++)R((i*97)%360,(i*53)%250,2,2,'#ffffff66');P('#1f2a20',-20,440,70,330,160,420,270,310,380,430,380,480,-20,480);
for(let i=0;i<9;i++){const x=i*46-5,y=455-(i*31)%30;P('#111a12',x,y-80,x-22,y,x+22,y)}R(-20,450,400,210,'#3a3020');for(let i=0;i<60;i++)R((i*71)%360,460+(i*37)%170,5,2,'#54452c')}
function man(x,y,{c='#c9a227',walk=0,crouch=0,name,dir=1,lie=0}={}){g.save();g.translate(x,y);g.rotate(-lie*1.55);g.scale(dir,1);const s=Math.sin(walk)*14,h=crouch*22;
L('#2c2a26',11,-4,-42+h,-8-s-crouch*14,-20+h/2,-8-s,0);L('#38352f',11,4,-42+h,8+s+crouch*14,-20+h/2,8+s,0);
L(c,22,0,-44+h,3,-72+h);L(c,8,0,-70+h,-14+s/2,-52+h,-8+s,-38+h);O(5,-92+h,13,c);R(5,-97+h,13,9,'#16191c');R(8,-95+h,8,2,'#7fb6c9');L(c,8,3,-70+h,18,-56+h,30,-62+h);g.restore();
if(name)T(name,x,y-116+h,13,'#9fd36b')}
function wall(x,y,w,h){R(x,y,w,h,'#77746b');for(let r=0;r*20<h;r++)for(let c=-1;c*40<w;c++){const a=Math.max(x,x+c*40+(r%2)*20),b=Math.min(x+w,x+c*40+(r%2)*20+38);if(b>a)R(a,y+r*20,b-a,Math.min(18,h-r*20),(r+c)%3?'#8a867b':'#98938a')}}
function door(x,y,open){R(x,y,54,100,'#0c0a08');const w=54*(1-open*.8);R(x,y,w,100,'#6d4a35');R(x,y+14,w,7,'#3b3b3b');R(x,y+74,w,7,'#3b3b3b');O(x+w-9,y+52,3,'#d6b23e')}
function item(n,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);
[()=>{L('#8a5a30',9,-13,6,13,-6);L('#a9743f',9,-12,-5,12,7)},()=>P('#9a9a96',-15,9,-9,-9,6,-13,15,4,6,12),()=>P('#d9c22f',-14,10,-7,-11,3,-2,9,-10,15,10),
()=>{R(-15,-4,30,12,'#8d98a0');P('#b9c3ca',-15,-4,-9,-12,21,-12,15,-4)},()=>{L('#26282b',6,-17,-2,17,-2);L('#8a5a30',7,-6,0,-15,9);L('#26282b',5,2,0,6,12)},()=>{R(-13,-11,26,22,'#ddd8cc');R(-3,-8,6,16,'#b8301f');R(-8,-3,16,6,'#b8301f')}][n]();g.restore()}
function burst(x,y,a,cols,n,sp){if(a<=0||a>2.5)return;for(let i=0;i<n;i++){const d=i*2.4,v=sp*(.3+(i*7%10)/10);g.globalAlpha=1-a/2.5;O(x+Math.cos(d)*v*a,y+Math.sin(d)*v*a+60*a*a,3+i%5,cols[i%cols.length])}g.globalAlpha=1}
function chest(x,y,open){if(open>0){g.globalAlpha=open*.6;P('#ffd75a',x-60,y,x-120,y-220,x+120,y-220,x+60,y);g.globalAlpha=1}R(x-70,y,140,70,'#6b4526');R(x-70,y+24,140,8,'#3d3d3d');R(x-72,y-26-open*40,144,28,'#85592f');R(x-9,y-4,18,24,'#d6b23e')}
const hotbar=(n)=>{for(let i=0;i<6;i++){R(27+i*52,560,46,46,'#000a');if(i<n)item(i,50+i*52,583)}};

// сцена: [длительность, [[секунда, звук]], рисунок(t)]
const SCENES={
door:[4.2,[[2,'door'],[2.9,'hit']],t=>{world();wall(130,330,230,140);door(190,370,k(t,2,2.4));man(160,470,{crouch:1-k(t,2.6,2.9),name:'Narutobg'});
if(t>2.3)man(mix(225,290,k(t,2.3,2.9)),470,{c:'#7a6a55',lie:k(t,2.9,3.4)});T(t<2?'Тсс… кто-то выйдет':'СЮРПРИЗ!',180,120,28,'#d6b23e')}],
boost:[4.5,[[.3,'step'],[.8,'step'],[1.4,'thud'],[3,'step'],[3.6,'thud']],t=>{world();wall(230,300,130,170);R(220,286,150,16,'#5c4630');
const up=k(t,1.8,2.6)*22,j=k(t,3,3.6);man(190,470,{c:'#5d7a2f',crouch:1-up/22,name:'Тиммейт'});const a=k(t,.8,1.5);
man(mix(mix(mix(60,140,k(t,0,.8)),190,a),270,j),mix(mix(470,388,a)-up,286,j)-Math.sin(j*3.14)*50,{walk:t<.8?t*12:0,name:'Narutobg'});T('TEAMMATE BOOST',180,120,30,'#d6b23e')}],
chest:[4.5,[...Array(12)].map((_,i)=>[.5+i*.25,'loot']),t=>{R(0,0,360,640,'#1c1b18');T('СОРТИРОВКА СУНДУКА',180,110,26,'#d6b23e');
for(let i=0;i<24;i++){const x=36+(i%6)*58,y=190+(i/6|0)*62;R(x-26,y-26,52,52,'#46433b');const p=k(t,.2+i*.11,.8+i*.11);item(i/6|0,mix((i*137)%300+30,x,p),mix(200+(i*89)%360,y,p))}
if(t>3.6)T('100% ИДЕАЛЬНО',180,500,34,'#9fd36b')}],
died:[3.8,[[0,'hit'],[.4,'death']],t=>{world();man(180,500,{lie:k(t,0,.6),name:'Narutobg'});g.globalAlpha=k(t,.4,1.4)*.75;R(0,0,360,640,'#3a0300');g.globalAlpha=1;
if(t>1){T('YOU DIED',180,220,64,'#e2432c');T('Тебя убил: бомж с луком',180,270,20,'#eee')}if(t>2)T('Потеряно: сера ×10 000',180,310,20,'#d9c22f')}],
raid:[6.5,[[.8,'notification'],[1.8,'rocket'],[3,'explosion'],[3.5,'thud']],t=>{const q=t>3&&t<3.8?(3.8-t)*18:0;g.translate((Math.random()-.5)*q,(Math.random()-.5)*q);world();
wall(215,250,145,220);for(let x=215;x<350;x+=40)R(x,232,24,20,'#77746b');R(285,290,34,30,'#ffcf5a');
if(t>3){P('#0d0805',222,470,232,390,255,400,268,355,295,385,320,370,330,470);chest(276,440,.3+k(t,3.5,5)*.3)}
man(60,470,{name:'Narutobg'});L('#4b5338',13,48,400,108,404);
if(t>1.8&&t<3){const p=k(t,1.8,3),x=mix(108,235,p),y=404+Math.sin(p*3.14)*-20;for(let i=1;i<14;i++)O(x-i*9,y+(i%3)*3,3+i,`rgba(190,190,180,${.5-i*.035})`);R(x-12,y-5,24,10,'#a33');P('#ddd',x+12,y-5,x+24,y,x+12,y+5);O(x-15,y,7,'#ffb020')}
const a=t-3;burst(245,405,a,['#fff2a8','#ff9a1f','#d0371c','#555','#8a867b'],110,120);if(a>0&&a<.25){g.globalAlpha=1-a*4;R(-30,-30,420,700,'#fff');g.globalAlpha=1}
T(t<1.8?'TARGET IDENTIFIED':t<3?'RAID INITIATED':'СТЕНА ПАЛА',180,130,30,t<3?'#e2432c':'#9fd36b')}],
monument:[5,[[.3,'step'],[.8,'step'],[1.3,'step'],[2.2,'door'],[3,'loot'],[3.4,'loot'],[3.8,'loot']],t=>{world();R(200,250,60,200,'#4a4d4c');R(270,310,70,140,'#5b4a3c');R(215,150,18,100,'#3b3b3b');if(t%1<.5)O(224,146,6,'#f33');L('#8a6a2a',7,60,450,60,200,180,200);L('#777',2,160,200,160,300);
man(mix(20,210,k(t,0,2)),480,{walk:t<2?t*11:0,crouch:k(t,2,2.3),name:'Narutobg'});const o=k(t,2.2,2.7);R(240,446,62,34,'#3f5d33');R(238,434-o*22,66,13,'#557a45');
const n=Math.min(5,Math.max(0,(t-2.6)/.4|0));hotbar(n);for(let i=0;i<5;i++){const p=k(t,2.6+i*.4,3+i*.4);if(p>0&&p<1)item(i,mix(270,50+i*52,p),mix(440,583,p)-Math.sin(p*3.14)*90,1.3)}T('ЛУТАЕМ РТ',180,100,30,'#d6b23e')}],
airdrop:[5,[[0,'plane'],[3.6,'thud'],[4,'notification']],t=>{world();const x=mix(-80,460,t/4);R(x-55,95,110,22,'#8b8f86');P('#6d7169',x-10,106,x-35,152,x+12,152,x+22,106);P('#6d7169',x-52,95,x-66,70,x-32,95);
if(t>1.2){const y=mix(130,455,k(t,1.2,3.6));if(t<3.6){P('#b8301f',140,y-70,150,y-105,180,y-118,210,y-105,220,y-70);L('#ccc',2,140,y-70,180,y-10,220,y-70)}R(155,y-22,50,38,'#5d7a2f');R(155,y-8,50,6,'#d6b23e')}
for(let i=0;i<14&&t>3.7;i++){const a=(t*1.5+i/14*3)%3;O(180+a*18+Math.sin(i)*8,430-a*75,6+a*9,`rgba(200,60,40,${.45-a*.14})`)}T('AIRDROP',180,50,30,'#d6b23e')}],
build:[4.5,[[.4,'thud'],[1,'thud'],[1.6,'thud'],[2.2,'door'],[2.9,'thud'],[3.3,'chime']],t=>{world();const drop=(a,f)=>{if(t>a-.4){g.save();g.translate(0,-(1-k(t,a-.4,a))*300);f();g.restore()}};
drop(.4,()=>R(70,455,220,22,'#77746b'));drop(1,()=>wall(80,345,70,110));drop(1.6,()=>wall(210,345,70,110));drop(2.2,()=>{wall(150,345,60,10);door(153,355,0)});drop(2.9,()=>P('#5c4630',62,348,180,265,298,348));man(330,470,{dir:-1,name:'Narutobg'});T('СТРОИМ БАЗУ',180,120,30,'#d6b23e')}],
inventory:[3.2,[[0,'door'],[.6,'loot'],[1,'loot'],[1.4,'loot']],t=>{world();g.translate(0,(1-k(t,0,.5))*500);R(20,180,320,300,'#1b1a17ee');T('INVENTORY',180,215,24,'#d6b23e');
for(let i=0;i<20;i++){const x=54+(i%5)*63,y=260+(i/5|0)*58;R(x-27,y-25,54,50,'#46433b');if(i<6&&t>.6+i*.2)item(i,x,y)}hotbar(3)}],
birthday:[6,[[.8,'door'],[1.4,'chime'],[2.2,'explosion'],[3.4,'explosion'],[4,'chime']],t=>{R(0,0,360,640,'#17100a');wall(0,80,360,90);const o=k(t,.8,1.5);chest(180,450,o);
burst(80,230,t-2.2,['#ffd75a','#fff'],60,100);burst(280,210,t-3.4,['#e2432c','#9fd36b'],60,100);
for(let i=0;i<70&&t>1.4;i++)R((i*83)%360+Math.sin(t*3+i)*12,((t-1.4)*(80+i%7*25)+i*47)%640,6,10,['#ffd75a','#e2432c','#9fd36b','#6fb7d6'][i%4]);
if(t>1.6){T('LEVEL 18',180,280,58,'#ffd75a');T('UNLOCKED',180,325,34,'#fff')}}]};

function playScene(name){return new Promise(done=>{const s=document.getElementById('scene'),[dur,cues,draw]=SCENES[name],duck=v=>{if(cur){clearInterval(fade);cur.volume=vol*v}};
s.innerHTML='';s.style.display='block';duck(.3);let over=false,started=false;
const end=()=>{if(over)return;over=true;s.style.display='none';s.innerHTML='';duck(1);done()};
const v=document.createElement('video');v.src=`assets/video/${name}.mp4`;v.playsInline=true;v.muted=muted;
const canvas=()=>{if(started||over)return;started=true;const c=document.createElement('canvas');c.width=720;c.height=1280;c.style.cssText='width:100%;height:100%;object-fit:contain';s.append(c);const x=c.getContext('2d');let t0,i=0;
requestAnimationFrame(function f(now){if(over)return;t0=t0||now;const t=(now-t0)/1000;while(i<cues.length&&cues[i][0]<=t)SFX(cues[i++][1]);g=x;g.setTransform(2,0,0,2,0,0);draw(t);t<dur?requestAnimationFrame(f):end()})};
v.onerror=canvas;v.onloadeddata=()=>{if(started||over)return;started=true;v.style.cssText='width:100%;height:100%;object-fit:contain';s.append(v);v.onended=end;v.play().catch(()=>{v.muted=true;v.play().catch(end)})};
setTimeout(()=>{if(!started)canvas()},1200);v.load();const born=Date.now();s.onclick=()=>{if(Date.now()-born>1500){v.pause();end()}}})}
function fireworks(){const c=document.getElementById('fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;let p=[],n=0;
(function f(){x.clearRect(0,0,c.width,c.height);
if(n%35===0&&n<700){if(n%105===0)SFX('explosion');const a=Math.random()*c.width,b=Math.random()*c.height*.6,h=Math.random()*60;for(let i=0;i<60;i++){const d=Math.random()*7,v=Math.random()*4;p.push({x:a,y:b,h,vx:Math.cos(d)*v,vy:Math.sin(d)*v,l:80})}}
p=p.filter(q=>q.l-->0);p.forEach(q=>{q.x+=q.vx;q.y+=q.vy+=.04;x.fillStyle=`hsla(${q.h},90%,60%,${q.l/80})`;x.fillRect(q.x,q.y,4,4)});if(++n<800)requestAnimationFrame(f)})()}
