// ── PRODUCT DATA ──
const products = [
    { id: 1, name: "Wireless Headphones", cat: "electronics", price: 89.99, old: 129.99, rating: 4.8, reviews: 234, emoji: "🎧", bg: "#e3f2fd", badge: "sale" },
    { id: 2, name: "Running Sneakers", cat: "fashion", price: 64.99, old: null, rating: 4.6, reviews: 189, emoji: "👟", bg: "#fce4ec", badge: "new" },
    { id: 3, name: "Scented Candle Set", cat: "home", price: 34.99, old: 44.99, rating: 4.9, reviews: 312, emoji: "🕯️", bg: "#e8f5e9", badge: "hot" },
    { id: 4, name: "Yoga Mat Pro", cat: "sports", price: 49.99, old: null, rating: 4.7, reviews: 156, emoji: "🧘", bg: "#fff3e0", badge: "new" },
    { id: 5, name: "Face Serum Kit", cat: "beauty", price: 54.99, old: 74.99, rating: 4.8, reviews: 421, emoji: "✨", bg: "#f3e5f5", badge: "sale" },
    { id: 6, name: "Smart Watch", cat: "electronics", price: 199.99, old: 249.99, rating: 4.5, reviews: 98, emoji: "⌚", bg: "#e3f2fd", badge: "sale" },
    { id: 7, name: "Linen Shirt", cat: "fashion", price: 39.99, old: null, rating: 4.4, reviews: 77, emoji: "👔", bg: "#fce4ec", badge: null },
    { id: 8, name: "Throw Pillow Set", cat: "home", price: 29.99, old: 39.99, rating: 4.6, reviews: 203, emoji: "🛋️", bg: "#e8f5e9", badge: "sale" },
    { id: 9, name: "Resistance Bands", cat: "sports", price: 19.99, old: null, rating: 4.5, reviews: 334, emoji: "💪", bg: "#fff3e0", badge: "hot" },
    { id: 10, name: "Lip Gloss Collection", cat: "beauty", price: 24.99, old: null, rating: 4.7, reviews: 512, emoji: "💄", bg: "#f3e5f5", badge: "new" },
    { id: 11, name: "Bluetooth Speaker", cat: "electronics", price: 79.99, old: 99.99, rating: 4.6, reviews: 145, emoji: "🔊", bg: "#e3f2fd", badge: "sale" },
    { id: 12, name: "Denim Jacket", cat: "fashion", price: 89.99, old: null, rating: 4.8, reviews: 88, emoji: "🧥", bg: "#fce4ec", badge: "new" },
];


const ITEMS_PER_PAGE = 8;
let visibleCount = ITEMS_PER_PAGE;
let activeFilter = "all";
let cart = JSON.parse(localStorage.getItem("mystore_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("mystore_wish") || "[]");

// ── UTILS ──
function saveCart() { localStorage.setItem("mystore_cart", JSON.stringify(cart)); }

function saveWish() { localStorage.setItem("mystore_wish", JSON.stringify(wishlist)); }

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2800);
}

// ── RENDER PRODUCTS ──
function getFilteredProducts() {
    return activeFilter === "all" ? products : products.filter(p => p.cat === activeFilter);
}

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const filtered = getFilteredProducts();
    const toShow = filtered.slice(0, visibleCount);

    grid.innerHTML = toShow.map(p => `
    <div class="product-card fade-in" data-id="${p.id}">
      <div class="product-img" style="background:${p.bg}">
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : ""}
        <button class="product-wish ${wishlist.includes(p.id) ? "active" : ""}" data-id="${p.id}" title="Wishlist">
          <i class="${wishlist.includes(p.id) ? "fas" : "far"} fa-heart"></i>
        </button>
        <span style="font-size:4rem">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          ${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5 - Math.floor(p.rating))}
          <span>(${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">$${p.price.toFixed(2)}</span>
          ${p.old ? `<span class="price-old">$${p.old.toFixed(2)}</span>` : ""}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary add-to-cart" data-id="${p.id}">
            <i class="fas fa-bag-shopping"></i> Add
          </button>
          <button class="btn btn-outline quick-view" data-id="${p.id}">View</button>
        </div>
      </div>
    </div>
  `).join("");

  // Load more
  const btn = document.getElementById("loadMore");
  btn.style.display = filtered.length > visibleCount ? "inline-flex" : "none";

  // Trigger fade-in
  setTimeout(() => {
    grid.querySelectorAll(".fade-in").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 80);
    });
  }, 50);

  // Wishlist buttons
  grid.querySelectorAll(".product-wish").forEach(btn => {
    btn.addEventListener("click", toggleWishlist);
  });

  // Add to cart buttons
  grid.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", addToCart);
  });
}

