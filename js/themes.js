// Mỗi chủ đề một mục: màu nền, 4 sticker góc, màu trời và đất sau lưng Carlo.
const THEMES={
 '':{name:'Mặc định'},
 'giang-sinh':{name:'🎄 Giáng Sinh',bg:'#dbe8f7',icons:['⭐','🔔','🎁','🎄'],sky:'#1f3a68',hill:'#eef4fb'},
 'tet':{name:'🧧 Tết',bg:'#fdeccd',icons:['🌼','🌸','🧧','🏮'],sky:'#ffd9a0',hill:'#d9534f'},
 'he':{name:'🌞 Mùa Hè',bg:'#d9f2fb',icons:['🌞','🍦','🪁','🌊'],sky:'#8fd8ff',hill:'#f4d58d'}
};
let theme=THEMES[''],filter='all',plainLook=false;
try{plainLook=localStorage.getItem('plain')==='1'}catch(e){}
function applyTheme(){
 const q=$('quiz'),t=q.selectedOptions[0]?.dataset.theme??QUIZZES.find(x=>x.folder===q.value)?.theme??'';
 theme=plainLook?THEMES['']:THEMES[t]||THEMES[''];
 home.style.background=theme.bg||'';
 const sc=talk.querySelector('.scene');
 sc.querySelector('rect').setAttribute('fill',theme.sky||'#aee0ff');
 sc.querySelectorAll('path')[0].setAttribute('fill',theme.hill||'#9bd67a');
 sc.querySelectorAll('path')[4].setAttribute('fill',theme.hill||'#7cc463');
 resize();
}
const chips=document.createElement('div');chips.id='chips';chips.className='row';
$('cards').before(chips);
const look=document.createElement('label');look.innerHTML='<input type="checkbox"> Giữ giao diện mặc định';
$('manage').parentElement.before(look);
look.firstChild.checked=plainLook;
look.firstChild.onchange=()=>{plainLook=look.firstChild.checked;try{localStorage.setItem('plain',plainLook?'1':'0')}catch(e){}applyTheme()};
const themeOf=v=>[...$('quiz').options].find(o=>o.value===v)?.dataset.theme??QUIZZES.find(x=>x.folder===v)?.theme??'';
function drawChips(){
 const used=new Set([...$('quiz').options].map(o=>themeOf(o.value)));
 chips.replaceChildren(...[['all','Tất cả'],...Object.entries(THEMES).filter(([k])=>used.has(k)).map(([k,v])=>[k,v.name])].map(([k,n])=>{
  const b=document.createElement('button');b.textContent=n;if(k===filter)b.className='on';
  b.onclick=()=>{filter=k;const s=$('quiz');if(k!=='all'&&themeOf(s.value)!==k){s.value=[...s.options].find(o=>themeOf(o.value)===k).value;s.dispatchEvent(new Event('change'))}drawChips();cards()};return b}));
 [...$('cards').children].forEach((c,i)=>c.hidden=filter!=='all'&&themeOf($('quiz').options[i].value)!==filter);
}
new MutationObserver(drawChips).observe($('cards'),{childList:true});
$('quiz').addEventListener('change',applyTheme);
drawChips();applyTheme();
