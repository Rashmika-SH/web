// =====================
// PRODUCT DATA
// =====================
const products = [
  { id: 1,  name: "Kanjivaram Pure Silk",   category: "Silk",      price: 8499,  originalPrice: 10999, discount: 23, emoji: "🔴", img: "imgs/kan.jpg",                    rating: 4.8, reviews: 312, badge: "sale",    fabric: "Pure Silk",         color: "Deep Red & Gold",     origin: "Kanchipuram, TN",   desc: "Stunning Kanjivaram pure silk with intricate zari work and a rich pallu. Perfect for weddings.",        featured: true  },
  { id: 2,  name: "Banarasi Brocade Silk",  category: "Banarasi",  price: 6299,  originalPrice: 7999,  discount: 21, emoji: "🟤", img: "imgs/Banarasi Brocade.webp",      rating: 4.7, reviews: 198, badge: "sale",    fabric: "Brocade Silk",      color: "Beige & Gold",        origin: "Varanasi, UP",      desc: "Timeless Banarasi with heavy brocade work and a lustrous gold border.",                                 featured: true  },
  { id: 3,  name: "Mysore Crepe Silk",      category: "Silk",      price: 5499,  originalPrice: null,  discount: 0,  emoji: "🟣", img: "imgs/Mysore Crepe.webp",          rating: 4.6, reviews: 145, badge: "new",     fabric: "Crepe Silk",        color: "Royal Purple",        origin: "Mysuru, Karnataka", desc: "Lightweight Mysore crepe silk with a subtle sheen. Great for formal occasions.",                        featured: true  },
  { id: 4,  name: "Bengal Cotton Handloom", category: "Cotton",    price: 1299,  originalPrice: 1699,  discount: 24, emoji: "🌼", img: "imgs/Bengal Cotton.webp",         rating: 4.5, reviews: 420, badge: "sale",    fabric: "Handloom Cotton",   color: "Yellow & Red",        origin: "West Bengal",       desc: "Breathable handloom cotton with vibrant block-print motifs. Ideal for everyday wear.",                  featured: true  },
  { id: 5,  name: "Chanderi Ivory Silk",    category: "Chanderi",  price: 3499,  originalPrice: 4500,  discount: 22, emoji: "🌸", rating: 4.7, reviews: 87,  badge: "sale",    fabric: "Chanderi Silk",     color: "Ivory & Gold",        origin: "Chanderi, MP",      desc: "Sheer Chanderi silk with delicate zari motifs. Perfect for festivals and day events.",                  featured: false },
  { id: 6,  name: "Organza Embroidered",    category: "Designer",  price: 9199,  originalPrice: 12000, discount: 23, emoji: "✨", rating: 4.9, reviews: 63,  badge: "new",     fabric: "Organza",           color: "Blush Pink",          origin: "Surat, Gujarat",    desc: "Sheer organza with hand-embroidered florals. A showstopper for every celebration.",                    featured: false },
  { id: 7,  name: "Linen Indigo Weave",     category: "Cotton",    price: 1799,  originalPrice: null,  discount: 0,  emoji: "🫐", rating: 4.4, reviews: 231, badge: null,      fabric: "Linen",             color: "Indigo & White",      origin: "Coimbatore, TN",    desc: "Cool indigo linen saree with geometric prints. Chic and comfortable for summer.",                      featured: false },
  { id: 8,  name: "Patola Double Ikat",     category: "Silk",      price: 14999, originalPrice: 18500, discount: 19, emoji: "🎨", rating: 5.0, reviews: 42,  badge: "new",     fabric: "Pure Silk",         color: "Multicolor",          origin: "Patan, Gujarat",    desc: "Rare double-ikat Patola with centuries-old weaving tradition. A collector's piece.",                   featured: false },
  { id: 9,  name: "Bridal Kanjivaram Red",  category: "Bridal",    price: 18999, originalPrice: 24000, discount: 21, emoji: "👰", rating: 4.9, reviews: 78,  badge: "sale",    fabric: "Pure Silk",         color: "Red & Gold",          origin: "Kanchipuram, TN",   desc: "Heavy bridal Kanjivaram with gold zari border and opulent pallu. The ultimate bridal drape.",           featured: false },
  { id: 10, name: "Tussar Silk Natural",    category: "Silk",      price: 4299,  originalPrice: 5500,  discount: 22, emoji: "🌿", rating: 4.5, reviews: 109, badge: null,      fabric: "Tussar Silk",       color: "Natural Beige",       origin: "Jharkhand",         desc: "Earthy Tussar silk with natural texture and muted tones. Great for casual elegance.",                  featured: false },
  { id: 11, name: "Kota Doria Floral",      category: "Cotton",    price: 2199,  originalPrice: 2800,  discount: 21, emoji: "🌺", rating: 4.6, reviews: 167, badge: "sale",    fabric: "Kota Cotton",       color: "White & Pink",        origin: "Kota, Rajasthan",   desc: "Ultra-light Kota Doria with a checkered weave and delicate floral prints.",                            featured: false },
  { id: 12, name: "Banarasi Georgette",     category: "Banarasi",  price: 4999,  originalPrice: 6500,  discount: 23, emoji: "🏵️", rating: 4.7, reviews: 193, badge: "sale",    fabric: "Georgette",         color: "Navy & Gold",          origin: "Varanasi, UP",      desc: "Flowing Banarasi georgette with woven motifs. Lightweight yet regal.",                                 featured: false }
];