// ── FILTER ──
document.getElementById("filterTabs").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  visibleCount = ITEMS_PER_PAGE;
  renderProducts();
});

// Load more
document.getElementById("loadMore").addEventListener("click", () => {
  visibleCount += ITEMS_PER_PAGE;
  renderProducts();
});

// ── CART ──
function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartBadge").textContent = count;
  document.getElementById("cartTotal").textContent = "$" + total.toFixed(2);

  const itemsEl = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p></div>`;
    footer.style.display = "none";
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-icon">${item.emoji}</div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price.toFixed(2)}</p>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn" data-id="${item.id}" data-action="dec">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-action="inc">+</button>
          <button class="cart-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `).join("");
    footer.style.display = "flex";

    itemsEl.querySelectorAll(".qty-btn").forEach(btn => btn.addEventListener("click", changeQty));
    itemsEl.querySelectorAll(".cart-remove").forEach(btn => btn.addEventListener("click", removeFromCart));
  }
  saveCart();
}

function addToCart(e) {
  const id = parseInt(e.currentTarget.dataset.id);
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  }
  updateCartUI();
  openCart();
  showToast(`✅ ${product.name} added to cart!`);
}

function changeQty(e) {
  const id = parseInt(e.currentTarget.dataset.id);
  const action = e.currentTarget.dataset.action;
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (action === "inc") item.qty++;
  else if (action === "dec") {
    item.qty--;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function removeFromCart(e) {
  const id = parseInt(e.currentTarget.dataset.id);
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  showToast("🗑️ Item removed from cart.");
}

document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  updateCartUI();
  showToast("🗑️ Cart cleared.");
});

function openCart() {
  document.getElementById("cartSidebar").classList.add("active");
  document.getElementById("cartOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartSidebar").classList.remove("active");
  document.getElementById("cartOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);

// ── WISHLIST ──
function toggleWishlist(e) {
  const id = parseInt(e.currentTarget.dataset.id);
  const icon = e.currentTarget.querySelector("i");
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    icon.className = "far fa-heart";
    e.currentTarget.classList.remove("active");
    showToast("💔 Removed from wishlist.");
  } else {
    wishlist.push(id);
    icon.className = "fas fa-heart";
    e.currentTarget.classList.add("active");
    showToast("❤️ Added to wishlist!");
  }
  document.getElementById("wishBadge").textContent = wishlist.length;
  saveWish();
}

// ── HERO SLIDER ──
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

function goToSlide(n) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

document.getElementById("heroNext").addEventListener("click", () => goToSlide(currentSlide + 1));
document.getElementById("heroPrev").addEventListener("click", () => goToSlide(currentSlide - 1));
dots.forEach(d => d.addEventListener("click", () => goToSlide(parseInt(d.dataset.index))));

let autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
document.querySelector(".hero").addEventListener("mouseenter", () => clearInterval(autoSlide));
document.querySelector(".hero").addEventListener("mouseleave", () => {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
});

// ── SEARCH ──
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchBar").classList.toggle("active");
  document.getElementById("searchInput").focus();
});

