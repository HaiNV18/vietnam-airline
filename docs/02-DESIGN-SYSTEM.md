# 02 - Design System & UI Guidelines

## 1. Bảng màu (Color Palette)
Phong cách: **Tông màu sáng, nền trắng tối giản, chuyên nghiệp chuẩn hàng không**.

| Vai trò | Mã màu | Mô tả sử dụng |
| :--- | :--- | :--- |
| **Primary** | `#006494` | Nút CTA chính, tiêu đề nhấn, active tab/filter, badge giá nổi bật, icon chính |
| **Primary Dark (Hover)** | `#004D73` | Trạng thái hover của nút `#006494`, header top bar hoặc footer accent |
| **Primary Light (Tint)** | `#E6F2F8` | Nền badge dịch vụ, highlight item đang chọn, tag hãng bay |
| **Background Main** | `#FFFFFF` | Nền chính toàn trang, nền card |
| **Background Surface** | `#F8FAFC` | Nền section phụ, nền trang danh sách (`flights.html`, `tours.html`) |
| **Border / Divider** | `#E2E8F0` | Viền card, viền input, đường phân cách |
| **Text Primary** | `#0F172A` | Tiêu đề lớn, tên chuyến bay/tour, giá tiền |
| **Text Secondary** | `#475569` | Mô tả phụ, thông tin giờ bay, tên hãng |
| **Text Muted** | `#64748B` | Nhãn nhỏ, ghi chú phụ |
| **Success** | `#16A34A` | Thông báo thêm giỏ hàng thành công, quyền lợi bao gồm (✓) |
| **Warning / Highlight** | `#D97706` | Nhãn "Bay thẳng" / "Ưu đãi" / số lượng ghế còn ít |

## 2. Typography
- **Font family**: `'Be Vietnam Pro', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif` (nhúng Google Fonts hỗ trợ đầy đủ dấu tiếng Việt).
- **Thang kích thước**:
  - `H1` (Hero title): `36px`–`44px`, weight `700`
  - `H2` (Section title): `24px`–`28px`, weight `700`
  - `H3` (Card title): `18px`–`20px`, weight `600`
  - `Body`: `15px`–`16px`, line-height `1.6`
  - `Small / Label`: `13px`–`14px`
  - **Giá tiền**: font-weight `700`, `tabular-nums`, màu `#006494`.

## 3. Layout & Spacing
- **Container**: `max-width: 1200px`, căn giữa, padding ngang `20px`.
- **Border Radius**:
  - Card lớn / Search box: `12px`–`16px`
  - Button / Input / Badge: `8px`
- **Shadow (nhẹ, tinh tế trên nền trắng)**:
  - `--shadow-sm`: `0 1px 3px rgba(15, 23, 42, 0.08)`
  - `--shadow-md`: `0 8px 24px rgba(0, 100, 148, 0.10)`

## 4. Quy chuẩn Component quan trọng

### 4.1. Header & Footer dùng chung
- **Header sticky nền trắng** (`border-bottom: 1px solid #E2E8F0`):
  - Trái: Logo Vietnam Airlines (`vietnam-airline-logo.webp`) + Tên thương hiệu `Vietnam Airlines` (màu `#006494`).
  - Giữa: Menu (`Trang chủ`, `Chuyến bay`, `Tour du lịch`), gạch chân màu `#006494` ở trang hiện tại.
  - Phải: Nút **Giỏ hàng** kèm icon & badge đếm số item (`#006494`).
- **Footer nền `#006494` hoặc nền sáng viền trên với điểm nhấn `#006494`**:
  - Giữ tổng thể sáng sủa; có thể dùng nền `#F8FAFC` viền trên `3px solid #006494` hoặc nền `#006494` chữ trắng ở phần đáy trang kèm thông tin liên hệ, liên kết nhanh.

### 4.2. Card Tour du lịch (600x400)
- Ảnh thumbnail đặt trong khung `aspect-ratio: 3 / 2` (tương ứng **600x400** px), `width: 100%; object-fit: cover`.
- Nội dung bên dưới ảnh:
  - Badge **Số ngày/đêm** (VD: `4 Ngày 3 Đêm`) nền `#E6F2F8`, chữ `#006494`.
  - Tên tour (tối đa 2 dòng).
  - Dòng **Hãng du lịch** (VD: `Vietravel`, `Saigontourist`, `Vietnam Airlines Holidays`).
  - Hàng cuối: **Giá tour** nổi bật màu `#006494` + nhãn `Xem tour →`.

### 4.3. Thẻ chọn giá vé (Hạng Phổ Thông vs Hạng Thương Gia)
Dùng tại trang `flight-detail.html` (hiển thị 2 cột cạnh nhau trên Desktop, xếp dọc trên Mobile):
- **Cột 1 — Hạng Phổ Thông (Economy)**:
  - Viền `#E2E8F0` (khi chọn chuyển viền `2px solid #006494` + nền nhấn nhẹ).
  - Giá vé (1x giá gốc).
  - Danh sách quyền lợi:
    - ✓ Hành lý xách tay 10kg
    - ✓ Hành lý ký gửi 23kg
    - ✓ Suất ăn tiêu chuẩn trên máy bay
    - ✕ Không hỗ trợ phòng chờ thương gia
    - Phí đổi/hoàn vé theo quy định
  - Nút: **Chọn Hạng Phổ Thông** (hoặc chọn radio + nút **Thêm vào Giỏ Hàng**).
- **Cột 2 — Hạng Thương Gia (Business)**:
  - Nhãn nổi bật `Trải nghiệm cao cấp` màu `#006494`.
  - Giá vé (cao hơn hạng Phổ Thông, hiển thị rõ chênh lệch hoặc tổng giá).
  - Danh sách quyền lợi:
    - ✓ Hành lý xách tay 18kg (2 kiện)
    - ✓ Hành lý ký gửi 32kg
    - ✓ Suất ăn cao cấp & đồ uống miễn phí
    - ✓ Phòng chờ Thương Gia & ưu tiên lên máy bay
    - ✓ Miễn phí đổi ngày bay / hoàn vé linh hoạt
  - Nút: **Chọn Hạng Thương Gia** (màu `#006494`, chữ trắng).

### 4.4. Bố cục 2 cột (Trang `flights.html` và `tours.html`)
- Grid `280px 1fr` (gap `24px`):
  - **Trái**: Card trắng chứa các nhóm filter (sticky khi cuộn).
  - **Phải**: Thanh trạng thái số kết quả tìm thấy + danh sách card kết quả xếp dọc.
- **Mobile (`< 768px`)**: Thanh lọc thu gọn thành nút **"Bộ lọc"** mở drawer/panel từ trên hoặc cạnh trái.
