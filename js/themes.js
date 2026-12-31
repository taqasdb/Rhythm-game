// Mỗi chủ đề một mục: màu nền, 4 sticker góc, màu trời và đất sau lưng Carlo.
const THEMES={
 '':{name:'Mặc định',talk:'mac-dinh-bg'}, // talk: nền riêng cho Góc suy ngẫm
 'giang-sinh':{name:'🎄 Giáng Sinh',music:'noel',bg:'#dbe8f7',photo:'noel-bg',dark:false,place:'bottom',pairs:[['noel4','noel3'],['noel2','noel5'],['noel1','noel3']],icons:['⭐','🔔','🎁','🎄'],sky:'#1f3a68',hill:'#eef4fb'},
 'tet':{name:'🧧 Tết',music:'tet',bg:'#fdeccd',photo:'tet-bg',dark:true,place:'bottom',pairs:[['tet-lan','tet-gai'],['tet-banh','tet-gai'],['tet-lan','tet-banh']],icons:['🌼','🌸','🧧','🏮'],sky:'#ffd9a0',hill:'#d9534f'},
 'trung-thu':{name:'🏮 Trung Thu',music:'thu',bg:'#3a2150',photo:'thu-bg',dark:true,place:'mid',pairs:[['tho','lan-thu'],['hang','tien'],['lan-thu','hang']],icons:['🌕','🏮','🥮','🐇'],sky:'#3a2150',hill:'#c0453c'},
 'he':{name:'🌞 Mùa Hè',music:'he',bg:'#d9f2fb',icons:['🌞','🍦','🪁','🌊'],sky:'#8fd8ff',hill:'#f4d58d'}
};
const art={};
function pic(n){if(!art[n]){art[n]=new Image();art[n].onload=()=>resize();art[n].src=`img/theme/${n}.webp`}return art[n]}
// vật trang trí chỉ đổi khi qua level. face: hướng nhìn gốc của hình, để lật cho quay vào giữa
const zoom={'tet-lan':1.35}; // phóng để cậu bé cầm lân cao bằng hai bạn kia
const face={'tet-lan':'L','noel3':'L','tet-gai':'L','tet-banh':'L',tho:'R',hang:'R','lan-thu':'R',tien:'R'};
function decoStep(){
 const n=playing?LEVELS.findIndex(x=>au.currentTime<x.z):0;return Math.max(0,n)>>1;
}
let theme=THEMES[''],filter='all',plainLook=false;
try{plainLook=localStorage.getItem('plain')==='1'}catch(e){}
function applyTheme(){
 const q=$('quiz'),t=q.selectedOptions[0]?.dataset.theme??QUIZZES.find(x=>x.folder===q.value)?.theme??'';
 theme=plainLook?THEMES['']:THEMES[t]||THEMES[''];
 home.style.background=theme.photo?`url(img/theme/${theme.photo}.webp) center/cover`:theme.bg||'';
 home.classList.toggle('themed',!!theme.bg);
 (theme.pairs||[]).flat().forEach(pic);if(theme.photo)pic(theme.photo);
 const lop=Object.keys(THEMES).find(k=>k&&THEMES[k]===theme); // chủ đề mùa: nền ghép lớp trong CSS
 talk.classList.remove('nen-lop',...Object.keys(THEMES).filter(Boolean).map(k=>'nen-'+k));
 if(lop)talk.classList.add(...(lop==='giang-sinh'?['nen-lop']:[]),'nen-'+lop);
 const back=lop?'':theme.photo||theme.talk;
 talk.style.background=back?`url(img/theme/${back}.webp) ${theme.photo?'center':'center bottom'}/cover`:'';
 talk.classList.toggle('nen-mac-dinh',back===THEMES[''].talk);
 const sc=talk.querySelector('.scene');sc.style.display=back||lop?'none':'';
 sc.querySelector('rect').setAttribute('fill',theme.sky||'#aee0ff');
 sc.querySelectorAll('path')[0].setAttribute('fill',theme.hill||'#9bd67a');
 sc.querySelectorAll('path')[4].setAttribute('fill',theme.hill||'#7cc463');
 au.preload();resize();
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
