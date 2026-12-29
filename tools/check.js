// Kiểm tra cú pháp và dữ liệu đề. Chạy: node tools/check.js
const fs=require('fs'),vm=require('vm');
const read=p=>fs.readFileSync(p,'utf8');
let errors=0;const bad=m=>{console.error(m);errors++};
for(const f of fs.readdirSync('js',{recursive:true}).filter(f=>f.endsWith('.js'))){
 try{new vm.Script(read('js/'+f))}catch(e){bad(`js/${f}: ${e.message}`)}
}
let level;const box={LEVEL:d=>level=d};box.window=box;vm.createContext(box);
vm.runInContext(read('data/keywords/keywords.js')+read('data/quizzes.js')+';this.Q=QUIZZES',box);
for(const [id,w] of Object.entries(box.KEYWORDS))
 if(!fs.existsSync('data/keywords/img/'+w.image))bad(`Từ ${id}: thiếu ảnh ${w.image}`);
for(const q of box.Q)for(let i=1;i<=6;i++){
 const p=`data/${q.folder}/level${i}.js`;
 try{
  level=null;vm.runInContext(read(p),box);
  const rounds=level.rounds.map(r=>r.replace(/[^a-z]/g,''));
  if(rounds.length!==5||rounds.some(r=>r.length!==8))bad(p+': cần 5 round, mỗi round 8 ô');
  for(const k of new Set(rounds.join('')))if(!box.KEYWORDS[level.words[k]])bad(`${p}: ô ${k} không có từ trong kho`);
 }catch(e){bad(`${p}: ${e.message}`)}
}
console.log(errors?`${errors} lỗi`:'Đạt');process.exit(errors?1:0);
