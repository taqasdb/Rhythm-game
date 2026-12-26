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
talk.innerHTML=`<svg class="scene" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="1200" height="700" fill="#aee0ff"/><circle cx="1010" cy="110" r="60" fill="#ffe27a"/>
<g fill="#fff"><ellipse cx="230" cy="130" rx="100" ry="34"/><ellipse cx="290" cy="110" rx="60" ry="36"/><ellipse cx="760" cy="180" rx="90" ry="28"/></g>
<path d="M0 470Q250 340 560 450T1200 420V700H0Z" fill="#9bd67a"/>
<path d="M850 450V300L930 240L1010 300V450Z" fill="#fff4dc"/><path d="M835 308L930 232L1025 308" fill="none" stroke="#c8553d" stroke-width="22"/>
<path d="M930 232V160M900 184H960" stroke="#8a5a2b" stroke-width="14"/><path d="M905 450V380a25 25 0 0 1 50 0V450Z" fill="#8a5a2b"/>
<g fill="#8a5a2b"><rect x="130" y="380" width="24" height="110"/><rect x="1090" y="390" width="20" height="100"/></g>
<g fill="#4ea65a"><circle cx="142" cy="360" r="75"/><circle cx="1100" cy="375" r="60"/></g>
<path d="M0 540Q400 470 700 540T1200 530V700H0Z" fill="#7cc463"/></svg>
<div class="stage"><div class="actor"><img id="face" alt="Bạn Carlo"><span id="emote"></span></div></div>
<div id="picks"></div>
<div class="dialog" id="dialog"><b class="name">Carlo</b><p id="say" aria-live="polite"></p><span id="more">▼</span></div>
<small>Lời thoại do trò chơi soạn, không phải trích lời Thánh Carlo.</small>`;
document.body.append(talk);
const POSE={};for(const k of ['noi','noi_ngam','cho','cho_nham','suynghi','vui','diudang']){POSE[k]=new Image();POSE[k].src=`img/carlo/${k}.webp`}
const pose=k=>{const f=$('face');if(f.dataset.k!==k){f.dataset.k=k;f.src=POSE[k].src}};
let full='',shown=0,mood='hello',tick=0,choices=[];
function btn(label,fn,img){const b=document.createElement('button');if(img){const i=img.cloneNode();i.alt='';b.className='card';b.append(i)}b.append(label);b.onclick=fn;return b}
function view(say,m,...buttons){
 full=say;shown=0;tick=0;mood=m;choices=buttons;$('picks').replaceChildren();
 $('emote').textContent={ask:'❓',yes:'⭐',retry:'💡'}[m]||'';
 const actor=talk.querySelector('.actor');actor.className='actor';void actor.offsetWidth;actor.className='actor '+m;
}
setInterval(()=>{
 if(talk.hidden)return;tick++;
 const typing=shown<full.length;
 if(typing)shown=Math.min(full.length,shown+2);
 $('say').textContent=full.slice(0,shown);$('more').hidden=!typing;
 if(!typing&&choices.length){$('picks').replaceChildren(...choices);choices=[]}
 if(mood==='yes')pose('vui');else if(mood==='retry')pose('diudang');
 else if(typing)pose(mood==='ask'?'suynghi':tick%6<3?'noi':'noi_ngam');
 else pose(tick%70<3?'cho_nham':'cho'); // thỉnh thoảng chớp mắt
},55);
$('dialog').onclick=()=>shown=full.length; // chạm để hiện hết câu
function openTalk(n){
 const items=Object.values(data[n].items);
 const next=()=>{talk.hidden=true;const m=(n+1)%LEVELS.length;if(+$('sec').value>=0)$('sec').value=m;play(m)};
 const after=()=>[btn('Xem hình khác',menu),hostOn?btn('Đóng',()=>talk.hidden=true):btn('Level tiếp ▶',next)];
 function menu(){view('Chào bạn! Lượt vừa rồi vui ghê. Hình nào làm bạn nhớ nhất?','hello',
  ...items.map(it=>btn(it.label,()=>ask(it),it.img)),btn('Bỏ qua',hostOn?()=>talk.hidden=true:next))}
 function ask(it){
  const l=LESSONS[it.label];
  if(!l)return view(`Bạn chọn “${it.label}” à? Theo bạn, gặp điều này mình có thể làm gì tốt? Kể cho mọi người nghe nhé!`,'ask',...after());
  const a=btn(l[1],()=>view(`Hay quá! ${l[3]}`,'yes',...after()));
  const b=btn(l[2],()=>{b.disabled=true;view(`Mình thử nghĩ thêm chút nhé! ${l[0]}`,'retry',a,b)});
  view(`Bạn chọn “${it.label}” à? ${l[0]}`,'ask',...(Math.random()<.5?[a,b]:[b,a]));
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
