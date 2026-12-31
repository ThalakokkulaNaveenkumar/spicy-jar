const comboProducts = [
  // Veg Pickle Combos
  {
    id: 'combo-veg-trio',
    name: 'Classic Telangana Veg Trio',
    category: 'veg',
    mrp: 580,
    price: 510,
    items: ['Spicy Mango (500g)', 'Gongura (500g)', 'Tomato (500g)'],
    image: '../images/veg-trio.png'
  },
  {
    id: 'combo-veg-duo',
    name: 'Tangy & Fiery Duo',
    category: 'veg',
    mrp: 375,
    price: 330,
    items: ['Lemon Pickle (500g)', 'Green Chilli Pickle (500g)'],
    image: '../images/tangy-duo.png'
  },
  {
    id: 'combo-veg-lovers',
    name: 'Complete Veg Lovers Box',
    category: 'veg',
    mrp: 380,
    price: 330,
    items: ['Mango (100g)', 'Gongura (100g)', 'Lemon (100g)', 'Tomato (100g)', 'Green Chilli (100g)'],
    image: '../images/veg-lovers.png'
  },
  {
    id: 'combo-veg-stockup',
    name: 'Home Stock-Up Veg Pack',
    category: 'veg',
    mrp: 680,
    price: 600,
    items: ['Spicy Mango (1kg)', 'Gongura (500g)', 'Mixed Veg (500g)'],
    image: '../images/veg-stockup.png'
  },

  // Non-Veg Pickle Combos
  {
    id: 'combo-nonveg-trio',
    name: 'The Royal Non-Veg Trio',
    category: 'nonveg',
    mrp: 1720,
    price: 1500,
    items: ['Boneless Chicken (500g)', 'Mutton (500g)', 'Prawn (500g)'],
    image: '../images/nonveg-trio.png'
  },
  {
    id: 'combo-seafood-duo',
    name: 'Coastal Seafood Duo',
    category: 'nonveg',
    mrp: 1160,
    price: 1020,
    items: ['Prawn Pickle (500g)', 'Fish Pickle (500g)'],
    image: '../images/seafood-duo.png'
  },
  {
    id: 'combo-nonveg-sampler',
    name: 'Non-Veg Starter Sampler',
    category: 'nonveg',
    mrp: 790,
    price: 700,
    items: ['Chicken (100g)', 'Mutton (100g)', 'Prawn (100g)', 'Fish (100g)'],
    image: '../images/nonveg-sampler.png'
  },
  {
    id: 'combo-meat-lovers',
    name: 'Meat Lovers Pack',
    category: 'nonveg',
    mrp: 1350,
    price: 1200,
    items: ['Boneless Chicken (1kg)', 'Mutton Pickle (500g)'],
    image: '../images/meat-lovers.png'
  },

  // Spice Powder Combos
  {
    id: 'combo-podi-trio',
    name: 'Everyday Tiffin & Rice Trio',
    category: 'powder',
    mrp: 255,
    price: 225,
    items: ['Munagaku Podi (100g)', 'Karivepaku Podi (100g)', 'Vellulli Karam (100g)'],
    image: '../images/podi-trio.png'
  },
  {
    id: 'combo-podi-four',
    name: 'Complete 4-Podi Box',
    category: 'powder',
    mrp: 340,
    price: 295,
    items: ['Munagaku (100g)', 'Karivepaku (100g)', 'Avise Ginjala (100g)', 'Vellulli Karam (100g)'],
    image: '../images/podi-four.png'
  },
  {
    id: 'combo-podi-morning',
    name: 'Healthy Morning Duo',
    category: 'powder',
    mrp: 740,
    price: 650,
    items: ['Munagaku Karam Podi (500g)', 'Avise Ginjala Podi (500g)'],
    image: '../images/podi-morning.png'
  },

  // Mixed / Starter & Family Combos
  {
    id: 'combo-first-timer',
    name: 'First-Timer Tasting Box',
    category: 'family',
    mrp: 410,
    price: 360,
    items: ['Mango (100g)', 'Gongura (100g)', 'Boneless Chicken (100g)', 'Vellulli Karam (100g)'],
    image: '../images/first-timer.png'
  },
  {
    id: 'combo-allrounder',
    name: 'All-Rounder Kitchen Pack',
    category: 'family',
    mrp: 555,
    price: 490,
    items: ['Spicy Mango (500g)', 'Mixed Veg (500g)', 'Karivepaku (100g)', 'Vellulli Karam (100g)'],
    image: '../images/allrounder.png'
  },
  {
    id: 'combo-hostel-pack',
    name: 'Bachelor / Hostel Care Pack',
    category: 'family',
    mrp: 430,
    price: 380,
    items: ['Gongura (100g)', 'Tomato (100g)', 'Boneless Chicken (100g)', 'Munagaku Podi (100g)'],
    image: '../images/hostel-pack.png'
  },
  {
    id: 'combo-grand-family',
    name: 'Grand Andhra Family Box',
    category: 'family',
    mrp: 1800,
    price: 1550,
    items: ['Mango (500g)', 'Gongura (500g)', 'Chicken (500g)', 'Prawn (500g)', 'Karivepaku Podi (500g)'],
    image: '../images/grand-family.png'
  }
];

