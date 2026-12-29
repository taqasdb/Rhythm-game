// Game tự xếp nhạc theo nhịp từ các mẫu âm ngắn trong js/music/. Đổi tốc độ chỉ đổi khoảng cách giữa các tiếng,
// nên không méo. Đối tượng này dùng giống thẻ <audio> (currentTime, play, pause, playbackRate, volume).
function MusicPlayer(){
 let ac,master,shaper,pack,buffers={},live=new Set(),timer=null,list=[],next=0,t0=0,pos=0,rate=1,vol=1,playing=false;
 const self=this,now=()=>playing?pos+Math.max(0,ac.currentTime-t0)*rate:pos,end=()=>LEVELS[LEVELS.length-1].z;
 const name=()=>(typeof theme!=='undefined'&&theme.music)||'default';
 const scripts={};
 function fetchPack(n){ // chèn thẻ script khi cần, mở trực tiếp bằng file vẫn chạy
  return scripts[n]||(scripts[n]=new Promise((ok,fail)=>{
   const s=document.createElement('script');s.src=`js/music/${n}.js`;s.onload=ok;
   s.onerror=()=>{delete scripts[n];s.remove();fail(new Error('Không tải được nhạc'))};document.head.append(s);
  }));
 }
 this.preload=()=>{fetchPack(name()).catch(()=>{})};
 const decode=s=>ac.decodeAudioData(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
 async function load(n){
  await fetchPack(n);
  if(!buffers[n])buffers[n]=Promise.all([Promise.all(MUSIC[n].s.map(decode)),Promise.all(MUSIC[n].lv.map(decode))]);
  return buffers[n];
 }
 async function ready(){
  if(!ac){
   try{navigator.audioSession.type='playback'}catch(e){}
   ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();shaper=ac.createWaveShaper();
   const pre=ac.createGain(),post=ac.createGain();pre.gain.value=.25;master.connect(pre).connect(shaper).connect(post).connect(ac.destination);
   self.post=post;
  }
  await ac.resume();
 }
 function arrange(s,lv){ // mọi tiếng của 6 level, theo thứ tự thời gian
  const out=[];
  LEVELS.forEach((L,i)=>{const G=L.a+LEAD*L.b;
   for(const [beat,k,v,tag] of s.e){
    if(tag===1&&i>0)continue; // câu chào dài chỉ ở Level 1
    out.push({t:G+beat*L.b,x:tag===2?lv[0][i]:lv[1][k],v:tag===2?s.gainLv||v:v});
   }});
  return out.sort((a,b)=>a.t-b.t);
 }
 function fill(){
  if(!playing)return;
  const T=now();
  while(next<list.length&&list[next].t<T+.6*rate){
   const e=list[next++],when=t0+(e.t-pos)/rate;if(when<ac.currentTime-.05)continue;
   const src=ac.createBufferSource(),g=ac.createGain();src.buffer=e.x;g.gain.value=e.v;src.connect(g).connect(master);
   src.start(Math.max(when,ac.currentTime));live.add(src);src.onended=()=>live.delete(src);
  }
  if(T>=end()){self.pause();pos=end();self.onended&&self.onended()}
 }
 function halt(){clearInterval(timer);live.forEach(s=>{try{s.stop()}catch(e){}});live.clear()}
 let job=0;
 async function start(){
  const id=++job;halt();await ready();const n=name(),[samples,levels]=await load(n),s=MUSIC[n];
  if(id!==job||!playing)return;
  const k=s.k,g=s.gain;shaper.curve=Float32Array.from({length:2048},(_,i)=>Math.tanh(k*4*(i/1023.5-1))*g);
  master.gain.value=1;self.post.gain.value=vol;
  list=arrange(s,[levels,samples]);t0=ac.currentTime+.1;
  next=list.findIndex(e=>e.t>=pos-.05);if(next<0)next=list.length;
  timer=setInterval(fill,60);fill();
 }
 this.play=()=>{playing=true;t0=Infinity;return start()};
 this.pause=()=>{if(!playing)return;pos=Math.min(now(),end());playing=false;job++;halt()};
 Object.defineProperties(this,{
  currentTime:{get:now,set(v){pos=v;if(playing){t0=Infinity;start()}}},
  playbackRate:{get:()=>rate,set(v){if(v===rate)return;if(playing){pos=now();rate=v;t0=Infinity;start()}else rate=v}},
  volume:{get:()=>vol,set(v){vol=v;if(self.post)self.post.gain.value=v}},
  paused:{get:()=>!playing}
 });
}
