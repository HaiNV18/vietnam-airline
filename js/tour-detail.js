/* ==========================================================================
   Tour Detail & Itinerary Logic (js/tour-detail.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  window.VNA_COMMON.renderHeaderAndFooter('tours');

  const { TOURS } = window.VNA_DATA;
  const {
    formatVND,
    formatDateVN,
    getQueryParams,
    getAirlineById,
    handleImageError,
    showToast
  } = window.VNA_COMMON;
  const { addToCart } = window.VNA_CART;

  const root = document.getElementById('tour-detail-root');
  const tourId = getQueryParams().get('id') || TOURS[0].id;
  const tour = TOURS.find((t) => t.id === tourId);

  if (!tour) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🗺</div>
        <h3>Không tìm thấy thông tin tour</h3>
        <p>Mã tour không tồn tại hoặc chương trình đã kết thúc.</p>
        <a href="tours.html" class="btn btn-primary">Quay lại danh sách Tour</a>
      </div>
    `;
    return;
  }

  const airline = getAirlineById(tour.airlineId);
  let guestCount = 1;

  function renderPage() {
    root.innerHTML = `
      <div class="breadcrumb">
        <a href="index.html">Trang chủ</a>
        <span>›</span>
        <a href="tours.html">Tour du lịch</a>
        <span>›</span>
        <span class="current">${tour.title}</span>
      </div>

      <div class="tour-detail-grid">
        <!-- Main Left Content -->
        <div>
          <div class="tour-hero-img">
            <img
              src="${tour.thumbnail}"
              alt="${tour.title}"
              width="600"
              height="400"
              id="tour-detail-cover"
            />
          </div>

          <!-- Flight & Tour Overview Specs -->
          <section class="detail-summary-card">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="badge badge-primary">${tour.durationText}</span>
              <span class="badge badge-neutral">${tour.travelAgency}</span>
            </div>
            <h1 style="font-size:24px;font-weight:800;margin-bottom:16px;">${tour.title}</h1>

            <div class="detail-specs-grid">
              <div class="spec-box">
                <div class="spec-label">Điểm đi → Điểm đến</div>
                <div class="spec-value">${tour.fromCity} (${tour.fromCode}) → ${tour.toCity} (${tour.toCode})</div>
              </div>
              <div class="spec-box">
                <div class="spec-label">Ngày &amp; Thời gian bay</div>
                <div class="spec-value">${formatDateVN(tour.departDate)} • ${tour.departTime} (${tour.flightDuration})</div>
              </div>
              <div class="spec-box">
                <div class="spec-label">Hãng bay</div>
                <div class="spec-value" style="display:flex;align-items:center;gap:6px;">
                  <img src="${airline.logo}" alt="${airline.name}" style="width:20px;height:20px;object-fit:contain;" />
                  <span>${airline.name}</span>
                </div>
              </div>
              <div class="spec-box">
                <div class="spec-label">Loại máy bay</div>
                <div class="spec-value">✈ ${tour.aircraft}</div>
              </div>
            </div>

            <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:8px;">
              ${tour.services.map((s) => `<span class="badge badge-success">✓ ${s}</span>`).join('')}
            </div>
          </section>

          <!-- Itinerary Accordion -->
          <section class="detail-summary-card">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
              <h2 style="font-size:20px;font-weight:800;">Lịch trình chuyến đi</h2>
              <button type="button" class="btn btn-ghost btn-sm" id="toggle-all-days">Mở rộng tất cả</button>
            </div>

            <div class="itinerary-list" id="itinerary-list">
              ${tour.itinerary
                .map(
                  (item, index) => `
                <div class="itinerary-item ${index === 0 ? 'open' : ''}">
                  <button type="button" class="itinerary-trigger" aria-expanded="${index === 0 ? 'true' : 'false'}">
                    <span>
                      <span class="day-pill">${item.day}</span>
                      ${item.title}
                    </span>
                    <span class="chevron">${index === 0 ? '−' : '+'}</span>
                  </button>
                  <div class="itinerary-body">
                    <ul>
                      ${item.activities.map((act) => `<li>${act}</li>`).join('')}
                    </ul>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </section>
        </div>

        <!-- Right Sticky Booking Card -->
        <aside class="booking-sidebar-card">
          <div class="tour-price-label">Giá tour trọn gói / khách</div>
          <div class="price-text" style="font-size:28px;margin:4px 0 14px;">${formatVND(tour.price)}</div>

          <div class="summary-row">
            <span>Hãng du lịch</span>
            <strong>${tour.travelAgency}</strong>
          </div>
          <div class="summary-row">
            <span>Ngày khởi hành</span>
            <strong>${formatDateVN(tour.departDate)}</strong>
          </div>
          <div class="summary-row">
            <span>Hãng hàng không</span>
            <strong>${airline.name}</strong>
          </div>
          <div class="summary-row">
            <span>Máy bay</span>
            <strong>${tour.aircraft}</strong>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;margin:16px 0;padding:12px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);">
            <span style="font-weight:600;font-size:14px;">Số lượng khách</span>
            <div class="qty-stepper">
              <button type="button" id="tour-qty-dec" aria-label="Giảm khách">−</button>
              <span id="tour-qty-val">${guestCount}</span>
              <button type="button" id="tour-qty-inc" aria-label="Tăng khách">+</button>
            </div>
          </div>

          <div class="summary-row summary-total" style="border-top:none;padding-top:0;margin-top:0;margin-bottom:16px;">
            <span>Tạm tính</span>
            <span class="price-text" id="tour-total-price">${formatVND(tour.price * guestCount)}</span>
          </div>

          <button type="button" class="btn btn-primary btn-lg" id="book-tour-btn" style="width:100%;">
            Chọn Tour • Lưu vào Giỏ Hàng
          </button>

          <div id="tour-added-feedback"></div>
        </aside>
      </div>
    `;

    const coverImg = document.getElementById('tour-detail-cover');
    if (coverImg) {
      coverImg.addEventListener('error', () => handleImageError(coverImg, tour.title));
    }

    // Accordion handlers
    const items = root.querySelectorAll('.itinerary-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.itinerary-trigger');
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        trigger.querySelector('.chevron').textContent = isOpen ? '−' : '+';
      });
    });

    const toggleAllBtn = document.getElementById('toggle-all-days');
    let allExpanded = false;
    toggleAllBtn.addEventListener('click', () => {
      allExpanded = !allExpanded;
      items.forEach((item) => {
        item.classList.toggle('open', allExpanded);
        const trig = item.querySelector('.itinerary-trigger');
        trig.setAttribute('aria-expanded', String(allExpanded));
        trig.querySelector('.chevron').textContent = allExpanded ? '−' : '+';
      });
      toggleAllBtn.textContent = allExpanded ? 'Thu gọn tất cả' : 'Mở rộng tất cả';
    });

    // Quantity handlers
    document.getElementById('tour-qty-dec').addEventListener('click', () => {
      if (guestCount > 1) {
        guestCount -= 1;
        updateGuestUI();
      }
    });

    document.getElementById('tour-qty-inc').addEventListener('click', () => {
      if (guestCount < 20) {
        guestCount += 1;
        updateGuestUI();
      }
    });

    // Add to Cart handler
    document.getElementById('book-tour-btn').addEventListener('click', () => {
      addToCart({
        cartItemId: `tour_${tour.id}`,
        type: 'tour',
        itemId: tour.id,
        title: tour.title,
        subtitle: `${tour.travelAgency} • ${tour.durationText}`,
        departDate: tour.departDate,
        unitPrice: tour.price,
        quantity: guestCount,
        meta: {
          airline: airline.name,
          aircraft: tour.aircraft,
          duration: tour.flightDuration,
          route: `${tour.fromCode} → ${tour.toCode}`
        }
      });

      const feedback = document.getElementById('tour-added-feedback');
      feedback.innerHTML = `
        <div class="added-banner" style="margin-top:14px;padding:12px 14px;">
          <div style="font-size:13px;">
            <strong>✓ Đã lưu tour vào Giỏ Hàng!</strong>
          </div>
          <a href="cart.html" class="btn btn-primary btn-sm" style="width:100%;">Xem Giỏ Hàng →</a>
        </div>
      `;

      showToast(
        'Đã thêm tour vào giỏ hàng',
        `${tour.title} (${guestCount} khách)`,
        'cart.html',
        'Đi tới Giỏ Hàng →'
      );
    });
  }

  function updateGuestUI() {
    document.getElementById('tour-qty-val').textContent = String(guestCount);
    document.getElementById('tour-total-price').textContent = formatVND(tour.price * guestCount);
  }

  renderPage();
});