const comboCategoryOrder = [
  { key: 'veg', heading: 'Veg Pickle Combos' },
  { key: 'nonveg', heading: 'Non-Veg Pickle Combos' },
  { key: 'powder', heading: 'Spice Powder Combos' },
  { key: 'family', heading: 'Starter & Family Boxes' }
];

const comboCategoryStyles = {
  veg: { tagClass: 'tag-veg', label: 'Veg Combo' },
  nonveg: { tagClass: 'tag-nonveg', label: 'Non-Veg Combo' },
  powder: { tagClass: 'tag-powder', label: 'Podi Combo' },
  family: { tagClass: 'tag-family', label: 'Family & Starter' }
};

let currentComboCategory = 'all';
let currentComboSearch = '';

function addComboToCart(comboId) {
  const combo = comboProducts.find(c => c.id === comboId);
  if (!combo) return;

  const cartId = `${combo.id}-pack`;
  const cart = getCart();
  const existing = cart.find(item => item.cartId === cartId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      cartId,
      name: combo.name,
      category: 'combo',
      weight: `Pack of ${combo.items.length}`,
      price: combo.price,
      image: combo.image,
      qty: 1
    });
  }

  saveCart(cart);
}

function createComboCardHTML(combo) {
  const { tagClass, label } = comboCategoryStyles[combo.category];
  const savings = combo.mrp - combo.price;
  const currency = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG.currency : '₹';

  return `
    <div class="combo-card">
      <div class="combo-img-wrap">
        <img src="${combo.image}" alt="${combo.name}" />
        <span class="save-badge">Save ${currency}${savings}</span>
      </div>
      <div class="card-body">
        <span class="card-tag ${tagClass}">${label}</span>
        <h3 class="card-title">${combo.name}</h3>
        <ul class="combo-items">
          ${combo.items.map(i => `<li>${i}</li>`).join('')}
        </ul>
        <div class="price-row">
          <span class="combo-price">${currency}${combo.price}</span>
          <span class="mrp-price">${currency}${combo.mrp}</span>
        </div>
        <button type="button" class="combo-add-btn" onclick="addComboToCart('${combo.id}')">Add Combo to Cart</button>
      </div>
    </div>
  `;
}

function renderCombos() {
  const container = document.getElementById('combo-grid');
  const noResults = document.getElementById('no-results');
  if (!container) return;

  const filtered = comboProducts.filter(combo => {
    const matchesCategory = currentComboCategory === 'all' || combo.category === currentComboCategory;
    const text = `${combo.name} ${combo.items.join(' ')}`.toLowerCase();
    const matchesSearch = text.includes(currentComboSearch);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = '';
    if (noResults) noResults.hidden = false;
    return;
  }

  if (noResults) noResults.hidden = true;

  const sections = comboCategoryOrder
    .map(({ key, heading }) => {
      const items = filtered.filter(c => c.category === key);
      if (items.length === 0) return '';
      return `
        <section class="category-group">
          <div class="category-heading-wrap">
            <h2 class="category-heading">${heading}</h2>
            <span class="gold-divider"></span>
          </div>
          <div class="category-grid">
            ${items.map(createComboCardHTML).join('')}
          </div>
        </section>
      `;
    })
    .filter(Boolean);

  container.innerHTML = sections.join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('combo-search');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      currentComboSearch = e.target.value.trim().toLowerCase();
      renderCombos();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentComboCategory = btn.dataset.category;
      renderCombos();
    });
  });

  renderCombos();
});