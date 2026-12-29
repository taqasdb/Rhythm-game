// Đọc data/<quiz>/level<N>.js; chữ và ảnh lấy từ kho data/keywords. Dùng thẻ script nên mở trực tiếp vẫn chạy.
let pending=null;
window.LEVEL=d=>pending=d;
function loadLevel(quiz,n){
 const path=`data/${quiz}/level${n}.js`;
 return new Promise((ok,fail)=>{
  const s=document.createElement('script');pending=null;s.src=path;
  s.onerror=()=>fail(new Error('Thiếu file '+path));
  s.onload=()=>{
   s.remove();const d=pending;
   if(!d||!d.rounds||d.rounds.length!==5)return fail(new Error(path+' cần có đúng 5 rounds'));
   const rounds=d.rounds.map(r=>r.replace(/[^a-z]/g,'').split(''));
   if(rounds.some(r=>r.length!==8))return fail(new Error(path+': mỗi round cần đúng 8 chữ cái'));
   const items={};
   for(const k of new Set(rounds.flat())){const id=(d.words||{})[k],w=KEYWORDS[id];
    if(!w)return fail(new Error(`${path}: ô "${k}" gọi từ "${id}" chưa có trong kho`));
    const img=new Image();img.src='data/keywords/img/'+w.image;items[k]={label:w.word,img,lesson:w.lesson,id,type:w.type,status:w.status}}
   ok({items,rounds});
  };
  document.head.append(s);
 });
}
async function loadQuiz(quiz){
 if(quiz.startsWith('custom-')){const q=(await QuizStore.all()).find(x=>x.id===quiz);if(!q)throw Error('Không tìm thấy bộ đề cá nhân.');return q.levels.map(l=>{const items={};for(const [k,v] of Object.entries(l.items)){const img=new Image();img.src=v.image||'';items[k]={label:v.label||'',img,id:v.id,type:v.type,lesson:v.lesson,status:v.status}}return{items,rounds:l.rounds.map(r=>String(r).replace(/[^a-z]/gi,'').toLowerCase().split(''))}})}
 const out=[];for(let i=1;i<=LEVELS.length;i++)out.push(await loadLevel(quiz,i));return out
}
