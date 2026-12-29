const $=id=>document.getElementById(id),g=$('c').getContext('2d'),au=new MusicPlayer();
let data=null,to=0,playing=false,last=0;
QUIZZES.forEach(q=>$('quiz').add(new Option(q.name,q.folder)));
$('sec').add(new Option('Cả bài',-1));LEVELS.forEach((x,i)=>$('sec').add(new Option(x.n,i)));
try{$('off').value=localStorage.getItem('off')||0;$('speed').value=localStorage.getItem('rhythm.speed')||'1'}catch(e){}
function setSpeed(v){const o=[...$('speed').options].reduce((a,b)=>Math.abs(b.value-(+v||1))<Math.abs(a.value-(+v||1))?b:a);au.playbackRate=+o.value;$('speed').value=o.value;try{localStorage.setItem('rhythm.speed',$('speed').value)}catch(e){}}
$('speed').onchange=()=>setSpeed($('speed').value);setSpeed($('speed').value);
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
 to=all?Infinity:LEVELS[i].z;last=Math.max(i,0);au.currentTime=a;setSpeed($('speed').value);playing=true;
 au.play().catch(()=>{playing=false;$('msg').textContent='Không phát được nhạc của game'});
}
$('go').onclick=()=>play(+$('sec').value);
$('stop').onclick=stop;
$('next').onclick=()=>{
 const i=playing?LEVELS.findIndex(x=>au.currentTime<x.z):last,n=((i<0?LEVELS.length-1:i)+1)%LEVELS.length;
 if(+$('sec').value>=0)$('sec').value=n;
 play(n);
};
au.onended=stop;
const mascot=new Image();mascot.src='img/linh-vat.webp';
const HARD=['Dễ','Vừa','Khá','Khó','Rất khó','Thử thách'];
let W=0,H=0,U=1,paper,VH=0; // VH: chiều cao còn lại phía trên thanh nút
function resize(){
 const d=Math.min(devicePixelRatio||1,2),c=g.canvas;W=c.width=innerWidth*d;H=c.height=innerHeight*d;
 U=Math.min(W/1280,H/720);
 // nền giấy nhàu kẻ ô, vẽ sẵn một lần
 paper=document.createElement('canvas');paper.width=W;paper.height=H;
 const p=paper.getContext('2d');p.fillStyle=(typeof theme!=='undefined'&&theme.bg)||'#f1f0ec';p.fillRect(0,0,W,H);
 let n=7;const rnd=()=>(n=n*16807%2147483647)/2147483647;
 for(let i=0;i<70;i++){const x=rnd()*W,y=rnd()*H,r=(80+rnd()*220)*d;
  p.fillStyle=rnd()<.5?'#ffffff70':'#00000006';p.beginPath();p.moveTo(x,y);
  p.lineTo(x+r,y+(rnd()-.5)*r);p.lineTo(x+(rnd()-.3)*r,y+r*.7);p.fill()}
 const photo=typeof theme!=='undefined'&&theme.photo&&pic(theme.photo);
 if(photo&&photo.naturalWidth){const k=Math.max(W/photo.naturalWidth,H/photo.naturalHeight),w=photo.naturalWidth*k,h=photo.naturalHeight*k;p.drawImage(photo,(W-w)/2,H-h,w,h);return}
 p.strokeStyle='#8fa6b82b';p.lineWidth=d;const q=28*d;p.beginPath();
 for(let x=0;x<W;x+=q){p.moveTo(x,0);p.lineTo(x,H)}
 for(let y=0;y<H;y+=q){p.moveTo(0,y);p.lineTo(W,y)}p.stroke();
}
addEventListener('resize',resize);resize();
let onCard=false;
function text(s,x,y,size,color='#111',max=W>H?W-420*U:W*.92){g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.font=`900 ${size}px system-ui,sans-serif`;
 if(!onCard&&typeof theme!=='undefined'&&theme.dark){g.strokeStyle='#fff';g.lineWidth=size*.2;g.lineJoin='round';g.strokeText(s,x,y,max)}g.fillText(s,x,y,max)}
// sticker cắt dán tự vẽ: viền trắng dày + bóng
function shape(d,fill){const p=new Path2D(d);g.strokeStyle='#fff';g.lineWidth=14;g.lineJoin='round';
 g.shadowColor='#0004';g.shadowBlur=8;g.shadowOffsetY=5;g.stroke(p);g.shadowColor='transparent';
 g.fillStyle=fill;g.fill(p);g.lineWidth=4;g.strokeStyle='#222';g.stroke(p)}
