# Ôn tập Tài chính doanh nghiệp – Corporate Finance Hub

Ứng dụng ôn tập môn **Tài chính doanh nghiệp** (giáo trình *Corporate Finance* – Ross, Westerfield, Jaffe) theo slide bài giảng của lớp. Thực hiện bởi [@nhuyng2701](https://github.com/nhuyng2701).

- 🌐 **Bản web (iPhone / iPad / máy tính):** https://nhuyng2701.github.io/on-tap-tai-chinh-doanh-nghiep/
- 💻 **Bản Windows:** tải `OnTapTCDN-Setup.exe` ở mục [Releases](https://github.com/nhuyng2701/on-tap-tai-chinh-doanh-nghiep/releases/latest)

## Tính năng
- **11 chương** (1, 2, 3, 4, 5, 13, 15, 16, 19, 26, 28): lý thuyết tóm tắt có công thức, bảng và mẹo thi.
- **491 câu trắc nghiệm** chấm điểm ngay, có đáp án và lời giải từng bước:
  - câu hỏi Quiz 1–7 trên lớp (đã loại câu trùng, xếp đúng chương);
  - bài tập cuối chương chuyển thành trắc nghiệm, **giữ nguyên bảng số liệu như đề gốc**;
  - câu tự luyện cùng dạng.
- **Luyện đề tổng hợp** có đồng hồ đếm ngược, lưu lịch sử điểm theo chương.
- **AI giải thích** từng câu và phân tích cả bài làm, câu trả lời hiện dần (streaming). Hỗ trợ API key **Gemini (Google AI Studio), OpenAI, Claude, Groq, Grok**; tự thử lại khi máy chủ quá tải (503/529), tự chuyển mô hình dự phòng khi hết hạn mức (429 `limit: 0`); kiểm tra key nhanh (tối đa 8 giây).
- **Slide bài giảng PDF** đọc ngay trong ứng dụng (pdf.js trên iPhone/iPad), lưu để đọc khi không có mạng.
- **Tài liệu của tôi:** tải lên PDF/ảnh (bài giải viết tay, ghi chép) cho từng chương.
- Giao diện sáng/tối, cài được như ứng dụng (PWA).

## Bản Windows
Bộ cài không cần quyền quản trị:
- cài chương trình vào `%LOCALAPPDATA%\Programs\OnTapTCDN`;
- tạo thư mục dữ liệu `Documents\On tap TCDN` (tài liệu tải lên trong `Tai lieu cua toi\<chương>`, kết quả học tập trong `du-lieu.json`);
- tạo lối tắt trên Desktop và Start Menu; gỡ cài đặt trong *Settings › Apps* (dữ liệu trong Documents được giữ lại).

Ứng dụng chạy một máy chủ nhỏ tại `http://localhost:47321` và mở cửa sổ Microsoft Edge (hoặc Chrome) ở chế độ ứng dụng.

## Dùng trên iPhone / iPad
Mở link bản web bằng Safari → nút **Chia sẻ** → **Thêm vào Màn hình chính**. Vào **Tài liệu** → “Lưu tất cả slide để đọc ngoại tuyến”.

## Cấu trúc mã nguồn
| Đường dẫn | Nội dung |
|---|---|
| `app/` | Ứng dụng web (HTML/CSS/JS thuần, không cần build) – cũng là nội dung GitHub Pages |
| `app/data/chXX.js` | Lý thuyết + câu hỏi từng chương (`Q(câu hỏi, lựa chọn, đáp án, giải thích, {src, cs})`) |
| `app/docs/` | Slide bài giảng PDF |
| `app/vendor/` | pdf.js 4.10 (Apache-2.0) |
| `src/Launcher.cs` | Trình khởi chạy Windows (máy chủ localhost + cửa sổ ứng dụng) |
| `src/Setup.cs` | Bộ cài đặt |
| `src/build.bat` | Biên dịch `dist\OnTapTCDN-Setup.exe` bằng .NET Framework có sẵn trên Windows |
| `src/publish-web.bat` | Đăng thư mục `app/` lên nhánh `gh-pages` |

Chạy thử bản web trên máy: `OnTapTCDN.exe --server` rồi mở http://localhost:47321/.

## Ghi chú
- Phần lý thuyết là bản tóm tắt theo khung giáo trình RWJ; hãy đối chiếu slide khi ôn thi.
- API key chỉ lưu trên thiết bị của bạn và chỉ gửi tới máy chủ của nhà cung cấp tương ứng.
- Mã nguồn theo giấy phép MIT. Slide bài giảng thuộc quyền của giảng viên, được đăng kèm với sự cho phép.
