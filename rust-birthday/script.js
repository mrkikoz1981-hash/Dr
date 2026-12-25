const $=s=>document.querySelector(s),app=$('#app'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const music={bg:new Audio('assets/music/background.m4a'),fun:new Audio('assets/music/birthday.m4a')};
let cur=null,vol=.6,muted=false,fade;
Object.values(music).forEach(a=>{a.loop=true;a.muted=false});
function track(n){const next=music[n];if(cur===next)return;clearInterval(fade);if(cur)cur.pause();cur=next;cur.volume=0;cur.play().catch(()=>{});
fade=setInterval(()=>{cur.volume=Math.min(vol,cur.volume+.05);if(cur.volume>=vol)clearInterval(fade)},100)}
const sfx=n=>{if(muted)return;const a=new Audio(`assets/sounds/${n}.mp3`);a.volume=vol;a.play().catch(()=>{})};
$('#mute').onclick=e=>{muted=!muted;Object.values(music).forEach(a=>a.muted=muted);e.target.textContent=muted?'🔇':'🔊'};
$('#vol').oninput=e=>{vol=+e.target.value;clearInterval(fade);if(cur)cur.volume=vol};
const panel=h=>{app.innerHTML=`<div class="panel">${h}</div>`;scrollTo(0,0)};
const screen=(h,btn)=>new Promise(r=>{panel(h+`<button class="go">${btn}</button>`);$('.go').onclick=r});
function ask(head,q,opts){return new Promise(r=>{panel(`<small>${head}</small><h2>${q}</h2>`+opts.map(o=>`<button>${o}</button>`).join('')+'<div id="after"></div>');
app.querySelectorAll('.panel>button').forEach((b,i)=>b.onclick=()=>{const all=app.querySelectorAll('.panel>button');all.forEach(x=>x.disabled=true);r({i,all})})})}
const next=html=>new Promise(r=>{$('#after').innerHTML=html+'<button class="go">Дальше</button>';$('#after .go').onclick=r});
const S={ok:0,total:0,tac:0,tags:{F:0,L:0,B:0,P:0,R:0,H:0,T:0,C:0},pts:0};
async function quiz(title,list){for(const [n,[q,right,a,b,c,why]] of list.entries()){const o=[right,a,b,c].sort(()=>Math.random()-.5);
const {i,all}=await ask(`${title} ${n+1}/${list.length}. Очки: ${S.pts}`,q,o);const good=o[i]===right;
all[o.indexOf(right)].className='ok';if(!good)all[i].className='no';S.total++;if(good){S.ok++;S.pts+=100}sfx(good?'loot':'death');
await next(`<p class="y">${good?'Верно! +100':'Мимо. Тиммейт ни при чём.'}\n${why}</p>`)}}
async function main(){
for(const t of ['CONNECTING TO SERVER...','Loading world...','Loading assets...','Loading player...','Checking inventory...','Preparing birthday event...','SERVER CONNECTED.']){panel(`<h2>${t}</h2>`);await wait(550)}
await screen('<h1>RUST: NARUTOBG</h1><p>BIRTHDAY WIPE — 26.12.2026\nPLAYER AGE: 18\n18 YEARS SURVIVED. ONE MORE WIPE BEGINS</p>','JOIN SERVER');
music.fun.play().then(()=>music.fun.pause()).catch(()=>{});track('bg');sfx('door');await playScene('inventory');
await screen('<h1>Добро пожаловать, NARUTOBG</h1><p>AGE: 18\nEXPERIENCE: 3–4 года в Rust-подобных играх\nSTATUS: SURVIVOR\n\nТы пережил вайпы, рейды и смерти от неизвестных. Проверим, настоящий ли ты Rust-игрок.</p>','START TEST');
await quiz('Знания',KNOW);await playScene('monument');
for(const [q,o] of SIT){const {i}=await ask('What would you do?',q,o.map(x=>x[0]));S.tac+=o[i][1];S.tags[o[i][2]]++}
sfx('death');await playScene('died');track('fun');
await screen('<h2>Мы знаем, как ты играешь. Но попробуем это доказать</h2>','Доказать');await playScene('chest');
for(const [q,o,joke] of WHO){const {i}=await ask('Personality test',q,o.map(x=>x[0]));S.tags[o[i][1]]++;sfx('notification');await next(`<p class="y">${joke}</p>`)}
await playScene('boost');
await screen('<h2>13 лет вместе. Но можно ли доверять этому тиммейту?</h2><p>13 лет назад: знакомство\n→ первые игры\n→ Last Island of Survival\n→ Oxide\n→ Minecraft Rust\n→ впереди настоящий Rust на ПК</p>','Проверить');
for(const [q,o,right] of TEAM){const {i,all}=await ask('Teammate test',q,o);if(right!==undefined){all[right].className='ok';if(i!==right)all[i].className='no';else S.tags.T++}
await next(right===undefined?'<p class="y">Ответ принят. Но мы оба знаем, что обвинят тиммейта.</p>':'')}
await screen('<p>13 лет знакомства, тысячи игровых приключений и впереди ещё один сервер, который мы обязательно превратим в хаос.</p>','К финальному испытанию');
track('bg');await playScene('door');await quiz('Final survival',HARD);
track('fun');panel('<h2>ТЕСТИРОВАНИЕ ЗАВЕРШЕНО\nРАСЧЁТ ИГРОВОГО ПРОФИЛЯ...</h2>');await playScene('build');await profile();
await playScene('airdrop');await screen('<h2>TARGET IDENTIFIED</h2><p>Ночь. Большая укреплённая база. Внутри праздничный сундук.</p>','🚀 НАЧАТЬ РЕЙД');
sfx('explosion');await playScene('raid');await playScene('birthday');fireworks();
await screen(`<h1 class="y">HAPPY BIRTHDAY, NARUTOBG!</h1><h2>LEVEL 18 UNLOCKED · 26.12.2026</h2><p>${WISH}</p>`,'Ещё фейерверк');
const again=()=>{fireworks();$('.go').onclick=again};again()}
async function profile(){const know=Math.round(S.ok/S.total*100),tac=Math.round(S.tac/(SIT.length*3)*100),t=S.tags;
const [hours,rank]=RANKS[Math.min(9,Math.floor((know*.65+tac*.35)/10))];
const top=Object.keys(t).sort((a,b)=>t[b]-t[a]).slice(0,2);const p=(base,k,step)=>Math.min(100,base+t[k]*step);
const stats=[['Знание Rust',know],['Тактика',tac],['Уровень тильта',p(30,'C',18)],['Страх потерять ресурсы',p(40,'H',15)],['Любовь к фарму',p(20,'F',22)],['Любовь к PvP',p(20,'P',16)],['Любовь к рейдам',p(30,'R',35)],['Доверие к тиммейту',p(10,'T',18)]];
const done=screen(`<small>PLAYER: NARUTOBG · AGE 18</small><h1>${hours} HOURS — ${rank}</h1><h2 class="y">${top.map(k=>STYLE[k][0]).join(' / ')}</h2><p>${top.map(k=>STYLE[k][1]).join(' ')}\n(Шуточная оценка, не часы в Steam.)</p>`+stats.map(([n,v])=>`${n}: ${v}%<div class="bar"><i style="width:0" data-v="${v}"></i></div>`).join('')+'<p class="y">🏆 18 YEARS SURVIVED — ACHIEVEMENT UNLOCKED</p>','THE BIRTHDAY RAID');
setTimeout(()=>app.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.v+'%'),50);await done}
main();
