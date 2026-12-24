// Mốc thời gian khớp với audio/background.mp3 (giây). Đổi nhạc thì phải sửa file này.
// lead: lượt 1 bắt đầu lật ô trước khi chạy bao nhiêu nhịp (mặc định 8)
// a: bắt đầu level, z: hết level, run: lúc ô 1 của lượt đầu sáng, b: số giây mỗi ô
const F=60/184, M=60/142.8;
const LEVELS=[
 {n:'Level 1',a:0,    z:33.2, run:9.74,  b:F, lead:13},
 {n:'Level 2',a:33.2, z:74.2, run:43.9,  b:M},
 {n:'Level 3',a:74.2, z:108,  run:84.28, b:F},
 {n:'Level 4',a:108,  z:141.3,run:117.86,b:F},
 {n:'Level 5',a:141.3,z:182.4,run:152.12,b:M},
 {n:'Extra',  a:182.4,z:222.4,run:192.46,b:F}
];
