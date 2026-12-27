'use strict';
const $=s=>document.querySelector(s),cv=$('#c'),g=cv.getContext('2d'),ui=$('#ui');
const W=960,H=540,FLOOR=470,bn=n=>String(Math.ceil(n)).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
// সব চরিত্র কাল্পনিক। [নাম, পোশাক, অতিরিক্ত, সংলাপ, বিশেষ আক্রমণ ×৩, গতি, শক্তি]
const F=[
['বক্তা বাবুল','#e8e0d0','mic','মাইকটা একটু জোরে ধরেন!','মাইক বিস্ফোরণ','বক্তৃতা দৌড়','প্রতিধ্বনি ঢেউ',5,1],
['চা-ওয়ালা চুমকি','#d9462f','bun','আগে চা, পরে তর্ক!','উড়ন্ত চায়ের কাপ','কেটলি চার্জ','ধোঁয়া ঘূর্ণি',5.5,.94],
['প্রতিশ্রুতি পিন্টু','#2456a6','cap','কাল অবশ্যই হবে, ভাই!','প্রতিশ্রুতির বৃষ্টি','ফিতা-কাটা ছুট','উদ্বোধনী ধামাকা',4.8,1.04],
['বিতর্ক বিলকিস','#6b3fa0','specs','পয়েন্ট অব অর্ডার!','ফাইল ছোড়া','যুক্তির ধাক্কা','সংসদীয় হট্টগোল',5,1],
['স্লোগান সোহেল','#e39b12','band','গলা ছাড়ো, জোরে বলো!','স্লোগান তরঙ্গ','মিছিল চার্জ','জনতার গর্জন',5.4,.95],
['নোটিশ নাজমা','#0b7a75','bun','লিখিত দেন!','সিলমোহর শট','লাল ফিতার প্যাঁচ','জরুরি নোটিশ',4.7,1.06],
['রিকশা রফিক','#3c8d40','cap','সরেন, সাইড দেন!','বেলের ঝংকার','প্যাডেল ঝড়','জ্যাম লাগানো',5.6,.92],
['মোড়ল মজনু','#7a2230','specs','এই ম্যাচের রায় জনগণ দেবে!','লাঠি-ছাতা ঘূর্ণি','মোড়লি হাঁক','সালিশ ভূমিকম্প',4.6,1.08]];
const AR=['জাতীয় সংসদ ভবন','ঢাকার ব্যস্ত রাস্তা','গ্রামের চায়ের দোকান','জনসভা মঞ্চ'];
const QUIP=['কথা কম, কাজ বেশি!','জনগণ কিন্তু সব মনে রাখে!','ভাই, হিসাবটা আগে দেন!','এইটা ব্রেকিং নিউজ!','আরে, মাইক বন্ধ করল কে?'];
// startup, active, recovery, damage, reach, cooldown (ফ্রেম)
const ATK={J:[6,4,9,6,78,4],K:[11,5,16,11,100,10],P:[18,1,22,14,0,45],C:[14,18,22,16,85,60],S:[24,8,30,24,210,90]};
const set={vol:.5,on:true,diff:1};
try{Object.assign(set,JSON.parse(localStorage.getItem('dd')))}catch(e){}
const save=()=>{try{localStorage.setItem('dd',JSON.stringify(set))}catch(e){}};
let ac,beat=0,music;
function tone(f,d=.1,type='square',v=.3){if(!ac||!set.on)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f/2,t+d);a.gain.setValueAtTime(v*set.vol+.0001,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(ac.destination);o.start(t);o.stop(t+d)}
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();music=music||setInterval(()=>{if(document.hidden)return;const n=[262,277,330,349,392,349,330,277][beat%8];tone(n,.18,'triangle',.12);if(beat++%2==0)tone(90,.08,'sine',.3)},250)}catch(e){}}
const keys={},hit={};
function press(c,v){if(v&&!keys[c])hit[c]=1;keys[c]=v}
addEventListener('keydown',e=>{if(e.code=='Escape'||e.code=='KeyP')return pause();if(M&&!ui.innerHTML){e.preventDefault();press(e.code,true)}});
addEventListener('keyup',e=>press(e.code,false));
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();press(k,true)};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>press(k,false)});
const MAP=[{l:'KeyA',r:'KeyD',u:'KeyW',c:'KeyX',b:'KeyS',d:'KeyI',J:'KeyJ',K:'KeyK',L:'KeyL'},{l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',c:'Digit5',b:'ArrowDown',d:'Digit4',J:'Digit1',K:'Digit2',L:'Digit3'}];
const human=i=>{const m=MAP[i],o={},num=c=>c.replace('Digit','Numpad');for(const a in m)o[a]=keys[m[a]]||keys[num(m[a])];for(const a of ['u','d','J','K','L'])o[a]=hit[m[a]]||hit[num(m[a])];return o};
function ai(f,e,lv){const o={},dx=e.x-f.x,d=Math.abs(dx),to=dx>0?'r':'l',away=dx>0?'l':'r';
 if(--f.think<=0){f.think=[30,18,9][lv];const r=Math.random(),smart=[.25,.5,.8][lv];f.plan='';
  if((e.atk&&d<150||M.shots.some(s=>s.o!==f&&Math.abs(s.x-f.x)<180))&&r<smart)f.plan=r<smart/4?'u':'b';
  else if(f.meter>=60&&d<200&&r<smart)f.plan='S';else if(f.meter>=35&&d>220&&r<smart)f.plan='L';
  else if(d>95)f.plan=r<.08?'u':'go';else if(r<smart+.15)f.plan=e.block?'K':r<.35?'K':'J';else f.plan='back'}
 const p=f.plan;if(p=='go'&&d>80)o[to]=1;if(p=='back')o[away]=1;if(p=='b')o.b=1;if(p=='u'||p=='J'||p=='K'){o[p]=1;f.plan=''}if(p=='L'){o.L=1;f.plan=''}if(p=='S'){o.L=o.c=1;f.plan=''}return o}
const fighter=(id,x,face)=>({id,d:F[id],x,y:FLOOR,vx:0,vy:0,face,hp:100,meter:35,stun:0,cd:0,atk:null,t:0,block:0,crouch:0,dodge:0,think:0,combo:0,ct:0});
let M=null,raf=0,last=0,acc=0,paused=false;
function start(o){audio();M={...o,wins:[0,0],round:1};round();ui.innerHTML='';touch(true);if(!raf){last=performance.now();acc=0;raf=requestAnimationFrame(loop)}}
function round(){Object.assign(M,{p:[fighter(M.a,250,1),fighter(M.b,710,-1)],shots:[],fx:[],time:99*60,intro:120,over:0,shake:0});M.msg=`রাউন্ড ${bn(M.round)}: ${M.p[0].d[0]} বনাম ${M.p[1].d[0]}`;M.mt=120}
const say=(s,t=80)=>{M.msg=s;M.mt=t};
function damage(a,v,dm,push){if(v.dodge>0||M.over)return false;const guard=v.block&&v.face==Math.sign(a.x-v.x||1);dm*=a.d[8]*(guard?.15:1);
 if(M.mode!='train')v.hp=Math.max(0,v.hp-dm);v.vx=Math.sign(v.x-a.x||a.face)*push*(guard?.4:1);if(!guard){v.stun=18;v.atk=null}
 a.meter=Math.min(100,a.meter+dm*1.5);v.meter=Math.min(100,v.meter+dm*.6);a.combo=a.ct>0?a.combo+1:1;a.ct=60;M.shake=dm>12?14:4;
 M.fx.push({x:v.x,y:v.y-100,t:35,s:guard?'ব্লক!':'-'+bn(dm)});tone(guard?500:dm>10?110:180,.14,'sawtooth',.5);return true}
function begin(f,k){if(f.cd>0||f.stun)return;const cost={P:35,C:35,S:60}[k]||0;if(f.meter<cost)return say('মিটার কম!',30);f.meter-=cost;f.atk=k;f.t=0;f.done=false;
 if(cost){say(f.d[{P:4,C:5,S:6}[k]]+'!');tone(600,.4,'sawtooth')}}
function step(f,e,i){if(f.cd>0)f.cd--;if(f.ct>0)f.ct--;else f.combo=0;if(f.dodge>0)f.dodge--;
 const ground=f.y>=FLOOR;let c={};
 if(!M.intro&&!M.over)c=i==0||M.mode=='two'?human(i):M.mode=='train'?{}:ai(f,e,M.lv);
 f.block=f.crouch=0;
 if(f.stun>0)f.stun--;else if(f.atk){const a=ATK[f.atk],t=++f.t,live=t>a[0]&&t<=a[0]+a[1];
  if(f.atk=='C'&&live)f.x+=f.face*11;
  if(f.atk=='P'&&live){M.shots.push({x:f.x+f.face*50,y:f.y-85,v:f.face*9,o:f});f.done=true}
  else if(live&&!f.done&&Math.abs(e.x-f.x)<a[4]&&(e.x-f.x)*f.face>0&&Math.abs(e.y-f.y)<90&&!(e.crouch&&f.atk=='J'))f.done=damage(f,e,a[3],f.atk=='J'?5:11);
  if(f.atk=='J'&&f.done&&c.K){f.atk=null;begin(f,'K')}
  else if(t>=a[0]+a[1]+a[2]){f.cd=a[5];f.atk=null}}
 else{f.face=e.x>f.x?1:-1;f.block=c.b&&ground?1:0;f.crouch=c.c&&ground?1:0;
  const mv=(c.r?1:0)-(c.l?1:0);if(ground)f.vx=f.block||f.crouch?0:mv*f.d[7];
  if(c.u&&ground&&!f.crouch){f.vy=-17;tone(300,.12)}
  if(c.d&&ground&&!f.cd){f.dodge=20;f.cd=35;f.vx=-f.face*12;f.stun=14}
  else if(c.L)begin(f,c.c?'S':c.l||c.r?'C':'P');else if(c.K)begin(f,'K');else if(c.J)begin(f,'J')}
 if(f.stun&&ground)f.vx*=.85;f.x+=f.vx;f.vy+=.85;f.y=Math.min(FLOOR,f.y+f.vy);if(f.y==FLOOR)f.vy=0;f.x=Math.max(45,Math.min(W-45,f.x))}
function update(){if(M.mt>0)M.mt--;if(M.shake>0)M.shake--;M.fx=M.fx.filter(x=>--x.t>0);
 if(M.intro){if(--M.intro==0)say('লড়ুন!',40)}
 const [a,b]=M.p;step(a,b,0);step(b,a,1);
 const d=b.x-a.x;if(Math.abs(d)<60&&Math.abs(a.y-b.y)<100&&!a.dodge&&!b.dodge){const s=Math.sign(d)||1,o=(60-Math.abs(d))/2;a.x=Math.max(45,Math.min(W-45,a.x-s*o));b.x=Math.max(45,Math.min(W-45,a.x+s*60))}
 M.shots=M.shots.filter(s=>{s.x+=s.v;const t=M.p[0]===s.o?M.p[1]:M.p[0];if(Math.abs(s.x-t.x)<38&&s.y>t.y-(t.crouch?70:150)&&s.y<t.y&&damage(s.o,t,ATK.P[3],8))return false;return s.x>0&&s.x<W});
 if(M.mode=='train'){a.meter=100;return}
 if(!M.over&&!M.intro){if(--M.time<=0||a.hp<=0||b.hp<=0){M.win=a.hp==b.hp?-1:a.hp>b.hp?0:1;if(M.win>=0)M.wins[M.win]++;M.over=150;say(M.win<0?'ড্র! আবার হবে':M.p[M.win].d[0]+': '+M.p[M.win].d[3],150);tone(M.win==0?700:200,.8,'triangle',.6)}else if(Math.random()<.002&&!M.mt)say(QUIP[Math.random()*QUIP.length|0])}
 else if(M.over&&--M.over==0){const w=M.wins.indexOf(2);if(w<0){M.round++;round()}else finish(w)}}
const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},circ=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const text=(s,x,y,n,c='#fff',al='center')=>{g.font=`700 ${n}px "Noto Sans Bengali",Vrinda,sans-serif`;g.textAlign=al;g.lineWidth=5;g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
function arena(n,t){const sky=g.createLinearGradient(0,0,0,FLOOR);sky.addColorStop(0,['#4a7fc1','#f08a4b','#8fd0d8','#171345'][n]);sky.addColorStop(1,['#f6d7a0','#ffe1a8','#e9f3c8','#8a2f55'][n]);g.fillStyle=sky;g.fillRect(-20,-20,W+40,H+40);
 for(let i=0;i<4;i++)circ((i*290+t/90)%1100-60,70+i%2*40,26,'#fff3');
 if(n==0){box(230,250,500,190,'#a9937a');for(let x=250;x<720;x+=80){box(x,210,50,230,'#c2ab8e');circ(x+25,300,18,'#5d4b3b')}box(0,440,W,30,'#3b83a8')}
 if(n==1){for(let i=0;i<8;i++){box(i*125,150+i*47%120,110,330,['#7b5e7b','#527a8a','#a06a50'][i%3]);box(i*125+20,300,70,18,'#ffd75e')}const x=(t/5)%1200-120;box(x,385,90,55,'#006a4e');circ(x+20,445,16,'#111');circ(x+72,445,16,'#111')}
 if(n==2){for(let i=0;i<6;i++){box(i*180+40,250,18,220,'#6b4a2b');circ(i*180+50,240+Math.sin(t/600+i)*4,75,'#2f7d45')}box(360,300,240,170,'#b98a55');box(340,270,280,40,'#8d3b2f');text('চায়ের দোকান',480,345,28);for(let i=0;i<3;i++)circ(560,390-(t/30+i*25)%75,7,'#fff6')}
 if(n==3){box(190,160,580,280,'#006a4e');circ(480,285,80,'#f42a41');text('বিরাট জনসভা',480,215,36);for(let i=0;i<30;i++)circ(i*34,430+Math.sin(t/180+i)*6,17,'#120d24');g.fillStyle='#fff2';for(const x of [120,840]){g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.sin(t/700+x)*200-70,470);g.lineTo(x+Math.sin(t/700+x)*200+70,470);g.fill()}}
 box(-20,FLOOR,W+40,90,['#6c8f4a','#4a4a52','#a5784b','#7a4a35'][n])}
const line=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
function draw1(f,t){const [,col,ex]=f.d,a=f.atk&&ATK[f.atk],ext=a?Math.min(1,f.t/a[0])*(f.t>a[0]+a[1]?.4:1):0,walk=f.vx&&f.y==FLOOR&&!f.stun?Math.sin(t/70)*22:0,lost=M.over&&f.hp<=0,won=M.over&&M.p[M.win]===f;
 circ(f.x,FLOOR+4,30,'#0003');g.save();g.translate(f.x,f.y);g.scale(f.face,1);if(lost){g.translate(0,-20);g.rotate(-1.5)}if(f.dodge)g.globalAlpha=.4;if(f.crouch)g.scale(1,.72);if(f.stun&&!f.dodge)g.rotate(-.15);
 const b=Math.sin(t/250)*2,kick=f.atk=='K'||f.atk=='S';
 line('#263149',17,0,-62,-18-walk,-30,-22-walk,0);line('#263149',17,0,-62,...(kick?[35,-55,28+ext*65,-30-ext*40]:[18+walk,-30,22+walk,0]));
 line(col,40,0,-68,4,-112+b);
 const hand=f.block?[30,-132]:won?[30,-190]:f.atk&&!kick?[30+ext*52,-108]:[34,-92+b];
 line(col,13,-6,-112,-28,-88,-10,-76);line(col,13,6,-112,24,-92,...hand);circ(...hand,9,'#c98d62');
 circ(6,-148+b,27,'#c98d62');g.fillStyle='#1c1412';g.beginPath();g.arc(5,-154+b,28,3.2,6.1);g.fill();circ(16,-150+b,3,'#111');line('#111',2,12,-136+b,24,f.stun?-132:-139+b);
 if(ex=='bun')circ(-20,-160,14,'#1c1412');if(ex=='cap'){box(-20,-185,48,14,col);box(20,-176,24,6,col)}if(ex=='specs'){g.strokeStyle='#111';g.lineWidth=2;g.strokeRect(10,-157+b,14,12)}if(ex=='band')line('#f42a41',8,-20,-163,32,-163);if(ex=='mic'){line('#222',5,...hand,hand[0]+8,hand[1]-18);circ(hand[0]+9,hand[1]-24,8,'#888')}
 if(a&&ext>.9){g.globalAlpha=.6;if(f.atk=='S')for(const r of [70,120,180]){g.strokeStyle='#ffd75e';g.lineWidth=6;g.beginPath();g.ellipse(0,-5,r,r/7,0,0,7);g.stroke()}else circ(kick?95:88,kick?-72:-108,f.atk=='C'?30:14,'#ffd75e')}
 g.restore()}
function render(t){g.save();if(M.shake)g.translate((Math.random()-.5)*M.shake,(Math.random()-.5)*M.shake);arena(M.ar,t);M.p.forEach(f=>draw1(f,t));
 M.shots.forEach(s=>{circ(s.x,s.y,18,'#ffd75e');circ(s.x,s.y,10,s.o.d[1])});M.fx.forEach(x=>text(x.s,x.x,x.y-(35-x.t),28,'#ffd75e'));g.restore();
 M.p.forEach((f,i)=>{const x=i?540:20;box(x,20,400,26,'#300');const w=f.hp*4;box(i?x:x+400-w,20,w,26,f.hp>30?'#2ecc71':'#f42a41');box(x,52,400,8,'#0008');box(x,52,f.meter*4,8,f.meter>=60?'#ffd75e':'#4ab3ff');
  text(f.d[0]+' '+'★'.repeat(M.wins[i]),i?940:20,86,22,'#fff',i?'right':'left');if(f.combo>1)text(bn(f.combo)+' কম্বো!',i?800:160,130,30,'#ffd75e')});
 text(M.mode=='train'?'∞':bn(M.time/60),480,45,34);if(M.mt)text(M.msg,480,180,34);
 if(M.mode=='train')text('J→K কম্বো, L গোলা, দিক+L চার্জ, X+L ঢেউ',480,520,20)}
function loop(now){raf=requestAnimationFrame(loop);if(!M||paused){last=now;return}acc=Math.min(100,acc+now-last);last=now;while(acc>=16.66&&M){update();for(const k in hit)delete hit[k];acc-=16.66}if(M)render(now)}
function stop(){cancelAnimationFrame(raf);raf=0;M=null;paused=false;touch(false)}
function touch(v){$('#touch').hidden=!(v&&matchMedia('(pointer:coarse)').matches);$('#pb').hidden=!v}
function screen(title,opts,extra=''){ui.innerHTML=`<h2>${title}</h2>${extra}<div class="g"></div>`;for(const [s,fn] of opts){const b=document.createElement('button');b.textContent=s;b.onclick=()=>{audio();tone(440,.06);fn()};ui.lastChild.append(b)}}
function menu(){stop();arenaIdle();screen('কথার লড়াই, কাজের জবাব!',[['দ্রুত লড়াই',()=>pick('quick')],['স্টোরি মোড',()=>pick('story')],['টুর্নামেন্ট',()=>pick('cup')],['দুই খেলোয়াড়',()=>pick('two')],['ট্রেনিং',()=>pick('train')],['সেটিংস',settings],['ক্রেডিট',()=>screen('ক্রেডিট',[['ফিরে যান',menu]],'<p>কোড, আঁকা ও শব্দ: এই প্রজেক্টের জন্য তৈরি। সব চরিত্র ও সংলাপ কাল্পনিক।</p>')]]);ui.insertAdjacentHTML('afterbegin','<h1>ঢাকা ডুয়েল</h1>')}
const arenaIdle=()=>arena(0,0);
const unlocked=()=>{try{return +localStorage.getItem('ddu')||0}catch(e){return 0}};
const names=(fn,skip)=>F.map((f,i)=>[f[0],()=>fn(i)]).filter((_,i)=>i!==skip);
function pick(mode){screen('আপনার চরিত্র বাছুন',[...names(a=>{
 const go=(b,ar,x={})=>start({mode,a,b,ar,lv:set.diff,...x});
 if(mode=='story'||mode=='cup'){const others=F.map((_,i)=>i).filter(i=>i!=a).sort(()=>Math.random()-.5);
  if(mode=='story'){const list=[...others.filter(i=>i!=7).slice(0,3),a==7?others[3]:7];ladder({mode,a,list,n:0})}else ladder({mode,a,list:others,n:0})}
 else screen(mode=='two'?'দ্বিতীয় খেলোয়াড়':'প্রতিপক্ষ বাছুন',names(b=>screen('মঞ্চ বাছুন',AR.map((s,i)=>[s,()=>go(b,i)]))))}),['ফিরে যান',menu]],unlocked()?'<p>🏆 অর্জন: ঢাকার চ্যাম্পিয়ন</p>':'')}
function ladder(s){const cup=s.mode=='cup',b=cup?s.list[[0,1,3][s.n]]:s.list[s.n];
 const title=cup?['কোয়ার্টার ফাইনাল','সেমি ফাইনাল','ফাইনাল'][s.n]:s.n==3?'শেষ লড়াই':'অধ্যায় '+bn(s.n+1);
 const l=s.list,pairs=[[[s.a,l[0]],[l[1],l[2]],[l[3],l[4]],[l[5],l[6]]],[[s.a,l[1]],[l[3],l[5]]],[[s.a,l[3]]]];
 const info=cup?pairs[s.n].map(p=>`<p>${F[p[0]][0]} বনাম ${F[p[1]][0]}</p>`).join(''):`<p>${F[s.a][0]}: “${F[s.a][3]}”</p><p>${F[b][0]}: “${F[b][3]}”</p>`;
 screen(title,[['লড়াই শুরু',()=>start({mode:s.mode,a:s.a,b,ar:s.n%4,lv:Math.min(2,Math.max(0,set.diff-1)+(s.n>0)+(s.n>2)),s})],['মেনু',menu]],info)}
function finish(w){const m=M,s=m.s;stop();const opts=[['আবার খেলুন',()=>start({...m})],['মেনু',menu]];let title=w==0?'বিজয়!':'পরাজয়!';
 if(m.mode=='two')title=`খেলোয়াড় ${bn(w+1)} জয়ী!`;
 if(s&&w==0){if(s.n==(s.mode=='cup'?2:3)){title='🏆 আপনি চ্যাম্পিয়ন!';try{localStorage.setItem('ddu',1)}catch(e){}opts.shift()}else opts[0]=['পরের ম্যাচ',()=>ladder({...s,n:s.n+1})]}
 screen(title,opts,`<p>${F[w?m.b:m.a][0]}: “${F[w?m.b:m.a][3]}”</p>`)}
function pause(){if(!M||paused)return paused&&resume();paused=true;for(const k in keys)keys[k]=false;screen('বিরতি',[['চালিয়ে যান',resume],['মেনু',menu]])}
function resume(){paused=false;ui.innerHTML=''}
function settings(){screen('সেটিংস',[[`শব্দ: ${set.on?'চালু':'বন্ধ'}`,()=>{set.on=!set.on;save();settings()}],[`ভলিউম: ${bn(set.vol*100)}%`,()=>{set.vol=set.vol>=1?.25:set.vol+.25;save();settings()}],[`কঠিনতা: ${['সহজ','সাধারণ','কঠিন'][set.diff]}`,()=>{set.diff=(set.diff+1)%3;save();settings()}],['ফুলস্ক্রিন',()=>{const e=document.documentElement;document.fullscreenElement?document.exitFullscreen():e.requestFullscreen&&e.requestFullscreen()}],['ফিরে যান',menu]])}
$('#pb').onclick=pause;addEventListener('blur',()=>M&&!paused&&pause());
menu();
