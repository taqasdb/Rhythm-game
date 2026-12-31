# Nói Theo Nhịp

Mở `index.html` bằng Chrome, Edge hoặc Safari. Âm thanh chỉ phát sau khi bấm nút.

PAGE: https://taqasdb.github.io/Rhythm-game/

## Cấu trúc
- `index.html`, `css/style.css`
- `kho.html`: tra cứu và sửa kho từ khóa
- `js/`: `app.js` (trò chơi), `data.js` (đọc đề), `timing.js` (nhịp 6 level), `music.js` (phát nhạc), `themes.js` (chủ đề),
  `lesson.js` (Góc suy ngẫm), `host.js` (đối kháng), `editor.js`, `zip.js`, `ui.js`
- `js/music/`: mẫu âm và bản nhạc của `default`, `noel`, `tet`, `he`, `thu`
- `data/quizzes.js`, `data/quizN/level1.js … level6.js` (level6 là Extra)
- `data/keywords/keywords.js` và `data/keywords/img/`
- `img/carlo/` (linh vật), `img/theme/` (nền, trang trí)

## Thêm đề, thêm từ
1. Thêm từ mới: bỏ ảnh `.webp` vào `data/keywords/img/`, thêm một mục trong `keywords.js`
   (`word`, `image`, `type`: hanh-vi | danh-tu | khac, `lesson`: [hỏi, gợi ý, điều rút ra] nếu có). Mã không dấu, không trùng.
2. Chép một thư mục `data/quizN`, sửa `words` và `rounds` trong các file `level*.js` (mỗi round 8 ô).
3. Thêm một dòng vào `data/quizzes.js` (`folder`, `name`, `cover`, `theme`).

## Kho từ khóa (kho.html)
Mở `kho.html` (hoặc Quản lý đề → Kho từ khóa).
- Tìm có dấu hoặc không dấu; lọc theo loại từ, chủ đề, bộ đề, từ chưa dùng.
- Sửa chữ, loại, chủ đề, gợi ý, điều rút ra. Ô đã sửa có viền cam.
- Bấm **Tải keywords.js**, chép đè vào `data/keywords/keywords.js` rồi đăng lại. Trang không tự ghi vào dự án; đóng trang khi chưa tải sẽ mất bản sửa.
- Thêm từ mới hoặc đổi ảnh vẫn làm theo mục trên.

## Kiểm tra tự động
Chạy `node tools/check.js` để kiểm tra cú pháp và dữ liệu đề. GitHub Actions (`deploy.yml`) chạy bước này khi có pull request và trước mỗi lần đăng web.

## Đăng lên GitHub Pages
1. Một lần duy nhất: trên GitHub vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
2. Push lên nhánh `main`. Theo dõi ở tab **Actions**; khi xong, địa chỉ web hiện ở bước deploy (thường là `https://<tên-tài-khoản>.github.io/<tên-repo>/`).
3. Kiểm tra lỗi thì không đăng, bản web cũ được giữ nguyên.

Nếu nhánh chính không tên `main`, sửa hai chỗ `main` trong `.github/workflows/deploy.yml`.

## Cần kiểm tra
- iPhone và Android thật: nhạc, khớp nhịp ở các tốc độ, quay ngang.
- Chơi “Cả bài” đến hết; đối kháng chấm nhịp trên các nền.
- Tạo đề và Import/Export ZIP (chủ đề chưa đi theo ZIP).
- Giáo lý viên duyệt câu hỏi, gợi ý, phân loại từ.
- Quyền sử dụng ảnh nền, nhân vật trang trí và giọng đọc máy (piper: amy, lessac).

## Sẽ phát triển
- Thêm lớp nhạc cụ theo level.
- Thay ảnh emoji tạm.
- Chơi ngoại tuyến (cài như ứng dụng); đấu nhiều người có bảng xếp hạng; `/host` nhiều máy.

## Ghi chú cũ (đã thực hiện ở v4.0 – v4.2)
- v1.11: Nền trò chuyện chân thật hơn, làm mờ nền; Khi chơi cả đề bài thì không nên dừng lại tại mỗi level gây mất hứng.
- v1.12: Giao diện trò chuyện kiểu chọn lựa giống như các thẻ chân thật hơn, gộp các từ trùng của các levels.

