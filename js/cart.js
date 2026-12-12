/* ==========================================================================
   Cart State Management (localStorage)
   Key: vna_travel_cart
   ========================================================================== */

window.VNA_CART = (function () {
  const STORAGE_KEY = 'vna_travel_cart';

  function getCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      // Ignore storage quota errors
    }
    updateCartBadge();
  }

  function addToCart(newItem) {
    const cart = getCart();
    const qtyToAdd = Math.max(1, Number(newItem.quantity) || 1);
    const existing = cart.find((item) => item.cartItemId === newItem.cartItemId);

    if (existing) {
      existing.quantity += qtyToAdd;
    } else {
      cart.push({
        ...newItem,
        quantity: qtyToAdd
      });
    }
    saveCart(cart);
    return cart;
  }

  function updateQuantity(cartItemId, delta) {
    const cart = getCart();
    const target = cart.find((item) => item.cartItemId === cartItemId);
    if (!target) return cart;

    target.quantity = Math.max(1, target.quantity + delta);
    saveCart(cart);
    return cart;
  }

  function removeFromCart(cartItemId) {
    const cart = getCart().filter((item) => item.cartItemId !== cartItemId);
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
    return [];
  }

  function getTotalCount() {
    return getCart().reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  }

  function getTotalAmount() {
    return getCart().reduce(
      (sum, item) => sum + (Number(item.unitPrice) || 0) * (Number(item.quantity) || 1),
      0
    );
  }

  function updateCartBadge() {
    const count = getTotalCount();
    const badges = document.querySelectorAll('[data-cart-badge]');
    badges.forEach((badge) => {
      badge.textContent = String(count);
    });
  }

  return {
    getCart,
    saveCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getTotalCount,
    getTotalAmount,
    updateCartBadge
  };
})();
