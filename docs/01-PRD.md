# 01 - Product Requirements Document (PRD)

## 1. Thông tin chung
- **Tên website**: Vietnam Airlines
- **Mục tiêu**: Website đặt vé máy bay và tour du lịch trực tuyến giao diện hiện đại, sáng sủa, dễ sử dụng trên nền tảng HTML/CSS/JS thuần (không backend).
- **Đối tượng người dùng**: Khách du lịch nội địa và quốc tế tìm kiếm chuyến bay, so sánh giá vé/hạng dịch vụ và đặt tour trọn gói.

## 2. Bản đồ trang & Luồng điều hướng (User Flow)

```text
[Trang chủ: index.html]
   ├── Form Tìm chuyến bay (Chọn ngày, điểm đi/đến, khứ hồi/1 chiều) ──(Click "Tìm Kiếm")──▶ [Chuyến bay: flights.html?...]
   ├── Phần Hãng hàng không (Click logo hãng bay) ─────────────────────────────────────────▶ [Chuyến bay: flights.html?airline=...]
   └── Phần 8 Tour du lịch nổi bật (Click tour) ────────────────────────────────────────────▶ [Tour: tours.html?...]
                                                                                                   │
[Chuyến bay: flights.html]                                                                         ▼
   └── Click chọn chuyến bay ──▶ [Chi tiết chuyến bay: flight-detail.html?id=...] ──▶ Chọn hạng vé ──▶ Lưu vào Giỏ hàng
                                                                                                   │
[Tour: tours.html]                                                                                 ▼
   └── Click chọn tour ────────▶ [Chi tiết Tour: tour-detail.html?id=...] ──────────▶ Chọn tour ────▶ Lưu vào Giỏ hàng
                                                                                                   │
                                                                                                   ▼
                                                                                           [Giỏ hàng: cart.html]
```

## 3. Yêu cầu chức năng theo từng trang

### 3.1. Trang chủ (`index.html`)
1. **Tìm kiếm chuyến bay**:
   - Chọn loại vé: **Vé khứ hồi** hoặc **Vé một chiều** (nếu chọn Một chiều thì ẩn/khóa ô Ngày về).
   - Chọn **Điểm xuất phát**, **Điểm đến** (có nút hoán đổi 2 chiều).
   - Chọn **Ngày đi**, **Ngày về**.
   - Nút **Tìm Kiếm**: chuyển hướng sang `flights.html` kèm query parameters (`tripType`, `from`, `to`, `departDate`, `returnDate`).
2. **Tour du lịch nổi bật**:
   - Hiển thị đúng **8 tour du lịch nổi bật**.
   - Mỗi card gồm: hình thumbnail **600x400**, tên tour, **hãng du lịch**, **số ngày/đêm** (VD: `4 Ngày 3 Đêm`), **giá tour**.
   - Click vào card tour dẫn đến trang **Tour (`tours.html`)** (truyền `?tourId=...` hoặc highlight/lọc tương ứng, và từ trang Tour người dùng có thể lọc hoặc click vào trang chi tiết tour).
3. **Hãng hàng không đối tác**:
   - Hiển thị logo các hãng bay: **Vietnam Airlines**, **VietJet Air**, **Singapore Airlines** (và có thể mở rộng thêm hãng khác nếu cần, ưu tiên 3 logo có sẵn).
   - Click vào logo hãng bay nào sẽ dẫn đến `flights.html?airline=<ma-hang>` và tự động lọc chuyến bay của hãng đó.

### 3.2. Trang Chuyến bay (`flights.html`)
- **Cột trái (Bộ lọc - Sidebar Filter)**:
  - Sắp xếp / Filter giá vé: **Giá tăng dần**, **Giá giảm dần**.
  - Loại vé: **Vé khứ hồi**, **Vé một chiều**.
  - Hình thức bay: **Bay thẳng**, **Nhiều thành phố** (nhiều chặng / quá cảnh).
  - Các **hãng hàng không** (checkbox chọn 1 hoặc nhiều hãng).
  - **Thời gian cất cánh (giờ)**: lọc theo khung giờ (VD: `00:00 - 06:00`, `06:00 - 12:00`, `12:00 - 18:00`, `18:00 - 24:00`).
  - **Hạng dịch vụ**: **Phổ thông**, **Thương gia**.
