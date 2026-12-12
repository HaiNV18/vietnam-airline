# 05 - Hướng dẫn triển khai với Antigravity & Checklist kiểm thử

## 1. Cách sử dụng các file `.md` này trong Antigravity
Khi đã mở thư mục `vietnam-airlines` trong Antigravity:
- File `GEMINI.md` ở thư mục gốc sẽ được Antigravity **tự động đọc làm quy tắc dự án**.
- Bạn có thể gửi prompt sau cho Antigravity để bắt đầu tạo toàn bộ website:

> **Prompt gợi ý để chạy trong Antigravity:**
> *"Hãy đọc kỹ `GEMINI.md` và toàn bộ các file đặc tả trong thư mục `docs/` (`01-PRD.md`, `02-DESIGN-SYSTEM.md`, `03-PAGES-SPEC.md`, `04-DATA-AND-STATE.md`). Dựa trên đó, hãy tạo đầy đủ website Vietnam Airlines bằng HTML, CSS, JavaScript thuần (không backend) với giao diện sáng, nền trắng, màu chủ đạo `#006494` và sử dụng đúng 3 file logo đang có trong thư mục gốc."*

> **Lưu ý nếu có ảnh mẫu phần chọn giá vé Phổ thông / Thương gia:**
> Khi chạy prompt tạo code, bạn có thể đính kèm trực tiếp ảnh mẫu vào khung chat Antigravity kèm câu *"Phần chọn Hạng Phổ Thông và Hạng Thương Gia ở `flight-detail.html` thiết kế bố cục giống hình đính kèm"*.

---

## 2. Thứ tự triển khai đề xuất (Implementation Plan)
1. **Bước 1 — Thiết lập CSS & Layout chung**: Tạo `css/style.css`, `css/pages.css` với biến màu `--primary: #006494`, nền trắng `#FFFFFF`, header/footer responsive, component card & button.
2. **Bước 2 — Dữ liệu & State**: Tạo `js/data.js` (3 hãng bay + 12–15 chuyến bay + 8–10 tour), `js/cart.js` (`localStorage`), `js/common.js` (render Header/Footer/Toast, format tiền `VND`).
3. **Bước 3 — Trang chủ (`index.html`, `js/home.js`)**: Form tìm kiếm (khứ hồi/một chiều, ngày đi/về, điểm đi/đến), 8 tour nổi bật (ảnh 600x400), logo các hãng hàng không.
4. **Bước 4 — Chuyến bay & Chi tiết chuyến bay (`flights.html`, `flight-detail.html`)**: Bộ lọc đa tiêu chí cột trái, danh sách cột phải, thẻ chọn giá vé Phổ Thông vs Thương Gia và lưu vào Giỏ Hàng.
5. **Bước 5 — Tour & Chi tiết Tour (`tours.html`, `tour-detail.html`)**: Bộ lọc giá/hãng bay/giờ cất cánh, danh sách tour, trang chi tiết kèm lịch trình từng ngày và lưu vào Giỏ Hàng.
6. **Bước 6 — Giỏ hàng (`cart.html`)**: Quản lý vé & tour đã chọn, tính tổng tiền, đặt chỗ giả lập.

---

## 3. Checklist kiểm thử trước khi bàn giao (Verification Checklist)
- [ ] **Giao diện & Màu sắc**: Nền trắng sáng, màu chủ đạo `#006494` đồng bộ trên tất cả 6 trang.
- [ ] **Trang chủ (`index.html`)**:
  - [ ] Chuyển qua lại `Vé khứ hồi` / `Vé một chiều` hoạt động đúng (ẩn/khóa `Ngày về` khi chọn 1 chiều).
  - [ ] Bấm `Tìm Kiếm` chuyển sang `flights.html` kèm bộ lọc đúng tuyến bay đã chọn.
  - [ ] Hiển thị đủ **8 tour du lịch nổi bật**, thumbnail đúng tỷ lệ **600x400**, có hãng du lịch, số ngày/đêm, giá tour; click dẫn đến `tours.html`.
  - [ ] Hiển thị đúng logo `Vietnam Airlines`, `VietJet Air`, `Singapore Airlines` từ file có sẵn; click vào logo dẫn đến `flights.html` đã lọc sẵn hãng đó.
- [ ] **Chuyến bay (`flights.html`)**:
  - [ ] Cột trái lọc được: giá tăng/giảm dần, khứ hồi/một chiều, bay thẳng/nhiều thành phố, hãng hàng không, giờ cất cánh, hạng dịch vụ (Phổ thông/Thương gia).
  - [ ] Cột phải hiện đúng ngày cất cánh, thời gian bay, giá tiền, dịch vụ; click vào chuyến bay mở `flight-detail.html`.
- [ ] **Chi tiết chuyến bay (`flight-detail.html`)**:
  - [ ] Hiện điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay (Boeing/Airbus).
  - [ ] Chọn được giữa **Hạng Phổ Thông** và **Hạng Thương Gia**; bấm chọn lưu thành công vào Giỏ hàng (`localStorage`).
- [ ] **Tour & Chi tiết Tour (`tours.html`, `tour-detail.html`)**:
  - [ ] Cột trái lọc được: giá tăng/giảm dần, hãng hàng không, giờ cất cánh.
  - [ ] Trang chi tiết tour có đầy đủ điểm đi/đến, thời gian bay, hãng bay, loại máy bay, **lịch trình chuyến đi** theo từng ngày; chọn tour lưu thành công vào Giỏ hàng.
- [ ] **Giỏ hàng (`cart.html`)**:
  - [ ] Badge trên Header cập nhật đúng tổng số lượng ngay khi thêm vé hoặc tour.
  - [ ] Tăng/giảm/xóa mục hoạt động chính xác và giữ nguyên sau khi tải lại trang (`F5`).
