/* ==========================================================================
   Shared Layout (Header, Footer, Toast, Formatters, Fallbacks)
   ========================================================================== */

window.VNA_COMMON = (function () {
  function formatVND(amount) {
    const num = Number(amount) || 0;
    return num.toLocaleString('vi-VN') + ' ₫';
  }

  function formatDateVN(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function getQueryParams() {
    return new URLSearchParams(window.location.search);
  }

  function getAirlineById(airlineId) {
    const airlines = window.VNA_DATA ? window.VNA_DATA.AIRLINES : [];
    return airlines.find((a) => a.id === airlineId) || airlines[0];
  }

  function getAirportLabel(code) {
    const airports = window.VNA_DATA ? window.VNA_DATA.AIRPORTS : [];
    const found = airports.find((a) => a.code === code);
    return found ? `${found.city} (${found.code})` : code;
  }

  function matchesTimeSlot(timeStr, slotKey) {
    if (!timeStr || !slotKey) return true;
    const hour = parseInt(timeStr.split(':')[0], 10);
    if (Number.isNaN(hour)) return true;

    switch (slotKey) {
      case '00-06':
        return hour >= 0 && hour < 6;
      case '06-12':
        return hour >= 6 && hour < 12;
      case '12-18':
        return hour >= 12 && hour < 18;
      case '18-24':
        return hour >= 18 && hour <= 23;
      default:
        return true;
    }
  }

  function getTourFallbackDataUrl(titleText) {
    const safeTitle = (titleText || 'Vietnam Airlines Tour').replace(/[<>&"']/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E6F2F8"/>
          <stop offset="100%" stop-color="#006494"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="510" cy="85" r="45" fill="#FFFFFF" fill-opacity="0.25"/>
      <path d="M0 310 Q160 250 320 300 T600 280 L600 400 L0 400 Z" fill="#004D73" fill-opacity="0.35"/>
      <text x="36" y="340" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF">${safeTitle.slice(0, 34)}</text>
      <text x="36" y="370" font-family="Arial, sans-serif" font-size="14" fill="#E6F2F8">Vietnam Airlines Travel • 600x400</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function handleImageError(imgEl, label) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = '1';
    imgEl.src = getTourFallbackDataUrl(label);
  }

  function renderHeaderAndFooter(activePage) {
    const headerRoot = document.getElementById('site-header');
    if (headerRoot) {
      headerRoot.className = 'site-header';
      headerRoot.innerHTML = `
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="Vietnam Airlines Trang chủ">
            <img src="images/vietnam-airline-logo.webp" alt="Vietnam Airlines Logo" />
            <span>Vietnam Airlines</span>
          </a>

          <nav class="main-nav" id="main-nav" aria-label="Điều hướng chính">
            <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Trang chủ</a>
            <a href="flights.html" class="nav-link ${activePage === 'flights' ? 'active' : ''}">Chuyến bay</a>
            <a href="tours.html" class="nav-link ${activePage === 'tours' ? 'active' : ''}">Tour du lịch</a>
          </nav>

          <div class="header-actions">
            <a href="cart.html" class="cart-btn ${activePage === 'cart' ? 'active' : ''}" aria-label="Giỏ hàng">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span>Giỏ hàng</span>
              <span class="cart-badge" data-cart-badge>0</span>
            </a>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Mở menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      `;

      const menuBtn = document.getElementById('mobile-menu-btn');
      const mainNav = document.getElementById('main-nav');
      if (menuBtn && mainNav) {
        menuBtn.addEventListener('click', () => {
          mainNav.classList.toggle('open');
        });
      }
    }

    const footerRoot = document.getElementById('site-footer');
    if (footerRoot) {
      footerRoot.className = 'site-footer';
      footerRoot.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-logo">
                <img src="images/vietnam-airline-logo.webp" alt="Vietnam Airlines Logo" />
                <span>Vietnam Airlines</span>
              </a>
              <p>Đặt vé máy bay trực tuyến và tour du lịch trọn gói chất lượng cao cùng mạng bay đối tác hàng đầu.</p>
            </div>
            <div class="footer-col">
              <h4>Khám phá</h4>
              <ul>
                <li><a href="index.html">Trang chủ</a></li>
                <li><a href="flights.html">Tìm chuyến bay</a></li>
                <li><a href="tours.html">Tour du lịch nổi bật</a></li>
                <li><a href="cart.html">Giỏ hàng của bạn</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Hãng đối tác</h4>
              <ul>
                <li><a href="flights.html?airline=vietnam-airlines">Vietnam Airlines</a></li>
                <li><a href="flights.html?airline=vietjet-air">VietJet Air</a></li>
                <li><a href="flights.html?airline=singapore-airlines">Singapore Airlines</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Hỗ trợ khách hàng</h4>
              <ul>
                <li>Tổng đài: 1900 1100</li>
                <li>Email: support@vietnamairlines.example</li>
                <li>Phục vụ 24/7 trên toàn quốc</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 Vietnam Airlines Travel. Giao diện tĩnh HTML/CSS/JS thuần.</span>
            <span>Tông màu chủ đạo #006494</span>
          </div>
        </div>
      `;
    }

    if (window.VNA_CART) {
      window.VNA_CART.updateCartBadge();
    }
  }

  function showToast(title, description, actionHref, actionLabel) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.innerHTML = `
      <div>
        <div class="toast-title">${title}</div>
        <div class="toast-desc">${description}</div>
        ${actionHref ? `<a class="toast-action" href="${actionHref}">${actionLabel || 'Xem ngay →'}</a>` : ''}
      </div>
      <button type="button" aria-label="Đóng" style="color:#64748B;font-weight:700;">✕</button>
    `;

    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => toast.remove());

    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 4500);
  }

  return {
    formatVND,
    formatDateVN,
    getQueryParams,
    getAirlineById,
    getAirportLabel,
    matchesTimeSlot,
    getTourFallbackDataUrl,
    handleImageError,
    renderHeaderAndFooter,
    showToast
  };
})();
