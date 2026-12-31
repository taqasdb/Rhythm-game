// Góc suy ngẫm: hết mỗi level, bạn đồng hành hỏi chuyện. Lời thoại do trò chơi soạn.
window.LESSONS={};
let lessonOn=true,asked=null;
try{lessonOn=localStorage.getItem('lesson')!=='0'}catch(e){}
const played=new Set();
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
const POSE={};
function loadCarlo(){for(const k of ['talk','thinking','correct','idle','sad'])if(!POSE[k]){POSE[k]=new Image();POSE[k].src=`img/carlo/${k}.webp`}}
const pose=k=>{const f=$('face');if(f.dataset.k!==k){f.dataset.k=k;f.src=`img/carlo/${k}.webp`}};
let full='',shown=0,mood='hello',tick=0,choices=[];
// dùng bản đã tách nền nếu có, không thì giữ ảnh gốc (đề cá nhân, từ mới)
function sticker(i){
 const src=i.getAttribute('src')||'';
 if(src.startsWith('data/keywords/img/')){i.onerror=()=>{i.onerror=null;i.src=src};i.src=src.replace('/img/','/sticker/')}
 return i;
}
function btn(label,fn,img){const b=document.createElement('button');if(img){const i=sticker(img.cloneNode());i.alt='';b.className='card';b.append(i)}b.append(label);b.onclick=fn;return b}
// Lưới thẻ chiếm trọn khung: chọn số cột cho thẻ to nhất mà không phải cuộn
function fit(){
 const box=$('picks'),n=box.querySelectorAll('.card').length;box.classList.toggle('grid',n>0);if(!n)return;
 const W=box.clientWidth,H=box.clientHeight,g=Math.max(8,Math.min(18,W*.02));
 let best=0,cols=1,high=0;
 for(let c=1;c<=n;c++){
  const r=Math.ceil(n/c),w=(W-g*(c+1)-6)/c,h=(H-g*(r+1)-6)/r,s=Math.min(w,h/1.12,230);
  if(s>best||(c===n&&n<=3&&W>H&&s>=best)){best=s;cols=c;high=h}
 }
 const low=H<300; // khung thấp (máy nhỏ): cho thẻ nhỏ hơn để không bị khuất
 const size=Math.max(low?66:78,Math.floor(best));
 for(const [k,v] of Object.entries({'--cols':cols,'--cw':size+'px','--ch':Math.max(low?74:88,Math.floor(Math.min(high,size*1.18)))+'px','--g':g+'px','--fs':Math.max(12,Math.min(24,size*.13))+'px'}))box.style.setProperty(k,v);
}
addEventListener('resize',()=>{if(!talk.hidden)fit()});
function view(say,m,...buttons){
 full=say;shown=0;tick=0;mood=m;choices=buttons;$('picks').replaceChildren();fit();
 $('emote').textContent={ask:'❓',yes:'⭐',retry:'💡'}[m]||'';
 const actor=talk.querySelector('.actor');actor.className='actor';void actor.offsetWidth;actor.className='actor '+m;
}
setInterval(()=>{
 if(talk.hidden)return;tick++;
 const typing=shown<full.length;
 if(typing)shown=Math.min(full.length,shown+2);
 $('say').textContent=full.slice(0,shown);$('more').hidden=!typing;
 if(!typing&&choices.length){$('picks').replaceChildren(...choices);choices=[];fit()}
 // mỗi biểu cảm là một đoạn hoạt hình ngắn
 const bad=mood==='ask'&&/“(táng|hút|tức)”/.test(full); // hành vi gây hại: Carlo buồn
 pose(bad?'sad':mood==='ask'?'thinking':mood==='yes'?'correct':typing?'talk':mood==='retry'?'correct':'idle');
},55);
$('dialog').onclick=()=>shown=full.length; // chạm để hiện hết câu
function openTalk(levels){
 loadCarlo();
 const map=new Map();
 for(const n of levels)for(const it of Object.values(data[n].items)){
  const e=map.get(it.label)||{...it,at:[]};e.at.push(LEVELS[n].n.replace('Level ','L'));map.set(it.label,e)}
 const items=[...map.values()],done=new Set(),MAX=3;
 const close=()=>{talk.hidden=true;talk.classList.remove('choose')};
 const end=()=>{const b=btn('✕ Kết thúc',close);b.className='end';return b};
 function menu(){
  talk.classList.remove('choose');
  if(done.size>=Math.min(MAX,items.length))return view('Cảm ơn bạn đã trò chuyện với mình. Hẹn gặp lại nhé!','yes',end());
  view(levels.length>1?'Bạn đã đi hết chặng đường rồi! Trong cả bài, hình nào làm bạn nhớ nhất?':'Chào bạn! Lượt vừa rồi vui ghê. Hình nào làm bạn nhớ nhất?','hello',
   ...items.map(it=>{const b=btn(it.label,()=>ask(it),it.img),t=document.createElement('small');t.textContent=done.has(it.label)?'⭐':levels.length>1?it.at.join(' · '):'';b.append(t);b.disabled=done.has(it.label);return b}),end())
 }
 function ask(it){
  talk.classList.add('choose');done.add(it.label);
  const c=cardOf(it),l=c.lesson;
  const big=()=>{const i=sticker(it.img.cloneNode());i.className='focus';return i};
  const back=()=>{const x=btn('↩ Quay lại',menu);x.className='corner left';return x};
  const tools=[big(),back(),end()];
  if(l[1]||l[2]){const h=btn('💡 Hint',()=>view(`Đây là một gợi ý, bạn có thể nghĩ ra cách hay hơn: ${l[1]}. ${l[2]}`,'retry',big(),back(),end()));h.className='corner right';tools.push(h)}
  view(l[0]||autoQuestion(it.label,c.type),'ask',...tools);
 }
 talk.hidden=false;menu();
}
const sw=document.createElement('label');sw.innerHTML='<input type="checkbox" id="lesson"> 📖 Góc suy ngẫm';
$('manage').parentElement.before(sw);
$('lesson').checked=lessonOn;
$('lesson').onchange=()=>{lessonOn=$('lesson').checked;try{localStorage.setItem('lesson',lessonOn?'1':'0')}catch(e){}};
$('solo').addEventListener('click',()=>{try{$('lesson').checked=lessonOn=localStorage.getItem('lesson')!=='0'}catch(e){}});
$('duel').addEventListener('click',()=>{$('lesson').checked=lessonOn=false}); // đối kháng mặc định tắt
$('go').addEventListener('click',()=>{if(lessonOn)loadCarlo();asked=null;played.clear();talk.hidden=true});
$('next').addEventListener('click',()=>{asked=null;talk.hidden=true});
$('home-btn').addEventListener('click',()=>{talk.hidden=true;played.clear()});
setInterval(()=>{
 if(!lessonOn||!data||!talk.hidden||!home.hidden)return;
 if(hostOn){ // chỉ mở sau khi đã chấm xong lượt
  if(turn&&turn.done&&asked!==turn&&performance.now()-stamp.at>2500){asked=turn;openTalk([turn.n])}
  return;
 }
 if(!playing)return;
 const n=LEVELS.findIndex(x=>au.currentTime<x.z);if(n<0)return;
 const lv=LEVELS[n],all=+$('sec').value<0;
 if(au.currentTime>=lv.run)played.add(n); // chỉ tính level đã thật sự chơi
 if((!all||n===LEVELS.length-1)&&au.currentTime>Math.min(lv.run+72*lv.b,lv.z-.2)){
  stop();const list=all?[...played].sort():[n];played.clear();openTalk(list);
 }
},60);
