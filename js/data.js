/* ==========================================================================
   Mock Data: Airports, Airlines, Flights (15), and Tours (8)
   ========================================================================== */

window.VNA_DATA = (function () {
  const AIRPORTS = [
    { code: 'HAN', city: 'Hà Nội', name: 'Sân bay Quốc tế Nội Bài' },
    { code: 'SGN', city: 'TP. Hồ Chí Minh', name: 'Sân bay Quốc tế Tân Sơn Nhất' },
    { code: 'DAD', city: 'Đà Nẵng', name: 'Sân bay Quốc tế Đà Nẵng' },
    { code: 'PQC', city: 'Phú Quốc', name: 'Sân bay Quốc tế Phú Quốc' },
    { code: 'CXR', city: 'Nha Trang', name: 'Sân bay Quốc tế Cam Ranh' },
    { code: 'DLI', city: 'Đà Lạt', name: 'Sân bay Liên Khương' },
    { code: 'UIH', city: 'Quy Nhơn', name: 'Sân bay Phù Cát' },
    { code: 'SIN', city: 'Singapore', name: 'Sân bay Quốc tế Changi' },
    { code: 'BKK', city: 'Bangkok', name: 'Sân bay Suvarnabhumi' },
    { code: 'NRT', city: 'Tokyo', name: 'Sân bay Quốc tế Narita' }
  ];

  const AIRLINES = [
    {
      id: 'vietnam-airlines',
      name: 'Vietnam Airlines',
      code: 'VN',
      logo: 'images/vietnam-airline-logo.webp',
      tagline: 'Hãng hàng không Quốc gia Việt Nam • Tiêu chuẩn 4 sao Skytrax'
    },
    {
      id: 'vietjet-air',
      name: 'VietJet Air',
      code: 'VJ',
      logo: 'images/logo-vietjet-air-vector.png',
      tagline: 'Bay là thích ngay • Mạng bay năng động khắp châu Á'
    },
    {
      id: 'singapore-airlines',
      name: 'Singapore Airlines',
      code: 'SQ',
      logo: 'images/singapore-airline-logo.png',
      tagline: 'Hãng hàng không 5 sao hàng đầu thế giới'
    }
  ];

  const FLIGHTS = [
    {
      id: 'FL001',
      flightNumber: 'VN214',
      airlineId: 'vietnam-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'SGN',
      toCity: 'TP. Hồ Chí Minh',
      departDate: '2026-12-20',
      returnDate: '2026-12-25',
      departTime: '08:00',
      arriveTime: '10:10',
      duration: '2h 10m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A350-900',
      services: ['Hành lý 23kg', 'Suất ăn miễn phí', 'Giải trí trên không'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 2150000,
          baggageCarryOn: '10kg hành lý xách tay',
          baggageChecked: '23kg hành lý ký gửi',
          meal: 'Suất ăn tiêu chuẩn & đồ uống',
          seatSelection: 'Chọn chỗ miễn phí khi check-in online',
          changePolicy: 'Đổi vé mất phí 350.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 5450000,
          baggageCarryOn: '18kg hành lý xách tay (2 kiện)',
          baggageChecked: '32kg hành lý ký gửi',
          meal: 'Thực đơn Thương Gia cao cấp & đồ uống',
          seatSelection: 'Ghế ngả phẳng 180°, chọn trước miễn phí',
          changePolicy: 'Đổi / hoàn vé miễn phí linh hoạt',
          lounge: true
        }
      }
    },
    {
      id: 'FL002',
      flightNumber: 'VJ132',
      airlineId: 'vietjet-air',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'SGN',
      toCity: 'TP. Hồ Chí Minh',
      departDate: '2026-12-20',
      returnDate: null,
      departTime: '05:30',
      arriveTime: '07:40',
      duration: '2h 10m',
      tripType: 'one-way',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A321neo',
      services: ['Hành lý xách tay 7kg', 'Check-in trực tuyến'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 1390000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: '20kg hành lý ký gửi (gói Eco+)',
          meal: 'Phục vụ đặt trước trên chuyến bay',
          seatSelection: 'Chọn ghế tiêu chuẩn',
          changePolicy: 'Đổi giờ bay mất phí theo quy định',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 3890000,
          baggageCarryOn: '14kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi + 1 bộ golf',
          meal: 'Suất ăn nóng miễn phí & nước uống',
          seatSelection: 'Ghế hàng đầu rộng rãi, ưu tiên lên tàu',
          changePolicy: 'Miễn phí đổi chuyến bay trước 3 giờ',
          lounge: true
        }
      }
    },
    {
      id: 'FL003',
      flightNumber: 'VN256',
      airlineId: 'vietnam-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'SGN',
      toCity: 'TP. Hồ Chí Minh',
      departDate: '2026-12-20',
      returnDate: '2026-12-26',
      departTime: '14:20',
      arriveTime: '16:30',
      duration: '2h 10m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Boeing 787-9 Dreamliner',
      services: ['Hành lý 23kg', 'Suất ăn nóng', 'Wifi trên không'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 2350000,
          baggageCarryOn: '10kg hành lý xách tay',
          baggageChecked: '23kg hành lý ký gửi',
          meal: 'Suất ăn nóng & đồ uống miễn phí',
          seatSelection: 'Chọn chỗ miễn phí khi check-in online',
          changePolicy: 'Đổi vé mất phí 350.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 5890000,
          baggageCarryOn: '18kg hành lý xách tay (2 kiện)',
          baggageChecked: '32kg hành lý ký gửi',
          meal: 'Thực đơn Bông Sen Vàng & rượu vang',
          seatSelection: 'Ghế khoang riêng ngả phẳng hoàn toàn',
          changePolicy: 'Đổi / hoàn vé miễn phí không giới hạn',
          lounge: true
        }
      }
    },
    {
      id: 'FL004',
      flightNumber: 'VJ158',
      airlineId: 'vietjet-air',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'SGN',
      toCity: 'TP. Hồ Chí Minh',
      departDate: '2026-12-20',
      returnDate: '2026-12-24',
      departTime: '19:45',
      arriveTime: '22:00',
      duration: '2h 15m',
      tripType: 'round-trip',
      routeType: 'multi-city',
      stopInfo: 'Nhiều thành phố (qua DAD)',
      aircraft: 'Airbus A321neo',
      services: ['Hành lý 20kg', 'Kết nối Đà Nẵng'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 1650000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: '20kg hành lý ký gửi',
          meal: 'Đặt suất ăn tùy chọn',
          seatSelection: 'Chọn chỗ ngẫu nhiên hoặc trả phí',
          changePolicy: 'Hỗ trợ đổi ngày có phí',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 4120000,
          baggageCarryOn: '14kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi',
          meal: 'Suất ăn nóng & đồ uống không giới hạn',
          seatSelection: 'Ghế hàng đầu SkyBoss',
          changePolicy: 'Đổi lịch trình miễn phí',
          lounge: true
        }
      }
    },
    {
      id: 'FL005',
      flightNumber: 'VN163',
      airlineId: 'vietnam-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'DAD',
      toCity: 'Đà Nẵng',
      departDate: '2026-12-21',
      returnDate: '2026-12-24',
      departTime: '09:15',
      arriveTime: '10:35',
      duration: '1h 20m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A321neo',
      services: ['Hành lý 23kg', 'Đồ uống nhẹ'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 1480000,
          baggageCarryOn: '10kg hành lý xách tay',
          baggageChecked: '23kg hành lý ký gửi',
          meal: 'Bánh ngọt & nước uống miễn phí',
          seatSelection: 'Miễn phí khi làm thủ tục trực tuyến',
          changePolicy: 'Phí đổi vé 350.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 3650000,
          baggageCarryOn: '18kg hành lý xách tay',
          baggageChecked: '32kg hành lý ký gửi',
          meal: 'Suất ăn nóng tiêu chuẩn Thương Gia',
          seatSelection: 'Ghế rộng khoang trước, chọn trước miễn phí',
          changePolicy: 'Đổi vé miễn phí linh hoạt',
          lounge: true
        }
      }
    },
    {
      id: 'FL006',
      flightNumber: 'VJ511',
      airlineId: 'vietjet-air',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'DAD',
      toCity: 'Đà Nẵng',
      departDate: '2026-12-21',
      returnDate: null,
      departTime: '13:10',
      arriveTime: '14:30',
      duration: '1h 20m',
      tripType: 'one-way',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A320',
      services: ['Hành lý xách tay 7kg', 'Giá tiết kiệm'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 980000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: 'Mua thêm linh hoạt (20kg)',
          meal: 'Mua trên chuyến bay',
          seatSelection: 'Tự chọn với phí nhỏ',
          changePolicy: 'Phí đổi theo hạng vé',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 2950000,
          baggageCarryOn: '14kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi',
          meal: 'Suất ăn nóng miễn phí',
          seatSelection: 'Ghế da rộng khoang đầu',
          changePolicy: 'Đổi giờ bay miễn phí',
          lounge: true
        }
      }
    },
    {
      id: 'FL007',
      flightNumber: 'SQ177',
      airlineId: 'singapore-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'SIN',
      toCity: 'Singapore',
      departDate: '2026-12-22',
      returnDate: '2026-12-26',
      departTime: '12:35',
      arriveTime: '17:15',
      duration: '3h 40m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Boeing 787-10 Dreamliner',
      services: ['Hành lý 30kg', 'Suất ăn 5 sao', 'Wifi miễn phí'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 4950000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi',
          meal: 'Suất ăn quốc tế & đồ uống cao cấp',
          seatSelection: 'Chọn ghế tiêu chuẩn miễn phí',
          changePolicy: 'Đổi vé có phí ưu đãi',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 16800000,
          baggageCarryOn: '14kg hành lý xách tay (2 kiện)',
          baggageChecked: '40kg hành lý ký gửi',
          meal: 'Đặt món Book the Cook & Champagne',
          seatSelection: 'Giường phẳng cao cấp 1-2-1',
          changePolicy: 'Đổi / hoàn vé linh hoạt miễn phí',
          lounge: true
        }
      }
    },
    {
      id: 'FL008',
      flightNumber: 'SQ183',
      airlineId: 'singapore-airlines',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'SIN',
      toCity: 'Singapore',
      departDate: '2026-12-22',
      returnDate: '2026-12-26',
      departTime: '15:55',
      arriveTime: '19:00',
      duration: '2h 05m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A350-900',
      services: ['Hành lý 30kg', 'KrisWorld Giải trí', 'Suất ăn 5 sao'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 4290000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi',
          meal: 'Suất ăn Singapore Airlines & kem miễn phí',
          seatSelection: 'Chọn trước chỗ ngồi miễn phí',
          changePolicy: 'Đổi ngày bay phí 600.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 14500000,
          baggageCarryOn: '14kg hành lý xách tay (2 kiện)',
          baggageChecked: '40kg hành lý ký gửi',
          meal: 'Thực đơn đầu bếp 5 sao & rượu vang tuyển chọn',
          seatSelection: 'Ghế hạng Thương Gia ngả phẳng',
          changePolicy: 'Miễn phí đổi/hoàn vé mọi lúc',
          lounge: true
        }
      }
    },
    {
      id: 'FL009',
      flightNumber: 'SQ185',
      airlineId: 'singapore-airlines',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'NRT',
      toCity: 'Tokyo',
      departDate: '2026-12-23',
      returnDate: '2026-12-29',
      departTime: '19:40',
      arriveTime: '08:00',
      duration: '8h 20m',
      tripType: 'round-trip',
      routeType: 'multi-city',
      stopInfo: 'Nhiều thành phố (qua SIN)',
      aircraft: 'Boeing 777-300ER',
      services: ['Hành lý 35kg', 'Quá cảnh Changi', 'Suất ăn 5 sao'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 12900000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: '35kg hành lý ký gửi',
          meal: '2 bữa ăn tiêu chuẩn quốc tế',
          seatSelection: 'Chọn ghế tiêu chuẩn miễn phí',
          changePolicy: 'Đổi vé theo điều kiện hãng',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 38500000,
          baggageCarryOn: '14kg hành lý xách tay',
          baggageChecked: '40kg hành lý ký gửi',
          meal: 'Thực đơn Kaiseki Nhật Bản & Book the Cook',
          seatSelection: 'Suite giường phẳng sang trọng',
          changePolicy: 'Đổi / hoàn vé miễn phí 100%',
          lounge: true
        }
      }
    },
    {
      id: 'FL010',
      flightNumber: 'VN1823',
      airlineId: 'vietnam-airlines',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'PQC',
      toCity: 'Phú Quốc',
      departDate: '2026-12-21',
      returnDate: null,
      departTime: '07:00',
      arriveTime: '08:05',
      duration: '1h 05m',
      tripType: 'one-way',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A321neo',
      services: ['Hành lý 23kg', 'Nước uống miễn phí'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 1290000,
          baggageCarryOn: '10kg hành lý xách tay',
          baggageChecked: '23kg hành lý ký gửi',
          meal: 'Nước uống & khăn lạnh miễn phí',
          seatSelection: 'Chọn chỗ khi check-in online',
          changePolicy: 'Đổi vé mất phí 350.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 3150000,
          baggageCarryOn: '18kg hành lý xách tay',
          baggageChecked: '32kg hành lý ký gửi',
          meal: 'Suất ăn nhẹ cao cấp & nước trái cây',
          seatSelection: 'Khoang Thương Gia ưu tiên',
          changePolicy: 'Miễn phí đổi vé linh hoạt',
          lounge: true
        }
      }
    },
    {
      id: 'FL011',
      flightNumber: 'VJ321',
      airlineId: 'vietjet-air',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'PQC',
      toCity: 'Phú Quốc',
      departDate: '2026-12-21',
      returnDate: '2026-12-24',
      departTime: '16:15',
      arriveTime: '17:20',
      duration: '1h 05m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A320',
      services: ['Hành lý xách tay 7kg', 'Giá siêu tiết kiệm'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 890000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: 'Tùy chọn mua thêm hành lý',
          meal: 'Đặt trước suất ăn trên web',
          seatSelection: 'Chọn ghế tiêu chuẩn',
          changePolicy: 'Đổi ngày có phí',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 2690000,
          baggageCarryOn: '14kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi',
          meal: 'Combo ăn nóng + nước uống',
          seatSelection: 'Ghế hàng đầu SkyBoss',
          changePolicy: 'Miễn phí đổi lịch bay',
          lounge: true
        }
      }
    },
    {
      id: 'FL012',
      flightNumber: 'VN615',
      airlineId: 'vietnam-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'BKK',
      toCity: 'Bangkok',
      departDate: '2026-12-23',
      returnDate: '2026-12-27',
      departTime: '09:05',
      arriveTime: '11:00',
      duration: '1h 55m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Boeing 787-9 Dreamliner',
      services: ['Hành lý 23kg', 'Suất ăn nóng', 'Giải trí màn hình riêng'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 3450000,
          baggageCarryOn: '10kg hành lý xách tay',
          baggageChecked: '23kg hành lý ký gửi',
          meal: 'Suất ăn nóng Á - Âu miễn phí',
          seatSelection: 'Chọn trước chỗ ngồi tiêu chuẩn',
          changePolicy: 'Phí đổi vé 500.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 8900000,
          baggageCarryOn: '18kg hành lý xách tay',
          baggageChecked: '32kg hành lý ký gửi',
          meal: 'Thực đơn Thương Gia & rượu vang',
          seatSelection: 'Ghế ngả phẳng 180°',
          changePolicy: 'Đổi / hoàn vé miễn phí',
          lounge: true
        }
      }
    },
    {
      id: 'FL013',
      flightNumber: 'VN220',
      airlineId: 'vietnam-airlines',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'HAN',
      toCity: 'Hà Nội',
      departDate: '2026-12-22',
      returnDate: '2026-12-26',
      departTime: '06:30',
      arriveTime: '08:40',
      duration: '2h 10m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A350-900',
      services: ['Hành lý 23kg', 'Suất ăn sáng miễn phí'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 2190000,
          baggageCarryOn: '10kg hành lý xách tay',
          baggageChecked: '23kg hành lý ký gửi',
          meal: 'Bữa sáng nóng & cà phê miễn phí',
          seatSelection: 'Miễn phí khi check-in online',
          changePolicy: 'Phí đổi vé 350.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 5590000,
          baggageCarryOn: '18kg hành lý xách tay',
          baggageChecked: '32kg hành lý ký gửi',
          meal: 'Thực đơn sáng Thương Gia',
          seatSelection: 'Ghế ngả phẳng khoang riêng',
          changePolicy: 'Đổi / hoàn vé miễn phí',
          lounge: true
        }
      }
    },
    {
      id: 'FL014',
      flightNumber: 'VJ120',
      airlineId: 'vietjet-air',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'HAN',
      toCity: 'Hà Nội',
      departDate: '2026-12-22',
      returnDate: null,
      departTime: '21:15',
      arriveTime: '23:25',
      duration: '2h 10m',
      tripType: 'one-way',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Airbus A321neo',
      services: ['Hành lý 7kg', 'Bay đêm giá tốt'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 1250000,
          baggageCarryOn: '7kg hành lý xách tay',
          baggageChecked: 'Tùy chọn mua thêm 20kg',
          meal: 'Phục vụ theo yêu cầu',
          seatSelection: 'Chọn ghế ngẫu nhiên',
          changePolicy: 'Phí đổi theo quy định hãng',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 3490000,
          baggageCarryOn: '14kg hành lý xách tay',
          baggageChecked: '30kg hành lý ký gửi',
          meal: 'Suất ăn nóng miễn phí',
          seatSelection: 'Ghế SkyBoss ưu tiên',
          changePolicy: 'Đổi vé miễn phí',
          lounge: true
        }
      }
    },
    {
      id: 'FL015',
      flightNumber: 'VN300',
      airlineId: 'vietnam-airlines',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'NRT',
      toCity: 'Tokyo',
      departDate: '2026-12-24',
      returnDate: '2026-12-30',
      departTime: '00:15',
      arriveTime: '08:00',
      duration: '5h 45m',
      tripType: 'round-trip',
      routeType: 'direct',
      stopInfo: 'Bay thẳng',
      aircraft: 'Boeing 787-9 Dreamliner',
      services: ['Hành lý 46kg (2 kiện)', 'Suất ăn Nhật - Việt', 'Chăn gối cao cấp'],
      fares: {
        economy: {
          name: 'Hạng Phổ Thông',
          price: 11800000,
          baggageCarryOn: '12kg hành lý xách tay',
          baggageChecked: '46kg (2 kiện x 23kg)',
          meal: '2 bữa ăn tiêu chuẩn quốc tế',
          seatSelection: 'Chọn ghế tiêu chuẩn miễn phí',
          changePolicy: 'Phí đổi vé 800.000đ',
          lounge: false
        },
        business: {
          name: 'Hạng Thương Gia',
          price: 32500000,
          baggageCarryOn: '18kg hành lý xách tay',
          baggageChecked: '64kg (2 kiện x 32kg)',
          meal: 'Thực đơn ẩm thực Nhật Bản cao cấp',
          seatSelection: 'Ghế ngả phẳng 180° lối đi riêng',
          changePolicy: 'Hoàn / đổi vé miễn phí',
          lounge: true
        }
      }
    }
  ];

  const TOURS = [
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
            'Sáng: Tập trung tại sân bay Nội Bài, làm thủ tục chuyến bay Vietnam Airlines đi Đà Nẵng.',
            'Trưa: Nhận phòng khách sạn 4 sao gần biển Mỹ Khê, thưởng thức đặc sản mì Quảng.',
            'Chiều: Tham quan Bán đảo Sơn Trà, viếng Chùa Linh Ứng.',
            'Tối: Khởi hành đi Phố cổ Hội An, ngắm đèn lồng sông Hoài và dùng bữa tối.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Bà Nà Hills - Cầu Vàng - Biển Mỹ Khê',
          activities: [
            'Sáng: Di chuyển lên Khu du lịch Bà Nà Hills, trải nghiệm tuyến cáp treo kỷ lục thế giới và check-in Cầu Vàng.',
            'Trưa: Dùng buffet trưa phong phú tại nhà hàng trên đỉnh Bà Nà.',
            'Chiều: Tự do vui chơi Fantasy Park, sau đó về lại trung tâm tắm biển Mỹ Khê.',
            'Tối: Thưởng thức hải sản địa phương và ngắm cầu Rồng.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Ngũ Hành Sơn - Chợ Hàn - Trở về Hà Nội',
          activities: [
            'Sáng: Dùng điểm tâm tại khách sạn, tham quan danh thắng Ngũ Hành Sơn và làng đá mỹ nghệ Non Nước.',
            'Trưa: Mua sắm đặc sản miền Trung tại Chợ Hàn, dùng cơm trưa.',
            'Chiều: Xe tiễn đoàn ra sân bay Đà Nẵng đáp chuyến bay về Hà Nội, kết thúc hành trình.'
          ]
        }
      ]
    },
    {
      id: 'TR002',
      title: 'Phú Quốc Đảo Ngọc - Cáp Treo Hòn Thơm - Grand World',
      thumbnail: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Vietravel',
      durationText: '3 Ngày 2 Đêm',
      airlineId: 'vietjet-air',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'PQC',
      toCity: 'Phú Quốc',
      departDate: '2026-12-23',
      departTime: '09:15',
      flightDuration: '1h 05m',
      aircraft: 'Airbus A321neo',
      price: 4690000,
      services: ['Vé máy bay khứ hồi', 'Resort 4 sao', 'Vé cáp treo Hòn Thơm', 'Ăn uống theo chương trình'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'TP.HCM - Phú Quốc - Sunset Town - Cầu Hôn',
          activities: [
            'Sáng: Đón khách tại sân bay Tân Sơn Nhất, bay thẳng đến Đảo Ngọc Phú Quốc.',
            'Trưa: Dùng bữa trưa với gỏi cá trích nổi tiếng, nhận phòng resort nghỉ ngơi.',
            'Chiều: Check-in Thị trấn Hoàng Hôn (Sunset Town) và Cầu Hôn lãng mạn.',
            'Tối: Khám phá Chợ đêm Phú Quốc, tự do thưởng thức hải sản.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Tour 3 Đảo & Cáp Treo Hòn Thơm - Grand World',
          activities: [
            'Sáng: Đi cano tham quan Hòn Móng Tay, Hòn Gầm Ghì (lặn ngắm san hô).',
            'Trưa: Ăn trưa tại Hòn Thơm và vui chơi Công viên nước Aquatopia, đi cáp treo vượt biển.',
            'Tối: Tham quan Grand World - Thành phố không ngủ, xem show Tinh hoa Việt Nam.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Vườn Tiêu - Nhà Thùng Nước Mắm - Bay về TP.HCM',
          activities: [
            'Sáng: Tham quan cơ sở sản xuất nước mắm truyền thống và vườn tiêu xanh.',
            'Trưa: Trả phòng, xe đưa đoàn ra sân bay Phú Quốc đáp chuyến bay về lại TP.HCM.'
          ]
        }
      ]
    },
    {
      id: 'TR003',
      title: 'Nha Trang Biển Xanh - VinWonders - Vịnh San Hô',
      thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Saigontourist',
      durationText: '4 Ngày 3 Đêm',
      airlineId: 'vietnam-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'CXR',
      toCity: 'Nha Trang',
      departDate: '2026-12-24',
      departTime: '13:45',
      flightDuration: '1h 50m',
      aircraft: 'Airbus A350-900',
      price: 6890000,
      services: ['Vé máy bay Vietnam Airlines', 'Khách sạn 5 sao mặt biển', 'Vé VinWonders', 'HDV chuyên nghiệp'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'Hà Nội - Nha Trang - Tháp Bà Ponagar',
          activities: [
            'Chiều: Bay từ Nội Bài đến sân bay Cam Ranh, xe đón đoàn về trung tâm Nha Trang nhận phòng khách sạn 5 sao.',
            'Tối: Thưởng thức nem nướng Ninh Hòa và dạo biển Trần Phú.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Du ngoạn Vịnh Nha Trang - Hòn Mun - Tắm Bùn',
          activities: [
            'Sáng: Lên tàu khám phá Hòn Mun, trải nghiệm tàu đáy kính ngắm san hô.',
            'Chiều: Thư giãn tắm khoáng bùn nóng tại I-Resort.',
            'Tối: Tự do khám phá ẩm thực phố biển.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Vui chơi trọn ngày tại VinWonders Nha Trang',
          activities: [
            'Cả ngày: Đi cáp treo sang đảo Hòn Tre vui chơi các trò chơi cảm giác mạnh, thủy cung và công viên nước.',
            'Tối: Thưởng thức Tata Show hoành tráng trước khi về đất liền.'
          ]
        },
        {
          day: 'Ngày 4',
          title: 'Chợ Đầm - Mua sắm - Bay về Hà Nội',
          activities: [
            'Sáng: Tham quan Nhà thờ Đá và mua đặc sản yến sào, chả cá tại Chợ Đầm.',
            'Trưa: Ra sân bay Cam Ranh làm thủ tục bay về Hà Nội.'
          ]
        }
      ]
    },
    {
      id: 'TR004',
      title: 'Singapore Hiện Đại - Gardens by the Bay - Đảo Sentosa',
      thumbnail: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Vietnam Airlines Holidays',
      durationText: '4 Ngày 3 Đêm',
      airlineId: 'singapore-airlines',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'SIN',
      toCity: 'Singapore',
      departDate: '2026-12-25',
      departTime: '15:55',
      flightDuration: '2h 05m',
      aircraft: 'Boeing 787-10 Dreamliner',
      price: 13900000,
      services: ['Vé bay Singapore Airlines 5*', 'Khách sạn trung tâm 4*', 'Vé Gardens by the Bay', 'Bảo hiểm du lịch'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'TP.HCM - Singapore - Jewel Changi',
          activities: [
            'Chiều: Bay hãng Singapore Airlines từ Tân Sơn Nhất đi Changi.',
            'Tối: Chiêm ngưỡng thác nước Rain Vortex tại Jewel Changi, nhận phòng khách sạn nghỉ ngơi.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Công viên Sư Tử Biển - Gardens by the Bay',
          activities: [
            'Sáng: Chụp ảnh tại Merlion Park, Nhà hát Esplanade, Tòa nhà Quốc hội.',
            'Chiều: Tham quan Cloud Forest & Flower Dome tại Gardens by the Bay.',
            'Tối: Xem trình diễn ánh sáng Garden Rhapsody.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Đảo Sentosa - Thủy cung S.E.A Aquarium - Orchard Road',
          activities: [
            'Sáng: Khám phá đảo Sentosa, tham quan thủy cung lớn nhất Đông Nam Á.',
            'Chiều: Tự do mua sắm tại thiên đường Orchard Road.',
            'Tối: Xem nhạc nước Wings of Time.'
          ]
        },
        {
          day: 'Ngày 4',
          title: 'Chùa Răng Phật - Chinatown - Bay về TP.HCM',
          activities: [
            'Sáng: Tham quan khu phố Chinatown và Chùa Răng Phật.',
            'Chiều: Ra sân bay Changi làm thủ tục đáp chuyến bay về Việt Nam.'
          ]
        }
      ]
    },
    {
      id: 'TR005',
      title: 'Hà Nội - Singapore - Universal Studios - Marina Bay Sands',
      thumbnail: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Fiditour',
      durationText: '4 Ngày 3 Đêm',
      airlineId: 'singapore-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'SIN',
      toCity: 'Singapore',
      departDate: '2026-12-26',
      departTime: '12:35',
      flightDuration: '3h 40m',
      aircraft: 'Airbus A350-900',
      price: 15200000,
      services: ['Vé máy bay 5*', 'Vé Universal Studios', 'Khách sạn 4 sao', 'HDV song ngữ'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'Hà Nội - Singapore - Marina Bay',
          activities: [
            'Trưa: Đáp chuyến bay Singapore Airlines từ Nội Bài đi Singapore.',
            'Tối: Dạo quanh vịnh Marina Bay, ngắm tổ hợp Marina Bay Sands lung linh.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Universal Studios Singapore trọn ngày',
          activities: [
            'Sáng & Chiều: Thỏa sức vui chơi 7 khu chủ đề điện ảnh tại Universal Studios trên đảo Sentosa.',
            'Tối: Thưởng thức cơm gà Hải Nam nổi tiếng.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Vườn Bách Thảo - Haji Lane - Bugis Street',
          activities: [
            'Sáng: Tham quan Vườn Lan Quốc gia - Di sản UNESCO.',
            'Chiều: Check-in khu phố nghệ thuật Haji Lane và mua sắm tại Bugis.'
          ]
        },
        {
          day: 'Ngày 4',
          title: 'Mua sắm miễn thuế Changi - Trở về Hà Nội',
          activities: [
            'Sáng: Trả phòng, ra sân bay Changi mua sắm hàng miễn thuế và đáp chuyến bay về Nội Bài.'
          ]
        }
      ]
    },
    {
      id: 'TR006',
      title: 'Đà Lạt Mộng Mơ - Đồi Chè Cầu Đất - Thác Datanla',
      thumbnail: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Vietravel',
      durationText: '3 Ngày 2 Đêm',
      airlineId: 'vietjet-air',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'DLI',
      toCity: 'Đà Lạt',
      departDate: '2026-12-21',
      departTime: '05:45',
      flightDuration: '0h 55m',
      aircraft: 'Airbus A320',
      price: 3890000,
      services: ['Vé máy bay khứ hồi', 'Khách sạn trung tâm 3-4*', 'Xe du lịch đời mới', 'Lẩu gà lá é'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'TP.HCM - Đà Lạt - Quảng Trường Lâm Viên - Hồ Xuân Hương',
          activities: [
            'Sáng: Bay từ Tân Sơn Nhất lên Liên Khương, ghé check-in Thác Datanla và trải nghiệm máng trượt.',
            'Chiều: Nhận phòng khách sạn trung tâm, dạo Quảng trường Lâm Viên.',
            'Tối: Thưởng thức lẩu gà lá é và dạo Chợ đêm Đà Lạt.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Săn Mây Đồi Chè Cầu Đất - Làng Hoa Vạn Thành',
          activities: [
            'Sáng: Săn mây bình minh tại Đồi Chè Cầu Đất và vườn hồng.',
            'Chiều: Tham quan Làng hoa Vạn Thành, Thiền viện Trúc Lâm & Hồ Tuyền Lâm.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Chợ Đà Lạt - Mua đặc sản - Bay về TP.HCM',
          activities: [
            'Sáng: Mua dâu tây, mứt đặc sản tại Chợ Đà Lạt, trả phòng và ra sân bay Liên Khương về TP.HCM.'
          ]
        }
      ]
    },
    {
      id: 'TR007',
      title: 'Quy Nhơn Bình Định - Kỳ Co - Eo Gió - Tháp Đôi',
      thumbnail: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Vietnam Airlines Holidays',
      durationText: '4 Ngày 3 Đêm',
      airlineId: 'vietnam-airlines',
      fromCode: 'HAN',
      fromCity: 'Hà Nội',
      toCode: 'UIH',
      toCity: 'Quy Nhơn',
      departDate: '2026-12-27',
      departTime: '08:15',
      flightDuration: '1h 35m',
      aircraft: 'Airbus A321neo',
      price: 5950000,
      services: ['Vé bay Vietnam Airlines', 'Khách sạn 4* ven biển', 'Cano Kỳ Co', 'Bữa ăn hải sản'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'Hà Nội - Quy Nhơn - Tháp Đôi - Ghềnh Ráng',
          activities: [
            'Sáng: Bay từ Nội Bài đến sân bay Phù Cát.',
            'Chiều: Tham quan Tháp Đôi Champa, khu du lịch Ghềnh Ráng Tiên Sa, đồi Thi Nhân.',
            'Tối: Thưởng thức bánh xèo tôm nhảy Quy Nhơn.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Đảo Kỳ Co - Eo Gió - Tịnh Xá Ngọc Hòa',
          activities: [
            'Sáng: Đi cano ra bãi tắm Kỳ Co nước trong vắt, lặn ngắm san hô tại Bãi Dứa.',
            'Chiều: Check-in con đường đá ven biển Eo Gió hùng vĩ.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Khu dã ngoại Trung Lương - Hòn Khô',
          activities: [
            'Sáng: Khám phá con đường giữa biển tại đảo Hòn Khô.',
            'Chiều: Thư giãn tại Khu dã ngoại Trung Lương.'
          ]
        },
        {
          day: 'Ngày 4',
          title: 'Bảo tàng Quang Trung - Bay về Hà Nội',
          activities: [
            'Sáng: Tham quan Bảo tàng Quang Trung, xem biểu diễn nhạc võ Tây Sơn, sau đó ra sân bay Phù Cát về Hà Nội.'
          ]
        }
      ]
    },
    {
      id: 'TR008',
      title: 'Thái Lan Sắc Màu - Bangkok - Pattaya - Đảo San Hô Coral',
      thumbnail: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&h=400&q=80',
      travelAgency: 'Saigontourist',
      durationText: '5 Ngày 4 Đêm',
      airlineId: 'vietjet-air',
      fromCode: 'SGN',
      fromCity: 'TP. Hồ Chí Minh',
      toCode: 'BKK',
      toCity: 'Bangkok',
      departDate: '2026-12-28',
      departTime: '19:10',
      flightDuration: '1h 30m',
      aircraft: 'Boeing 737 MAX / A321',
      price: 7890000,
      services: ['Vé máy bay khứ hồi', 'Khách sạn 4 sao Thái Lan', 'Buffet Baiyoke 86 tầng', 'Du thuyền sông Chao Phraya'],
      itinerary: [
        {
          day: 'Ngày 1',
          title: 'TP.HCM - Bangkok - Chợ đêm Jodd Fairs',
          activities: [
            'Tối: Bay từ Tân Sơn Nhất đến Bangkok, nhận phòng khách sạn và dạo chợ đêm Jodd Fairs.'
          ]
        },
        {
          day: 'Ngày 2',
          title: 'Bangkok - Pattaya - Trân Bảo Phật Sơn',
          activities: [
            'Sáng: Di chuyển đi Pattaya, tham quan Trân Bảo Phật Sơn Khao Chee Chan.',
            'Tối: Thưởng thức Alcazar Show đặc sắc.'
          ]
        },
        {
          day: 'Ngày 3',
          title: 'Đảo Coral - Làng Văn hóa Nong Nooch',
          activities: [
            'Sáng: Đi tàu cao tốc ra Đảo San Hô Coral tắm biển và chơi dù lượn.',
            'Chiều: Tham quan Vườn nhiệt đới Nong Nooch.'
          ]
        },
        {
          day: 'Ngày 4',
          title: 'Pattaya - Bangkok - Buffet Baiyoke - Du thuyền Chao Phraya',
          activities: [
            'Trưa: Dùng buffet quốc tế tại tòa nhà Baiyoke Sky 86 tầng.',
            'Tối: Dùng bữa tối trên du thuyền ngắm cảnh sông Chao Phraya.'
          ]
        },
        {
          day: 'Ngày 5',
          title: 'Viếng Chùa Thuyền Wat Yannawa - Bay về TP.HCM',
          activities: [
            'Sáng: Viếng Chùa Thuyền Wat Yannawa, mua sắm tại Big C Central World, sau đó ra sân bay Suvarnabhumi về TP.HCM.'
          ]
        }
      ]
    }
  ];

  return {
    AIRPORTS,
    AIRLINES,
    FLIGHTS,
    TOURS
  };
})();
