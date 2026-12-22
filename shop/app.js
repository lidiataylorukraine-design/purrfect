let cart = JSON.parse(localStorage.getItem("purrfect-cart")) || [];

function saveCart() {
    localStorage.setItem("purrfect-cart", JSON.stringify(cart));
}


function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCounter();

    // Google Analytics
    if (typeof gtag === "function") {
        gtag('event', 'add_to_cart', {
            currency: 'UAH',
            value: product.price,
            items: [{
                item_id: String(product.id),
                item_name: product.name,
                price: product.price,
                quantity: 1
            }]
        });
    }

    alert(`${product.name} added to cart!`);
}


function updateCartCounter() {
    const counter = document.getElementById("cart-counter");

    if (!counter) return;

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    counter.textContent = totalItems;

    if (typeof gtag === "function" && cart.length > 0) {
    gtag('event', 'view_cart', {
        currency: 'UAH',
        value: total,
        items: cart.map(item => ({
            item_id: String(item.id),
            item_name: item.name,
            price: item.price,
            quantity: item.quantity
        }))
    });
}
}

document.querySelectorAll(".product").forEach(button => {
    button.addEventListener("click", () => {
        const productId = Number(button.dataset.productId);
        addToCart(productId);
    });
});

updateCartCounter();

function renderCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) return;

    container.innerHTML = "<h2>Cart items</h2>";

    if (cart.length === 0) {
        container.innerHTML += "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" width="100">
                <h3>${item.name}</h3>
                <p>${item.price}₴ × ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    totalElement.textContent = total;

    updateCartCounter();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

function clearCart() {
    cart = [];

    saveCart();
    renderCart();
}