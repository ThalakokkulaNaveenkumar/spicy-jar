document.addEventListener('DOMContentLoaded', () => {
  const FREE_DELIVERY_THRESHOLD = 999;
  const DELIVERY_FEE = 60;

  const emptyCartEl = document.getElementById('empty-cart');
  const cartLayoutEl = document.getElementById('cart-layout');
  const cartItemsEl = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('summary-subtotal');
  const deliveryEl = document.getElementById('summary-delivery');
  const deliveryNoteEl = document.getElementById('free-delivery-note');
  const totalEl = document.getElementById('summary-total');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const checkoutBtn = document.getElementById('checkout-btn');

  function readCart() {
    try {
      if (typeof getCart === 'function') {
        const data = getCart();
        if (Array.isArray(data)) return data;
      }
    } catch (err) {
      console.warn('getCart() failed, falling back to localStorage:', err);
    }
    return JSON.parse(localStorage.getItem('cart') || '[]');
  }

  function writeCart(cart) {
    try {
      if (typeof saveCart === 'function') {
        saveCart(cart);
      } else {
        localStorage.setItem('cart', JSON.stringify(cart));
      }
    } catch (err) {
      console.warn('saveCart() failed, saving directly:', err);
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    try {
      if (typeof updateCartCount === 'function') updateCartCount();
    } catch (err) {
      console.warn('updateCartCount() failed:', err);
    }

    const countEl = document.getElementById('cart-count');
    if (countEl) {
      countEl.textContent = cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    }

    if (typeof renderFloatingCartBar === 'function') renderFloatingCartBar();
  }

  function renderCart() {
    const cart = readCart();

    if (!cart.length) {
      if (cartItemsEl) cartItemsEl.innerHTML = '';
      if (subtotalEl) subtotalEl.textContent = '₹0';
      if (deliveryEl) deliveryEl.textContent = '₹0';
      if (totalEl) totalEl.textContent = '₹0';
      if (deliveryNoteEl) deliveryNoteEl.textContent = '';
      if (emptyCartEl) emptyCartEl.hidden = false;
      if (cartLayoutEl) cartLayoutEl.hidden = true;
      return;
    }

    if (emptyCartEl) emptyCartEl.hidden = true;
    if (cartLayoutEl) cartLayoutEl.hidden = false;

    let subtotal = 0;

    cartItemsEl.innerHTML = cart
      .map((item, idx) => {
        const qty = Number(item.qty) || 1;
        const price = Number(item.price) || 0;
        const lineTotal = price * qty;
        subtotal += lineTotal;

        const imgSrc = item.image || '../images/logo.png';
        const weightText = item.weight ? ` • ${item.weight}` : '';

        return `
          <div class="cart-item" data-index="${idx}">
            <img src="${imgSrc}" alt="${item.name}" class="cart-item-img" onerror="this.src='../images/logo.png'" />
            <div class="cart-item-info">
              <h3>${item.name}</h3>
              <p class="cart-item-meta">₹${price} each${weightText}</p>
              <div class="cart-item-price">₹${lineTotal}</div>
            </div>
            <div class="cart-item-actions">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-action="dec" data-index="${idx}">−</button>
                <span class="qty-value">${qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-index="${idx}">+</button>
              </div>
              <button type="button" class="remove-btn" data-action="remove" data-index="${idx}">Remove</button>
            </div>
          </div>
        `;
      })
      .join('');

    const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + delivery;

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (deliveryEl) deliveryEl.textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
    if (totalEl) totalEl.textContent = `₹${total}`;

    if (deliveryNoteEl) {
      deliveryNoteEl.textContent =
        delivery === 0
          ? 'You unlocked free delivery!'
          : `Add ₹${FREE_DELIVERY_THRESHOLD - subtotal} more for free delivery.`;
    }
  }

  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const index = Number(btn.dataset.index);
      const action = btn.dataset.action;
      const cart = readCart();
      if (!cart[index]) return;

      if (action === 'inc') {
        cart[index].qty = (Number(cart[index].qty) || 1) + 1;
      } else if (action === 'dec') {
        const nextQty = (Number(cart[index].qty) || 1) - 1;
        if (nextQty <= 0) {
          cart.splice(index, 1);
        } else {
          cart[index].qty = nextQty;
        }
      } else if (action === 'remove') {
        cart.splice(index, 1);
      }

      writeCart(cart);
      renderCart();
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      if (confirm('Clear all items from your cart?')) {
        writeCart([]);
        renderCart();
      }
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = readCart();
      if (!cart.length) return;

      const name = document.getElementById('cust-name').value.trim();
      const phone = document.getElementById('cust-phone').value.trim();
      const address = document.getElementById('cust-address').value.trim();

      if (!name || !phone || !address) {
        alert('Please fill in your name, phone number, and delivery address.');
        return;
      }

      const businessPhone =
        (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.phone) || '919346231922';
      const cleanPhone = businessPhone.replace(/\D/g, '');

      let subtotal = 0;
      const lines = cart.map((item, i) => {
        const qty = Number(item.qty) || 1;
        const price = Number(item.price) || 0;
        const lineTotal = price * qty;
        subtotal += lineTotal;
        const weight = item.weight ? ` (${item.weight})` : '';
        return `${i + 1}. ${item.name}${weight} x${qty} — ₹${lineTotal}`;
      });

      const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
      const total = subtotal + delivery;

      const message =
        `*New Spicy Jar Order*\n\n` +
        `${lines.join('\n')}\n\n` +
        `Subtotal: ₹${subtotal}\n` +
        `Delivery: ${delivery === 0 ? 'FREE' : `₹${delivery}`}\n` +
        `*Total: ₹${total}*\n\n` +
        `*Customer Details*\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Address: ${address}`;

      window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
    });
  }

  renderCart();
});