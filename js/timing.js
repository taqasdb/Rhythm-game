// Mốc thời gian tự tính từ tốc độ nhịp (giây, ở tốc độ x1).
// a: bắt đầu level, z: hết level, run: lúc ô 1 của lượt đầu sáng, b: số giây mỗi ô
const LEAD=22; // số nhịp dẫn nhập trước khi lật ô của lượt đầu
const LEVELS=(()=>{let a=0;return [184,142.8,184,184,142.8,184].map((bpm,i)=>{
 const b=60/bpm,L={n:i<5?`Level ${i+1}`:'Extra',a,z:a+(LEAD+84)*b,run:a+(LEAD+8)*b,b};a=L.z;return L})})();
