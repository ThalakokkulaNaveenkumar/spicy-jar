const SITE_CONFIG = {
  businessName: 'Spicy Jar',
  whatsappNumber: '919876543210',
  currency: '₹',
  cartKey: 'spicyJarCart'
};

function getCart() {
  return JSON.parse(localStorage.getItem(SITE_CONFIG.cartKey)) || [];
}

function saveCart(cart) {
  localStorage.setItem(SITE_CONFIG.cartKey, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    countEl.textContent = getCart().reduce((sum, item) => sum + item.qty, 0);
  }
}

document.addEventListener('DOMContentLoaded', updateCartCount);