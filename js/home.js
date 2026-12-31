const featuredProducts = [
  {
    id: 'veg-mango',
    name: 'Spicy Mango Pickle',
    category: 'veg',
    prices: { '100g': 60, '500g': 190, '1kg': 280 },
    image: '../images/mango.png'
  },
  {
    id: 'veg-gongura',
    name: 'Gongura Pickle',
    category: 'veg',
    prices: { '100g': 95, '500g': 200, '1kg': 300 },
    image: '../images/gongura.png'
  },
  {
    id: 'nonveg-chicken',
    name: 'Boneless Chicken Pickle',
    category: 'nonveg',
    prices: { '100g': 170, '500g': 450, '1kg': 700 },
    image: '../images/chicken.png'
  },
  {
    id: 'mixed-veg',
    name: 'Mixed Veg Pickle',
    category: 'mixed',
    prices: { '100g': 110, '500g': 200, '1kg': 450 },
    image: '../images/mixed.png'
  }
];

const categoryStyles = {
  veg: { tagClass: 'tag-veg', label: 'Veg', btnClass: 'btn-green' },
  nonveg: { tagClass: 'tag-nonveg', label: 'Non-Veg', btnClass: 'btn-red' },
  mixed: { tagClass: 'tag-combo', label: 'Mixed', btnClass: 'btn-combo' }
};

function getCart() {
  return JSON.parse(localStorage.getItem('spicyJarCart')) || [];
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    countEl.textContent = getCart().reduce((sum, item) => sum + item.qty, 0);
  }
}

function changeWeight(productId, weight, btnEl) {
  const product = featuredProducts.find(p => p.id === productId);
  if (!product) return;

  const card = btnEl.closest('.product-card');
  card.querySelectorAll('.weight-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  card.querySelector('.card-price').textContent = `₹${product.prices[weight]}`;
  card.dataset.selectedWeight = weight;
}

function addToCart(productId, btnEl) {
  const product = featuredProducts.find(p => p.id === productId);
  if (!product) return;

  const card = btnEl.closest('.product-card');
  const weight = card.dataset.selectedWeight || '500g';
  const cartId = `${product.id}-${weight}`;
  const cart = getCart();
  const existing = cart.find(item => item.cartId === cartId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      cartId,
      name: product.name,
      category: product.category,
      weight,
      price: product.prices[weight],
      image: product.image,
      qty: 1
    });
  }

  localStorage.setItem('spicyJarCart', JSON.stringify(cart));
  updateCartCount();
}

function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;

  grid.innerHTML = featuredProducts.map(item => {
    const { tagClass, label, btnClass } = categoryStyles[item.category];

    return `
      <div class="product-card" data-selected-weight="500g">
        <img src="${item.image}" alt="${item.name}" />
        <div class="card-body">
          <span class="card-tag ${tagClass}">${label}</span>
          <h3 class="card-title">${item.name}</h3>
          <div class="weight-options">
            <button type="button" class="weight-btn" onclick="changeWeight('${item.id}', '100g', this)">100g</button>
            <button type="button" class="weight-btn active" onclick="changeWeight('${item.id}', '500g', this)">500g</button>
            <button type="button" class="weight-btn" onclick="changeWeight('${item.id}', '1kg', this)">1kg</button>
          </div>
          <p class="card-price">₹${item.prices['500g']}</p>
          <button class="btn ${btnClass}" onclick="addToCart('${item.id}', this)">Add to Cart</button>
        </div>
      </div>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  updateCartCount();
});