# 03 - Đặc tả chi tiết từng trang (Pages Specification)

## 1. Trang chủ (`index.html`)

### 1.1. Hero & Form tìm kiếm chuyến bay
- Nền banner sáng hoặc gradient nhẹ xanh-trắng (`#E6F2F8` -> `#FFFFFF`) nổi bật tiêu đề thương hiệu **Vietnam Airlines**.
- **Hộp tìm kiếm chuyến bay** (card trắng, đổ bóng nhẹ `--shadow-md`):
  - **Radio / Tab loại vé**:
    - `Vé khứ hồi` (mặc định)
    - `Vé một chiều` (khi chọn, ô `Ngày về` bị vô hiệu hóa / ẩn đi)
  - **Điểm xuất phát (`from`)**: `<select>` hoặc input gợi ý các sân bay (VD: `Hà Nội (HAN)`, `TP. Hồ Chí Minh (SGN)`, `Đà Nẵng (DAD)`, `Phú Quốc (PQC)`, `Nha Trang (CXR)`, `Singapore (SIN)`, `Bangkok (BKK)`, `Tokyo (NRT)`).
  - **Nút đảo chiều (⇄)**: Hoán đổi nhanh Điểm xuất phát và Điểm đến.
  - **Điểm đến (`to`)**: `<select>` các sân bay (mặc định khác Điểm xuất phát).
  - **Ngày đi (`departDate`)**: `<input type="date">` (mặc định ngày hiện tại hoặc ngày mai).
  - **Ngày về (`returnDate`)**: `<input type="date">` (chỉ bật khi chọn `Vé khứ hồi`, `min` >= `departDate`).
  - **Nút "Tìm Kiếm"** (nền `#006494`, chữ trắng):
    - Điều hướng sang: `flights.html?tripType=...&from=...&to=...&departDate=...&returnDate=...`

### 1.2. Phần Tour du lịch nổi bật (8 Tour)
- Tiêu đề section: **Tour Du Lịch Nổi Bật** + link phụ `Xem tất cả tour →` (`tours.html`).
- Lưới **4 cột x 2 hàng** trên Desktop (2 cột trên Tablet, 1 cột trên Mobile) hiển thị đúng **8 tour du lịch**.
- Mỗi card tour gồm:
  - Hình thumbnail **600x400** (`aspect-ratio: 3/2`)
  - Tên tour (VD: *Khám phá Đà Nẵng - Bà Nà Hills - Hội An*)
  - **Hãng du lịch** (VD: `Vietnam Airlines Holidays`, `Vietravel`, `Saigontourist`, `Fiditour`)
  - **Số ngày/đêm** (VD: `3 Ngày 2 Đêm`, `4 Ngày 3 Đêm`, `5 Ngày 4 Đêm`)
  - **Giá tour** (VD: `5.490.000 ₫`)
- **Tương tác**: Click vào bất kỳ card tour nào -> dẫn đến `tours.html?tourId=<id>` (hoặc mở trang Tour với tour đó được làm nổi bật / lọc sẵn).

### 1.3. Phần Hãng hàng không đối tác
- Tiêu đề section: **Các Hãng Hàng Không Đối Tác**.
- Hiển thị hàng/lưới logo các hãng bay (card nền trắng, viền `#E2E8F0`, hover nổi viền `#006494`):
  - **Vietnam Airlines** (`vietnam-airline-logo.webp`)
  - **VietJet Air** (`logo-vietjet-air-vector.png`)
  - **Singapore Airlines** (`singapore-airline-logo.png`)
  - *(Có thể thêm Bamboo Airways, Pacific Airlines bằng badge/SVG sạch nếu cần)*
- **Tương tác**: Click vào logo hãng bay nào -> dẫn đến `flights.html?airline=<airlineId>` và tự động check bộ lọc hãng đó ở trang Chuyến bay.

---

## 2. Trang Chuyến bay (`flights.html`)

### 2.1. Thanh tóm tắt tìm kiếm (Top Bar)
- Hiển thị lại nhanh tuyến bay, ngày bay, loại vé nhận từ URL params (cho phép chỉnh nhanh hoặc nút "Đặt lại bộ lọc").

### 2.2. Cột trái — Bộ lọc chuyến bay (Filters)
Mọi thay đổi filter cập nhật danh sách bên phải **ngay lập tức (real-time)**:
1. **Sắp xếp / Lọc giá vé**:
   - Radio / Select: `Mặc định`, `Giá tăng dần`, `Giá giảm dần`.
2. **Loại vé**:
   - Checkbox / Radio: `Tất cả`, `Vé khứ hồi`, `Vé một chiều`.
3. **Hành trình (Điểm dừng)**:
   - Checkbox: `Bay thẳng`, `Nhiều thành phố` (quá cảnh / nhiều chặng).
