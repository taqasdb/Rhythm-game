// v1.6: màn hình chính, thẻ bộ đề, thanh điều khiển gọn. Chỉ sắp xếp lại các nút sẵn có.
const el=(tag,id,html='')=>{const e=document.createElement(tag);e.id=id;e.innerHTML=html;return e};
const home=el('div','home',`<div class="box"><h1><span>TRÒ CHƠI</span>NÓI THEO NHỊP</h1>
<h2>Chọn bộ đề</h2><div id="cards"></div>
<div class="row"><button id="solo" class="big">▶ Chơi đơn</button><button id="duel" class="big">🎮 Đối kháng</button></div>
<details><summary>🗂 Quản lý đề</summary><div id="manage" class="row"></div><p><a href="kho.html">📚 Kho từ khóa</a></p></details></div>`);
document.body.append(home);
const settings=el('div','settings');settings.hidden=true;
settings.append($('speed').parentElement,$('off').parentElement);
$('bar').append(settings);
for(let n=$('editor-open');n;){const next=n.nextElementSibling;if(n.tagName==='BUTTON')$('manage').append(n);n=next}
const homeBtn=el('button','home-btn','🏠'),gear=el('button','gear','⚙️');
homeBtn.title='Màn hình chính';gear.title='Tốc độ và bù trễ';
$('bar').insertBefore(homeBtn,$('quiz'));$('full').after(gear);
['quiz','sec','go','home-btn','gear'].forEach(i=>$(i).classList.add('idle'));
$('mode').hidden=true;
gear.onclick=()=>settings.hidden=!settings.hidden;
function cards(){
 const box=$('cards'),sel=$('quiz');box.textContent='';
 for(const o of sel.options){
  const b=document.createElement('button');b.className='card'+(o.value===sel.value?' on':'');
  if(o.dataset.custom)b.append('✎');else{const im=new Image(),c=QUIZZES.find(q=>q.folder===o.value)?.cover;if(KEYWORDS[c])im.src='data/keywords/img/'+KEYWORDS[c].image;im.alt='';b.append(im)}
  const s=document.createElement('span');s.textContent=o.text.replace('✎ ','');b.append(s);
  b.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event('change'));cards()};box.append(b);
 }
}
function enter(duel){if(hostOn!==duel)$('mode').click();home.hidden=true;$('bar').classList.remove('hide')}
$('solo').onclick=()=>enter(false);$('duel').onclick=()=>enter(true);
homeBtn.onclick=()=>{stop();settings.hidden=true;home.hidden=false;cards()};
new MutationObserver(cards).observe($('quiz'),{childList:true});cards();
setInterval(()=>{document.body.classList.toggle('playing',playing);if(playing)settings.hidden=true},150);
