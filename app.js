const $=id=>document.getElementById(id),names=['ピコ','のびるん','ちょこん','ひたばけ','くもまる','みみやま','しまの実'],titles=['青いかいだん','あわの海','みみやまの丘'],colors=['#b2dcff','#b6edce','#ffcfac','#91e6ea','#a5c2ff','#dad0ff','#ffdc8d']
const bios=[
'むらさきの帽子と、おそろいの服がじまん。小さな水色の羽をぱたぱたさせて、空も海もすいすい進む。びっくりしても、口はいつも小さな横ぼう。どこまで飛べるか、いっしょに試してみよう！',
'青いかいだんの横で、空を見上げている。「はーい！」と返事をすると、黄色い体がくねくね。背の低いちょこんに、てっぺんから見える景色を教えてあげる。',
'のびるんのとなりで、片方の手をぴんと上げている。通りかかったピコに気づくと、にっこり。みんなの返事が聞こえるまで、ずっと手をふっているよ。',
'火が化けて生まれた、ひたばけ。赤くてまあるい体に、黄色いすじが一本。ふたつの炎がゆらゆらゆれながら、あわの海でもすいすい進むよ。',
'空にぷかぷか浮かぶ、にこにこ顔の白い雲。ほかの雲にまぎれて、かくれんぼをするのが大好き。でもピコが近づくと、うれしくてつい笑ってしまう。',
'海を見わたす丘で、じっと耳をすましている。黄色い耳には波の音、黄緑の耳には空の音。ちょっぴり困った顔をしているのは、ふたつの音を聞き分けているから。',
'茶色いしまが三本。金色の実から、小さな緑の芽がのぞいている。海の底で見つけたはずなのに、丘の上にもころん。いったい、どんな花が咲くのかな？']
const stories=['青いかいだんを一段ずつ上ってみよう。てっぺんから、のびるんとちょこんの姿が見えるよ。','火が化けたひたばけたちを追って、あわの海へ。あわの列をたどったら、海草のそばで小さな芽をさがそう。','しまの実が待つ足場をこえて、海の見える丘へ。山だと思ったら、大きな耳がぴくり！']
let style=0,stage=0,idx=0,dir
const portrait=i=>dir+'p'+i+'.webp',course=i=>dir+'c'+i+'.webp'
function styleSet(v){
style=v;dir=v?'b':'g';document.body.classList.toggle('brick',!!v);
[$('smooth'),$('bricks')].forEach((e,i)=>{e.classList.toggle('on',v===i);e.setAttribute('aria-pressed',i===v)})
document.querySelectorAll('nav img').forEach((e,i)=>e.src=course(i))
$('cast').innerHTML=names.map((n,i)=>'<button class="card" style="--c:'+colors[i]+'" onclick="profile('+i+')"><div><img alt="" src="'+portrait(i)+'"></div>'+n+'</button>').join('');choose(stage)}
function choose(i){stage=i;$('art').src=course(i);$('art').alt=titles[i]+'を大きく見る';$('story').textContent=stories[i];document.querySelectorAll('nav img').forEach((e,j)=>{e.parentElement.classList.toggle('on',j===i);e.parentElement.setAttribute('aria-pressed',j===i)})}
function profile(i){idx=(i+7)%7;$('pic').src=portrait(idx);$('pic').alt=names[idx];$('intro').style.setProperty('--c',colors[idx]);$('no').textContent='NO. 0'+(idx+1)+'  /  07';$('who').textContent=names[idx];$('bio').textContent=bios[idx];if(!$('intro').open)$('intro').showModal()}
function expandArt(){$('big').src=$('art').src;$('big').alt=titles[stage];$('large').showModal()}
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d&&d.id!=='game')d.close()})
styleSet(0)
;
function startScore(ac,dest,stage,brick){
const sea=stage===1, hill=stage===2
const root=[62,65,60][stage], beat=60/[126,92,114][stage]
const eighth=beat/2, major=[0,2,4,5,7,9,11]
const hz=d=>440*Math.pow(2,(root+12*Math.floor(d/7)+major[(d%7+7)%7]-69)/12)
const changes=['0354251434251340','0231543415302314','0452301452301344'][stage]
const theme=[
['2.45-42.','3-57.5-3','2.47-85.','6--.4.10',
'2-46.94.','5.27--.5','3-15.831','4--.6-78',
'a-97.5-3','8.64--.6','9--.642.','5-79.7-4',
'8.53-15.','7-5.3.57','6-48.6-1','0--.2.1.'],
['4--.7-89','6---.42-','5--7-a--','8---.53-',
'.2-4-57-','6--.8-4-','5-3-7---','4----.12',
'3--.58-a','9---.75-','a--.975-','4---.27-',
'9-6-4--2','3--57-a-','8-5-3--1','4----.6-'],
['.472.4-2','1-4.68-6','5.2-457.','4--.2.46',
'5-3.57-5','4.2-0.24','3-1.35-8','6---.48.',
'.579-7.5','6-4.29-6','7.5-a75.','9--.7.42',
'3.58-5.3','5-7.a-75','8-6.4.16','4--.18-6']
][stage]
const nodes=[]
function connect(n,to){
n.connect(to);nodes.push(n);return n
}
function gain(to,level){
const g=connect(ac.createGain(),to);g.gain.value=level;return g
}
function pan(to,position){
const p=connect(ac.createStereoPanner(),to);p.pan.value=position;return p
}
function filter(to,type,cut,q=.65){
const f=connect(ac.createBiquadFilter(),to)
f.type=type;f.frequency.value=cut;f.Q.value=q;return f
}
const master=filter(dest,'highpass',38)
const band=filter(master,'lowpass',sea?4100:7200)
const melody=pan(band,-.085),keysBus=pan(band,.29),reply=pan(band,-.44)
const shaker=pan(master,.36),snare=pan(master,-.18)
for(const [time,volume,position] of [[.073,.09,-.76],[.113,.075,.77],[beat*.75,sea?.29:.13,.46],[beat*1.5,sea?.15:.052,-.5]]){
const d=connect(ac.createDelay(2),filter(gain(pan(master,position),volume),'lowpass',sea?1800:2950))
d.delayTime.value=time;melody.connect(d);reply.connect(d)
}
function wave(...harmonics){
return ac.createPeriodicWave(new Float32Array(harmonics.length+1),Float32Array.of(0,...harmonics))
}
const reed=wave(1,.22,.13,.04,.04,.01,.012)
const glass=wave(1,.13,.036,.015)
const wood=wave(1,.06,.16,.09,.022,.02,.03)
const pluck=wave(1,.46,.22,.16,.05,.04,.03,.017)
const velvet=wave(1,.26,.17,.085,.042,.02)
const bass=wave(1,.35,.14,.033,.02),bell=wave(1,.07,.02)
const voice=brick?wood:sea?glass:hill?pluck:reed
const noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.34),ac.sampleRate)
const data=noise.getChannelData(0)
let seed=837
for(let j=0;j<data.length;j++){
seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[j]=seed/2147483648-1
}
function env(to,t,v,attack,decay,sustain=.07){
const e=ac.createGain(),a=e.gain
a.setValueAtTime(0,t);a.linearRampToValueAtTime(v,t+attack)
a.exponentialRampToValueAtTime(v*sustain,t+attack+decay*.68)
a.exponentialRampToValueAtTime(.00001,t+attack+decay)
e.connect(to);return e
}
function note(bus,w,f,t,d,v,a=.006,s=.16,slide=1){
const o=ac.createOscillator()
if(w)o.setPeriodicWave(w)
o.frequency.setValueAtTime(f*slide,t)
if(slide!==1)o.frequency.exponentialRampToValueAtTime(f,t+Math.min(.051,d*.7))
o.connect(env(bus,t,v,a,d,s));o.start(t);o.stop(t+a+d+.012)
}
function brush(to,t,f,d,v,type='highpass'){
const b=ac.createBufferSource();b.buffer=noise
const q=ac.createBiquadFilter();q.type=type;q.frequency.value=f;q.Q.value=.78
b.connect(q);q.connect(env(to,t,v,.002,d,.065));b.start(t);b.stop(t+d+.01)
}
function playStep(step,t){
const bar=Math.floor(step/8)%16,i=step%8,n=Number(changes[bar])
const second=bar>=8,turn=bar%4===3,accent=i%2? .83:1
const line=theme[bar],token=line[i]
if(token!=='.'&&token!=='-'){
let len=1
while(line[i+len]==='-')len++
const pitch=hz(parseInt(token,16)),dur=len*eighth
note(melody,voice,pitch,t,dur*(sea?1.4:hill?1.05:.94)+.095,.084*accent,sea?.044:.009,sea?.4:brick?.08:.25,sea?.991:.985)
note(melody,null,pitch*(brick?3.99:2.01),t,.086,brick?.019:.011,.003)
if(second||sea)note(reply,glass,pitch*1.004,t+.015,dur+.12,.017,.021,.26)
}
const high=(n+4)%7
if(i===0||i===4||(!sea&&i===3&&bar%2===0)||(!sea&&i===7&&turn)){
const b=i===7?Number(changes[(bar+1)%16])-14:i===4?high-14:n-14
note(band,bass,hz(b),t,beat*(sea?2.45:i%2?.43:1.37),i%2?.061:.105,.012,.27,1.022)
}
const voicing=[n,n+2,n+4].map(k=>(k+2)%7-9).sort((a,b)=>a-b)
if(sea&&i===0){
voicing.forEach((k,j)=>note(keysBus,velvet,hz(k),t+j*.037,beat*4.6,.028,.29,.58))
}else if(!sea&&(hill?[1,3,6]:[2,5]).includes(i)){
voicing.forEach((k,j)=>note(keysBus,brick?wood:hill?pluck:velvet,hz(k),t+.011+j*.009,beat*(hill?.65:.49),.033,.006,.13))
}
if(sea?[2,5,7].includes(i):second&&[1,4,7].includes(i)){
const f=hz(voicing[(i+bar)%3]+7)
note(reply,bell,f,t+.017,sea?.85:.29,sea?.035:.026,.005,.11)
note(reply,null,f*2.76,t+.018,.095,.006,.003)
}
if(i===0||(!sea&&i===(hill?5:4))||(turn&&i===6)){
note(master,null,sea?69:62,t,.21,sea?.064:.10,.003,.073,2.5)
brush(master,t,1100,.033,.026,'bandpass')
}
if((sea?i===4:i===2||i===6)){
note(snare,wood,brick?386:213,t,.092,sea?.018:.039,.002,.053,1.2)
brush(snare,t,sea?1650:3150,.135,sea?.037:.082,'bandpass')
if(brick)note(snare,wood,641,t+.011,.041,.022,.002)
}
if(!sea||i%2)brush(shaker,t+.009,sea?4300:6100,turn&&i===7?.18:.073,sea?.019:i%2?.038:.019)
if(turn&&i>=6&&!sea){
note(reply,wood,i===6?302:202,t+eighth*.49,.13,.042,.003,.09,1.14)
}
}
const epoch=ac.currentTime+.06
let index=0,alive=true
function schedule(){
if(!alive)return
const now=ac.currentTime
if(now-epoch-index*eighth>.15)index=Math.ceil((now-epoch)/eighth)
while(epoch+index*eighth<now+.24){
const t=epoch+index*eighth+(index%2)*eighth*[.12,0,.038][stage]
playStep(index,Math.max(t,now+.003));index++
}
}
schedule()
const timer=setInterval(schedule,48)
return function(){
if(!alive)return
alive=false;clearInterval(timer)
setTimeout(()=>nodes.forEach(n=>n.disconnect()),3600)
}
}
;
'use strict'
const sound=(()=>{
let ac,master,music,fx,room,noise,run,muted=false
const freq=n=>440*Math.pow(2,(n-69)/12)
const gain=(dest,v=1)=>{const g=ac.createGain();g.gain.value=v;g.connect(dest);return g}
const glide=(node,v,sec=.018)=>{const p=node.gain;p.cancelScheduledValues(ac.currentTime);p.setTargetAtTime(v,ac.currentTime,sec)}
function unlock(){
try{
if(!ac){
ac=new AudioContext({latencyHint:'interactive'})
const limiter=ac.createDynamicsCompressor()
limiter.threshold.value=-8;limiter.knee.value=6;limiter.ratio.value=10;limiter.attack.value=.002;limiter.release.value=.13
limiter.connect(ac.destination)
master=gain(limiter,.94);music=gain(master);fx=gain(master)
noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
const samples=noise.getChannelData(0)
for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
room=ac.createConvolver()
const ir=ac.createBuffer(2,Math.floor(.75*ac.sampleRate),ac.sampleRate)
for(let c=0;c<2;c++){
const data=ir.getChannelData(c)
let v=0
for(let i=Math.round(.021*ac.sampleRate);i<data.length;i++){
v=.63*v+.37*(Math.random()*2-1);data[i]=v*Math.pow(1-i/data.length,4)
}
}
room.buffer=ir;room.connect(gain(fx,.17));update()
}
if(ac.state==='suspended'&&!document.hidden)ac.resume().catch(()=>{})
}catch{ac=null}
}
function update(){
for(const id of ['bgm','sfx'])$(id+'Val').textContent=$(id).value+'%'
for(const el of document.querySelectorAll('.mixBtn'))el.textContent=muted?'静音中':'♪ 音量'
$('silence').textContent=muted?'音を戻す':'消音する'
if(!ac)return
glide(master,muted?0:.94);glide(music,+$('bgm').value*.0105);glide(fx,+$('sfx').value*.011)
}
function emitter(pan=0,wet=true,bus=fx){
const p=ac.createStereoPanner();p.pan.value=pan;p.connect(bus)
if(wet)p.connect(room)
return p
}
function voice(dest,delay,f,to,len,vol,type='sine',attack=.004){
const t=ac.currentTime+delay,env=gain(dest,0),osc=ac.createOscillator()
osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(to,t+len*.74)
env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol,t+attack)
env.gain.exponentialRampToValueAtTime(.00003,t+len)
osc.connect(env);osc.start(t);osc.stop(t+len+.01)
}
function rush(dest,delay,f,to,dur,vol){
const t=ac.currentTime+delay,src=ac.createBufferSource(),bp=ac.createBiquadFilter(),env=gain(dest,0)
src.buffer=noise;bp.type='bandpass';bp.Q.value=.85
bp.frequency.setValueAtTime(f,t);bp.frequency.exponentialRampToValueAtTime(to,t+dur)
env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol,t+dur*.18);env.gain.exponentialRampToValueAtTime(.0001,t+dur)
src.connect(bp).connect(env);src.start(t,Math.random()*.5);src.stop(t+dur+.01)
}
function bell(p,t,n,v,d=.66){
const f=freq(n)
voice(p,t,f*1.007,f,d,v)
voice(p,t,f*2.005,f*2,d*.62,v*.31)
voice(p,t,f*3.01,f*3,d*.28,v*.12)
}
function clack(p,t,v){
const k=.96+Math.random()*.08
rush(p,t,4200,870,.052,v*.72)
voice(p,t,1260*k,859*k,.072,v*.63)
voice(p,t+.009,560*k,390*k,.10,v)
}
function bubble(p,t,k,v){voice(p,t,k,k*2.4,.138,v,'sine',.012);voice(p,t,k*2,k*4,.08,v*.13)}
function begin(i,b){
if(!ac)return
const bus=gain(music,0),s=gain(fx)
const r=run={i,b,root:[62,65,60][i],bus,s,flap:-1,foot:0,air:0,land:-1,held:false}
glide(bus,1,.095)
if(typeof startScore==='function')r.cancel=startScore(ac,bus,i,!!b)
const p=emitter(0,true,s)
;[0,7,12].forEach((n,j)=>bell(p,j*.083,r.root+n,.115,.48))
rush(p,0,460,3200,.43,.07)
}
function fade(r,sec){
if(r.cancel){r.cancel();r.cancel=null}
glide(r.bus,0,sec);setTimeout(()=>r.bus.disconnect(),Math.ceil(sec*8000)+150)
}
function end(){
if(!run)return
const r=run;run=null;fade(r,.029);glide(r.s,0,.016);setTimeout(()=>r.s.disconnect(),240)
}
function motion(t,x,up,ground,vy,vx){
const r=run;if(!r||r.finished)return
const pan=(x-8)*.052,water=r.i===1
if(up&&t-r.flap>(r.held?.32:.105)){
const p=emitter(pan,false,r.s),first=!r.held
const v=first?.095:.046,k=.94+Math.random()*.12
if(water){bubble(p,0,290*k,v);bubble(p,.08,445*k,v*.46);rush(p,0,520,1400,.24,v*.6)}
else{
rush(p,0,860,3500,.156,v*1.35);rush(p,.083,2140,480,.19,v)
voice(p,0,208*k,first?624*k:350*k,.21,v*.65,'sine',.023)
}
if(r.b)clack(p,.002,v*.55)
r.flap=t
}
r.held=up
if(ground&&vy< -2.35&&t-r.land>.13){
const p=emitter(pan,false,r.s),v=Math.min(1,-vy/6)
voice(p,0,water?140:178,63,.17,.145*v)
rush(p,0,1250,190,.15,.135*v)
if(r.b)clack(p,0,.106*v)
else if(water)bubble(p,.038,235,.052)
r.land=r.foot=t
}
if(ground&&Math.abs(vx)>2&&t-r.foot>.19){
const p=emitter(pan,false,r.s)
if(r.b)clack(p,0,.048)
else{rush(p,0,1550,530,.109,.074);voice(p,0,147+Math.random()*30,89,.095,.048)}
r.foot=t
}
if(water&&t>r.air){
const p=emitter(Math.random()*1.3-.65,false,r.s)
bubble(p,0,182+Math.random()*90,.023);bubble(p,.13,334,.015);r.air=t+1.95+Math.random()*2
}
}
function star(n,x){
const r=run;if(!r)return
const p=emitter((x-8)*.057,true,r.s),note=r.root+[7,9,12,14,16,19][n-1]
bell(p,0,note,.208,.59);bell(p,.068,note+12,.092,.43)
rush(p,0,3720,8200,.115,.05)
if(r.b)clack(p,0,.053)
if(n===6){r.finished=true;fade(r,.107)}
else{
glide(r.bus,.58,.014);r.bus.gain.setTargetAtTime(1,ac.currentTime+.105,.092)
}
}
function win(){
const r=run;if(!r)return
const p=emitter(0,true,r.s)
;[0,4,7,14,12].forEach((n,j)=>{
const t=[0,.098,.196,.32,.545][j]
bell(p,t,r.root+n,.176,j===4?1.55:.51)
voice(p,t,freq(r.root+n-12),freq(r.root+n-12),j===4?1.1:.32,.093,'triangle',.016)
})
;[0,7,16].forEach(n=>bell(p,.55,r.root+n,.068,1.44))
rush(p,.43,1400,7500,.56,.125)
for(let i=0;i<7;i++)bell(emitter(.6*Math.sin(i*2),true,r.s),.66+.066*i,r.root+[19,24,28,26,24,19,24][i],.045,.48)
}
function hit(stomp,x){
if(!run)return
const p=emitter((x-8)*.055,true,run.s)
if(stomp){
voice(p,0,265,59,.15,.23);rush(p,0,2400,260,.12,.16)
voice(p,.04,250,860,.22,.126);bell(p,.118,run.root+12,.12,.36)
if(run.b)clack(p,.014,.11)
}else{
voice(p,0,319,93,.34,.16,'triangle');voice(p,.064,253,72,.29,.11,'triangle')
rush(p,0,1200,160,.22,.1)
}
}
function ui(i){
if(!ac)return
const p=emitter(0,false)
if(i<0)voice(p,0,570,320,.105,.089)
else{bell(p,0,69+[0,2,4,7,9,12,14][i%7],.087,.21);voice(p,0,320,192,.075,.046)}
}
document.addEventListener('click',e=>{
const b=e.target.closest('button')
if(!b||b.closest('.pad,#mix')||b.classList.contains('mixBtn')||b.id==='play'||b.id==='next')return
unlock()
if(b.closest('#game')||b.classList.contains('close'))ui(-1)
else if(b.closest('#cast,#intro'))ui(idx)
else if(b.id==='bricks'&&ac)clack(emitter(),0,.115)
else ui(stage)
})
for(const id of ['bgm','sfx'])$(id).oninput=update
$('sfx').onchange=()=>ui(2)
document.addEventListener('visibilitychange',()=>{if(ac){if(document.hidden)ac.suspend().catch(()=>{});else unlock()}})
window.addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat){unlock();muted=!muted;update()}})
return {unlock,begin,end,motion,star,win,hit,settings(){unlock();$('mix').showModal()},mute(){muted=!muted;update();if(!muted)ui(1)}}
})()
;
const castSprites=[],patrols=[
[[2.44,2.77,3.39],[5.48,5.91,4.38],[12.95,15.32,1.4]],
[[2.4,4.35,3.67],[5.6,6.75,4.96],[9.6,12.9,5.12]],
[[1.68,2.9,3.09],[6.52,9.2,1.4],[7.38,8.5,5.77]]
]
let enemies=[],hearts,shield,stun,defeated
function loadActors(){
enemies=patrols[stage].map(([l,r,z],i)=>({l,r,z,i,x:l,y:z,dead:0}))
hearts=3;shield=stun=defeated=0
return [...names.map((_,i)=>portrait(i)),dir+'e.webp'].map((src,i)=>{
const sprite=new Image();castSprites[i]=sprite;sprite.src=src;return sprite.decode()
})
}
function sprite(i,a,b,w,h,angle=0,shadow=0,flip=false){
const g=ctx;g.save();g.translate(a*90,(9-b)*90)
if(shadow){
g.fillStyle='rgba(29,29,66,.19)';g.beginPath();g.ellipse(0,shadow*90,w*24,5,0,0,2*Math.PI);g.fill()
}
g.rotate(angle);if(flip)g.scale(-1,1)
g.drawImage(castSprites[i],-45*w,-45*h,w*90,h*90);g.restore()
}
function friends(t){
const s=Math.sin,c=Math.cos
if(stage===0){
const stretch=3.81+.47*s(t*2.9),hop=.48*Math.max(0,s(4*t))
sprite(1,8.54+.13*s(t*2),1.41+stretch*.402,4.1,stretch,.09*s(t*2),stretch*.402)
sprite(2,9.78+.15*c(t*3),2.26+hop,2.07,2.13,.095*s(t*4),.85+hop)
sprite(4,13.36+1.4*c(t*.84),7.28+.35*s(t*1.82),2.62,2.62,.07*s(t*1.4))
}else if(stage===1){
for(const [a,b,k,f] of [[3.59,6.38,1.32,0],[11.66,3.42,1.45,2.6]]){
const u=t*1.26+f
sprite(3,a+k*s(u),b+.48*s(2*u),2.16,2.16,.19*c(u*2),0,c(u)<0)
for(let j=0;j<3;j++){
const age=(t*.72+j/3)%1
ctx.beginPath();ctx.lineWidth=2;ctx.strokeStyle='rgba(232,255,255,'+(1-age)+')'
ctx.arc(90*(a+k*s(u-age*1.75)),90*(9-b-.48*s(2*(u-age*1.75))-.63-age*1.43),3+6*age,0,2*Math.PI);ctx.stroke()
}
}
sprite(6,8.74+.52*s(t*1.51),2.08+.09*Math.abs(c(t*3)),1.73,1.73,.35*c(t*1.51),.68)
}else{
const breath=.13*s(t*2.23),bob=.32*Math.max(0,s(t*3.8))
sprite(5,12.66+.11*s(t*1.63),4.13+breath,6.61,6.80+breath*2.55,.035*s(t*1.63))
sprite(4,2.48+1.09*s(t*.86),6.75+.45*c(t*1.72),2.62,2.62,.076*c(t))
sprite(6,5.43+.43*c(t*2),5.04+bob,1.52,1.62,.25*s(t*2),.68+bob)
}
}
function collide(dt,last){
shield=Math.max(0,shield-dt);stun=Math.max(0,stun-dt)
for(const e of enemies){
if(e.dead)continue
const old=e.y,phase=clock*(1.26+e.i*.22)+e.i*2.3
e.x=e.l+(e.r-e.l)*(.5-.5*Math.cos(phase))
e.y=e.z+(stage===1&&e.i!==1?.32*Math.sin(phase*1.6):.057*Math.abs(Math.sin(clock*8+e.i)))
if(count===6||Math.abs(e.x-x)>.73)continue
const top=e.y+.81
if(vy<=0&&last>=old+.81-.19&&y<=top+.025&&y>=top-.32&&stun===0){
e.dead=clock;defeated++;y=top;vy=stage===1?5:7
sound.hit(true,e.x)
for(let j=0;j<10;j++)particles.push({x:e.x,y:top,vx:3*Math.cos(j*.628),vy:2.8*Math.sin(j*.628)+1,t:.39})
}else if(!shield&&y<top-.16&&y+.88>e.y+.12&&Math.abs(e.x-x)<.62){
sound.hit(false,x);hearts--;shield=1.65;stun=.19
vx=(x<e.x?-1:1)*5;vy=4
if(!hearts){x=.62;y=1.46;vx=vy=0;hearts=3;shield=2.25}
}
}
}
function drawEnemies(){
for(const e of enemies){
if(e.dead){
const t=clock-e.dead
if(t<.29){ctx.save();ctx.globalAlpha=1-t/.29;sprite(7,e.x,e.y+.115,1.62,.35);ctx.restore()}
continue
}
const floating=stage===1&&e.i!==1
sprite(7,e.x,e.y+.43,1.32,1.34,.093*Math.sin(clock*8+e.i),floating?0:.45)
const a=e.x*90,b=(9-e.y-1.07)*90+3*Math.sin(clock*5)
ctx.beginPath();ctx.moveTo(a-10,b-6);ctx.lineTo(a,b+2);ctx.lineTo(a+10,b-6)
ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=9;ctx.strokeStyle='white';ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle='#d42e30';ctx.stroke()
}
}
function statusBar(){
ctx.save();ctx.fillStyle='#152348d9';ctx.beginPath();ctx.roundRect(18,16,310,53,24);ctx.fill()
ctx.font='bold 30px sans-serif'
for(let i=0;i<3;i++){ctx.fillStyle=hearts>i?'#ff6874':'#737e99';ctx.fillText('♥',38+i*34,53)}
ctx.drawImage(castSprites[7],147,15,54,54);ctx.fillStyle='white';ctx.fillText(defeated+' / 3',215,53)
ctx.restore()
}
;
const ctx=$('field').getContext('2d'),keys=new Set(),fingers=new Map()
const paths=[
[[1.55,3.14],[3.45,5.14],[4.55,6.28],[7.1,5.85],[11.44,4.2],[14.45,3.54]],
[[2.3,5.68],[4.25,2.57],[6.06,6.56],[9.33,4.28],[11.2,6.36],[14.66,5.99]],
[[2.21,4.65],[4.12,5.47],[5.37,6.4],[7.93,7.33],[10.54,7.55],[13.54,6.7]]]
const ledges=[
[[1,8,2.35],[2,7,3.35],[3,6,4.35],[4,5,5.35],[10.53,12.37,3.3]],
[[5.01,7.29,4.94],[13.76,16,5.05]],
[[1.11,3.39,3.05],[4.21,6.49,4.34],[6.74,9.02,5.73]]]
let bg,hero,x,y,vx,vy,stars,particles,count,frame=0,prev=0,clock=0,running=false,token=0
function resetKeys(){keys.clear();fingers.clear()}
function stop(){sound.end();running=false;cancelAnimationFrame(frame);resetKeys();token++}
function quit(){stop();$('game').close()}
$('game').onclose=stop
async function play(){
stop();sound.unlock();const t=token
$('done').hidden=true
$('level').textContent='0'+(stage+1)+'　'+titles[stage]+'　★ 0 / 6'
hero=new Image();bg=new Image();hero.src=portrait(0);bg.src=dir+'s'+stage+'.webp'
const btn=$('play');btn.disabled=true;btn.textContent='よみこみ中…';try{await Promise.all([hero.decode(),bg.decode(),...loadActors()])}catch{if(t===token){quit();alert('画像を読み込めませんでした。通信を確認して、もう一度遊んでね。')}return}finally{btn.disabled=false;btn.textContent='このコースで遊ぶ'}if(t!==token)return
x=.62;y=1.46;vx=vy=clock=count=0;stars=paths[stage].map(([a,b])=>({a,b,got:false}));particles=[]
if(!$('game').open)$('game').showModal()
sound.begin(stage,style);prev=performance.now();running=true;frame=requestAnimationFrame(tick)
}
function pressed(d){return [...fingers.values()].includes(d)||keys.has(d===0?'Space':d<0?'ArrowLeft':'ArrowRight')||keys.has(d===0?'ArrowUp':d<0?'KeyA':'KeyD')||d===0&&keys.has('KeyW')}
window.addEventListener('keydown',e=>{
if($('mix').open||$('installHelp').open||$('prefs').open)return
if(!$('game').open){if($('intro').open&&['ArrowLeft','ArrowRight'].includes(e.code))profile(idx+(e.code==='ArrowLeft'?-1:1));return}
if(['ArrowLeft','ArrowRight','Space','ArrowUp','KeyW','KeyD','KeyA'].includes(e.code)){e.preventDefault();keys.add(e.code)}
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',resetKeys)
document.querySelectorAll('.pad button').forEach(el=>{
el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);fingers.set(e.pointerId,Number(el.dataset.dir))}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>fingers.delete(e.pointerId)
el.oncontextmenu=e=>e.preventDefault()
})
function move(dt){
clock+=dt
const d=Number(pressed(1))-Number(pressed(-1)),water=stage===1
if(!stun)vx+=(d*(water?4.1:5.4)*(picoDash()?1.55:1)-vx)*Math.min(1,dt*13)
x=Math.min(15.46,Math.max(.54,x+vx*dt))
const last=y
if(picoDive()&&!stun)vy=Math.max(water?-6:-11,vy-65*dt);else vy=Math.max(water?-3.7:-8,Math.min(water?5:7,vy+(pressed(0)?(water?18:31):(water?-11:-21))*dt))
y+=vy*dt
let floor=1.39
for(let [l,r,z] of ledges[stage]){
let top=4.5+(z-4.5)*.983+(style?.055:0)
if(x>=l-.09&&x<=r+.09&&last>=top-.001&&vy<=0)floor=Math.max(floor,top)
}
sound.motion(clock,x,pressed(0)&&y<7.84,y<floor,vy,vx)
if(y<floor){y=floor;vy=0}
if(y>7.85){y=7.85;vy=Math.min(0,vy)}
collide(dt,last)
for(const s of stars){
if(!s.got&&Math.hypot(s.a-x,s.b-y-.54)<.73){
s.got=true;count++;sound.star(count,x)
$('level').textContent='0'+(stage+1)+'　'+titles[stage]+'　★ '+count+' / 6'
for(let j=0;j<12;j++)particles.push({x:s.a,y:s.b,vx:2.2*Math.cos(j*.524),vy:2.2*Math.sin(j*.524)+1,t:.49})
}
}
for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=5*dt;p.t-=dt}
particles=particles.filter(p=>p.t>0)
}
function drawStar(a,b,r){
ctx.beginPath()
for(let j=0;j<10;j++){const t=Math.PI*j/5,w=(j%2?.55:1)*r;ctx.lineTo(a+Math.sin(t)*w,b-Math.cos(t)*w)}
ctx.closePath();ctx.lineJoin='round';ctx.lineWidth=r*.29;ctx.strokeStyle='#fff';ctx.stroke()
ctx.lineWidth=r*.155;ctx.strokeStyle='#be620e';ctx.stroke()
let g=ctx.createLinearGradient(0,b-r,0,b+r);g.addColorStop(0,'#fffea4');g.addColorStop(.56,'#ffdc25');g.addColorStop(1,'#f39a13');ctx.fillStyle=g;ctx.fill()
}
function paint(){
ctx.drawImage(bg,0,0,1440,810)
friends(clock);drawEnemies()
stars.forEach((s,i)=>{if(!s.got)drawStar(s.a*90,(9-s.b)*90+Math.sin(i+clock*4)*5,29)})
ctx.save();ctx.translate(x*90,(9-y-.545)*90);ctx.rotate(vx*.031);ctx.shadowColor='#22255642';ctx.shadowOffsetY=7;ctx.shadowBlur=7
if(shield>0)ctx.globalAlpha=.68+.26*Math.cos(clock*24)
ctx.drawImage(hero,-61,-61,122,122);ctx.restore()
for(const p of particles)drawStar(p.x*90,(9-p.y)*90,15*p.t)
statusBar()
}
function tick(now){
if(!running)return
if($('mix').open||$('installHelp').open||$('prefs').open||document.hidden){prev=now;resetKeys();frame=requestAnimationFrame(tick);return}
const dt=Math.min(.05,(now-prev)/1000);prev=now
for(let i=0;i<4;i++)move(dt/4)
paint()
if(count===6&&!particles.length){
sound.win();running=false;$('win').textContent=stage===2?'みみやまに 届いたよ！':'星が 6 こ そろったよ！'
$('result').textContent='ゴロモを '+defeated+' / 3 体 たおした！'+(defeated===3?'　パーフェクト！':'')
$('next').textContent=stage===2?'最初のコースへ':'次のコースへ';$('done').hidden=false;return
}
frame=requestAnimationFrame(tick)
}
;
;(() => {
const panel = document.getElementById('game')
const mixer = document.getElementById('mix')
const buttons = [...panel.querySelectorAll('.pad button[data-dir]')]
const repaint = () => {
for (const b of buttons) {
b.classList.toggle('held', [...fingers.values()].includes(Number(b.dataset.dir)))
}
}
function reset() {
resetKeys()
repaint()
}
function syncDialog() {
document.documentElement.classList.toggle('playing',panel.open)
reset()
}
const dialogs = new MutationObserver(syncDialog)
for (const el of [panel,mixer]) dialogs.observe(el,{attributeFilter:['open']})
window.addEventListener('blur',reset)
window.addEventListener('pagehide',reset)
document.addEventListener('visibilitychange',reset)
for (const b of buttons) {
const direction = Number(b.dataset.dir)
b.setAttribute('aria-label', direction === 0 ? '長押しで上昇' : direction < 0 ? '左に移動' : '右に移動')
b.addEventListener('pointerdown',repaint)
for (const type of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(type,repaint)
b.addEventListener('pointermove', e => {
if (!direction || !fingers.has(e.pointerId)) return
const over = document.elementFromPoint(e.clientX,e.clientY)?.closest('button[data-dir]')
if (buttons.includes(over) && Number(over.dataset.dir)) {
fingers.set(e.pointerId, Number(over.dataset.dir))
repaint()
}
})
}
const full=$('fullscreen')
const root=document.documentElement
const active=()=>document.fullscreenElement||document.webkitFullscreenElement
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone
const enter=root.requestFullscreen||root.webkitRequestFullscreen
const leave=document.exitFullscreen||document.webkitExitFullscreen
const help=()=>{
reset()
if(!$('installHelp').open)$('installHelp').showModal()
}
const update=()=>{
full.textContent=active()?'縮小':enter?'全画面':'全画面案内'
full.setAttribute('aria-pressed',String(!!active()))
full.hidden=!!standalone&&!enter
reset()
}
full.onclick=async()=>{
try{
if(active())await leave.call(document)
else if(enter)await enter.call(root,{navigationUI:'hide'})
else help()
}catch{help()}
}
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,update)
for(const ev of ['fullscreenerror','webkitfullscreenerror'])root.addEventListener(ev,help)
panel.addEventListener('close',()=>{if(active()===root&&leave)Promise.resolve(leave.call(document)).catch(()=>{})})
update()
})()
;
;(()=>{
const game=$('game'), pad=game.querySelector('.pad')
const flap=pad.querySelector('[data-dir="0"]')
const extra=[]
const hotkeys={ShiftLeft:'dash',ShiftRight:'dash',ArrowDown:'dive',KeyS:'dive'}
let standard=false
function active(id){
if(!standard)return false
for(const code of keys)if(hotkeys[code]===id)return true
for(const value of fingers.values())if(value===id)return true
return false
}
window.picoDash=()=>active('dash')
window.picoDive=()=>active('dive')
function redraw(){
for(const b of extra)b.classList.toggle('held',active(b.id))
}
const originalReset=resetKeys
resetKeys=()=>{
originalReset()
for(const b of pad.querySelectorAll('.held'))b.classList.remove('held')
}
function add(id,label,shortcut,path){
const b=document.createElement('button')
b.id=id
b.type='button'
b.setAttribute('aria-label',label+'（長押し）')
b.title=label+'（'+shortcut+'）'
b.innerHTML='<svg viewBox="0 0 28 24" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>'+label+'</span>'
b.oncontextmenu=e=>e.preventDefault()
b.onpointerdown=e=>{
if(!standard||e.button!==0)return
e.preventDefault()
b.setPointerCapture(e.pointerId)
fingers.set(e.pointerId,id)
redraw()
}
b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
if(fingers.get(e.pointerId)===id)fingers.delete(e.pointerId)
redraw()
}
extra.push(b)
}
add('dash','ダッシュ','Shift','M4 4L12 12 4 20 M15 4L23 12 15 20')
add('dive','急降下','↓ / S','M5 3L14 10 23 3 M5 13L14 20 23 13')
window.addEventListener('keydown',e=>{
if(!standard||!hotkeys[e.code]||!game.open||!running||e.ctrlKey||e.metaKey||e.altKey)return
if(document.querySelector('dialog[open]:not(#game)'))return
if(e.code==='ArrowDown')e.preventDefault()
keys.add(e.code)
redraw()
})
window.addEventListener('keyup',e=>{
if(!hotkeys[e.code])return
keys.delete(e.code)
redraw()
})
window.setPicoControls=mode=>{
if(standard===(mode==='standard'))return
resetKeys()
standard=mode==='standard'
pad.classList.toggle('standard',standard)
if(standard)flap.before(...extra)
else for(const b of extra)b.remove()
window.dispatchEvent(new Event('resize'))
}
})()
;
;(()=>{
const field=$('field'), base=paint
const hud=document.createElement('div'), lives=document.createElement('span'), foe=new Image(), score=document.createElement('span')
hud.id='cameraHud'
foe.alt='ゴロモ'
hud.append(lives,foe,score)
$('done').before(hud)
let last='',left=0,top=0,time=0,run=-1,geometry
statusBar=()=>{
const value=hearts+'-'+defeated+'-'+style
if(last===value)return
last=value
lives.textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts)
lives.style.color='#ff7886'
foe.src=castSprites[7].src
score.textContent=defeated+'/3'
}
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
function size(){
const w=field.clientWidth,h=field.clientHeight
if(!w||!h)return
const d=Math.min(devicePixelRatio||1,2,2400/Math.max(w,h))
field.width=Math.round(w*d)
field.height=Math.round(h*d)
const pad=[...document.querySelectorAll('.pad button')].map(el=>el.getBoundingClientRect())
const bounds=field.getBoundingClientRect()
const foot=Math.max(0,bounds.bottom-Math.min(...pad.map(r=>r.top)))
const head=Math.max(0,hud.getBoundingClientRect().bottom-bounds.top)
const u=Math.max(w/16,Math.min(h/9,w/6))
geometry={w,h,d,u,head,foot,margin:Math.max(20,pad[0].left-bounds.left,bounds.right-pad.at(-1).right)}
}
function invalidate(){geometry=null}
window.addEventListener('picoResize',invalidate)
window.addEventListener('resize',invalidate)
if(window.ResizeObserver){
const observer=new ResizeObserver(invalidate)
for(const el of [field,hud,...document.querySelectorAll('.pad button')])observer.observe(el)
}
function guide(cx,cy,angle){
ctx.save()
ctx.translate(cx,cy)
ctx.beginPath();ctx.arc(0,0,12,0,Math.PI*2)
ctx.fillStyle='#162649d6';ctx.fill()
ctx.rotate(angle)
ctx.beginPath();ctx.moveTo(10,-5);ctx.lineTo(18,0);ctx.lineTo(10,5);ctx.fill()
ctx.rotate(-angle)
ctx.fillStyle='#ffe254';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
ctx.fillText('★',0,1)
ctx.restore()
}
paint=()=>{
const reset=run!==token||!geometry
if(reset)size()
if(!geometry)return
const {w,h,d,u,head,foot,margin}=geometry
const dt=clamp(clock-time,0,.05)
const playerX=x*u,playerY=(9-y-.545)*u
const target=clamp(playerX-w*.5+vx*u*.11,0,16*u-w)
const minY=head+u*.55+5,maxY=h-foot-u*.56-5
const high=Math.min(0,.60*u-minY),low=Math.max(9*u-h,7.07*u-maxY)
const aim=low<high?(low+high)/2:clamp(playerY-(minY+maxY)/2,high,low)
if(reset||Math.abs(playerX-left-w*.5)>w*.7){left=target;top=aim}
else{
left+=(target-left)*(1-Math.exp(-dt*8))
top+=(aim-top)*(1-Math.exp(-dt*9))
}
top=clamp(top,playerY-maxY,playerY-minY)
if($('viewSize').value==='wide'){left=0;top=0}
time=clock;run=token
ctx.save()
ctx.setTransform(d,0,0,d,0,0)
if(top<0)ctx.drawImage(bg,0,0,1440,2,-left,0,u*16,1-top)
if(top+ h>9*u)ctx.drawImage(bg,0,808,1440,2,-left,9*u-top-1,16*u,h+top-9*u+1)
ctx.save();ctx.translate(-left,-top);ctx.scale(u/90,u/90)
base()
ctx.restore()
if($('viewSize').value==='wide'){ctx.restore();return}
const hints={}
for(const star of stars){
if(star.got)continue
const a=star.a*u-left,b=(9-star.b)*u-top
const side=a<0?'l':a>w?'r':b<head-8?'t':b>h-foot+8?'b':''
if(!side)continue
const distance=Math.hypot(a-w/2,b-h/2)
if(hints[side]?.distance<=distance)continue
hints[side]={distance,a,b}
}
for(const {a,b} of Object.values(hints)){
const cx=clamp(a,margin,w-margin),cy=clamp(b,head+20,h-foot-20)
guide(cx,cy,Math.atan2(b-cy,a-cx))
}
ctx.restore()
}
})()
;
;(()=>{
const prefs=$('prefs'),size=$('viewSize'),mode=$('controlMode'),scale=$('scalePlay'),panel=$('game'),field=$('field')
const key='pico-adventure.options.v1'
function fit(){
const w=panel.clientWidth,h=panel.clientHeight
if(!w||!h)return
let width=w,height=h
if(size.value==='auto'){
width=Math.min(w*.94,h*1.73)
height=Math.min(h*.84,w*1.43)
}else if(size.value==='wide'){
width=Math.min(w*.97,Math.max(h*.56,h-205)*16/9)
height=width*9/16
}
field.style.width=Math.round(width*scale.value/100)+'px'
field.style.height=Math.round(height*scale.value/100)+'px'
field.style.borderRadius=size.value==='full'&&+scale.value===100?'0':'14px'
window.dispatchEvent(new Event('picoResize'))
}
function apply(){
resetKeys()
setPicoControls(mode.value)
$('keyGuide').textContent=mode.value==='simple'?'左・右で移動。はばたくを長押しで上昇。':'移動中にダッシュ（Shift）で加速。急降下（↓）で素早く降りられます。'
$('scaleValue').textContent=scale.value+'%'
fit()
try{localStorage.setItem(key,JSON.stringify([size.value,mode.value,scale.value]))}catch{$('remember').textContent='この画面を閉じるまでの設定です。'}
}
try{
const [a,b,c]=JSON.parse(localStorage.getItem(key)||'[]')
if(['auto','wide','full'].includes(a))size.value=a
if(b==='standard')mode.value=b
if(+c>=60&&+c<=100)scale.value=c
}catch{}
window.addEventListener('resize',fit)
new MutationObserver(fit).observe(panel,{attributes:true,attributeFilter:['open']})
if(window.ResizeObserver)new ResizeObserver(fit).observe(panel)
for(const id of ['settingsBtn','homeSettings'])$(id).onclick=()=>{resetKeys();prefs.showModal()}
$('prefsClose').onclick=()=>prefs.close()
$('prefsReset').onclick=()=>{size.value='auto';scale.value=100;mode.value='simple';apply()}
prefs.onclose=()=>{resetKeys();fit()}
size.onchange=mode.onchange=scale.oninput=scale.onchange=apply
apply()
})()
;
;(function(){
const key=()=>'pico-adventure.best.'+style+'.'
const badges=()=>{
document.querySelectorAll('nav img').forEach((img,i)=>{
const b=img.parentElement
delete b.dataset.result
try{
const best=localStorage.getItem(key()+i)
if(best!==null)b.dataset.result=best
}catch{}
})
}
for(const id of ['bricks','smooth'])$(id).addEventListener('click',badges)
new MutationObserver(()=>{
if($('done').hidden)return
try{localStorage.setItem(key()+stage,Math.max(Number(localStorage.getItem(key()+stage)),defeated))}catch{}
badges()
}).observe($('done'),{attributeFilter:['hidden']})
badges()
const button=$('install'), status=$('offline')
let prompt
const installed=()=>{button.hidden=true}
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)installed()
window.addEventListener('appinstalled',installed)
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;button.textContent='アプリを入れる'})
button.onclick=async()=>{
if(!prompt)return $('installHelp').showModal()
const event=prompt;prompt=null
try{await event.prompt();if((await event.userChoice).outcome==='accepted')installed()}
catch{$('installHelp').showModal()}
}
if(!('serviceWorker'in navigator)){status.textContent='オンラインで遊べます';return}
let previous=navigator.serviceWorker.controller, pending=false
function refresh(){
if(!pending||$('game').open||document.hidden)return
pending=false;location.reload()
}
navigator.serviceWorker.addEventListener('controllerchange',()=>{
const next=navigator.serviceWorker.controller
if(previous&&next&&previous!==next){
pending=true
status.textContent='新しいゲームに更新しました。コース選択へ戻ると反映されます。'
refresh()
}
previous=next
})
$('game').addEventListener('close',refresh)
document.addEventListener('visibilitychange',()=>{
refresh()
if(!document.hidden)navigator.serviceWorker.getRegistration().then(reg=>reg?.update()).catch(()=>{})
})
const failed=()=>{status.textContent='通信を確認して、もう一度ページを開いてね。'}
navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
function watch(){
const worker=reg.installing
worker?.addEventListener('statechange',()=>{
if(worker.state==='redundant'&&!reg.active)failed()
if(worker.state==='installed'&&reg.active)status.textContent='新しいゲームに更新中…'
})
}
watch();reg.addEventListener('updatefound',watch)
reg.update().catch(()=>{})
return navigator.serviceWorker.ready
}).then(reg=>{status.textContent=reg.waiting?'更新があります。ゲームの画面をすべて閉じて開き直してね。':'オフラインでも遊べます'}).catch(failed)
})()