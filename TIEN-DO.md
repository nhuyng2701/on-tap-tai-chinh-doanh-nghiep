# Tiến độ xây dựng app "Ôn tập Tài chính doanh nghiệp"

Ghi lại để tiếp tục nếu phiên làm việc bị gián đoạn (hết lượt dùng).

## Quyết định đã chốt
- Thư mục dự án: `TaiChinhDoanhNghiep/` (cạnh app Kế toán tài chính cũ), repo GitHub mới `nhuyng2701/on-tap-tai-chinh-doanh-nghiep`.
- Kiến trúc: HTML/CSS/JS thuần trong `app/` (PWA, GitHub Pages nhánh gh-pages) + `src/Launcher.cs` (máy chủ localhost cổng 47321 + mở Edge/Chrome chế độ app) + `src/Setup.cs` (bộ cài, shortcut Desktop, dữ liệu ở Documents\On tap TCDN).
- Chỉ trắc nghiệm. Bài tập tự luận trong "Cau hoi TCDN.txt" chuyển thành nhóm câu trắc nghiệm có bảng số liệu (case).
- AI: Claude, OpenAI, Gemini, Groq, Grok; trả lời dạng luồng; tự thử lại + đổi mô hình khi 429/5xx.
- Slide PDF (9 file, đã đổi tên) nằm trong `app/docs/`, đăng kèm repo (người dùng đã xin phép).
- Phụ lục môn KT162 trong file quiz: KHÔNG đưa vào.

## Các bước
- [x] Chép PDF vào app/docs, tính đáp án các câu quiz & bài tập
- [x] Viết data/ch01..ch28.js (10 chương: 1,2,3,4,5,15,16,19,26,28)
- [x] app.js, index.html, sw.js, manifest
- [x] Launcher.cs, Setup.cs, build.bat (distOnTapTCDN-Setup.exe)
- [x] Thử trên trình duyệt (desktop, iPhone, tối, PDF, upload, AI retry giả lập)
- [x] GitHub repo, Pages (gh-pages), Release v1.0.0 (OnTapTCDN-Setup.exe)

## Cập nhật sau này
- Sửa nội dung trong app/ → tăng VERSION trong app/sw.js → commit, push → chạy srcpublish-web.bat.
- Bản Windows: srcbuild.bat → `gh release create vX.Y.Z distOnTapTCDN-Setup.exe`.
- [x] v1.1.5: Ch.5 thêm mục "Dự án loại trừ lẫn nhau" (NPV/IRR/PI/PP, IRR tăng thêm, crossover, vì sao chọn khác nhau) + 9 câu; thêm Ch.13 Đòn bẩy (DOL, DFL, DTL, hòa vốn) + 15 câu (455 câu). Xóa các release cũ, chỉ giữ v1.1.5.
- [x] v1.1.6: Ch.19 sửa mốc ngày (GDKHQ → ngày chốt = +2 ngày làm việc, 3 ngày tính cả hai đầu; vd 28/01 → 30/01), thêm công thức cổ tức mục tiêu = tỷ lệ mục tiêu × EPS1 và tỷ suất cổ tức; sửa 3 câu ngày, thêm 4 câu (459 câu).
- [x] v1.1.7: Ch.19 thêm giá ngày GDKHQ, cổ tức tự tạo (tiền mặt vs mua lại), bảng cổ tức cổ phiếu/chia nhỏ/gộp + công thức CTCT; Ch.16 viết rõ định đề I/II không thuế – có thuế (R0 = WACC, tác động đến RS và WACC) + bảng so sánh; thêm 10 câu (469 câu).
- [x] v1.1.8: Ch.1 bảng khoản mục → quyết định; Ch.2 sắp xếp BCĐKT, EBIT/EBT/EAT/EBITDA/DIV/EPS, NCS → Capex, CF(B) chi tiết; Ch.3 diễn giải TSNH lớn, đổi tên khả năng thanh toán lãi vay/đảm bảo tiền mặt (EBITDA)/bội số vốn cổ phần, thêm khả năng trả nợ dài hạn, thâm dụng vốn, biên EBITDA, GTVHTT, EV, bội số GTDN; Ch.5 dòng tiền bất thường; Ch.26 tỷ số chính sách TSLĐ, CF thuần, KPThu cuối kỳ; +19 câu (488 câu).
- [x] v1.1.9: Ch.3 đổi tên mục 2 thành "Tỷ số khả năng thanh toán ngắn hạn (thanh khoản)", viết lại công thức EFN theo cách của lớp + ví dụ.
- [x] v1.1 (bản mới nhất, thay cho v1.1.9): Ch.15 công thức bầu HĐQT theo ký hiệu lớp (S, N, M): S × N/(M + 1) + 1, %X = 50% × S + 1, %X = N/(M + 1); +3 câu (491 câu). Chỉ giữ release v1.1.
- [x] Sửa bộ cài v1.1: lỗi "Exception has been thrown by the target of an invocation" do WScript.Shell không lưu được lối tắt có chữ tiếng Việt (ậ, ệ → ?). Chuyển sang IShellLinkW (Unicode); lỗi lối tắt chỉ cảnh báo; thêm cài im lặng /s [/dir=] [/data=]. Đã thử cài/gỡ trên máy.
- [x] v1.1 (cập nhật): AI giải thích – khối ``` được hiển thị thành hộp công thức (khối chứa văn bản thường thì chỉ bỏ dấu ```), x^t, (1 + r)^(−t), CF_t thành chỉ số trên/dưới; nhắc AI không dùng khối mã. Bộ đệm PWA tcdn-v1.1-r2.
