# Project Rules: Vietnam Airlines Travel Website

## 1. Tổng quan dự án
- **Tên website**: Vietnam Airlines
- **Lĩnh vực**: Đặt vé máy bay & Tour du lịch (Frontend thuần, không backend)
- **Ngôn ngữ lập trình**: HTML5, CSS3, JavaScript thuần (Vanilla JS ES6+, không dùng React/Vue/Angular/Tailwind/Bootstrap hay backend API).
- **Ngôn ngữ hiển thị UI**: Tiếng Việt (có thể kèm mã sân bay/thuật ngữ hàng không chuẩn như `HAN`, `SGN`, `DAD`, `Boeing 787`, `Airbus A350`).

## 2. Quy tắc thiết kế & Giao diện
- **Tông màu**: Sáng, nền trắng chủ đạo (`#FFFFFF` và `#F8FAFC`).
- **Màu chủ đạo (Primary)**: `#006494`
  - Hover / đậm hơn: `#004D73`
  - Nhạt / nền nhấn (Tint): `#E6F2F8`
- **Font chữ**: Google Fonts (`Inter` hoặc `Plus Jakarta Sans` / `Be Vietnam Pro` hỗ trợ tiếng Việt tốt).
- **Responsive**: Tương thích Desktop (1200px+), Tablet, Mobile.

## 3. Tài nguyên hình ảnh có sẵn trong workspace
Sử dụng đúng đường dẫn tương đối tới các file logo đang có sẵn ở thư mục gốc (hoặc di chuyển vào `assets/images/` và cập nhật đường dẫn nhất quán):
- `images/vietnam-airline-logo.webp` — Vietnam Airlines
- `images/logo-vietjet-air-vector.png` — VietJet Air
- `images/singapore-airline-logo.png` — Singapore Airlines

> Với hình thumbnail tour du lịch kích thước **600x400** (tỷ lệ 3:2) và ảnh điểm đến, sử dụng ảnh hợp lệ (local SVG/canvas placeholder hoặc ảnh Unsplash có `width=600&height=400` + `object-fit: cover` kèm fallback không lỗi broken image).

## 4. Cấu trúc thư mục mục tiêu khi build website
```text
vietnam-airlines/
├── GEMINI.md
├── docs/
│   ├── 01-PRD.md
│   ├── 02-DESIGN-SYSTEM.md
│   ├── 03-PAGES-SPEC.md
│   ├── 04-DATA-AND-STATE.md
│   └── 05-BUILD-PROMPT.md
├── index.html              # Trang chủ
├── flights.html            # Danh sách & bộ lọc Chuyến bay
├── flight-detail.html      # Chi tiết chuyến bay & chọn hạng vé
├── tours.html              # Danh sách & bộ lọc Tour du lịch
├── tour-detail.html        # Chi tiết Tour & lịch trình
├── cart.html               # Giỏ hàng (vé máy bay & tour đã chọn)
├── css/
│   ├── style.css           # Design tokens, layout, header/footer dùng chung
│   └── pages.css           # Styles riêng cho từng trang/component
└── js/
    ├── data.js             # Dữ liệu mẫu: hãng bay, chuyến bay, tour (8+ tour)
    ├── cart.js             # Quản lý giỏ hàng với localStorage & badge Header
    ├── common.js           # Header/Footer/Toast/Format tiền VND & ngày giờ
    ├── home.js             # Logic trang chủ
    ├── flights.js          # Logic lọc & sắp xếp chuyến bay
    ├── flight-detail.js    # Logic chi tiết chuyến bay & chọn hạng Phổ thông/Thương gia
    ├── tours.js            # Logic lọc & sắp xếp tour
    ├── tour-detail.js      # Logic chi tiết tour & lịch trình
    └── cart-page.js        # Logic trang giỏ hàng
```

## 5. Tài liệu đặc tả chi tiết
Trước khi viết code, luôn đọc đầy đủ các file đặc tả trong thư mục `docs/`:
- [01-PRD.md](./docs/01-PRD.md): Yêu cầu sản phẩm & luồng người dùng
- [02-DESIGN-SYSTEM.md](./docs/02-DESIGN-SYSTEM.md): Hệ thống màu sắc, typography, card & component
- [03-PAGES-SPEC.md](./docs/03-PAGES-SPEC.md): Chi tiết giao diện & tính năng từng trang
- [04-DATA-AND-STATE.md](./docs/04-DATA-AND-STATE.md): Cấu trúc dữ liệu mẫu, URL query params & `localStorage`
- [05-BUILD-PROMPT.md](./docs/05-BUILD-PROMPT.md): Kế hoạch triển khai & checklist kiểm thử

## 6. Nguyên tắc code
- Mở trực tiếp bằng trình duyệt (`file://` hoặc Live Server) vẫn chạy trơn tru, **không phụ thuộc ES Module CORS nếu mở `file://`** (nên dùng `<script defer src="...">` theo thứ tự hoặc kiểm tra chạy được trên cả `file://` và `http://`).
- Không để link chết, không để ảnh vỡ (`onerror` fallback), mọi thao tác lọc/tìm kiếm/thêm giỏ hàng hoạt động thực sự bằng JavaScript + `localStorage`.
