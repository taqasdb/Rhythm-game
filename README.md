# Nói Theo Nhịp

Mở `index.html` bằng Chrome, Edge hoặc Safari (giải nén cả thư mục trước).

## Cấu trúc
- `index.html`, `css/style.css`
- `js/app.js` (trò chơi), `js/data.js` (đọc đề), `js/timing.js` (mốc nhạc)
- `audio/background.mp3`
- `data/quizzes.js` (danh sách đề), `data/quiz1..3/level1..6` (level6 là Extra)
- `data/level_template/level1..3` (mẫu tạo đề)

## Tự thêm đề
1. Chép thư mục `data/quiz1` thành `data/quiz4`.
2. Trong mỗi `levelN`, thay ảnh, giữ đúng tên: số level + chữ cái (`1a.png`, `1b.png`, `2a.png`...). Ảnh PNG, nên vuông.
3. Muốn đổi chữ dưới ảnh hoặc thứ tự ô, sửa `level.js`. Mỗi round 8 chữ cái; dấu `|` chia hàng trên và hàng dưới.
4. Thêm `{folder:'quiz4',name:'Bộ đề 4'}` vào `data/quizzes.js`.

`level_template` là bản mẫu cho level 1-3. Level 4, 5, 6 (Extra) đang dùng tạm thứ tự của Level 3.
Đổi nhạc thì phải sửa mốc trong `js/timing.js`.

- v1.6: màn hình chính, thẻ bộ đề, thanh nút gọn khi chơi; chấm nhịp và bù trễ đúng theo tốc độ; thu nhỏ ảnh; bỏ file âm thanh thừa.
- v1.7: Góc suy ngẫm (bật/tắt), nội dung trong data/quiz4/lessons.js; ảnh chuyển sang WebP (vẫn đọc được PNG nếu chưa có WebP).
- v1.8: sửa nội dung suy ngẫm cho MÚT (mút kẹo), TÔI, BINH.
- v1.9: sửa lỗi chọn tốc độ x0.80, x0.90, x1.10, x1.20, x1.30 bị trống và trở về x1.
- v1.10: trò chuyện kiểu hội thoại: khung cảnh, chữ chạy, linh vật mấp máy, chớp mắt, đổi tư thế (img/carlo/).

### Định hướng phát triển
- v1.11: Nền trò chuyện chân thật hơn, làm mờ nền; Khi chơi cả đề bài thì không nên dừng lại tại mỗi level gây mất hứng.
- v1.12: Giao diện trò chuyện kiểu chọn lựa giống như các thẻ chân thật hơn, gộp các từ trùng của các levels.

## v4.0
Kho từ khóa chung ở data/keywords (ảnh + keywords.js); mỗi đề là data/quizN/level1.js … level6.js (level6 là Extra). Thêm từ mới: bỏ ảnh vào data/keywords/img, thêm một mục trong keywords.js (mã không dấu, không trùng). Trò chuyện chỉ hiện ở cuối, tối đa 3 hình.
- v4.1: ảnh của kho chuyển vào data/keywords/img/.
- v4.2: câu hỏi mở + Hint / Quay lại; chủ đề (js/themes.js) lọc bộ đề và đổi giao diện; thêm đề Giáng Sinh, Tết, Mùa Hè.
- v4.3: linh vật hoạt hình cắt từ video (img/carlo); theme Giáng Sinh, Tết dùng ảnh nền và vật trang trí đổi theo round (img/theme).
- v4.4: nền Tết và Trung Thu mới, đề Trung Thu; 2 nhân vật quay vào giữa, đổi theo level; tôn kính động; câu hỏi theo loại từ (type).
