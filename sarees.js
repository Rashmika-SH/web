// ===== SAREE DATA =====
const sarees = [
  {
    id: 1,
    name: "Kanjivaram Crimson",
    type: "silk",
    label: "Silk",
    desc: "Rich crimson pure silk with golden zari border. Perfect for weddings and grand occasions.",
    price: 8499,
    original: 11000,
    emoji: "🔴",
    badge: "Bestseller",
    color: "#c0392b"
  },
  {
    id: 2,
    name: "Banarasi Moonlight",
    type: "banarasi",
    label: "Banarasi",
    desc: "Ivory Banarasi weave with intricate silver and gold brocade. A timeless classic.",
    price: 6999,
    original: 9500,
    emoji: "🌕",
    badge: "New",
    color: "#f0c040"
  },
  {
    id: 3,
    name: "Chanderi Blush",
    type: "chiffon",
    label: "Chiffon",
    desc: "Lightweight blush-pink chiffon with delicate floral prints. Ideal for day events.",
    price: 2499,
    original: null,
    emoji: "🌸",
    badge: null,
    color: "#ffb6c1"
  },
  {
    id: 4,
    name: "Mysore Midnight",
    type: "silk",
    label: "Silk",
    desc: "Deep navy Mysore silk with a contrast gold pallu. Elegance woven into every thread.",
    price: 7299,
    original: 9200,
    emoji: "🌌",
    badge: "Limited",
    color: "#1a237e"
  },
  {
    id: 5,
    name: "Bengal Cotton Bloom",
    type: "cotton",
    label: "Cotton",
    desc: "Breathable handloom cotton with vibrant block-print motifs. Perfect for daily wear.",
    price: 1299,
    original: null,
    emoji: "🌼",
    badge: null,
    color: "#f9a825"
  },
  {
    id: 6,
    name: "Banarasi Rose Gold",
    type: "banarasi",
    label: "Banarasi",
    desc: "Rose gold Banarasi with heavy brocade work. A showstopper for every celebration.",
    price: 9199,
    original: 12000,
    emoji: "🌹",
    badge: "Premium",
    color: "#b5651d"
  },
  {
    id: 7,
    name: "Linen Indigo Breeze",
    type: "cotton",
    label: "Cotton",
    desc: "Cool indigo linen saree with minimal geometric prints. Chic and comfortable.",
    price: 1799,
    original: null,
    emoji: "🫐",
    badge: null,
    color: "#3949ab"
  },
  {
    id: 8,
    name: "Organza Celestial",
    type: "chiffon",
    label: "Chiffon",
    desc: "Sheer organza with embroidered stars and moons. Inspired by the cosmos above.",
    price: 4599,
    original: 6000,
    emoji: "✨",
    badge: "Exclusive",
    color: "#7b1fa2"
  }
];

// ===== CART UTILITIES =====
function getCart() {
  return JSON.parse(localStorage.getItem('celestialCart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('celestialCart', JSON.stringify(cart));
  updateCartIcon();
}

function updateCartIcon() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  const els = document.querySelectorAll('#cartCount');
  els.forEach(el => el.textContent = total);
}

function addToCart(id, qty) {
  const saree = sarees.find(s => s.id === id);
  if (!saree) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty, name: saree.name, price: saree.price, emoji: saree.emoji, label: saree.label });
  }
  saveCart(cart);
  showToast(`"${saree.name}" added to cart!`);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = '✓ ' + msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== QUANTITY STATE (per card on sarees page) =====
const quantities = {};

function changeQty(id, delta) {
  if (!quantities[id]) quantities[id] = 1;
  quantities[id] = Math.max(1, quantities[id] + delta);
  const el = document.getElementById('qty-' + id);
  if (el) el.textContent = quantities[id];
}

// ===== RENDER SAREE CARDS =====
function renderSarees(filter = 'all') {
  const grid = document.getElementById('sareeGrid');
  if (!grid) return;

  const filtered = filter === 'all' ? sarees : sarees.filter(s => s.type === filter);

  grid.innerHTML = filtered.map(s => `
    <div class="saree-card" data-type="${s.type}">
      <div class="saree-img" style="background: linear-gradient(135deg, ${s.color}22, ${s.color}44);">
        ${s.badge ? `<div class="saree-badge">${s.badge}</div>` : ''}
        <span>${s.emoji}</span>
      </div>
      <div class="saree-body">
        <span class="saree-type">${s.label}</span>
        <h3 class="saree-name">${s.name}</h3>
        <p class="saree-desc">${s.desc}</p>
        <div class="saree-price">
          ₹${s.price.toLocaleString('en-IN')}
          ${s.original ? `<span class="original">₹${s.original.toLocaleString('en-IN')}</span>` : ''}
        </div>
        <div class="saree-actions">
          <div class="qty-control">
            <button class="qty-btn" onclick="changeQty(${s.id}, -1)">−</button>
            <span class="qty-value" id="qty-${s.id}">1</span>
            <button class="qty-btn" onclick="changeQty(${s.id}, 1)">+</button>
          </div>
          <button class="add-cart-btn" id="cartBtn-${s.id}" onclick="handleAddToCart(${s.id}, this)">
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // init quantities
  filtered.forEach(s => { if (!quantities[s.id]) quantities[s.id] = 1; });
}

function handleAddToCart(id, btn) {
  const qty = quantities[id] || 1;
  addToCart(id, qty);
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = '🛒 Add to Cart';
    btn.classList.remove('added');
  }, 1500);
}

function filterSarees(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSarees(type);
}

// ===== RENDER CART PAGE =====
function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const cartSummary = document.getElementById('cartSummary');
  const emptyCart = document.getElementById('emptyCart');
  const cartContainer = document.querySelector('.cart-container');
  if (!cartItems) return;

  const cart = getCart();
  if (cart.length === 0) {
    if (cartContainer) cartContainer.style.display = 'none';
    if (emptyCart) emptyCart.style.display = 'block';
    return;
  }
  if (emptyCart) emptyCart.style.display = 'none';
  if (cartContainer) cartContainer.style.display = 'grid';

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item" id="cartItem-${item.id}">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <span class="item-type">${item.label}</span>
        <h4>${item.name}</h4>
        <span class="item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
      </div>
      <div class="cart-item-qty">
        <div class="qty-control">
          <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">−</button>
          <span class="qty-value" id="cartQty-${item.id}">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">🗑️</button>
    </div>
  `).join('');

  renderCartSummary(cart, cartSummary);
}

