// Đọc data/<quiz>/level<N>/level.js. Dùng thẻ script nên mở trực tiếp index.html vẫn chạy.
let pending=null;
window.LEVEL=d=>pending=d;
function loadLevel(quiz,n){
 const dir=`data/${quiz}/level${n}/`;
 return new Promise((ok,fail)=>{
  const s=document.createElement('script');pending=null;
  s.src=dir+'level.js';
  s.onerror=()=>fail(new Error('Thiếu file '+s.src));
  s.onload=()=>{
   s.remove();const d=pending;
   if(!d||!d.rounds||d.rounds.length!==5)return fail(new Error(dir+'level.js cần có đúng 5 rounds'));
   const rounds=d.rounds.map(r=>r.replace(/[^a-z]/g,'').split(''));
   if(rounds.some(r=>r.length!==8))return fail(new Error(dir+'level.js: mỗi round cần đúng 8 chữ cái'));
   const items={};
   for(const k of new Set(rounds.flat())){const img=new Image();img.onerror=()=>{img.onerror=null;img.src=dir+n+k+'.png'};img.src=dir+n+k+'.webp';items[k]={label:(d.words||{})[k]||'',img}}
   ok({items,rounds});
  };
  document.head.append(s);
 });
}
async function loadQuiz(quiz){
 if(quiz.startsWith('custom-')){const q=(await QuizStore.all()).find(x=>x.id===quiz);if(!q)throw Error('Không tìm thấy bộ đề cá nhân.');return q.levels.map(l=>{const items={};for(const [k,v] of Object.entries(l.items)){const img=new Image();img.src=v.image||'';items[k]={label:v.label||'',img}}return{items,rounds:l.rounds.map(r=>String(r).replace(/[^a-z]/gi,'').toLowerCase().split(''))}})}
 const out=[];for(let i=1;i<=LEVELS.length;i++)out.push(await loadLevel(quiz,i));return out
}
