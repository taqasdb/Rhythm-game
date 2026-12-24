const $=id=>document.getElementById(id),g=$('c').getContext('2d'),au=$('bgm');
let data=null,to=0,playing=false,last=0;
QUIZZES.forEach(q=>$('quiz').add(new Option(q.name,q.folder)));
$('sec').add(new Option('Cả bài',-1));LEVELS.forEach((x,i)=>$('sec').add(new Option(x.n,i)));
try{$('off').value=localStorage.getItem('off')||0}catch(e){}
const show=()=>$('ov').textContent=$('off').value;show();
$('off').oninput=()=>{show();try{localStorage.setItem('off',$('off').value)}catch(e){}};
function stop(){au.pause();playing=false}
async function choose(){
 stop();data=null;const id=$('quiz').value;$('msg').textContent='Đang tải đề...';
 try{const d=await loadQuiz(id);if(id===$('quiz').value){data=d;$('msg').textContent='Sẵn sàng.'}}
 catch(e){$('msg').textContent=e.message}
}
$('quiz').onchange=choose;$('sec').onchange=stop;
function play(i){
 if(!data)return;
 const all=+$('sec').value<0,a=i<0?0:LEVELS[i].a;
 to=all?Infinity:LEVELS[i].z;last=Math.max(i,0);au.currentTime=a;playing=true;
 au.play().catch(()=>{playing=false;$('msg').textContent='Không phát được audio/background.mp3'});
}
$('go').onclick=()=>play(+$('sec').value);
$('stop').onclick=stop;
$('next').onclick=()=>{
 const i=playing?LEVELS.findIndex(x=>au.currentTime<x.z):last,n=((i<0?LEVELS.length-1:i)+1)%LEVELS.length;
 if(+$('sec').value>=0)$('sec').value=n;
 play(n);
};
au.onended=stop;
function text(s,x,y,size){g.fillStyle='#15233b';g.font=`800 ${size}px system-ui,sans-serif`;g.fillText(s,x,y,1100)}
function render(T){
 g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#fbfcfe';g.fillRect(0,0,1200,780);
 g.strokeStyle='#d5e2f0';g.lineWidth=2;
 for(let p=0;p<1200;p+=40){g.beginPath();g.moveTo(p,0);g.lineTo(p,780);g.moveTo(0,p);g.lineTo(1200,p);g.stroke()}
 if(T===null||!data)return text('🔊 Nói theo nhịp ⚡',600,390,90);
 let n=LEVELS.findIndex(x=>T<x.z);if(n<0)n=LEVELS.length-1;
 const lv=LEVELS[n],b=(T-lv.run)/lv.b,first=lv.lead||8,r=b<0&&b>=-first?0:Math.floor((b+8)/16);
 if(r<0||r>4)return text(T<lv.run?lv.n:'Xong! 💡',600,390,150);
 const k=b-r*16,cur=k>=0&&k<8?Math.floor(k):-1,lead=r?8:first;
 text(`${lv.n}   ${r+1}/5   ${cur<0?'Nhìn trước':'Đọc!'}`,600,70,60);
 data[n].rounds[r].forEach((key,i)=>{
  const it=data[n].items[key],on=i===cur;
  const z=on?1+.04*Math.max(0,1-(k%1)*lv.b/.12):1;
  g.save();g.translate(165+(i%4)*290,295+Math.floor(i/4)*310);g.scale(z,z);
  // lật lần lượt tại chỗ: mỗi nhịp một ô, chưa lật thì hiện dấu ?
  if(k+lead<i){g.fillStyle='#ffd451';g.fillRect(-130,-140,260,280);g.strokeStyle='#15233b';g.lineWidth=5;g.strokeRect(-130,-140,260,280);text('?',0,0,120);g.restore();return}
  g.fillStyle='#fff';g.fillRect(-130,-140,260,280);
  g.strokeStyle=on?'#12b76a':'#15233b';g.lineWidth=on?18:5;g.strokeRect(-130,-140,260,280);
  if(it.img.complete&&it.img.naturalWidth){
   const s=Math.min(220/it.img.naturalWidth,180/it.img.naturalHeight),w=it.img.naturalWidth*s,h=it.img.naturalHeight*s;
   g.drawImage(it.img,-w/2,-35-h/2,w,h);
  }else text('?',0,-35,110);
  g.fillStyle='#15233b';g.font='800 56px system-ui,sans-serif';g.fillText(it.label,0,98,240);g.restore();
 });
}
(function loop(){
 if(playing&&au.currentTime>=to)stop();
 render(playing?au.currentTime-$('off').value/1000:null);
 requestAnimationFrame(loop);
})();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
choose();
