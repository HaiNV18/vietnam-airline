# 04 - Cấu trúc dữ liệu mẫu, Query Params & State (`js/data.js`, `js/cart.js`)

## 1. Danh sách Hãng hàng không (`AIRLINES`)
Dùng đúng các file ảnh logo đang có trong thư mục dự án:

```javascript
const AIRLINES = [
  {
    id: 'vietnam-airlines',
    name: 'Vietnam Airlines',
    code: 'VN',
    logo: 'images/vietnam-airline-logo.webp',
    tagline: 'Hãng hàng không Quốc gia Việt Nam - 4 sao Skytrax'
  },
  {
    id: 'vietjet-air',
    name: 'VietJet Air',
    code: 'VJ',
    logo: 'images/logo-vietjet-air-vector.png',
    tagline: 'Bay là thích ngay - Mạng bay rộng khắp châu Á'
  },
  {
    id: 'singapore-airlines',
    name: 'Singapore Airlines',
    code: 'SQ',
    logo: 'images/singapore-airline-logo.png',
    tagline: 'Hãng hàng không 5 sao hàng đầu thế giới'
  }
];
```

---

## 2. Schema dữ liệu Chuyến bay (`FLIGHTS`)
Cần tạo **ít nhất 12–15 chuyến bay mẫu** phủ đủ các tuyến phổ biến (`HAN ↔ SGN`, `HAN ↔ DAD`, `SGN ↔ PQC`, `SGN ↔ SIN`, `HAN ↔ SIN`, `HAN ↔ BKK`, `SGN ↔ NRT`), phủ đủ:
- Cả **3 hãng hàng không** (`vietnam-airlines`, `vietjet-air`, `singapore-airlines`)
- Cả **vé khứ hồi** (`round-trip`) và **vé một chiều** (`one-way`)
- Cả **bay thẳng** (`direct`) và **nhiều thành phố** (`multi-city`)
- Phủ đủ **4 khung giờ cất cánh** (`00:00-06:00`, `06:00-12:00`, `12:00-18:00`, `18:00-24:00`)
- Đa dạng **loại máy bay**: `Boeing 787-9 Dreamliner`, `Boeing 777-300ER`, `Airbus A350-900`, `Airbus A321neo`

```javascript
// Mẫu 1 object trong mảng FLIGHTS
{
  id: 'FL001',
  flightNumber: 'VN214',
  airlineId: 'vietnam-airlines',
  fromCode: 'HAN',
  fromCity: 'Hà Nội',
  toCode: 'SGN',
  toCity: 'TP. Hồ Chí Minh',
  departDate: '2026-12-20',
  returnDate: '2026-12-25',       // null nếu là one-way
  departTime: '08:00',            // HH:mm để lọc khung giờ
  arriveTime: '10:10',
  duration: '2h 10m',
  tripType: 'round-trip',         // 'round-trip' | 'one-way'
  routeType: 'direct',            // 'direct' | 'multi-city'
  stopInfo: 'Bay thẳng',          // hoặc '1 điểm dừng tại DAD'
  aircraft: 'Airbus A350-900',
  services: ['Hành lý 23kg', 'Suất ăn miễn phí', 'Giải trí trên không'],
  fares: {
    economy: {
      name: 'Hạng Phổ Thông',
      price: 2150000,
      baggageCarryOn: '10kg',
      baggageChecked: '23kg',
      meal: 'Suất ăn tiêu chuẩn miễn phí',
      seatSelection: 'Miễn phí khi check-in online',
      changePolicy: 'Đổi vé mất phí 350.000đ',
      lounge: false
    },
    business: {
      name: 'Hạng Thương Gia',
      price: 5450000,
      baggageCarryOn: '18kg (2 kiện)',
      baggageChecked: '32kg',
      meal: 'Thực đơn Thương Gia & rượu vang',
      seatSelection: 'Ghế ngả phẳng, chọn trước miễn phí',
      changePolicy: 'Đổi / hoàn vé miễn phí linh hoạt',
      lounge: true
    }
  }
}
```

---

## 3. Schema dữ liệu Tour du lịch (`TOURS`)
Cần tạo **tối thiểu 8 tour** (đúng 8 tour hiển thị ở mục nổi bật trên Trang chủ, có thể tạo 8–10 tour cho trang `tours.html`):
- Ảnh thumbnail kích thước **600x400** (tỷ lệ 3:2). Có thể dùng ảnh Unsplash với `?auto=format&fit=crop&w=600&h=400&q=80` kèm hàm fallback SVG nội bộ khi offline để không bao giờ vỡ ảnh.
- Gợi ý 8 tour đa dạng điểm đến:
  1. `TR001`: Hà Nội – Đà Nẵng – Hội An – Bà Nà Hills (`3 Ngày 2 Đêm`) - `Vietnam Airlines`
  2. `TR002`: TP.HCM – Phú Quốc – Hòn Thơm – Grand World (`3 Ngày 2 Đêm`) - `VietJet Air`
  3. `TR003`: Hà Nội – Nha Trang – VinWonders – Đảo Điệp Sơn (`4 Ngày 3 Đêm`) - `Vietnam Airlines`
  4. `TR004`: TP.HCM – Singapore – Gardens by the Bay – Sentosa (`4 Ngày 3 Đêm`) - `Singapore Airlines`
  5. `TR005`: Hà Nội – Singapore – Marina Bay – Universal Studios (`4 Ngày 3 Đêm`) - `Singapore Airlines`
  6. `TR006`: TP.HCM – Đà Lạt – Đồi Chè Cầu Đất – Thác Datanla (`3 Ngày 2 Đêm`) - `VietJet Air`
  7. `TR007`: Hà Nội – Quy Nhơn – Kỳ Co – Eo Gió (`4 Ngày 3 Đêm`) - `Vietnam Airlines`
  8. `TR008`: TP.HCM – Bangkok – Pattaya – Chùa Vàng (`5 Ngày 4 Đêm`) - `VietJet Air`