4. **Hãng hàng không**:
   - Checkbox kèm logo nhỏ:
     - `Vietnam Airlines`
     - `VietJet Air`
     - `Singapore Airlines`
5. **Thời gian cất cánh (giờ)**:
   - Checkbox theo khung giờ:
     - `Đêm - Sáng sớm (00:00 - 06:00)`
     - `Buổi sáng (06:00 - 12:00)`
     - `Buổi chiều (12:00 - 18:00)`
     - `Buổi tối (18:00 - 24:00)`
6. **Hạng dịch vụ**:
   - Checkbox / Radio: `Tất cả`, `Phổ thông`, `Thương gia`.
7. Nút **Xóa bộ lọc** để khôi phục toàn bộ chuyến bay.

### 2.3. Cột phải — Danh sách chuyến bay
- Hiển thị số lượng chuyến bay tìm thấy (VD: `Tìm thấy 12 chuyến bay`).
- Mỗi **Flight Card** hiển thị đầy đủ:
  - **Hãng bay**: Logo + tên hãng + mã chuyến bay (`VN214`, `VJ132`, `SQ177`...).
  - **Ngày cất cánh** (VD: `15/12/2026`).
  - **Giờ & Thời gian bay**: Giờ đi `08:00 (HAN)` ── `2h 10m` (`Bay thẳng` hoặc `1 điểm dừng / Nhiều thành phố`) ──▶ Giờ đến `10:10 (SGN)`.
  - **Dịch vụ đi kèm**: Tag nhỏ nền `#E6F2F8` chữ `#006494` (VD: `Hành lý 23kg`, `Suất ăn miễn phí`, `Phổ thông / Thương gia`).
  - **Giá tiền**: Hiển thị giá theo hạng đang lọc (mặc định giá Phổ thông từ `... ₫`, nếu lọc Thương gia thì hiển thị giá Thương gia).
  - Nút / Click toàn card: **Chọn chuyến bay** -> chuyển sang `flight-detail.html?id=<flightId>`.
- Trạng thái rỗng (Empty State): Khi không có chuyến bay khớp bộ lọc, hiển thị thông báo rõ ràng + nút **Đặt lại bộ lọc**.

---

## 3. Trang Chi tiết chuyến bay (`flight-detail.html`)
Lấy `id` từ URL (`?id=FL001`). Nếu không tìm thấy -> hiển thị thông báo kèm link quay lại `flights.html`.

### 3.1. Thông tin hành trình chuyến bay (Card trên)
- Breadcrumb: `Trang chủ > Chuyến bay > Chi tiết chuyến bay`.
- Thông tin hiển thị rõ ràng:
  - **Hãng bay**: Logo + Tên hãng + Số hiệu chuyến bay.
  - **Điểm đi → Điểm đến**: Tên thành phố & mã sân bay (VD: `Hà Nội (HAN) → TP. Hồ Chí Minh (SGN)`).
  - **Ngày cất cánh**, giờ khởi hành, giờ hạ cánh, **thời gian bay** (VD: `02 giờ 10 phút`), loại hành trình (`Bay thẳng` / `Nhiều thành phố`).
  - **Loại máy bay**: Hiển thị rõ dòng máy bay, ví dụ `Boeing 787-9 Dreamliner`, `Airbus A350-900`, `Airbus A321neo`, `Boeing 777-300ER`.
  - Chọn **Số lượng hành khách** (mặc định `1`, nút `-` / `+`).

### 3.2. Chọn giá vé: Hạng Phổ Thông & Hạng Thương Gia
- Trình bày **2 thẻ so sánh đặt cạnh nhau** (theo chuẩn thẻ chọn hạng vé của các hãng hàng không):
  1. **Hạng Phổ Thông (Economy)**:
     - Tên hạng + giá vé / khách (màu `#006494`).
     - Bảng quyền lợi chi tiết: Hành lý xách tay, hành lý ký gửi, suất ăn, chọn chỗ ngồi, chính sách hoàn/đổi vé.
     - Nút **Chọn Hạng Phổ Thông**.
  2. **Hạng Thương Gia (Business)**:
     - Tên hạng + badge `Ưu đãi cao cấp` + giá vé / khách (màu `#006494`).
     - Bảng quyền lợi chi tiết: Hành lý xách tay nâng cấp, ký gửi 32kg, phòng chờ Thương Gia, ưu tiên check-in/lên máy bay, suất ăn cao cấp, đổi vé miễn phí.
     - Nút **Chọn Hạng Thương Gia**.
- **Hành động khi bấm chọn**:
  - Lưu chuyến bay + hạng vé đã chọn + số lượng khách vào **Giỏ Hàng (`localStorage`)**.
  - Cập nhật số trên icon Giỏ hàng ở Header.
  - Hiển thị banner/toast xác nhận: *"Đã thêm chuyến bay vào Giỏ Hàng"* kèm 2 nút: **Xem Giỏ Hàng (`cart.html`)** và **Tiếp tục chọn chuyến bay (`flights.html`)**.

