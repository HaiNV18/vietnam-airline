/* ==========================================================================
   Cart Page Logic (js/cart-page.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  window.VNA_COMMON.renderHeaderAndFooter('cart');

  const { formatVND, formatDateVN, showToast } = window.VNA_COMMON;
  const { getCart, updateQuantity, removeFromCart, clearCart, getTotalAmount, getTotalCount } =
    window.VNA_CART;

  const root = document.getElementById('cart-page-root');
  let completedOrder = null;

  function renderCart() {
    if (completedOrder) {
      root.innerHTML = `
        <div style="padding:36px 0 64px;">
          <div class="empty-state" style="border-style:solid;border-color:#86EFAC;background:#F0FDF4;">
            <div class="empty-state-icon">✓</div>
            <h2 style="color:#166534;margin-bottom:8px;">Đặt chỗ thành công!</h2>
            <p style="color:#15803D;max-width:560px;margin:0 auto 18px;">
              Cảm ơn <strong>${completedOrder.name}</strong> đã đặt dịch vụ tại Vietnam Airlines.
              Mã đặt chỗ của bạn là <strong>${completedOrder.code}</strong>.
              Tổng thanh toán: <strong>${formatVND(completedOrder.total)}</strong>.
            </p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
              <a href="index.html" class="btn btn-primary">Về Trang chủ</a>
              <a href="flights.html" class="btn btn-outline">Đặt thêm chuyến bay</a>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const items = getCart();

    if (items.length === 0) {
      root.innerHTML = `
        <div style="padding:36px 0 64px;">
          <div class="empty-state">
            <div class="empty-state-icon">🛒</div>
            <h3>Giỏ hàng của bạn đang trống</h3>
            <p>Hãy chọn chuyến bay hoặc tour du lịch yêu thích để lưu vào giỏ hàng.</p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
              <a href="flights.html" class="btn btn-primary">Tìm chuyến bay</a>
              <a href="tours.html" class="btn btn-outline">Khám phá tour du lịch</a>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const totalAmount = getTotalAmount();
    const totalCount = getTotalCount();

    root.innerHTML = `
      <div class="cart-layout">
        <div>
          <div class="results-toolbar">
            <div class="results-count">Bạn có <span>${items.length}</span> dịch vụ (${totalCount} hành khách) trong giỏ hàng</div>
            <button type="button" class="filter-reset-btn" id="clear-all-cart-btn">Xóa toàn bộ giỏ hàng</button>
          </div>

          <div class="cart-items-list">
            ${items
              .map((item) => {
                const isFlight = item.type === 'flight';
                const detailLink = isFlight
                  ? `flight-detail.html?id=${encodeURIComponent(item.itemId)}`
                  : `tour-detail.html?id=${encodeURIComponent(item.itemId)}`;
                const itemTotal = item.unitPrice * item.quantity;

                return `
                  <article class="cart-item-card">
                    <div class="cart-item-info">
                      <span class="badge ${isFlight ? 'badge-primary' : 'badge-success'}">
                        ${isFlight ? '✈ Vé máy bay' : '🗺 Tour du lịch'}
                      </span>
                      <h3><a href="${detailLink}">${item.title}</a></h3>
                      <div class="cart-item-meta">${item.subtitle}</div>
                      <div class="cart-item-meta">
                        Ngày khởi hành: <strong>${formatDateVN(item.departDate)}</strong>
                        ${item.meta && item.meta.aircraft ? ` • Máy bay: <strong>${item.meta.aircraft}</strong>` : ''}
                        ${item.meta && item.meta.duration ? ` • Thời gian bay: <strong>${item.meta.duration}</strong>` : ''}
                      </div>
                    </div>

                    <div class="cart-item-actions">
                      <div class="qty-stepper">
                        <button type="button" data-action="dec" data-id="${item.cartItemId}" aria-label="Giảm số lượng">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-action="inc" data-id="${item.cartItemId}" aria-label="Tăng số lượng">+</button>
                      </div>

                      <div style="text-align:right;min-width:130px;">
                        <div class="tour-price-label">${formatVND(item.unitPrice)} x ${item.quantity}</div>
                        <div class="price-text" style="font-size:17px;">${formatVND(itemTotal)}</div>
                      </div>

                      <button type="button" class="btn btn-ghost btn-sm" data-action="remove" data-id="${item.cartItemId}" style="color:var(--danger);">
                        Xóa
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Summary & Mock Checkout -->
        <aside class="cart-summary-card">
          <h2 style="font-size:18px;font-weight:800;margin-bottom:16px;">Tóm tắt thanh toán</h2>

          <div class="summary-row">
            <span>Số lượng dịch vụ</span>
            <strong>${items.length} mục</strong>
          </div>
          <div class="summary-row">
            <span>Tổng số hành khách</span>
            <strong>${totalCount} khách</strong>
          </div>
          <div class="summary-row">
            <span>Thuế &amp; phí sân bay</span>
            <strong style="color:var(--success);">Đã bao gồm</strong>
          </div>
          <div class="summary-row summary-total">
            <span>Tổng thanh toán</span>
            <span class="price-text" style="font-size:22px;">${formatVND(totalAmount)}</span>
          </div>

          <form id="checkout-form" style="margin-top:18px;display:flex;flex-direction:column;gap:12px;">
            <div>
              <label for="customer-name" class="form-label">Họ và tên liên hệ</label>
              <input type="text" id="customer-name" class="form-control" placeholder="Nguyễn Văn A" required />
            </div>
            <div>
              <label for="customer-phone" class="form-label">Số điện thoại</label>
              <input type="tel" id="customer-phone" class="form-control" placeholder="0901 234 567" required />
            </div>
            <div>
              <label for="customer-email" class="form-label">Email nhận vé / lịch trình</label>
              <input type="email" id="customer-email" class="form-control" placeholder="email@example.com" required />
            </div>
            <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:4px;">
              Xác nhận đặt chỗ
            </button>
          </form>
        </aside>
      </div>
    `;

    // Wire item actions
    root.querySelectorAll('button[data-action]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        if (action === 'inc') updateQuantity(id, 1);
        if (action === 'dec') updateQuantity(id, -1);
        if (action === 'remove') removeFromCart(id);
        renderCart();
      });
    });

    const clearBtn = document.getElementById('clear-all-cart-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        clearCart();
        renderCart();
      });
    }

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('customer-name').value.trim();
        const code = 'VNA-' + Math.floor(100000 + Math.random() * 900000);
        completedOrder = { name, code, total: totalAmount };
        clearCart();
        renderCart();
        showToast('Đặt chỗ thành công', `Mã đặt chỗ: ${code}`);
      });
    }
  }

  renderCart();
});