// =====================
// RESET ON PAGE LOAD
// =====================
localStorage.removeItem('sgCart');
localStorage.removeItem('sgWishlist');
localStorage.removeItem('sgTheme');

// =====================
// CART STATE
// =====================
let cart = [];
let wishlist = [];

function saveCart() {
  localStorage.setItem('sgCart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
  renderCartSidebar();
}

// =====================
// CART SIDEBAR
// =====================
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

function renderCartSidebar() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartEmptyEl = document.getElementById('cartEmpty');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    if (cartEmptyEl) cartEmptyEl.style.display = 'flex';
    if (cartFooterEl) cartFooterEl.style.display = 'none';
    cartItemsEl.innerHTML = '';
    cartItemsEl.appendChild(cartEmptyEl || createEmptyCartEl());
    return;
  }

  if (cartEmptyEl) cartEmptyEl.style.display = 'none';
  if (cartFooterEl) cartFooterEl.style.display = 'flex';

  const itemsHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.category}</p>
        <span class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeCartQty(${item.id}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeCartQty(${item.id}, 1)">+</button>
          <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');

  cartItemsEl.innerHTML = itemsHTML;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalEl = document.getElementById('cartTotal');
  const savingsEl = document.getElementById('cartSavings');
  if (totalEl) totalEl.textContent = '₹' + subtotal.toLocaleString('en-IN');

  const savings = cart.reduce((s, i) => {
    const p = products.find(p => p.id === i.id);
    return s + (p && p.originalPrice ? (p.originalPrice - p.price) * i.qty : 0);
  }, 0);
  if (savingsEl) savingsEl.textContent = savings > 0 ? `You save ₹${savings.toLocaleString('en-IN')}!` : '';
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  refreshProductButtons();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  refreshProductButtons();
}

function clearCart() {
  cart = [];
  saveCart();
  refreshProductButtons();
}

function addToCart(id, qty = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty, name: product.name, price: product.price, emoji: product.emoji, category: product.category });
  }
  saveCart();
  showToast(`"${product.name}" added to cart!`);
  refreshProductButtons();
}

// =====================
// WISHLIST
// =====================
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) wishlist.push(id);
  else wishlist.splice(idx, 1);
  localStorage.setItem('sgWishlist', JSON.stringify(wishlist));
  document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('active', wishlist.includes(id));
  });
}