document.getElementById("searchBtn").addEventListener("click", () => {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!q) return;
  activeFilter = "all";
  const results = products.filter(p => p.name.toLowerCase().includes(q) || p.cat.includes(q));
  if (results.length === 0) {
    showToast(`No products found for "${q}"`);
    return;
  }
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  renderCustomProducts(results);
  showToast(`Found ${results.length} result(s) for "${q}"`);
  document.getElementById("searchBar").classList.remove("active");
});

function renderCustomProducts(list) {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = list.map(p => `
    <div class="product-card fade-in" data-id="${p.id}">
      <div class="product-img" style="background:${p.bg}">
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : ""}
        <button class="product-wish ${wishlist.includes(p.id) ? "active" : ""}" data-id="${p.id}">
          <i class="${wishlist.includes(p.id) ? "fas" : "far"} fa-heart"></i>
        </button>
        <span style="font-size:4rem">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5 - Math.floor(p.rating))}<span>(${p.reviews})</span></div>
        <div class="product-price">
          <span class="price-current">$${p.price.toFixed(2)}</span>
          ${p.old ? `<span class="price-old">$${p.old.toFixed(2)}</span>` : ""}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary add-to-cart" data-id="${p.id}"><i class="fas fa-bag-shopping"></i> Add</button>
          <button class="btn btn-outline quick-view" data-id="${p.id}">View</button>
        </div>
      </div>
    </div>
  `).join("");
  document.getElementById("loadMore").style.display = "none";
  setTimeout(() => grid.querySelectorAll(".fade-in").forEach((el, i) => setTimeout(() => el.classList.add("visible"), i * 80)), 50);
  grid.querySelectorAll(".product-wish").forEach(btn => btn.addEventListener("click", toggleWishlist));
  grid.querySelectorAll(".add-to-cart").forEach(btn => btn.addEventListener("click", addToCart));
}

// ── CATEGORY CLICK ──
document.querySelectorAll(".cat-card").forEach(card => {
  card.addEventListener("click", () => {
    const cat = card.dataset.cat;
    activeFilter = cat;
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.filter === cat);
    });
    visibleCount = ITEMS_PER_PAGE;
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

// ── NAV HAMBURGER ──
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

// Close mobile menu on link click
document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("active"));
});

// ── ANNOUNCEMENT CLOSE ──
document.getElementById("annClose").addEventListener("click", () => {
  document.querySelector(".announcement-bar").style.display = "none";
});

// ── SCROLL: navbar shadow + back-to-top ──
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 10);
  document.getElementById("backToTop").classList.toggle("visible", window.scrollY > 400);
});
document.getElementById("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ── PROMO FORM ──
document.getElementById("promoBtn").addEventListener("click", () => {
  const email = document.getElementById("promoEmail").value.trim();
  const msg = document.getElementById("promoMsg");
  if (!email || !email.includes("@")) {
    msg.textContent = "⚠️ Please enter a valid email address.";
    msg.style.color = "#fbbf24";
    return;
  }
  msg.textContent = "🎉 You're subscribed! Check your inbox for your 20% off code.";
  msg.style.color = "#86efac";
  document.getElementById("promoEmail").value = "";
});

// ── CONTACT FORM ──
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const msg = document.getElementById("formMsg");
  if (!name || !email || !message) {
    msg.textContent = "⚠️ Please fill in all required fields.";
    msg.style.color = "var(--danger)";
    return;
  }
  msg.textContent = `✅ Thanks ${name}! We'll get back to you within 24 hours.`;
  msg.style.color = "var(--success)";
  document.getElementById("contactForm").reset();
});

// ── SCROLL FADE-IN OBSERVER ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.1 });

document.querySelectorAll(".trust-item, .cat-card, .testi-card, .contact-inner").forEach(el => {
  el.classList.add("fade-in");
  observer.observe(el);
});

// ── ACTIVE NAV LINK ON SCROLL ──
const sections = document.querySelectorAll("section[id], div.cta-section");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

// ── INIT ──
renderProducts();
updateCartUI();
document.getElementById("wishBadge").textContent = wishlist.length;