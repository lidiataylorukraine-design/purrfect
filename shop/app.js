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
}

document.querySelectorAll(".product").forEach(button => {
    button.addEventListener("click", () => {
        const productId = Number(button.dataset.productId);
        addToCart(productId);
    });
});

updateCartCounter();