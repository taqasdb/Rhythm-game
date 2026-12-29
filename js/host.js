// Chế độ đối kháng: host làm trọng tài trên cùng một màn hình.
// Space = chạm nhịp, X = đọc sai, F = FAILED, P = PASSED, Z = hoàn tác
const PASS=60; // % tối thiểu để qua level
let hostOn=false,turn=null,stamp=null,frozen=null,lastCell=null,note=null,measuring=null,bias=0;
try{bias=+localStorage.getItem('bias')||0}catch(e){}
const total=[0,0];
$('bar').insertAdjacentHTML('afterbegin',`<div id="host" hidden>
<input id="p0" value="Người chơi 1" aria-label="Tên người chơi 1"><input id="p1" value="Người chơi 2" aria-label="Tên người chơi 2">
<select id="who"><option value="0">Đang chơi: người 1</option><option value="1">Đang chơi: người 2</option></select>
<button id="tap">👏 CHẠM NHỊP</button><button id="wrong">Đọc sai</button>
<button id="pass">PASSED</button><button id="fail">FAILED</button><button id="undo">Hoàn tác</button>
<button id="measure">Đo tay host</button><b id="score"></b></div>`);
$('full').insertAdjacentHTML('afterend','<button id="mode">🎮 Đối kháng</button>');
const name=i=>$('p'+i).value||'Người chơi '+(i+1);
const sum=t=>Object.values(t.cells).reduce((a,c)=>a+c,0);
function board(msg=''){
 const t=turn&&!turn.done?sum(turn)*(turn.n+1):0,w=+$('who').value;
 $('score').textContent=`${name(0)}: ${total[0]+(w?0:t)}  |  ${name(1)}: ${total[1]+(w?t:0)}  ${msg}`;
}
function startTurn(){
 if(!hostOn||!data)return;
 if(+$('sec').value<0){$('sec').value=0;play(0)}
 stamp=frozen=note=null;turn={n:+$('sec').value,who:+$('who').value,cells:{},done:false};
 if(measuring)measuring=[];board();
}
$('go').addEventListener('click',startTurn);$('next').addEventListener('click',startTurn);
function tap(now=au.currentTime){
 if(!turn||turn.done||(!playing&&now===au.currentTime))return;
 const lv=LEVELS[turn.n],raw=(now-lv.run)/lv.b;
 const t=measuring?raw:raw-bias*au.playbackRate/lv.b,r=Math.floor((t+.5)/16),k=Math.round(t-r*16),id=r*16+k;
 if(r<0||r>4||k<0||k>7)return;
 const err=(t-id)*lv.b/au.playbackRate; // giây thực, không phụ thuộc tốc độ
 if(measuring){measuring.push(err);return board(`Đo: ${measuring.length} lần chạm`)}
 if(id in turn.cells)return; // mỗi ô chỉ tính lần chạm đầu
 const e=Math.abs(err),cell=lv.b/au.playbackRate,pt=e<Math.min(.08,cell*.25)?100:e<=Math.min(.14,cell*.45)?60:0; // khung chấm co theo tốc độ
 turn.cells[id]=pt;lastCell=id;note={s:pt===100?'Chuẩn':pt?'Được':'Trượt',c:pt===100?'#0a9d3c':pt?'#e08a00':'#d11',at:performance.now()};board();
}
function pct(){ // tính trên các ô đã trôi qua
 const lv=LEVELS[turn.n],b=(au.currentTime-lv.run)/lv.b;let n=0;
 for(let r=0;r<5;r++)for(let k=0;k<8;k++)if(r*16+k<b)n++;
 return Math.round(sum(turn)/Math.max(n,Object.keys(turn.cells).length,1));
}
function finish(ok){
 if(!turn||turn.done||measuring)return;
 const p=pct(),pts=sum(turn)*(turn.n+1);turn.done=true;turn.pts=pts;total[turn.who]+=pts;
 stamp={ok,at:performance.now(),sub:`${name(turn.who)}: ${p}% đúng nhịp, +${pts} điểm`};
 const lv=LEVELS[turn.n],t=au.currentTime-$('off').value/1000*au.playbackRate,x=(t-lv.run)/lv.b;
 const r=Math.max(0,Math.min(4,Math.floor((x+8)/16))),inRun=x>=0&&x<72&&x-r*16>=0&&x-r*16<8;
 frozen=!ok&&inRun?t:lv.run+(r*16-.01)*lv.b;
 let step=10;const fade=setInterval(()=>{au.volume=Math.max(0,--step/10);if(step<=0){clearInterval(fade);stop();au.volume=1}},40); // iPhone không cho chỉnh volume: vẫn dừng sau 0,4 s
 board();
}
function undo(){
 if(!turn||!turn.done)return;
 total[turn.who]-=turn.pts;turn=null;stamp=frozen=null;board('Đã hủy lượt, bấm Phát để chơi lại.');
}
$('tap').onpointerdown=()=>tap();
$('wrong').onclick=()=>{if(turn&&!turn.done&&lastCell!==null){turn.cells[lastCell]=0;note={s:'Đọc sai',c:'#d11',at:performance.now()};board()}};
$('pass').onclick=()=>finish(true);$('fail').onclick=()=>finish(false);$('undo').onclick=undo;
$('who').onchange=()=>board();
$('measure').onclick=()=>{
 if(measuring){
  const m=measuring.sort((a,b)=>a-b)[measuring.length>>1];measuring=null;$('measure').textContent='Đo tay host';
  if(m!==undefined){bias=m;try{localStorage.setItem('bias',m)}catch(e){}}
  stop();return board(`Độ lệch tay host: ${Math.round(bias*1000)} ms`);
 }
 measuring=[];$('measure').textContent='Xong đo';board('Bấm Phát rồi chạm theo tiếng pip, xong bấm "Xong đo".');
};
$('mode').onclick=()=>{
 hostOn=!hostOn;document.body.classList.toggle('duel',hostOn);stop();turn=stamp=frozen=note=null;$('host').hidden=!hostOn;
 $('mode').textContent=hostOn?'Thoát đối kháng':'🎮 Đối kháng';
 if(hostOn){if(+$('sec').value<0)$('sec').value=0;$('bar').classList.remove('hide');board()}
};
addEventListener('keydown',e=>{
 if(!hostOn||e.repeat||e.target.matches('input[id^=p]'))return;
 if(e.code==='Space'){e.preventDefault();tap()}
 const b={KeyF:'fail',KeyP:'pass',KeyX:'wrong',KeyZ:'undo'}[e.code];if(b)$(b).click();
});
const base=render;
render=function(T){
 const now=performance.now(),age=stamp?(now-stamp.at)/1000:0;
 g.save();if(stamp&&!stamp.ok&&age<.5)g.translate(Math.sin(age*90)*18*U*(1-age*2),0);
 base(frozen??T);g.restore();
 if(!hostOn)return;
 if(turn&&!turn.done&&!measuring&&au.currentTime>Math.min(LEVELS[turn.n].run+71*LEVELS[turn.n].b+.18,LEVELS[turn.n].z-.08))finish(pct()>=PASS);
 if(note&&now-note.at<500&&!stamp)text(note.s,W/2,VH-22*U-8,46*U+6,note.c);
 if(!stamp)return;
 g.fillStyle=stamp.ok?'#0a9d3c18':'#5a000066';g.fillRect(0,0,W,H);
 const c=stamp.ok?'#0a9d3c':'#d3141d',s=1+2*Math.max(0,1-age/.22);
 const G=window.grid,k=Math.min(G.w*.82/740,G.h*.8/240);
 g.save();g.translate(G.cx,G.cy);g.rotate(-.14);g.scale(k*s,k*s);
 g.fillStyle='#fffd';g.fillRect(-370,-120,740,240);
 g.strokeStyle=c;g.lineWidth=16;g.strokeRect(-370,-120,740,240);g.lineWidth=5;g.strokeRect(-345,-96,690,192);
 text(stamp.ok?'PASSED':'FAILED',0,8,165,c,640);g.restore();
 // dòng kết quả nằm ở chỗ số round, phía trên lưới
 const pw=Math.min(G.w,W-440*U>300?W-440*U:W*.94),ph=78*U+10;
 g.fillStyle='#fff';g.fillRect(G.cx-pw/2,G.hy-ph/2,pw,ph);g.strokeStyle=c;g.lineWidth=4*U+1;g.strokeRect(G.cx-pw/2,G.hy-ph/2,pw,ph);
 text(stamp.sub,G.cx,G.hy,36*U+6,'#111',pw*.94);
};
