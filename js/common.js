// Dùng chung cho trò chơi, trình tạo đề và kho.html
const VERSION='v4.18';
const STATUS={chua:'Chưa duyệt',sua:'Cần sửa',duyet:'Đã duyệt'};
const autoQuestion=(word,type)=>{const x=word.toLowerCase();return type==='hanh-vi'?`Hành vi “${x}” có xứng đáng với nhân phẩm mà Chúa ban cho bạn không?`:type==='khac'?`“${x}” gợi cho bạn điều gì về Chúa?`:`Theo bạn, “${x}” có thể làm gì để vinh danh Chúa?`};
function findKw(it){const word=it.label||'',w=KEYWORDS[it.id];if(w&&w.word===word)return[it.id,w];return Object.entries(KEYWORDS).find(([,v])=>v.word===word)||[]}
// Thông tin đầy đủ của một thẻ: ưu tiên bộ đề, thiếu thì lấy từ kho
function cardOf(it){const[id,w]=findKw(it),own=it.type||(it.lesson||[]).some(Boolean);
 return{id:id||it.id||'',type:it.type||w?.type||'khac',lesson:[0,1,2].map(i=>it.lesson?.[i]||w?.lesson?.[i]||''),status:(own?it.status:w?.status)||'chua',tags:w?.tags||it.tags||[]}}
