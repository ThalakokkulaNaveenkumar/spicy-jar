const menuProducts = [
  {
    id: 'veg-mango',
    name: 'Spicy Mango Pickle',
    category: 'veg',
    description: 'Traditional Andhra avakaya made with raw mangoes, mustard, and red chili.',
    prices: { '100g': 60, '500g': 190, '1kg': 280 },
    image: '../images/mango.png'
  },
  {
    id: 'veg-gongura',
    name: 'Gongura Pickle',
    category: 'veg',
    description: 'Tangy and fiery sorrel leaves slow-cooked with garlic and tempered spices.',
    prices: { '100g': 95, '500g': 200, '1kg': 300 },
    image: '../images/gongura.png'
  },
  {
    id: 'veg-lemon',
    name: 'Lemon Pickle',
    category: 'veg',
    description: 'Sun-cured tangy lemons infused with fenugreek, chili, and rock salt.',
    prices: { '100g': 70, '500g': 180, '1kg': 320 },
    image: '../images/lemon.png'
  },
  {
    id: 'veg-tomato',
    name: 'Tomato Pickle',
    category: 'veg',
    description: 'Rich, savory tomato pachadi tempered with curry leaves and garlic.',
    prices: { '100g': 75, '500g': 190, '1kg': 340 },
    image: '../images/tomato.png'
  },
  {
    id: 'veg-chilli',
    name: 'Green Chilli Pickle',
    category: 'veg',
    description: 'Bold and crunchy green chillies pickled with roasted spices and lemon juice.',
    prices: { '100g': 80, '500g': 195, '1kg': 350 },
    image: '../images/greenchilli.png'
  },
  {
    id: 'nonveg-chicken',
    name: 'Boneless Chicken Pickle',
    category: 'nonveg',
    description: 'Tender boneless chicken pieces spiced with authentic Andhra garam masala.',
    prices: { '100g': 170, '500g': 450, '1kg': 700 },
    image: '../images/chicken.png'
  },
  {
    id: 'nonveg-mutton',
    name: 'Mutton Pickle',
    category: 'nonveg',
    description: 'Succulent slow-cooked mutton preserved in rich, fiery cold-pressed oil.',
    prices: { '100g': 220, '500g': 650, '1kg': 1200 },
    image: '../images/mutton.png'
  },
  {
    id: 'nonveg-prawn',
    name: 'Prawn Pickle',
    category: 'nonveg',
    description: 'Crispy coastal-style prawns coated in bold garlic and red chili masala.',
    prices: { '100g': 210, '500g': 620, '1kg': 1150 },
    image: '../images/prawn.png'
  },
  {
    id: 'nonveg-fish',
    name: 'Fish Pickle',
    category: 'nonveg',
    description: 'Boneless spiced fish chunks blended with tangy tamarind and mustard oil.',
    prices: { '100g': 190, '500g': 540, '1kg': 980 },
    image: '../images/fish.png'
  },
  {
    id: 'mixed-veg',
    name: 'Mixed Veg Pickle',
    category: 'mixed',
    description: 'Crunchy medley of seasonal vegetables tossed in aromatic homemade masala.',
    prices: { '100g': 110, '500g': 200, '1kg': 450 },
    image: '../images/mixed.png'
  },
  {
    id: 'powder-moringa',
    name: 'Munagaku Karam Podi (Moringa)',
    category: 'powder',
    description: 'Sun-dried moringa leaves roasted with lentils, garlic, and red chillies.',
    prices: { '100g': 90, '500g': 380, '1kg': 720 },
    image: '../images/munagaku_podi.png'
  },
  {
    id: 'powder-karivepaku',
    name: 'Karivepaku Podi (Curry Leaf)',
    category: 'powder',
    description: 'Aromatic curry leaf spice powder ideal for hot rice, ghee, and idli.',
    prices: { '100g': 80, '500g': 340, '1kg': 640 },
    image: '../images/karivepaku_podi.png'
  },
  {
    id: 'powder-kandi',
    name: 'Kandi Podi (Roasted Dal)',
    category: 'powder',
    description: 'Classic Andhra lentil powder slow-roasted with cumin and dried chillies.',
    prices: { '100g': 75, '500g': 310, '1kg': 590 },
    image: '../images/kandi-podi.png'
  },
  {
    id: 'powder-vellulli',
    name: 'Vellulli Karam (Garlic Spice)',
    category: 'powder',
    description: 'Fiery pounded garlic and red chilli podi with toasted coriander seeds.',
    prices: { '100g': 85, '500g': 360, '1kg': 680 },
    image: '../images/vellulli_karam.png'
  }
];