function renderCartSummary(cart, container) {
  if (!container) return;
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 5000 ? 0 : 99;
  const total = subtotal + shipping;

  container.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal (${cart.reduce((s,i)=>s+i.qty,0)} items)</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#22c55e">FREE</span>' : '₹' + shipping}</span></div>
    <div class="summary-row total"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
    <div class="summary-actions">
      <a href="payment.html" class="btn-primary" style="text-align:center;">Proceed to Checkout →</a>
      <a href="sarees.html" class="btn-outline">Continue Shopping</a>
    </div>
    ${subtotal < 5000 ? `<p style="font-size:0.78rem;color:var(--text-muted);text-align:center;margin-top:0.75rem;">Add ₹${(5000 - subtotal).toLocaleString('en-IN')} more for FREE shipping!</p>` : ''}
  `;
}

function updateCartQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}

// ===== RENDER PAYMENT ORDER SUMMARY =====
function renderOrderSummary() {
  const orderItems = document.getElementById('orderItems');
  const orderTotals = document.getElementById('orderTotals');
  if (!orderItems) return;

  const cart = getCart();
  if (cart.length === 0) { window.location.href = 'sarees.html'; return; }

  orderItems.innerHTML = cart.map(item => `
    <div class="order-item">
      <div class="order-item-emoji">${item.emoji}</div>
      <div class="order-item-info">
        <h5>${item.name}</h5>
        <p>Qty: ${item.qty}</p>
      </div>
      <span class="order-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 5000 ? 0 : 99;
  const total = subtotal + shipping;

  orderTotals.innerHTML = `
    <div class="summary-row" style="margin-top:1rem;"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#22c55e">FREE</span>' : '₹' + shipping}</span></div>
    <div class="summary-row total"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
  `;
}

// ===== PAYMENT FLOW =====
function goToPayment(e) {
  e.preventDefault();
  document.getElementById('stepShipping').style.display = 'none';
  document.getElementById('stepPayment').style.display = 'block';
  document.getElementById('step1Dot').classList.remove('active');
  document.getElementById('step1Dot').classList.add('done');
  document.getElementById('step2Dot').classList.add('active');
}

function goBackToShipping() {
  document.getElementById('stepPayment').style.display = 'none';
  document.getElementById('stepShipping').style.display = 'block';
  document.getElementById('step2Dot').classList.remove('active');
  document.getElementById('step1Dot').classList.remove('done');
  document.getElementById('step1Dot').classList.add('active');
}

function placeOrder() {
  document.getElementById('stepPayment').style.display = 'none';
  document.getElementById('stepConfirm').style.display = 'block';
  document.getElementById('step2Dot').classList.remove('active');
  document.getElementById('step2Dot').classList.add('done');
  document.getElementById('step3Dot').classList.add('active');

  const name = document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value;
  const email = document.getElementById('payEmail').value;
  const orderId = 'CI-' + Math.random().toString(36).substr(2, 8).toUpperCase();

  document.getElementById('confirmName').textContent = name;
  document.getElementById('confirmEmail').textContent = email;
  document.getElementById('orderId').textContent = orderId;

  // Clear cart after order
  localStorage.removeItem('celestialCart');
  updateCartIcon();
}

function switchMethod(method) {
  document.querySelectorAll('.pay-method').forEach(el => el.classList.remove('active'));
  document.getElementById('cardDetails').style.display = 'none';
  document.getElementById('upiDetails').style.display = 'none';
  document.getElementById('codDetails').style.display = 'none';

  if (method === 'card') {
    document.getElementById('methodCard').classList.add('active');
    document.getElementById('cardDetails').style.display = 'block';
  } else if (method === 'upi') {
    document.getElementById('methodUPI').classList.add('active');
    document.getElementById('upiDetails').style.display = 'block';
  } else {
    document.getElementById('methodCOD').classList.add('active');
    document.getElementById('codDetails').style.display = 'block';
  }
}

function selectUPI(btn) {
  document.querySelectorAll('.upi-app').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

// Card number formatter
function formatCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

// Expiry formatter
function formatExpiry(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 3) v = v.substring(0, 2) + ' / ' + v.substring(2);
  input.value = v;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartIcon();
  if (document.getElementById('sareeGrid')) renderSarees();
  if (document.getElementById('cartItems')) renderCart();
  if (document.getElementById('orderItems')) renderOrderSummary();
});
