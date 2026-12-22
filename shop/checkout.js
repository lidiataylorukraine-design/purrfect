
const form = document.getElementById("checkout-form");
const itemsContainer = document.getElementById("checkout-items");
const totalElement = document.getElementById("checkout-total");
const message = document.getElementById("checkout-message");

const cart = JSON.parse(localStorage.getItem("purrfect-cart")) || [];

function getTotal() {
    return cart.reduce((sum, item) => {
        return sum + Number(item.price) * (Number(item.quantity) || 1);
    }, 0);
}

function getAnalyticsItems() {
    return cart.map(item => ({
        item_id: String(item.id),
        item_name: item.name || item.title || "Product",
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1
    }));
}

function displayOrder() {
    itemsContainer.innerHTML = "";

    if (cart.length === 0) {
        itemsContainer.textContent = "Your cart is empty.";
        totalElement.textContent = "0 UAH";
        form.querySelector("button[type='submit']").disabled = true;
        return;
    }

    cart.forEach(item => {
        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;

        const line = document.createElement("p");

        line.textContent =
            `${item.name || item.title || "Product"} × ${quantity} - ${price * quantity} UAH`;

        itemsContainer.appendChild(line);
    });

    totalElement.textContent = `${getTotal()} UAH`;
}

// Track checkout initiation
if (cart.length > 0 && typeof gtag === "function") {
    gtag("event", "begin_checkout", {
        currency: "UAH",
        value: getTotal(),
        items: getAnalyticsItems()
    });
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (cart.length === 0) return;

    const button = form.querySelector("button[type='submit']");

    button.disabled = true;
    message.textContent = "Sending your order...";

    const orderDetails = cart.map(item => {
        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;

        return `${item.name || item.title || "Product"} × ${quantity} = ${price * quantity} UAH`;
    }).join("\n");

    const data = new FormData();

    data.append("Customer name", document.getElementById("customer-name").value);
    data.append("Phone number", document.getElementById("customer-contact").value);

    data.append("Delivery service", document.getElementById("delivery-service").value);
    data.append("City", document.getElementById("delivery-city").value);
    data.append("Post office / branch", document.getElementById("delivery-branch").value);

    data.append("Additional comments", document.getElementById("order-comment").value);

    data.append("Order", orderDetails);
    data.append("Product total", `${getTotal()} UAH`);

    try {
        const response = await fetch("https://formspree.io/f/mljnwrwr", {
            method: "POST",
            body: data,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            const transactionId = crypto.randomUUID();

            // Track successful order
            if (typeof gtag === "function") {
                gtag("event", "purchase", {
                    transaction_id: transactionId,
                    currency: "UAH",
                    value: getTotal(),
                    items: getAnalyticsItems()
                });
            }

            localStorage.removeItem("purrfect-cart");

            message.textContent =
                "Order submitted successfully! Thank you for shopping at Purrfect!";

            form.reset();
            itemsContainer.innerHTML = "";
            totalElement.textContent = "0 UAH";

        } else {
            message.textContent =
                "Something went wrong. Please try again.";

            button.disabled = false;
        }

    } catch (error) {
        message.textContent =
            "Could not connect. Check your internet and try again.";

        button.disabled = false;
    }
});

displayOrder();

function main() {
  return 'Hello, World!';
}

main();