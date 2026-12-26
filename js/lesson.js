// Góc suy ngẫm: hết mỗi level, bạn đồng hành hỏi chuyện. Lời thoại do trò chơi soạn.
window.LESSONS={};
let lessonOn=true,asked=null;
try{lessonOn=localStorage.getItem('lesson')!=='0'}catch(e){}
function loadLessons(){
 window.LESSONS={};const q=$('quiz').value;if(q.startsWith('custom-'))return;
 const s=document.createElement('script');s.src=`data/${q}/lessons.js`;s.onload=s.onerror=()=>s.remove();document.head.append(s);
}
$('quiz').addEventListener('change',loadLessons);loadLessons();
const talk=document.createElement('div');talk.id='talk';talk.hidden=true;
talk.innerHTML='<div class="box"><img src="img/linh-vat.webp" alt=""><div class="bubble" id="say"></div><div id="picks" class="row"></div><small>Lời thoại do trò chơi soạn, không phải trích lời Thánh Carlo.</small></div>';
document.body.append(talk);
function btn(label,fn,img){const b=document.createElement('button');if(img){const i=img.cloneNode();i.alt='';b.className='card';b.append(i)}b.append(label);b.onclick=fn;return b}
function view(say,...buttons){$('say').textContent=say;$('picks').replaceChildren(...buttons)}
function openTalk(n){
 const items=Object.values(data[n].items);
 const next=()=>{talk.hidden=true;const m=(n+1)%LEVELS.length;if(+$('sec').value>=0)$('sec').value=m;play(m)};
 const after=()=>[btn('Xem hình khác',menu),hostOn?btn('Đóng',()=>talk.hidden=true):btn('Level tiếp ▶',next)];
 function menu(){view('Chào bạn! Lượt vừa rồi vui ghê. Hình nào làm bạn nhớ nhất?',
  ...items.map(it=>btn(it.label,()=>ask(it),it.img)),btn('Bỏ qua',hostOn?()=>talk.hidden=true:next))}
 function ask(it){
  const l=LESSONS[it.label];
  if(!l)return view(`Bạn chọn “${it.label}” à? Theo bạn, gặp điều này mình có thể làm gì tốt? Kể cho mọi người nghe nhé!`,...after());
  const a=btn(l[1],()=>view(`Hay quá! ${l[3]}`,...after()));
  const b=btn(l[2],()=>{$('say').textContent=`Mình thử nghĩ thêm chút nhé! ${l[0]}`;b.disabled=true});
  view(`Bạn chọn “${it.label}” à? ${l[0]}`,...(Math.random()<.5?[a,b]:[b,a]));
 }
 talk.hidden=false;menu();
}
const sw=document.createElement('label');sw.innerHTML='<input type="checkbox" id="lesson"> 📖 Góc suy ngẫm';
$('manage').parentElement.before(sw);
$('lesson').checked=lessonOn;
$('lesson').onchange=()=>{lessonOn=$('lesson').checked;try{localStorage.setItem('lesson',lessonOn?'1':'0')}catch(e){}};
$('solo').addEventListener('click',()=>{try{$('lesson').checked=lessonOn=localStorage.getItem('lesson')!=='0'}catch(e){}});
$('duel').addEventListener('click',()=>{$('lesson').checked=lessonOn=false}); // đối kháng mặc định tắt
$('go').addEventListener('click',()=>{asked=null;talk.hidden=true});
$('next').addEventListener('click',()=>{asked=null;talk.hidden=true});
$('home-btn').addEventListener('click',()=>talk.hidden=true);
setInterval(()=>{
 if(!lessonOn||!data||!talk.hidden||!home.hidden)return;
 if(hostOn){ // chỉ mở sau khi đã chấm xong lượt
  if(turn&&turn.done&&asked!==turn&&performance.now()-stamp.at>2500){asked=turn;openTalk(turn.n)}
  return;
 }
 if(!playing)return;
 const n=LEVELS.findIndex(x=>au.currentTime<x.z);if(n<0)return;
 const lv=LEVELS[n];
 if(au.currentTime>Math.min(lv.run+72*lv.b,lv.z-.2)){stop();openTalk(n)}
},60);