const categoryOrder = [
  { key: 'veg', heading: 'Veg Pickles' },
  { key: 'nonveg', heading: 'Non-Veg Pickles' },
  { key: 'mixed', heading: 'Mixed Pickles' },
  { key: 'powder', heading: 'Spice Powders' }
];

const categoryStyles = {
  veg: { tagClass: 'tag-veg', label: 'Veg', btnClass: 'btn-green' },
  nonveg: { tagClass: 'tag-nonveg', label: 'Non-Veg', btnClass: 'btn-red' },
  mixed: { tagClass: 'tag-combo', label: 'Mixed', btnClass: 'btn-combo' },
  powder: { tagClass: 'tag-powder', label: 'Powder', btnClass: 'btn-gold' }
};

let currentCategory = 'all';
let currentSearch = '';

function changeWeight(productId, weight, btnEl) {
  const product = menuProducts.find(p => p.id === productId);
  if (!product) return;

  const card = btnEl.closest('.product-card');
  card.querySelectorAll('.weight-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  card.querySelector('.card-price').textContent = `${SITE_CONFIG.currency}${product.prices[weight]}`;
  card.dataset.selectedWeight = weight;
}

function addToCart(productId, btnEl) {
  const product = menuProducts.find(p => p.id === productId);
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

  saveCart(cart);
}

function createCardHTML(item) {
  const { tagClass, label, btnClass } = categoryStyles[item.category];
  return `
    <div class="product-card" data-selected-weight="500g">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-body">
        <span class="card-tag ${tagClass}">${label}</span>
        <h3 class="card-title">${item.name}</h3>
        <p class="card-desc">${item.description}</p>
        <div class="weight-options">
          <button type="button" class="weight-btn" onclick="changeWeight('${item.id}', '100g', this)">100g</button>
          <button type="button" class="weight-btn active" onclick="changeWeight('${item.id}', '500g', this)">500g</button>
          <button type="button" class="weight-btn" onclick="changeWeight('${item.id}', '1kg', this)">1kg</button>
        </div>
        <p class="card-price">${SITE_CONFIG.currency}${item.prices['500g']}</p>
        <button type="button" class="btn ${btnClass}" onclick="addToCart('${item.id}', this)">Add to Cart</button>
      </div>
    </div>
  `;
}

function renderMenu() {
  const container = document.getElementById('menu-grid');
  const noResults = document.getElementById('no-results');
  if (!container) return;

  const filtered = menuProducts.filter(item => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(currentSearch) ||
      item.description.toLowerCase().includes(currentSearch);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = '';
    if (noResults) noResults.hidden = false;
    return;
  }

  if (noResults) noResults.hidden = true;

  const sections = categoryOrder
    .map(({ key, heading }) => {
      const items = filtered.filter(item => item.category === key);
      if (items.length === 0) return '';
      return `
        <section class="category-group">
          <div class="category-heading-wrap">
            <h2 class="category-heading">${heading}</h2>
            <span class="gold-divider"></span>
          </div>
          <div class="category-grid">
            ${items.map(createCardHTML).join('')}
          </div>
        </section>
      `;
    })
    .filter(Boolean);

  container.innerHTML = sections.join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      currentSearch = e.target.value.trim().toLowerCase();
      renderMenu();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderMenu();
    });
  });

  renderMenu();
});