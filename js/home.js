/* ==========================================================================
   Homepage Logic (js/home.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  window.VNA_COMMON.renderHeaderAndFooter('home');

  const { AIRPORTS, AIRLINES, TOURS } = window.VNA_DATA;
  const { formatVND, handleImageError } = window.VNA_COMMON;

  const fromSelect = document.getElementById('search-from');
  const toSelect = document.getElementById('search-to');
  const departInput = document.getElementById('search-depart-date');
  const returnInput = document.getElementById('search-return-date');
  const returnGroup = document.getElementById('return-date-group');
  const swapBtn = document.getElementById('swap-airports-btn');
  const searchForm = document.getElementById('home-flight-search-form');
  const tripRadios = document.querySelectorAll('input[name="tripType"]');

  // Populate airport dropdowns
  function populateAirports() {
    const allOptionFrom = '<option value="">Tất cả điểm xuất phát</option>';
    const allOptionTo = '<option value="">Tất cả điểm đến</option>';
    const optionsHtml = AIRPORTS.map(
      (ap) => `<option value="${ap.code}">${ap.city} (${ap.code})</option>`
    ).join('');

    fromSelect.innerHTML = allOptionFrom + optionsHtml;
    toSelect.innerHTML = allOptionTo + optionsHtml;

    fromSelect.value = 'HAN';
    toSelect.value = 'SGN';
  }

  // Set default dates
  function initDates() {
    departInput.value = '2026-12-20';
    returnInput.value = '2026-12-25';
    returnInput.min = departInput.value;

    departInput.addEventListener('change', function () {
      if (departInput.value) {
        returnInput.min = departInput.value;
        if (returnInput.value && returnInput.value < departInput.value) {
          returnInput.value = departInput.value;
        }
      }
    });
  }

  // Toggle return date based on tripType
  function syncTripTypeUI() {
    const selected = document.querySelector('input[name="tripType"]:checked')?.value || 'round-trip';
    if (selected === 'one-way') {
      returnInput.disabled = true;
      returnInput.value = '';
      returnGroup.style.opacity = '0.55';
    } else {
      returnInput.disabled = false;
      if (!returnInput.value) {
        returnInput.value = departInput.value || '2026-12-25';
      }
      returnGroup.style.opacity = '1';
    }
  }

  tripRadios.forEach((radio) => {
    radio.addEventListener('change', syncTripTypeUI);
  });

  if (swapBtn) {
    swapBtn.addEventListener('click', function () {
      const temp = fromSelect.value;
      fromSelect.value = toSelect.value;
      toSelect.value = temp;
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const tripType = document.querySelector('input[name="tripType"]:checked')?.value || 'round-trip';
      const params = new URLSearchParams();
      params.set('tripType', tripType);
      if (fromSelect.value) params.set('from', fromSelect.value);
      if (toSelect.value) params.set('to', toSelect.value);
      if (departInput.value) params.set('departDate', departInput.value);
      if (tripType === 'round-trip' && returnInput.value) {
        params.set('returnDate', returnInput.value);
      }
      window.location.href = `flights.html?${params.toString()}`;
    });
  }

  // Render 8 Featured Tours (600x400 thumbnails)
  function renderFeaturedTours() {
    const grid = document.getElementById('featured-tours-grid');
    if (!grid) return;

    const featured = TOURS.slice(0, 8);
    grid.innerHTML = featured
      .map(
        (tour) => `
      <a href="tours.html?tourId=${encodeURIComponent(tour.id)}" class="tour-card">
        <div class="tour-thumb-wrap">
          <img
            src="${tour.thumbnail}"
            alt="${tour.title}"
            width="600"
            height="400"
            loading="lazy"
            data-fallback-label="${tour.title}"
          />
          <span class="tour-duration-badge">${tour.durationText}</span>
        </div>
        <div class="tour-card-body">
          <div class="tour-agency">${tour.travelAgency}</div>
          <h3 class="tour-card-title">${tour.title}</h3>
          <div class="tour-card-footer">
            <div>
              <span class="tour-price-label">Giá trọn gói</span>
              <span class="price-text tour-price-value">${formatVND(tour.price)}</span>
            </div>
            <span class="badge badge-primary">Xem tour →</span>
          </div>
        </div>
      </a>
    `
      )
      .join('');

    grid.querySelectorAll('img[data-fallback-label]').forEach((img) => {
      img.addEventListener('error', () => handleImageError(img, img.dataset.fallbackLabel));
    });
  }

  // Render Partner Airlines Logos
  function renderPartnerAirlines() {
    const grid = document.getElementById('partner-airlines-grid');
    if (!grid) return;

    grid.innerHTML = AIRLINES.map(
      (airline) => `
      <a href="flights.html?airline=${encodeURIComponent(airline.id)}" class="airline-logo-card">
        <div class="airline-logo-box">
          <img src="${airline.logo}" alt="${airline.name}" />
        </div>
        <div>
          <h3>${airline.name}</h3>
          <p>${airline.tagline}</p>
        </div>
        <span class="badge badge-primary">Xem chuyến bay ${airline.code} →</span>
      </a>
    `
    ).join('');
  }

  populateAirports();
  initDates();
  syncTripTypeUI();
  renderFeaturedTours();
  renderPartnerAirlines();
});
