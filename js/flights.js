/* ==========================================================================
   Flights Listing & Filter Logic (js/flights.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  window.VNA_COMMON.renderHeaderAndFooter('flights');

  const { AIRPORTS, AIRLINES, FLIGHTS } = window.VNA_DATA;
  const {
    formatVND,
    formatDateVN,
    getQueryParams,
    getAirlineById,
    getAirportLabel,
    matchesTimeSlot
  } = window.VNA_COMMON;

  const sortSelect = document.getElementById('filter-sort');
  const fromSelect = document.getElementById('filter-from');
  const toSelect = document.getElementById('filter-to');
  const airlinesList = document.getElementById('filter-airlines-list');
  const resultsList = document.getElementById('flights-results-list');
  const countEl = document.getElementById('flights-count');
  const chipsEl = document.getElementById('active-flight-chips');
  const subtitleEl = document.getElementById('flight-route-subtitle');
  const resetBtn = document.getElementById('reset-flight-filters');
  const mobileToggleBtn = document.getElementById('mobile-filter-btn');
  const sidebarEl = document.getElementById('flight-filter-sidebar');

  let searchedDepartDate = '';

  // Populate route dropdowns
  function populateRouteFilters() {
    const opts = AIRPORTS.map(
      (ap) => `<option value="${ap.code}">${ap.city} (${ap.code})</option>`
    ).join('');
    fromSelect.innerHTML = `<option value="">Tất cả điểm đi</option>${opts}`;
    toSelect.innerHTML = `<option value="">Tất cả điểm đến</option>${opts}`;
  }

  // Populate airline checkboxes with logos
  function populateAirlineCheckboxes() {
    airlinesList.innerHTML = AIRLINES.map(
      (airline) => `
      <label class="filter-check">
        <input type="checkbox" name="airline" value="${airline.id}" />
        <img class="mini-logo" src="${airline.logo}" alt="${airline.name}" />
        <span>${airline.name}</span>
      </label>
    `
    ).join('');
  }

  // Read URL params and pre-fill controls
  function applyInitialQueryParams() {
    const params = getQueryParams();
    const from = params.get('from');
    const to = params.get('to');
    const tripType = params.get('tripType');
    const airline = params.get('airline');
    searchedDepartDate = params.get('departDate') || '';

    if (from) fromSelect.value = from;
    if (to) toSelect.value = to;

    if (tripType) {
      const tripCb = document.querySelector(`input[name="tripType"][value="${tripType}"]`);
      if (tripCb) tripCb.checked = true;
    }

    if (airline) {
      const airCb = document.querySelector(`input[name="airline"][value="${airline}"]`);
      if (airCb) airCb.checked = true;
    }

    if (from || to || airline) {
      const parts = [];
      if (from) parts.push(`Từ ${getAirportLabel(from)}`);
      if (to) parts.push(`đến ${getAirportLabel(to)}`);
      if (searchedDepartDate) parts.push(`• Ngày đi ${formatDateVN(searchedDepartDate)}`);
      if (airline) {
        const al = getAirlineById(airline);
        if (al) parts.push(`• Hãng ${al.name}`);
      }
      if (parts.length > 0) {
        subtitleEl.textContent = parts.join(' ');
      }
    }
  }

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(
      (el) => el.value
    );
  }

  function getSelectedCabin() {
    return document.querySelector('input[name="cabinClass"]:checked')?.value || 'all';
  }

  function getDisplayPrice(flight, cabinFilter) {
    if (cabinFilter === 'business') {
      return flight.fares.business.price;
    }
    return flight.fares.economy.price;
  }

  function renderActiveChips(state) {
    const chips = [];
    if (state.from) chips.push(`Đi: ${state.from}`);
    if (state.to) chips.push(`Đến: ${state.to}`);
    if (state.tripTypes.length) {
      chips.push(
        state.tripTypes.map((t) => (t === 'round-trip' ? 'Khứ hồi' : 'Một chiều')).join(', ')
      );
    }
    if (state.routeTypes.length) {
      chips.push(
        state.routeTypes.map((r) => (r === 'direct' ? 'Bay thẳng' : 'Nhiều thành phố')).join(', ')
      );
    }
    if (state.airlines.length) {
      chips.push(state.airlines.map((id) => getAirlineById(id).name).join(', '));
    }
    if (state.timeSlots.length) {
      chips.push(`Giờ bay: ${state.timeSlots.join(', ')}`);
    }
    if (state.cabin !== 'all') {
      chips.push(state.cabin === 'business' ? 'Hạng Thương gia' : 'Hạng Phổ thông');
    }

    chipsEl.innerHTML = chips
      .map((text) => `<span class="badge badge-primary">${text}</span>`)
      .join('');
  }

  function filterAndRenderFlights() {
    const state = {
      sort: sortSelect.value,
      from: fromSelect.value,
      to: toSelect.value,
      tripTypes: getCheckedValues('tripType'),
      routeTypes: getCheckedValues('routeType'),
      airlines: getCheckedValues('airline'),
      timeSlots: getCheckedValues('timeSlot'),
      cabin: getSelectedCabin()
    };

    renderActiveChips(state);

    let filtered = FLIGHTS.filter((flight) => {
      if (state.from && flight.fromCode !== state.from) return false;
      if (state.to && flight.toCode !== state.to) return false;
      if (state.tripTypes.length && !state.tripTypes.includes(flight.tripType)) return false;
      if (state.routeTypes.length && !state.routeTypes.includes(flight.routeType)) return false;
      if (state.airlines.length && !state.airlines.includes(flight.airlineId)) return false;
      if (
        state.timeSlots.length &&
        !state.timeSlots.some((slot) => matchesTimeSlot(flight.departTime, slot))
      ) {
        return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      filtered.sort((a, b) => getDisplayPrice(a, state.cabin) - getDisplayPrice(b, state.cabin));
    } else if (state.sort === 'price-desc') {
      filtered.sort((a, b) => getDisplayPrice(b, state.cabin) - getDisplayPrice(a, state.cabin));
    }

    countEl.innerHTML = `Tìm thấy <span>${filtered.length}</span> chuyến bay phù hợp`;

    if (filtered.length === 0) {
      resultsList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">✈</div>
          <h3>Không tìm thấy chuyến bay phù hợp</h3>
          <p>Không có chuyến bay nào khớp với tiêu chí lọc hiện tại. Hãy thử mở rộng tuyến bay hoặc xóa bộ lọc.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">Đặt lại bộ lọc</button>
        </div>
      `;
      const emptyReset = document.getElementById('empty-reset-btn');
      if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
      return;
    }

    const cabinLabel = state.cabin === 'business' ? 'Thương gia' : 'Phổ thông';
    const cabinParam = state.cabin === 'business' ? '&cabin=business' : '';

    resultsList.innerHTML = filtered
      .map((flight) => {
        const airline = getAirlineById(flight.airlineId);
        const price = getDisplayPrice(flight, state.cabin);
        const displayDate = searchedDepartDate || flight.departDate;
        const tripBadge = flight.tripType === 'round-trip' ? 'Vé khứ hồi' : 'Vé một chiều';

        return `
          <article class="flight-card">
            <div class="flight-airline-col">
              <img class="flight-airline-logo" src="${airline.logo}" alt="${airline.name}" />
              <div>
                <div class="flight-airline-name">${airline.name}</div>
                <div class="flight-code">${flight.flightNumber} • ${flight.aircraft}</div>
                <div class="flight-code">Ngày: ${formatDateVN(displayDate)}</div>
              </div>
            </div>

            <div class="flight-route-col">
              <div class="flight-times-row">
                <div class="flight-point">
                  <div class="flight-time">${flight.departTime}</div>
                  <div class="flight-airport">${flight.fromCity} (${flight.fromCode})</div>
                </div>

                <div class="flight-duration-line">
                  <div class="flight-duration-text">${flight.duration}</div>
                  <div class="flight-line-bar"></div>
                  <div class="flight-stop-label">${flight.stopInfo}</div>
                </div>

                <div class="flight-point" style="text-align:right;">
                  <div class="flight-time">${flight.arriveTime}</div>
                  <div class="flight-airport">${flight.toCity} (${flight.toCode})</div>
                </div>
              </div>

              <div class="flight-meta-tags">
                <span class="badge badge-primary">${tripBadge}</span>
                <span class="badge badge-neutral">Hạng ${cabinLabel}</span>
                ${flight.services
                  .map((s) => `<span class="badge badge-neutral">${s}</span>`)
                  .join('')}
              </div>
            </div>

            <div class="flight-price-col">
              <div>
                <div class="tour-price-label">Giá từ (${cabinLabel})</div>
                <div class="price-text flight-price-amount">${formatVND(price)}</div>
              </div>
              <a href="flight-detail.html?id=${encodeURIComponent(flight.id)}${cabinParam}" class="btn btn-primary btn-sm">
                Chọn chuyến bay →
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function resetAllFilters() {
    sortSelect.value = 'default';
    fromSelect.value = '';
    toSelect.value = '';
    searchedDepartDate = '';
    subtitleEl.textContent =
      'So sánh giá vé, thời gian bay và dịch vụ từ các hãng hàng không hàng đầu';
    document
      .querySelectorAll('#flight-filter-sidebar input[type="checkbox"]')
      .forEach((cb) => (cb.checked = false));
    const allCabin = document.querySelector('input[name="cabinClass"][value="all"]');
    if (allCabin) allCabin.checked = true;
    filterAndRenderFlights();
  }

  // Wire up events
  populateRouteFilters();
  populateAirlineCheckboxes();
  applyInitialQueryParams();

  sidebarEl.addEventListener('change', filterAndRenderFlights);
  resetBtn.addEventListener('click', resetAllFilters);

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', function () {
      sidebarEl.classList.toggle('open');
    });
  }

  filterAndRenderFlights();
});