const STICKERS=[
 ()=>{shape('M-60 -15L-25 -22L40 -55V55L-25 22L-60 15Z','#e9e9ee');shape('M-35 22H-8L-18 68H-42Z','#f2a65a');shape('M40 -58h14v116h-14Z','#e5484d');
  g.strokeStyle='#f4b400';g.lineWidth=8;g.beginPath();for(const y of[-30,0,30]){g.moveTo(68,y);g.lineTo(92,y*1.5)}g.stroke()},
 ()=>{shape('M-5 -65L-45 10H-10L-30 65L40 -20H5L30 -65Z','#e5333d');shape('M45 -10L25 30H42L32 65L70 15H52L65 -10Z','#2f6fd6')},
 ()=>{shape('M-18 -65H22L12 22H-8Z','#e5333d');shape('M-12 40h24v24h-24Z','#e5333d')},
 ()=>{shape('M0 -65C45 -65 55 -15 28 10Q18 22 18 35H-18Q-18 22 -28 10C-55 -15 -45 -65 0 -65Z','#ffd84d');shape('M-18 38h36v26h-36Z','#9aa3ad')}
];
function stickers(time,beat){
 if(typeof theme!=='undefined'&&theme.pairs){ // hai nhân vật, luôn quay mặt vào giữa
  const wide=W>VH,size=(wide?230:300)*U*(wide?1:1.3),mid=theme.place==='mid';
  theme.pairs[decoStep()].forEach((n,i)=>{const im=pic(n);if(!im.naturalWidth)return;
   const k=size*(zoom[n]||1)/Math.max(im.naturalWidth,im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;
   const x=i?W-w/2-8*U:w/2+8*U,y=mid&&wide?VH*.53:VH-h/2-(mid?120*U:8*U);
   g.save();g.translate(x,y+Math.sin(time*2+i*3)*5*U);if(face[n]===(i?'R':'L'))g.scale(-1,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore()});
  return;
 }
 const m=95*U,pos=[[m,m],[W-m,m],[m,VH-m],[W-m,VH-m]],hit=beat===null?0:Math.max(0,1-(beat%1)*3);
 pos.forEach(([x,y],i)=>{g.save();g.translate(x,y);const s=U*(1+.07*hit);g.scale(s,s);
  g.rotate(Math.sin(time*3+i*1.7)*.14);if(typeof theme!=='undefined'&&theme.icons){g.font='100px sans-serif';g.shadowColor='#0005';g.shadowBlur=8;g.save();g.shadowColor='#fff';g.shadowBlur=0;for(let d=0;d<8;d++){g.shadowOffsetX=Math.cos(d*.785)*8*U;g.shadowOffsetY=Math.sin(d*.785)*8*U;g.fillText(theme.icons[i],0,0)}g.restore();g.fillText(theme.icons[i],0,0)}else STICKERS[i]();g.restore()});
}
function drawMascot(x,bottom,h,beat){
 if(!mascot.naturalWidth)return;
 const w=h*mascot.naturalWidth/mascot.naturalHeight,j=Math.abs(Math.sin(beat*Math.PI/2))*12*U;
 g.drawImage(mascot,x-w/2,bottom-h-j,w,h);
}
function card(it,x,y,cw,ch,on,pop,zoom){
 onCard=true;
 g.save();g.translate(x,y);
 // nảy tại chỗ, hơi méo rồi đứng yên
 const e=1+2.7*Math.pow(pop-1,3)+1.7*Math.pow(pop-1,2),sq=Math.sin(pop*Math.PI)*.08;
 g.scale(Math.max(.05,.6+.4*e+sq)*zoom,Math.max(.05,.6+.4*e-sq)*zoom);
 g.fillStyle='#fff';g.fillRect(-cw/2,-ch/2,cw,ch);
 g.strokeStyle=on?'#00e33a':'#111';g.lineWidth=(on?12:4)*U;g.strokeRect(-cw/2,-ch/2,cw,ch);
 const img=it.img,label=it.label?ch*.17:0;
 if(img.complete&&img.naturalWidth){const s=Math.min(cw*.82/img.naturalWidth,(ch*.86-label)/img.naturalHeight),w=img.naturalWidth*s,h=img.naturalHeight*s;
  g.drawImage(img,-w/2,-label*.55-h/2,w,h)}else text('?',0,-label/2,ch*.4);
 if(label)text(it.label,0,ch*.36,ch*.14,'#111',cw*.9);
 g.restore();onCard=false;
}
function render(T){
 g.textAlign='center';g.textBaseline='middle';g.drawImage(paper,0,0);
 const d=Math.min(devicePixelRatio||1,2);
 VH=H-$('band').offsetHeight*d; // dải cố định: ẩn/hiện nút không làm nhảy hình
 const time=performance.now()/1000,cx=W/2,cy=VH/2;
 if(T===null||!data){
  text('TRÒ CHƠI',cx,VH*.14,48*U,'#f57c00');text('NÓI THEO NHỊP BEAT',cx,VH*.25,68*U);
  drawMascot(cx,VH*.84,VH*.48,time*3);stickers(time,null);
  if(H>W)text('Xoay ngang điện thoại để chơi đẹp hơn',cx,VH*.33,30*U+10,'#555');
  return;
 }
 let n=LEVELS.findIndex(x=>T<x.z);if(n<0)n=LEVELS.length-1;
 const lv=LEVELS[n],b=(T-lv.run)/lv.b,first=lv.lead||8,r=b<0&&b>=-first?0:Math.floor((b+8)/16);
 stickers(time,((b%1)+1)%1);
 if(r<0){ // màn dẫn nhập level
  const start=lv.run-first*lv.b,f=(T-lv.a)/(start-lv.a),left=(start-T)/lv.b;
  if(f<.45){text(n<5?`LEVEL ${n+1}`:'EXTRA',cx,cy-50*U,150*U);text(HARD[n],cx,cy+90*U,100*U,'#f0a500')}
  else{const s=left<=2?'DÔ!!!':left<=8?String(Math.ceil((left-2)/2)):'CHUẨN BỊ...';
   text(s,cx,VH*.25,110*U,left<=2?'#e5232d':'#111');drawMascot(cx,VH*.92,VH*.52,b)}
  return;
 }
 if(r>4){text('Tuyệt vời! Hãy vui chơi nhưng đừng phạm tội! 💡',cx,cy,140*U);drawMascot(cx,VH*.95,VH*.35,b);return}
 const k=b-r*16,cur=k>=0&&k<8?Math.floor(k):-1,lead=r?8:first;
 // lưới chỉ nằm trong vùng giữa: ngang thì chừa hai bên, dọc thì chừa trên và dưới
 const wide=W>VH,side=wide?220*U:20*U,top=wide?135*U:220*U,bottom=wide?20*U:220*U,gap=18*U;
 const aw=W-2*side,ah=VH-top-bottom;
 const cw=Math.min((aw-3*gap)/4,(ah-gap)/2/1.05)*.95,ch=cw*1.05;
 const x0=cx-1.5*(cw+gap),y0=top+ah/2-(ch+gap)/2;
 window.grid={cx,cy:y0+(ch+gap)/2,w:4*cw+3*gap,h:2*ch+gap,hy:wide?72*U:y0-ch/2-50*U};
 text(`${r+1}/5`,cx,wide?72*U:y0-ch/2-50*U,80*U);
 data[n].rounds[r].forEach((key,i)=>{
  const since=(k+lead-i)*lv.b;if(since<0)return; // chưa mở: để trống
  const on=i===cur,zoom=on?1+.04*Math.max(0,1-(k%1)*lv.b/.12):1;
  card(data[n].items[key],x0+(i%4)*(cw+gap),y0+Math.floor(i/4)*(ch+gap),cw,ch,on,Math.min(1,since/.2),zoom);
 });
}
(function loop(){
 if(playing&&au.currentTime>=to)stop();
 render(playing?au.currentTime-$('off').value/1000*au.playbackRate:null);
 requestAnimationFrame(loop);
})();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
choose();
// thanh điều khiển tự ẩn khi đang chơi; chạm hoặc rê chuột để hiện
let seen=0;const wake=()=>seen=Date.now();
['pointermove','pointerdown','keydown','input'].forEach(e=>addEventListener(e,wake));wake();
setInterval(()=>$('bar').classList.toggle('hide',playing&&!(typeof hostOn!=='undefined'&&hostOn)&&Date.now()-seen>2500),300);
$('full').onclick=async()=>{
 if(document.fullscreenElement)return document.exitFullscreen();
 try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}
};
if(!document.documentElement.requestFullscreen)$('full').hidden=true;