---

## 4. Trang Tour (`tours.html`)

### 4.1. Cột trái — Bộ lọc Tour (Filters)
1. **Sắp xếp / Lọc giá**:
   - `Mặc định`, `Giá tăng dần`, `Giá giảm dần`.
2. **Các hãng hàng không**:
   - Checkbox: `Vietnam Airlines`, `VietJet Air`, `Singapore Airlines`.
3. **Thời gian cất cánh (giờ)**:
   - Checkbox theo khung giờ: `00:00 - 06:00`, `06:00 - 12:00`, `12:00 - 18:00`, `18:00 - 24:00`.
4. Nút **Xóa bộ lọc**.

### 4.2. Cột phải — Danh sách Tour du lịch
- Hiển thị tất cả tour khớp bộ lọc (tối thiểu 8 tour khớp với Trang chủ, có thể nhiều hơn nếu muốn).
- Mỗi **Tour Card** hiển thị:
  - Hình thumbnail tỷ lệ **600x400**
  - Tên tour & điểm đi → điểm đến
  - **Hãng du lịch** & **Hãng bay** (logo nhỏ + tên hãng)
  - **Ngày cất cánh** & **Thời gian bay** (VD: `Khởi hành: 20/12/2026 • Bay 08:30 (2h 00m)`)
  - Số ngày/đêm (VD: `4 Ngày 3 Đêm`)
  - **Dịch vụ bao gồm**: Tag nhỏ (`Vé máy bay khứ hồi`, `Khách sạn 4-5*`, `Xe đưa đón`, `HDV suốt tuyến`)
  - **Giá tiền** (màu `#006494`) + nút **Xem chi tiết**.
- **Tương tác**: Click chọn tour -> chuyển đến `tour-detail.html?id=<tourId>`.

---

## 5. Trang Chi tiết Tour (`tour-detail.html`)
Lấy `id` từ URL (`?id=TR001`).

### 5.1. Phần tổng quan Tour
- Ảnh đại diện lớn (tỷ lệ 3:2 / 600x400+) + Tên tour + Hãng du lịch + Số ngày/đêm.
- Bảng thông tin chuyến bay đi kèm Tour:
  - **Điểm đi → Điểm đến**
  - **Ngày khởi hành & Giờ cất cánh**
  - **Thời gian bay** (VD: `01 giờ 50 phút`)
  - **Hãng bay** (logo + tên hãng)
  - **Loại máy bay**: `Boeing 787-9 Dreamliner` / `Airbus A350-900` / `Airbus A321neo`...
- Box đặt tour bên phải (hoặc bên dưới trên mobile):
  - Giá tour / khách (`#006494`)
  - Chọn số lượng khách (`-` / `+`)
  - Tổng tạm tính
  - Nút **Chọn Tour & Lưu vào Giỏ Hàng** (nền `#006494`).

### 5.2. Lịch trình chuyến đi
- Hiển thị **Lịch trình chi tiết từng ngày** (`Ngày 1`, `Ngày 2`, `Ngày 3`...):
  - Mỗi ngày có tiêu đề chặng (VD: `Ngày 1: Hà Nội - Đà Nẵng - Bán Đảo Sơn Trà - Hội An`) và các hoạt động Sáng / Trưa / Chiều / Tối.
  - Hỗ trợ Accordion bấm mở/thu gọn từng ngày (mặc định mở Ngày 1 hoặc mở tất cả để dễ đọc).
- Mục **Dịch vụ bao gồm & Không bao gồm** (2 cột gọn gàng).

### 5.3. Lưu vào Giỏ Hàng
- Khi bấm **Chọn Tour**, lưu tour + số lượng khách vào `localStorage`, cập nhật badge Giỏ hàng trên Header và hiện thông báo dẫn sang `cart.html`.

---

## 6. Trang Giỏ Hàng (`cart.html`)
- Hiển thị tách rõ hoặc có badge phân biệt 2 loại mục trong giỏ: `Vé máy bay` (kèm hạng Phổ thông/Thương gia, mã chuyến bay, ngày bay) và `Tour du lịch` (kèm hãng du lịch, số ngày/đêm, ngày khởi hành).
- Cho phép thay đổi số lượng hành khách, xóa từng mục, xóa toàn bộ giỏ hàng.
- Tổng thanh toán tính tự động theo VND.
- Form thông tin liên hệ (Họ tên, SĐT, Email) + nút **Xác nhận đặt chỗ** -> hiển thị modal/card xác nhận mã đặt chỗ mẫu (không cần backend) và xóa giỏ hàng.
