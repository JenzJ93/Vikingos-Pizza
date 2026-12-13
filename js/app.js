/**
 * Orquestador principal de eventos y UI - Vikingos Pizza v2.0
 */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof renderMenu === "function") renderMenu("Todas");
  if (typeof updateCart === "function") updateCart();

  // Filtros de categoría (HU-02)
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (typeof renderMenu === "function") renderMenu(btn.dataset.category);
    });
  });

  // Botones de promociones
  document.querySelectorAll(".promo-add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof addToCart === "function") {
        addToCart({
          key: `promo-${btn.dataset.name}`,
          name: btn.dataset.name,
          price: Number(btn.dataset.price),
          image: btn.dataset.img
        });
        document.getElementById("cartSidebar").classList.add("active");
      }
    });
  });

  // Abrir / cerrar carrito y modal checkout
  document.getElementById("floatingCartBtn")?.addEventListener("click", () => {
    document.getElementById("cartSidebar").classList.toggle("active");
  });
  document.getElementById("closeCartBtn")?.addEventListener("click", () => {
    document.getElementById("cartSidebar").classList.remove("active");
  });
  document.getElementById("openCheckoutBtn")?.addEventListener("click", () => {
    if (typeof cart !== "undefined" && cart.length === 0) {
      alert("Tu carrito está vacío. Agrega productos antes de finalizar.");
      return;
    }
    document.getElementById("checkoutModal").classList.add("active");
  });
  document.getElementById("closeCheckoutBtn")?.addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.remove("active");
  });

  // Validación Checkout (HU-01)
  const checkoutForm = document.getElementById("checkoutForm");
  checkoutForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = {
      name: document.getElementById("checkoutName"),
      phone: document.getElementById("checkoutPhone"),
      address: document.getElementById("checkoutAddress"),
      payment: document.getElementById("checkoutPayment")
    };
    const errorEls = {
      name: document.getElementById("nameError"),
      phone: document.getElementById("phoneError"),
      address: document.getElementById("addressError"),
      payment: document.getElementById("paymentError")
    };

    Object.keys(fields).forEach((k) => {
      fields[k].classList.remove("input-invalid");
      errorEls[k].textContent = "";
    });

    const validation = validateCheckoutData({
      name: fields.name.value,
      phone: fields.phone.value,
      address: fields.address.value,
      payment: fields.payment.value
    });

    if (!validation.isValid) {
      Object.keys(validation.errors).forEach((k) => {
        if (validation.errors[k]) {
          fields[k].classList.add("input-invalid");
          errorEls[k].textContent = validation.errors[k];
        }
      });
      return;
    }

    document.getElementById("checkoutModal").classList.remove("active");
    document.getElementById("cartSidebar").classList.remove("active");
    if (typeof clearCart === "function") clearCart();
    document.getElementById("successModal").classList.add("active");
    checkoutForm.reset();
  });

  document.getElementById("backHomeBtn")?.addEventListener("click", () => {
    document.getElementById("successModal").classList.remove("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});