```javascript
// Mẫu 1 object trong mảng TOURS
{
  id: 'TR001',
  title: 'Khám phá Đà Nẵng - Bà Nà Hills - Phố cổ Hội An',
  thumbnail: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&h=400&q=80',
  travelAgency: 'Vietnam Airlines Holidays',
  durationText: '3 Ngày 2 Đêm',
  airlineId: 'vietnam-airlines',
  fromCode: 'HAN',
  fromCity: 'Hà Nội',
  toCode: 'DAD',
  toCity: 'Đà Nẵng',
  departDate: '2026-12-22',
  departTime: '07:30',
  flightDuration: '1h 20m',
  aircraft: 'Airbus A321neo',
  price: 5490000,
  services: ['Vé máy bay khứ hồi', 'Khách sạn 4 sao', 'Xe đưa đón', 'Hướng dẫn viên'],
  itinerary: [
    {
      day: 'Ngày 1',
      title: 'Hà Nội - Đà Nẵng - Bán đảo Sơn Trà - Hội An',
      activities: [
        'Sáng: Tập trung tại sân bay Nội Bài, đáp chuyến bay đi Đà Nẵng.',
        'Trưa: Nhận phòng khách sạn 4 sao, dùng bữa trưa đặc sản miền Trung.',
        'Chiều: Tham quan Bán đảo Sơn Trà, Chùa Linh Ứng.',
        'Tối: Dạo bộ Phố cổ Hội An lung linh đèn lồng.'
      ]
    },
    {
      day: 'Ngày 2',
      title: 'Bà Nà Hills - Cầu Vàng - Tắm biển Mỹ Khê',
      activities: [
        'Sáng: Trải nghiệm cáp treo Bà Nà Hills, check-in Cầu Vàng.',
        'Trưa: Buffet trưa tại nhà hàng trên đỉnh Bà Nà.',
        'Chiều: Tự do tắm biển Mỹ Khê.',
        'Tối: Ngắm cầu Rồng phun lửa/nước (cuối tuần).'
      ]
    },
    {
      day: 'Ngày 3',
      title: 'Chợ Hàn - Mua sắm đặc sản - Trở về Hà Nội',
      activities: [
        'Sáng: Dùng điểm tâm, tham quan và mua đặc sản tại Chợ Hàn.',
        'Trưa: Làm thủ tục trả phòng, ra sân bay Đà Nẵng bay về Hà Nội.'
      ]
    }
  ]
}
```

---

## 4. Hợp đồng URL Query Parameters
- Từ `index.html` -> `flights.html`:
  - `flights.html?tripType=round-trip&from=HAN&to=SGN&departDate=2026-12-20&returnDate=2026-12-25`
- Từ logo hãng bay trên `index.html` -> `flights.html`:
  - `flights.html?airline=vietnam-airlines`
- Từ tour nổi bật trên `index.html` -> `tours.html`:
  - `tours.html?tourId=TR001` (nếu có `tourId`, trang `tours.html` cuộn/highlight tour đó hoặc hiển thị badge nổi bật, vẫn giữ danh sách & bộ lọc hoạt động bình thường).
- Từ `flights.html` -> `flight-detail.html`:
  - `flight-detail.html?id=FL001`
- Từ `tours.html` -> `tour-detail.html`:
  - `tour-detail.html?id=TR001`

---

## 5. Cấu trúc Giỏ Hàng trong `localStorage` (`js/cart.js`)
Key lưu trữ: `vna_travel_cart`

```javascript
// Mỗi phần tử trong mảng localStorage
[
  {
    cartItemId: 'flight_FL001_business',  // Định danh duy nhất (tránh trùng khi gộp số lượng)
    type: 'flight',                       // 'flight' | 'tour'
    itemId: 'FL001',
    title: 'Hà Nội (HAN) → TP. Hồ Chí Minh (SGN)',
    subtitle: 'Vietnam Airlines • VN214 • Hạng Thương Gia',
    departDate: '2026-12-20',
    unitPrice: 5450000,
    quantity: 1,
    meta: {
      cabinClass: 'business',             // 'economy' | 'business'
      aircraft: 'Airbus A350-900',
      duration: '2h 10m'
    }
  },
  {
    cartItemId: 'tour_TR001',
    type: 'tour',
    itemId: 'TR001',
    title: 'Khám phá Đà Nẵng - Bà Nà Hills - Phố cổ Hội An',
    subtitle: 'Vietnam Airlines Holidays • 3 Ngày 2 Đêm',
    departDate: '2026-12-22',
    unitPrice: 5490000,
    quantity: 2,
    meta: {
      airline: 'Vietnam Airlines',
      aircraft: 'Airbus A321neo',
      thumbnail: '...'
    }
  }
]
```

### Hàm cần có trong `js/cart.js`:
- `getCart()`: đọc mảng từ `localStorage`
- `saveCart(cart)`: lưu và tự động gọi `updateCartBadge()`
- `addToCart(item)`: nếu đã có `cartItemId` thì cộng `quantity`, chưa có thì `push`
- `updateQuantity(cartItemId, delta)`: tăng/giảm số lượng (tối thiểu 1)
- `removeFromCart(cartItemId)`: xóa mục khỏi giỏ
- `clearCart()`: xóa toàn bộ giỏ hàng
- `updateCartBadge()`: cập nhật tổng `quantity` lên icon Giỏ hàng trên Header ở mọi trang