// =====================
// TOAST
// =====================
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// =====================
// PRODUCT CARD RENDERER
// =====================
function createProductCard(p, showQty = true) {
  const inCart = cart.find(i => i.id === p.id);
  const inWish = wishlist.includes(p.id);
  const imgHTML = p.img
    ? `<img src="${p.img}" alt="${p.name}" class="product-card-img" />`
    : `<span>${p.emoji}</span>`;
  return `
    <div class="product-card" data-category="${p.category}" data-id="${p.id}">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? `${p.discount}% OFF` : 'NEW'}</span>` : ''}
        <button class="wishlist-btn ${inWish ? 'active' : ''}" data-id="${p.id}" onclick="toggleWishlist(${p.id})" aria-label="Wishlist">${inWish ? '❤️' : '🤍'}</button>
        ${imgHTML}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="product-category">${p.category} · ${p.fabric}</p>
        <div class="product-rating">
          <span class="stars">★★★★${p.rating >= 5 ? '★' : '☆'}</span>
          <span class="count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.originalPrice ? `<span class="price-original">₹${p.originalPrice.toLocaleString('en-IN')}</span><span class="price-discount">${p.discount}% off</span>` : ''}
        </div>
        ${showQty ? `
        <div class="card-qty-row" id="qtyRow-${p.id}">
          <div class="card-qty-control">
            <button class="qty-btn" onclick="changeCardQty(${p.id}, -1)">−</button>
            <span class="qty-display" id="cardQty-${p.id}">1</span>
            <button class="qty-btn" onclick="changeCardQty(${p.id}, 1)">+</button>
          </div>
          <button class="add-to-cart-btn ${inCart ? 'in-cart' : ''}" id="cartBtn-${p.id}"
            onclick="handleAddToCart(${p.id})">
            ${inCart ? '✓ In Cart' : '🛒 Add to Cart'}
          </button>
        </div>` : `
        <button class="add-to-cart-btn ${inCart ? 'in-cart' : ''}" id="cartBtn-${p.id}"
          onclick="handleAddToCart(${p.id})">
          ${inCart ? '✓ In Cart' : '🛒 Add to Cart'}
        </button>`}
      </div>
    </div>
  `;
}

// Per-card qty state
const cardQtys = {};
function changeCardQty(id, delta) {
  if (!cardQtys[id]) cardQtys[id] = 1;
  cardQtys[id] = Math.max(1, cardQtys[id] + delta);
  const el = document.getElementById('cardQty-' + id);
  if (el) el.textContent = cardQtys[id];
}

function handleAddToCart(id) {
  const qty = cardQtys[id] || 1;
  addToCart(id, qty);
  const btn = document.getElementById('cartBtn-' + id);
  if (btn) {
    btn.textContent = '✓ In Cart';
    btn.classList.add('in-cart');
  }
}

function refreshProductButtons() {
  products.forEach(p => {
    const btn = document.getElementById('cartBtn-' + p.id);
    const inCart = cart.find(i => i.id === p.id);
    if (btn) {
      btn.textContent = inCart ? '✓ In Cart' : '🛒 Add to Cart';
      btn.classList.toggle('in-cart', !!inCart);
    }
  });
}

// =====================
// FEATURED (Home page)
// =====================
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = products.filter(p => p.featured);
  grid.innerHTML = featured.map(p => createProductCard(p)).join('');
}

// =====================
// SHOP PAGE (services.html)
// =====================
let currentFilter = { category: 'all', sort: 'popular', search: '' };

function renderShop() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;

  let filtered = [...products];
  if (currentFilter.category !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === currentFilter.category.toLowerCase());
  }
  if (currentFilter.search) {
    const q = currentFilter.search.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  if (currentFilter.sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (currentFilter.sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (currentFilter.sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (currentFilter.sort === 'discount') filtered.sort((a, b) => b.discount - a.discount);

  const resultCount = document.getElementById('resultCount');
  if (resultCount) resultCount.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`;

  grid.innerHTML = filtered.length > 0
    ? filtered.map(p => createProductCard(p)).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--text-muted);">No sarees found matching your criteria.</div>`;

  // Handle URL param for category
  const urlParams = new URLSearchParams(window.location.search);
  const cat = urlParams.get('cat');
  if (cat) {
    const sel = document.getElementById('categoryFilter');
    if (sel) { sel.value = cat; currentFilter.category = cat; }
  }
}

function applyFilter() {
  const cat = document.getElementById('categoryFilter');
  const sort = document.getElementById('sortFilter');
  const search = document.getElementById('searchInput');
  if (cat) currentFilter.category = cat.value;
  if (sort) currentFilter.sort = sort.value;
  if (search) currentFilter.search = search.value;
  renderShop();
}