- **Cột phải (Danh sách chuyến bay)**:
  - Hiển thị các chuyến bay phù hợp bộ lọc: logo + tên hãng bay, ngày cất cánh, giờ đi - giờ đến & **thời gian bay**, điểm đi -> điểm đến, loại hành trình (bay thẳng / nhiều thành phố), **giá tiền**, **dịch vụ** (hành lý, suất ăn, hạng vé).
  - Click chọn chuyến bay -> chuyển đến `flight-detail.html?id=<flightId>`.

### 3.3. Trang Chi tiết chuyến bay (`flight-detail.html`)
- Hiển thị thông tin chi tiết chuyến bay:
  - Điểm đi, điểm đến, ngày bay, giờ cất cánh/hạ cánh, **thời gian bay**.
  - **Hãng bay** (logo + tên), số hiệu chuyến bay.
  - **Loại máy bay**: Boeing (VD: Boeing 787-9 Dreamliner, Boeing 777-300ER) hoặc Airbus (VD: Airbus A350-900, Airbus A321neo).
- **Chọn giá vé theo hạng**:
  - **Hạng Phổ Thông** và **Hạng Thương Gia**: hiển thị dạng thẻ so sánh trực quan (giá vé, hành lý xách tay, hành lý ký gửi, suất ăn, đổi/hoàn vé, ưu tiên làm thủ tục & phòng chờ).
- **Lưu vào Giỏ Hàng**:
  - Khi người dùng chọn hạng vé và bấm chọn chuyến bay, lưu item vào `localStorage` giỏ hàng, cập nhật số lượng trên icon Giỏ hàng ở Header và hiển thị thông báo thành công (kèm nút "Xem giỏ hàng").

### 3.4. Trang Tour (`tours.html`)
- **Cột trái (Bộ lọc - Sidebar Filter)**:
  - Sắp xếp / Filter giá vé tăng/giảm dần.
  - Các **hãng hàng không** (Vietnam Airlines, VietJet Air, Singapore Airlines...).
  - **Thời gian cất cánh (giờ)** theo khung giờ bay của tour.
- **Cột phải (Danh sách Tour)**:
  - Hiển thị danh sách tour du lịch: ảnh thumbnail (tỷ lệ 600x400), tên tour, hãng du lịch, **hãng bay**, **ngày cất cánh**, **thời gian bay**, số ngày/đêm, **giá tiền**, **dịch vụ** đi kèm.
  - Click chọn tour -> chuyển đến `tour-detail.html?id=<tourId>`.

### 3.5. Trang Chi tiết Tour (`tour-detail.html`)
- Hiển thị thông tin chuyến đi:
  - Điểm đi, điểm đến, **thời gian bay**, ngày khởi hành, **hãng bay**, **loại máy bay** (Boeing, Airbus...), hãng du lịch, số ngày/đêm, giá tour.
- **Lịch trình chuyến đi**:
  - Trình bày rõ ràng theo từng ngày (Ngày 1, Ngày 2, Ngày 3...) dạng timeline hoặc accordion đóng/mở được.
- **Lưu vào Giỏ Hàng**:
  - Click chọn tour -> lưu tour (kèm số lượng khách nếu chọn) vào `localStorage` giỏ hàng, cập nhật badge trên Header và hiển thị thông báo.

### 3.6. Trang Giỏ Hàng (`cart.html`)
- Hiển thị tất cả **Chuyến bay** và **Tour du lịch** đã chọn từ `localStorage`.
- Cho phép tăng/giảm số lượng hành khách, xóa từng mục, xóa toàn bộ.
- Hiển thị tổng tiền tạm tính (VND) và form thông tin liên hệ đặt chỗ giả lập (hiện xác nhận đặt chỗ thành công ở frontend).
