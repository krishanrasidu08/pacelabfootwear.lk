const products = [
  {
    id: 1,
    name: "AeroGlide Runner",
    category: "Running",
    price: 12500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Urban Classic White",
    category: "Sneakers",
    price: 9800,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Velocity Pro Knit",
    category: "Running",
    price: 14200,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "StreetHype High-Top",
    category: "Sneakers",
    price: 15500,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Oxford Heritage Leather",
    category: "Formal",
    price: 16800,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Executive Derby Tan",
    category: "Formal",
    price: 14900,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80"
  }
];

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("stepup_cart")) || [];

function filterProducts(category, btn) {
  selectedCategory = category;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  if (btn) {
    btn.classList.add("active");
  }
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const searchInput = document.getElementById("search-input");
  const search = searchInput ? searchInput.value.trim().toLowerCase() : "";

  if (!grid) return;

  const filtered = products.filter((p) => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #6b7280; padding: 2rem;">No shoes found matching your filter or search.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (product) => `
      <div class="card">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="card-body">
          <span class="category-tag">${product.category}</span>
          <h3>${product.name}</h3>
          <div class="price">LKR ${product.price.toLocaleString()}</div>
          <div class="size-select">
            <label for="size-${product.id}">Size:</label>
            <select id="size-${product.id}">
              <option value="UK 6">UK 6</option>
              <option value="UK 7">UK 7</option>
              <option value="UK 8" selected>UK 8</option>
              <option value="UK 9">UK 9</option>
              <option value="UK 10">UK 10</option>
            </select>
          </div>
          <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const sizeEl = document.getElementById(`size-${productId}`);
  const size = sizeEl ? sizeEl.value : "UK 8";

  const existing = cart.find((item) => item.id === productId && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, size, qty: 1 });
  }

  saveAndRenderCart();
  toggleCart(true);
}

function updateQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveAndRenderCart();
}

function removeItem(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveAndRenderCart();
}

function saveAndRenderCart() {
  localStorage.setItem("stepup_cart", JSON.stringify(cart));

  const cartItemsEl = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartTotalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCountEl) cartCountEl.textContent = totalQty;
  if (cartTotalEl) cartTotalEl.textContent = `LKR ${totalPrice.toLocaleString()}`;

  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color: #6b7280; text-align: center; margin-top: 2rem;">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <small>Size: ${item.size} | LKR ${item.price.toLocaleString()}</small>
          <div class="qty-controls">
            <button onclick="updateQty(${idx}, -1)" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${idx}, 1)" aria-label="Increase quantity">+</button>
            <button onclick="removeItem(${idx})" style="margin-left: 0.5rem; width: auto; padding: 0 0.5rem; color: #dc2626;" aria-label="Remove item">Remove</button>
          </div>
        </div>
        <strong>LKR ${(item.price * item.qty).toLocaleString()}</strong>
      </div>
    `
    )
    .join("");
}

function toggleCart(forceOpen = false) {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("overlay");
  if (!drawer || !overlay) return;

  if (forceOpen) {
    drawer.classList.add("open");
    overlay.style.display = "block";
  } else {
    const isOpen = drawer.classList.toggle("open");
    overlay.style.display = isOpen ? "block" : "none";
  }
}

function openCheckout() {
  if (cart.length === 0) {
    alert("Please add at least one pair of shoes to your cart first!");
    return;
  }
  const drawer = document.getElementById("cart-drawer");
  const modal = document.getElementById("checkout-modal");
  const overlay = document.getElementById("overlay");

  if (drawer) drawer.classList.remove("open");
  if (modal) modal.style.display = "block";
  if (overlay) overlay.style.display = "block";
}

function closeAllModals() {
  const drawer = document.getElementById("cart-drawer");
  const modal = document.getElementById("checkout-modal");
  const overlay = document.getElementById("overlay");

  if (drawer) drawer.classList.remove("open");
  if (modal) modal.style.display = "none";
  if (overlay) overlay.style.display = "none";
}

function submitOrder(e) {
  e.preventDefault();
  const name = document.getElementById("cust-name")?.value.trim() || "Customer";
  const orderNum = Math.floor(1000 + Math.random() * 9000);

  alert(`Thank you, ${name}! Your order #SU-${orderNum} has been placed successfully.`);
  cart = [];
  saveAndRenderCart();

  const form = document.getElementById("checkout-form");
  if (form) form.reset();
  closeAllModals();
}

// Initialize store on page load
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  saveAndRenderCart();
});
