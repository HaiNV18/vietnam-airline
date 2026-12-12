/* ==========================================================================
   Tours Listing & Filter Logic (js/tours.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  window.VNA_COMMON.renderHeaderAndFooter('tours');

  const { AIRLINES, TOURS } = window.VNA_DATA;
  const {
    formatVND,
    formatDateVN,
    getQueryParams,
    getAirlineById,
    matchesTimeSlot,
    handleImageError
  } = window.VNA_COMMON;

  const sortSelect = document.getElementById('tour-filter-sort');
  const airlinesBox = document.getElementById('tour-filter-airlines');
  const resultsList = document.getElementById('tours-results-list');
  const countEl = document.getElementById('tours-count');
  const chipsEl = document.getElementById('active-tour-chips');
  const resetBtn = document.getElementById('reset-tour-filters');
  const sidebarEl = document.getElementById('tour-filter-sidebar');
  const mobileToggleBtn = document.getElementById('mobile-tour-filter-btn');

  const highlightedTourId = getQueryParams().get('tourId') || '';

  function populateAirlineCheckboxes() {
    airlinesBox.innerHTML = AIRLINES.map(
      (airline) => `
      <label class="filter-check">
        <input type="checkbox" name="tourAirline" value="${airline.id}" />
        <img class="mini-logo" src="${airline.logo}" alt="${airline.name}" />
        <span>${airline.name}</span>
      </label>
    `
    ).join('');
  }

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(
      (el) => el.value
    );
  }

  function renderActiveChips(airlines, timeSlots) {
    const chips = [];
    if (airlines.length) {
      chips.push(airlines.map((id) => getAirlineById(id).name).join(', '));
    }
    if (timeSlots.length) {
      chips.push(`Giờ cất cánh: ${timeSlots.join(', ')}`);
    }
    chipsEl.innerHTML = chips
      .map((text) => `<span class="badge badge-primary">${text}</span>`)
      .join('');
  }

  function filterAndRenderTours() {
    const sortVal = sortSelect.value;
    const selectedAirlines = getCheckedValues('tourAirline');
    const selectedTimeSlots = getCheckedValues('tourTimeSlot');

    renderActiveChips(selectedAirlines, selectedTimeSlots);

    let filtered = TOURS.filter((tour) => {
      if (selectedAirlines.length && !selectedAirlines.includes(tour.airlineId)) return false;
      if (
        selectedTimeSlots.length &&
        !selectedTimeSlots.some((slot) => matchesTimeSlot(tour.departTime, slot))
      ) {
        return false;
      }
      return true;
    });

    if (sortVal === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (highlightedTourId) {
      // Bring highlighted tour from homepage to top when sort is default
      filtered.sort((a, b) =>
        a.id === highlightedTourId ? -1 : b.id === highlightedTourId ? 1 : 0
      );
    }

    countEl.innerHTML = `Tìm thấy <span>${filtered.length}</span> tour du lịch`;

    if (filtered.length === 0) {
      resultsList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🗺</div>
          <h3>Không tìm thấy tour phù hợp</h3>
          <p>Không có tour nào khớp với bộ lọc hiện tại. Hãy thử chọn khung giờ hoặc hãng hàng không khác.</p>
          <button type="button" class="btn btn-primary" id="empty-tour-reset">Đặt lại bộ lọc</button>
        </div>
      `;
      const btn = document.getElementById('empty-tour-reset');
      if (btn) btn.addEventListener('click', resetAllFilters);
      return;
    }

    resultsList.innerHTML = filtered
      .map((tour) => {
        const airline = getAirlineById(tour.airlineId);
        const isHighlighted = highlightedTourId && tour.id === highlightedTourId;

        return `
          <article class="tour-list-card ${isHighlighted ? 'highlighted' : ''}" id="tour-card-${tour.id}">
            <a href="tour-detail.html?id=${encodeURIComponent(tour.id)}" class="tour-list-thumb">
              <img
                src="${tour.thumbnail}"
                alt="${tour.title}"
                width="600"
                height="400"
                data-fallback-label="${tour.title}"
              />
            </a>

            <div class="tour-list-body">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="badge badge-primary">${tour.durationText}</span>
                <span class="badge badge-neutral">${tour.travelAgency}</span>
                ${isHighlighted ? '<span class="badge badge-success">Đang xem từ Trang chủ</span>' : ''}
              </div>

              <h3>
                <a href="tour-detail.html?id=${encodeURIComponent(tour.id)}">${tour.title}</a>
              </h3>

              <div class="tour-info-rows">
                <span class="tour-airline-inline">
                  <img src="${airline.logo}" alt="${airline.name}" />
                  <span>${airline.name}</span>
                </span>
                <span>📅 Ngày cất cánh: <strong>${formatDateVN(tour.departDate)}</strong></span>
                <span>🕒 Giờ bay: <strong>${tour.departTime}</strong> (${tour.flightDuration})</span>
                <span>✈ ${tour.fromCity} (${tour.fromCode}) → ${tour.toCity} (${tour.toCode})</span>
              </div>

              <div class="flight-meta-tags">
                ${tour.services.map((s) => `<span class="badge badge-neutral">${s}</span>`).join('')}
              </div>
            </div>

            <div class="tour-list-price-col">
              <div>
                <div class="tour-price-label">Giá trọn gói / khách</div>
                <div class="price-text flight-price-amount">${formatVND(tour.price)}</div>
              </div>
              <a href="tour-detail.html?id=${encodeURIComponent(tour.id)}" class="btn btn-primary btn-sm">
                Chọn tour →
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    resultsList.querySelectorAll('img[data-fallback-label]').forEach((img) => {
      img.addEventListener('error', () => handleImageError(img, img.dataset.fallbackLabel));
    });
  }

  function resetAllFilters() {
    sortSelect.value = 'default';
    document
      .querySelectorAll('#tour-filter-sidebar input[type="checkbox"]')
      .forEach((cb) => (cb.checked = false));
    filterAndRenderTours();
  }

  populateAirlineCheckboxes();
  sidebarEl.addEventListener('change', filterAndRenderTours);
  resetBtn.addEventListener('click', resetAllFilters);

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', () => {
      sidebarEl.classList.toggle('open');
    });
  }

  filterAndRenderTours();
});
