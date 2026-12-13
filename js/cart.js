// =========================================
// VIKINGOS PIZZA - CARRITO (HU-03 & HU-04)
// =========================================

const FREE_SHIPPING_MIN = 60000; // Domicilio gratis desde $60.000 COP
const SHIPPING_FEE = 6000;       // Valor domicilio cuando no aplica gratis

let cart = [];

function formatCOP(amount) {
  return "$" + Number(amount || 0).toLocaleString("es-CO");
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  if (sidebar) {
    sidebar.classList.toggle("active");
  }
}

// Obtiene tamaño y masa si existen controles en la página (HU-04)
function getSelectedOptions(triggerElement) {
  let size = "Mediana";
  let dough = "Tradicional";

  const scope = triggerElement
    ? triggerElement.closest(".product-card, .promo-card, .modal, section") || document
    : document;

  const sizeSelect = scope.querySelector("[data-size], select[name='size'], .size-select");
  const doughSelect = scope.querySelector("[data-dough], select[name='dough'], .dough-select");

  const activeSizeBtn = scope.querySelector("[data-size].active, .size-btn.active");
  const activeDoughBtn = scope.querySelector("[data-dough].active, .dough-btn.active");

  if (sizeSelect && sizeSelect.value) {
    size = sizeSelect.value;
  } else if (activeSizeBtn) {
    size = activeSizeBtn.dataset.size || activeSizeBtn.textContent.trim();
  }

  if (doughSelect && doughSelect.value) {
    dough = doughSelect.value;
  } else if (activeDoughBtn) {
    dough = activeDoughBtn.dataset.dough || activeDoughBtn.textContent.trim();
  }

  return { size, dough };
}

function addToCart(buttonOrObj, name, price, image, options = null) {
  // Soporte cuando menu.js o app.js envían un objeto { key, name, price, image }
  if (buttonOrObj && typeof buttonOrObj === "object" && !buttonOrObj.nodeType) {
    const itemKey = buttonOrObj.key || buttonOrObj.name;
    const existing = cart.find((item) => item.key === itemKey);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        key: itemKey,
        name: buttonOrObj.name,
        price: Number(buttonOrObj.price),
        image: buttonOrObj.image,
        size: buttonOrObj.size || "Estándar",
        dough: buttonOrObj.dough || "Tradicional",
        quantity: 1
      });
    }
    updateCart();
    return;
  }

  // Soporte cuando se envía como parámetros individuales
  const { size, dough } = options || getSelectedOptions(buttonOrObj);
  const itemKey = `${name}__${size}__${dough}`;

  const existing = cart.find((item) => item.key === itemKey);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      key: itemKey,
      name,
      price: Number(price),
      image,
      size,
      dough,
      quantity: 1
    });
  }

  updateCart();

  if (buttonOrObj) {
    const card = buttonOrObj.closest(".product-card");
    const message = card ? card.querySelector(".added-message") : null;
    if (message) {
      message.classList.add("show");
      setTimeout(() => {
        message.classList.remove("show");
      }, 1500);
    }
  }
}

function addPromoToCart(name, price, image) {
  addToCart(null, name, price, image, { size: "Promo", dough: "Estándar" });

  const sidebar = document.getElementById("cartSidebar");
  if (sidebar) {
    sidebar.classList.add("active");
  }
}

function calculateTotals() {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);

  const shipping =
    cart.length === 0 ? 0 : subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;

  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_MIN - subtotal);

  return { subtotal, shipping, total, count, remainingForFreeShipping };
}

function renderShippingSummary(cartFooter, { subtotal, shipping, remainingForFreeShipping }) {
  if (!cartFooter) return;

  let summaryBox = document.getElementById("cartSummaryBox");
  if (!summaryBox) {
    summaryBox = document.createElement("div");
    summaryBox.id = "cartSummaryBox";
    summaryBox.style.marginBottom = "15px";
    summaryBox.style.fontSize = "14px";
    summaryBox.style.lineHeight = "1.6";
    summaryBox.style.color = "#ccc";
    const totalEl = cartFooter.querySelector(".cart-total");
    cartFooter.insertBefore(summaryBox, totalEl);
  }

  if (cart.length === 0) {
    summaryBox.innerHTML = "";
    return;
  }

  const shippingText =
    shipping === 0
      ? `<strong style="color:#00c853;">GRATIS</strong>`
      : `<strong>${formatCOP(shipping)}</strong>`;

  const promoHint =
    shipping === 0
      ? `<div style="color:#00c853;font-size:12px;margin-top:4px;">✔ ¡Tienes domicilio gratis por compras desde ${formatCOP(FREE_SHIPPING_MIN)}!</div>`
      : `<div style="color:#ff9e44;font-size:12px;margin-top:4px;">Te faltan <strong>${formatCOP(remainingForFreeShipping)}</strong> para domicilio gratis (desde ${formatCOP(FREE_SHIPPING_MIN)}).</div>`;

  summaryBox.innerHTML = `
    <div>Subtotal: <strong>${formatCOP(subtotal)}</strong></div>
    <div>Domicilio: ${shippingText}</div>
    ${promoHint}
  `;
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const cartFooter = document.querySelector(".cart-footer");

  if (!cartItems || !cartCount || !cartTotal) return;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">Tu carrito está vacío</p>`;
    cartCount.innerText = "0";
    cartTotal.innerText = "$0";
    renderShippingSummary(cartFooter, {
      subtotal: 0,
      shipping: 0,
      total: 0,
      count: 0,
      remainingForFreeShipping: FREE_SHIPPING_MIN
    });
    return;
  }

  cart.forEach((item, index) => {
    const isMinQuantity = item.quantity <= 1;
    const itemSubtotal = item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <small style="color:#aaa;display:block;margin-top:4px;">
            Tamaño: ${item.size} · Masa: ${item.dough}
          </small>
          <div class="cart-price">
            ${formatCOP(itemSubtotal)}
          </div>
          <div class="quantity-controls">
            <button
              type="button"
              onclick="changeQuantity(${index}, -1)"
              ${isMinQuantity ? 'disabled title="Cantidad mínima: 1" style="opacity:0.45;cursor:not-allowed;"' : ""}
            >-</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="changeQuantity(${index}, 1)">+</button>
            <button
              type="button"
              class="remove-btn"
              onclick="removeItem(${index})"
              title="Eliminar producto"
            >🗑</button>
          </div>
        </div>
      </div>
    `;
  });

  const totals = calculateTotals();
  cartCount.innerText = String(totals.count);
  cartTotal.innerText = formatCOP(totals.total);
  renderShippingSummary(cartFooter, totals);
}

// Bloqueo de cantidad mínima 1: si quantity es 1 y se presiona "-", no baja a 0 ni borra el ítem
function changeQuantity(index, change) {
  const item = cart[index];
  if (!item) return;

  const nextQuantity = item.quantity + change;
  if (nextQuantity < 1) {
    item.quantity = 1;
    updateCart();
    return;
  }

  item.quantity = nextQuantity;
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function openCheckout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  const checkoutModal = document.getElementById("checkoutModal");
  if (checkoutModal) {
    checkoutModal.classList.add("active");
  }
}

function goHome() {
  const successModal = document.getElementById("successModal");
  if (successModal) {
    successModal.classList.remove("active");
  }
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}