// =====================
// CHECKOUT (contact.html)
// =====================
function renderCheckout() {
  const itemsEl = document.getElementById('checkoutItems');
  const totalsEl = document.getElementById('checkoutTotals');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-checkout">Your cart is empty. <a href="services.html">Browse sarees →</a></p>`;
    if (totalsEl) totalsEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-img">${item.emoji}</div>
      <div>
        <h4>${item.name}</h4>
        <p>Qty: ${item.qty}</p>
      </div>
      <span class="item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const savings  = cart.reduce((s, i) => { const p = products.find(p => p.id === i.id); return s + (p && p.originalPrice ? (p.originalPrice - p.price) * i.qty : 0); }, 0);
  const shipping = subtotal >= 2999 ? 0 : 99;
  const total    = subtotal + shipping;

  if (totalsEl) totalsEl.innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
    ${savings > 0 ? `<div class="total-row discount"><span>You Save</span><span>−₹${savings.toLocaleString('en-IN')}</span></div>` : ''}
    <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:var(--green)">FREE</span>' : '₹' + shipping}</span></div>
    <div class="total-row grand"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
  `;
}

// =====================
// CHECKOUT STEPS
// =====================
function goToPaymentStep(e) {
  e.preventDefault();
  document.getElementById('shippingStep').style.display = 'none';
  document.getElementById('paymentStep').style.display = 'block';
  // update step indicators
  document.getElementById('coStep1').classList.remove('active');
  document.getElementById('coStep1').classList.add('done');
  document.getElementById('coStep2').classList.add('active');
}

function backToShipping() {
  document.getElementById('paymentStep').style.display = 'none';
  document.getElementById('shippingStep').style.display = 'block';
  document.getElementById('coStep2').classList.remove('active');
  document.getElementById('coStep1').classList.remove('done');
  document.getElementById('coStep1').classList.add('active');
}

function switchPayMethod(method) {
  // toggle active styles
  ['optUPI','optCard','optCOD','optEMI'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });
  const map = { upi:'optUPI', card:'optCard', cod:'optCOD', emi:'optEMI' };
  const opt = document.getElementById(map[method]);
  if (opt) opt.classList.add('active');

  // show/hide detail boxes
  ['upiDetails','cardDetails','codDetails','emiDetails'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const detailMap = { upi:'upiDetails', card:'cardDetails', cod:'codDetails', emi:'emiDetails' };
  const detail = document.getElementById(detailMap[method]);
  if (detail) detail.style.display = 'block';
}

function selectUpiApp(btn) {
  document.querySelectorAll('.upi-app-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function fmtCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function fmtExpiry(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 3) v = v.substring(0, 2) + ' / ' + v.substring(2);
  input.value = v;
}

function placeOrder() {
  const name  = (document.getElementById('checkoutFirstName')?.value || '') + ' ' +
                (document.getElementById('lname')?.value || '');
  const email = document.getElementById('checkoutEmail')?.value || '';
  const method = document.querySelector('input[name="payMethod"]:checked')?.value || 'upi';

  const methodLabels = { upi: '📱 UPI', card: '💳 Card', cod: '💵 Cash on Delivery', emi: '📅 EMI' };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 2999 ? 0 : 99;
  const cod = method === 'cod' ? 49 : 0;
  const total = subtotal + shipping + cod;

  // show processing spinner
  const proc = document.getElementById('processingOverlay');
  if (proc) proc.classList.add('open');

  setTimeout(() => {
    if (proc) proc.classList.remove('open');

    // populate confirm modal
    const orderId = 'SG-' + Math.random().toString(36).substr(2, 8).toUpperCase();
    const nameEl   = document.getElementById('orderName');
    const emailEl  = document.getElementById('orderEmail');
    const idEl     = document.getElementById('orderIdDisplay');
    const methEl   = document.getElementById('orderPayMethod');
    const amtEl    = document.getElementById('orderAmount');

    if (nameEl)  nameEl.textContent  = name.trim();
    if (emailEl) emailEl.textContent = email;
    if (idEl)    idEl.textContent    = orderId;
    if (methEl)  methEl.textContent  = methodLabels[method];
    if (amtEl)   amtEl.textContent   = '₹' + total.toLocaleString('en-IN');

    // show modal
    document.getElementById('confirmOverlay').classList.add('open');
    document.getElementById('confirmModal').classList.add('open');

    // clear cart
    cart = [];
    saveCart();
  }, 1800);
}

function closeConfirmModal() {
  document.getElementById('confirmOverlay').classList.remove('open');
  document.getElementById('confirmModal').classList.remove('open');
  window.location.href = 'index.html';
}

// keep old name as alias so nothing breaks
function closeOrderModal() { closeConfirmModal(); }

// =====================
// NEWSLETTER
// =====================
function subscribeNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('newsMsg');
  if (msg) msg.textContent = '🎉 You\'re subscribed! Your 10% discount code: WELCOME10';
  e.target.reset();
}

// =====================
// THEME TOGGLE
// =====================
function toggleTheme() {
  const body = document.body;
  const btn  = document.querySelector('.theme-toggle');
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  if (btn) btn.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('sgTheme', isDark ? 'dark' : 'light');
}

// =====================
// INIT
// =====================
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme
  const savedTheme = localStorage.getItem('sgTheme');
  const btn = document.querySelector('.theme-toggle');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    if (btn) btn.textContent = '☀️';
  } else {
    if (btn) btn.textContent = '🌙';
  }

  updateCartUI();
  renderCartSidebar();

  if (document.getElementById('featuredGrid'))  renderFeatured();
  if (document.getElementById('shopGrid'))      renderShop();
  if (document.getElementById('checkoutItems')) renderCheckout();
});
