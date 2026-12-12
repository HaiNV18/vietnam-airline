/* ==========================================================================
   Flight Detail & Fare Class Selection (js/flight-detail.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  window.VNA_COMMON.renderHeaderAndFooter('flights');

  const { FLIGHTS } = window.VNA_DATA;
  const { formatVND, formatDateVN, getQueryParams, getAirlineById, showToast } =
    window.VNA_COMMON;
  const { addToCart } = window.VNA_CART;

  const root = document.getElementById('flight-detail-root');
  const params = getQueryParams();
  const flightId = params.get('id') || FLIGHTS[0].id;
  const preferredCabin = params.get('cabin') === 'business' ? 'business' : 'economy';

  const flight = FLIGHTS.find((f) => f.id === flightId);

  if (!flight) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">✈</div>
        <h3>Không tìm thấy thông tin chuyến bay</h3>
        <p>Mã chuyến bay không tồn tại hoặc đã hết hạn.</p>
        <a href="flights.html" class="btn btn-primary">Quay lại danh sách chuyến bay</a>
      </div>
    `;
    return;
  }

  const airline = getAirlineById(flight.airlineId);
  let passengerCount = 1;

  function renderPage() {
    const eco = flight.fares.economy;
    const biz = flight.fares.business;
    const tripLabel = flight.tripType === 'round-trip' ? 'Vé khứ hồi' : 'Vé một chiều';

    root.innerHTML = `
      <div class="breadcrumb">
        <a href="index.html">Trang chủ</a>
        <span>›</span>
        <a href="flights.html">Chuyến bay</a>
        <span>›</span>
        <span class="current">${flight.fromCode} → ${flight.toCode} (${flight.flightNumber})</span>
      </div>

      <!-- Flight Summary Card -->
      <section class="detail-summary-card">
        <div class="detail-header-row">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="${airline.logo}" alt="${airline.name}" class="flight-airline-logo" style="width:58px;height:58px;" />
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h1 style="font-size:22px;font-weight:800;">${flight.fromCity} (${flight.fromCode}) → ${flight.toCity} (${flight.toCode})</h1>
                <span class="badge badge-primary">${tripLabel}</span>
                <span class="badge badge-neutral">${flight.stopInfo}</span>
              </div>
              <p class="text-secondary" style="font-size:14px;margin-top:4px;">
                ${airline.name} • Số hiệu <strong>${flight.flightNumber}</strong> • Ngày bay: <strong>${formatDateVN(flight.departDate)}</strong>
                ${flight.returnDate ? ` • Ngày về: <strong>${formatDateVN(flight.returnDate)}</strong>` : ''}
              </p>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:12px;">
            <span class="text-secondary" style="font-size:14px;font-weight:600;">Số hành khách:</span>
            <div class="qty-stepper">
              <button type="button" id="pax-dec" aria-label="Giảm hành khách">−</button>
              <span id="pax-count">${passengerCount}</span>
              <button type="button" id="pax-inc" aria-label="Tăng hành khách">+</button>
            </div>
          </div>
        </div>

        <div class="detail-specs-grid">
          <div class="spec-box">
            <div class="spec-label">Điểm đi &amp; Giờ cất cánh</div>
            <div class="spec-value">${flight.departTime} • ${flight.fromCity} (${flight.fromCode})</div>
          </div>
          <div class="spec-box">
            <div class="spec-label">Điểm đến &amp; Giờ hạ cánh</div>
            <div class="spec-value">${flight.arriveTime} • ${flight.toCity} (${flight.toCode})</div>
          </div>
          <div class="spec-box">
            <div class="spec-label">Thời gian bay</div>
            <div class="spec-value">${flight.duration} (${flight.stopInfo})</div>
          </div>
          <div class="spec-box">
            <div class="spec-label">Loại máy bay</div>
            <div class="spec-value">✈ ${flight.aircraft}</div>
          </div>
        </div>
      </section>

      <!-- Fare Selection: Economy vs Business -->
      <section>
        <div class="fare-section-header">
          <div>
            <h2 class="section-title" style="font-size:22px;">Chọn hạng vé của bạn</h2>
            <p class="text-secondary" style="font-size:14px;">So sánh quyền lợi giữa Hạng Phổ Thông và Hạng Thương Gia trước khi lưu vào Giỏ Hàng</p>
          </div>
        </div>

        <div class="fare-grid">
          <!-- Economy Card -->
          <div class="fare-card ${preferredCabin === 'economy' ? 'selected-highlight' : ''}">
            <div class="fare-card-top">
              <div>
                <div class="fare-name">${eco.name}</div>
                <div class="fare-en">Economy Class</div>
              </div>
              <div class="fare-price-box">
                <div class="fare-price" id="eco-total-price">${formatVND(eco.price * passengerCount)}</div>
                <div class="fare-per-pax">${formatVND(eco.price)} / khách</div>
              </div>
            </div>

            <ul class="fare-benefits">
              <li><span class="icon-yes">✓</span><span>${eco.baggageCarryOn}</span></li>
              <li><span class="icon-yes">✓</span><span>${eco.baggageChecked}</span></li>
              <li><span class="icon-yes">✓</span><span>${eco.meal}</span></li>
              <li><span class="icon-yes">✓</span><span>${eco.seatSelection}</span></li>
              <li><span class="icon-yes">✓</span><span>${eco.changePolicy}</span></li>
              <li class="muted"><span class="icon-no">✕</span><span>Không bao gồm phòng chờ Thương Gia &amp; lối đi ưu tiên</span></li>
            </ul>

            <button type="button" class="btn btn-outline btn-lg" id="choose-economy-btn" style="width:100%;">
              Chọn Hạng Phổ Thông • Lưu vào Giỏ Hàng
            </button>
          </div>

          <!-- Business Card -->
          <div class="fare-card fare-business">
            <div class="fare-card-top">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div class="fare-name">${biz.name}</div>
                  <span class="badge badge-primary">Cao cấp</span>
                </div>
                <div class="fare-en">Business Class</div>
              </div>
              <div class="fare-price-box">
                <div class="fare-price" id="biz-total-price">${formatVND(biz.price * passengerCount)}</div>
                <div class="fare-per-pax">${formatVND(biz.price)} / khách</div>
              </div>
            </div>

            <ul class="fare-benefits">
              <li><span class="icon-yes">✓</span><span>${biz.baggageCarryOn}</span></li>
              <li><span class="icon-yes">✓</span><span>${biz.baggageChecked}</span></li>
              <li><span class="icon-yes">✓</span><span>${biz.meal}</span></li>
              <li><span class="icon-yes">✓</span><span>${biz.seatSelection}</span></li>
              <li><span class="icon-yes">✓</span><span>${biz.changePolicy}</span></li>
              <li><span class="icon-yes">✓</span><span>Phòng chờ Thương Gia, quầy check-in &amp; lên máy bay ưu tiên</span></li>
            </ul>

            <button type="button" class="btn btn-primary btn-lg" id="choose-business-btn" style="width:100%;">
              Chọn Hạng Thương Gia • Lưu vào Giỏ Hàng
            </button>
          </div>
        </div>

        <div id="flight-added-feedback"></div>
      </section>
    `;

    // Quantity listeners
    document.getElementById('pax-dec').addEventListener('click', () => {
      if (passengerCount > 1) {
        passengerCount -= 1;
        updatePassengerUI();
      }
    });

    document.getElementById('pax-inc').addEventListener('click', () => {
      if (passengerCount < 9) {
        passengerCount += 1;
        updatePassengerUI();
      }
    });

    // Add to Cart listeners
    document.getElementById('choose-economy-btn').addEventListener('click', () => {
      handleSelectFare('economy');
    });

    document.getElementById('choose-business-btn').addEventListener('click', () => {
      handleSelectFare('business');
    });
  }

  function updatePassengerUI() {
    document.getElementById('pax-count').textContent = String(passengerCount);
    document.getElementById('eco-total-price').textContent = formatVND(
      flight.fares.economy.price * passengerCount
    );
    document.getElementById('biz-total-price').textContent = formatVND(
      flight.fares.business.price * passengerCount
    );
  }

  function handleSelectFare(cabinKey) {
    const fare = flight.fares[cabinKey];
    addToCart({
      cartItemId: `flight_${flight.id}_${cabinKey}`,
      type: 'flight',
      itemId: flight.id,
      title: `${flight.fromCity} (${flight.fromCode}) → ${flight.toCity} (${flight.toCode})`,
      subtitle: `${airline.name} • ${flight.flightNumber} • ${fare.name}`,
      departDate: flight.departDate,
      unitPrice: fare.price,
      quantity: passengerCount,
      meta: {
        cabinClass: cabinKey,
        aircraft: flight.aircraft,
        duration: flight.duration,
        departTime: flight.departTime,
        arriveTime: flight.arriveTime
      }
    });

    const feedback = document.getElementById('flight-added-feedback');
    if (feedback) {
      feedback.innerHTML = `
        <div class="added-banner">
          <div>
            <strong>✓ Đã lưu chuyến bay vào Giỏ Hàng!</strong>
            <div style="font-size:13px;color:#166534;">
              ${flight.flightNumber} (${fare.name}) • ${passengerCount} hành khách • Tổng ${formatVND(
        fare.price * passengerCount
      )}
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a href="flights.html" class="btn btn-outline btn-sm">Chọn thêm chuyến bay</a>
            <a href="cart.html" class="btn btn-primary btn-sm">Xem Giỏ Hàng →</a>
          </div>
        </div>
      `;
    }

    showToast(
      'Đã thêm vé máy bay vào giỏ hàng',
      `${flight.flightNumber} • ${fare.name} (${passengerCount} khách)`,
      'cart.html',
      'Đi tới Giỏ Hàng →'
    );
  }

  renderPage();
});