## Lịch sử phiên bản
- v1.6: màn hình chính, thẻ bộ đề, thanh nút gọn khi chơi; chấm nhịp và bù trễ đúng theo tốc độ; thu nhỏ ảnh; bỏ file âm thanh thừa.
- v1.7: Góc suy ngẫm (bật/tắt), nội dung trong data/quiz4/lessons.js; ảnh chuyển sang WebP (vẫn đọc được PNG nếu chưa có WebP).
- v1.8: sửa nội dung suy ngẫm cho MÚT (mút kẹo), TÔI, BINH.
- v1.9: sửa lỗi chọn tốc độ x0.80, x0.90, x1.10, x1.20, x1.30 bị trống và trở về x1.
- v1.10: trò chuyện kiểu hội thoại: khung cảnh, chữ chạy, linh vật mấp máy, chớp mắt, đổi tư thế (img/carlo/).
- v4.0: Kho từ khóa chung ở data/keywords (ảnh + keywords.js); mỗi đề là data/quizN/level1.js … level6.js (level6 là Extra). Thêm từ mới: bỏ ảnh vào data/keywords/img, thêm một mục trong keywords.js (mã không dấu, không trùng). Trò chuyện chỉ hiện ở cuối, tối đa 3 hình.
- v4.1: ảnh của kho chuyển vào data/keywords/img/.
- v4.2: câu hỏi mở + Hint / Quay lại; chủ đề (js/themes.js) lọc bộ đề và đổi giao diện; thêm đề Giáng Sinh, Tết, Mùa Hè.
- v4.3: linh vật hoạt hình cắt từ video (img/carlo); theme Giáng Sinh, Tết dùng ảnh nền và vật trang trí đổi theo round (img/theme).
- v4.4: nền Tết và Trung Thu mới, đề Trung Thu; 2 nhân vật quay vào giữa, đổi theo level; tôn kính động; câu hỏi theo loại từ (type).
- v4.5: game tự xếp nhạc theo nhịp (Mặc định, Giáng Sinh, Tết), đổi tốc độ không méo; bỏ audio/background.mp3.
  Linh vật dùng 5 đoạn hoạt hình mới trong img/carlo/: idle, talk, thinking, correct, sad.
- v4.6: Hint cho mọi từ (cần giáo lý viên duyệt); nhạc riêng Mùa Hè, Trung Thu; vật trang trí có viền sticker.
- v4.7: sửa lỗi nhảy nền: thanh nút nằm trong dải cố định ở đáy (một hàng; đối kháng thêm hai hàng cho host); màn hình hẹp thì vuốt ngang thanh nút.
- v4.8: thêm `kho.html` để tra cứu, sửa kho từ khóa và xuất `keywords.js`.
- v4.9: góc suy ngẫm không còn nhảy: Carlo cố định bên trái, hình chọn bên phải (màn hình dọc: trên, giữa, dưới), ô chữ cao cố định; bỏ hoạt ảnh nhảy và nghiêng.
- v4.10: thay workflow Azure, Jekyll bằng kiểm tra dữ liệu; chỉ tải nhạc của chủ đề đang chọn, ảnh Carlo chỉ tải khi dùng góc suy ngẫm.
- v4.11: tự đăng lên GitHub Pages sau khi kiểm tra đạt.
- v4.12: góc suy ngẫm gom vào giữa màn hình, thẻ kiểu sticker lớn hơn trên nền mờ, nút Kết thúc ở góc trên phải, ô chữ thấp hơn, nhãn level chỉ hiện khi chơi cả bài.
- v4.13: Carlo cố định ở mé trái, chạm đáy màn hình; thẻ sticker nghiêng, viền kép, bóng đổ; ảnh đã tách nền ở data/keywords/sticker (tạo lại bằng python3 tools/sticker.py sau khi thêm hay đổi ảnh).
- v4.14: Góc suy ngẫm trên điện thoại: bố cục riêng cho dọc và ngang, Carlo đứng cố định sát hộp thoại hoặc đáy màn hình; nền mới cho chủ đề Mặc định (img/theme/mac-dinh-bg.webp), nền mờ và tối nhẹ.
- v4.15: nhãn tên nằm giữa hai chân Carlo (màn dọc); biểu tượng ❓⭐💡 có viền sticker, đặt cạnh đầu theo tỉ lệ người; nền Giáng Sinh, Tết, Trung Thu, Mùa Hè ở Góc suy ngẫm được ghép lớp riêng cho dọc và ngang.
- v4.16: nền Mùa Hè ở Góc suy ngẫm dùng bộ hình tách nền mới (cát, mặt trời, dừa, cua, xô, trái dừa, vỏ sò).
- v4.17: Tết và Trung Thu dùng bộ hình tách nền mới (tách từ nền xanh); cây dừa Mùa Hè mọc từ bãi cát.
- v4.18: rèm Tết trên màn dọc chỉ chiếm tổng khoảng 1/3 bề ngang.
- v4.19: chặn mã hình không hợp lệ khi nhập ZIP; tách CSS Góc suy ngẫm sang css/talk.css và bỏ khai báo thừa; bỏ tools/sticker.py (còn trong lịch sử git).
