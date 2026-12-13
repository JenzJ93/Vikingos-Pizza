
/**
 * HU-02: Catálogo dinámico y filtro de categorías.
 * Responsable: Andrés Mauricio Quintero Salamanca.
 * Proyecto: Vikingos Pizza - Reingeniería v2.0.
 */

const products = [
    { id: 1, name: "Pizza Pepperoni", category: "Clásicas", price: 26000 },
    { id: 2, name: "Pizza Hawaiana", category: "Clásicas", price: 25000 },
    { id: 3, name: "Pizza Cuatro Quesos", category: "Gourmet", price: 34000 },
    { id: 4, name: "Pizza Carnes", category: "Gourmet", price: 36000 },
    { id: 5, name: "Combo Familiar", category: "Combos", price: 79900 },
    { id: 6, name: "Combo Dúo", category: "Combos", price: 42000 },
    { id: 7, name: "Limonada Natural", category: "Bebidas", price: 7500 },
    { id: 8, name: "Gaseosa Familiar", category: "Bebidas", price: 8500 }
];

const pizzaImage = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600";

function renderMenu(category = "Todas") {
    const grid = document.getElementById("productsGrid");

    const filteredProducts = category === "Todas"
        ? products
        : products.filter(product => product.category === category);

    grid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <img src="${pizzaImage}" alt="" 
                 ${product.category === "Bebidas" ? "hidden" : ""}>
            <div class="product-info">
                <span class="category-badge">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-price">
                    $${product.price.toLocaleString("es-CO")}
                </p>
                <button class="order-btn product-add-btn"
                        data-id="${product.id}">
                    AGREGAR AL CARRITO
                </button>
            </div>
        </article>
    `).join("");

    grid.querySelectorAll(".product-add-btn").forEach(button => {
        button.addEventListener("click", () => {
            const product = products.find(
                item => item.id === Number(button.dataset.id)
            );

            if (typeof addToCart !== "function") {
                alert("El módulo del carrito está pendiente de integración.");
                return;
            }

            addToCart({
                key: `product-${product.id}`,
                name: product.name,
                price: product.price,
                image: product.category === "Bebidas" ? "" : pizzaImage
            });

            document.getElementById("cartSidebar")
                .classList.add("active");
        });
    });
}
