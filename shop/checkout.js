const form = document.getElementById("checkout-form");
const itemsContainer = document.getElementById("checkout-items");
const totalElement = document.getElementById("checkout-total");
const message = document.getElementById("checkout-message");

const cart = JSON.parse(localStorage.getItem("purrfect-cart")) || [];

function displayOrder() {
    let total = 0;

    itemsContainer.innerHTML = "";

    if (cart.length === 0) {
        itemsContainer.textContent = "Your cart is empty.";
        totalElement.textContent = "0 UAH";
        form.querySelector("button[type='submit']").disabled = true;
        return;
    }

    cart.forEach(item => {
        const name = item.name || item.title || "Product";
        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;

        total += price * quantity;

        const line = document.createElement("p");
        line.textContent = `${name} × ${quantity} - ${price * quantity} UAH`;
        itemsContainer.appendChild(line);
    });

    totalElement.textContent = `${total} UAH`;
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (cart.length === 0) return;

    const button = form.querySelector("button[type='submit']");
    button.disabled = true;
    message.textContent = "Sending your order...";

    const name = document.getElementById("customer-name").value.trim();
    const contact = document.getElementById("customer-contact").value.trim();

    const total = cart.reduce((sum, item) => {
        return sum + (Number(item.price) || 0) * (Number(item.quantity) || 1);
    }, 0);

    const orderDetails = cart.map(item => {
        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;
        return `${item.name || item.title || "Product"} × ${quantity} = ${price * quantity} UAH`;
    }).join("\n");

    const data = new FormData();

    data.append("Customer name", name);
    data.append("Customer contact", contact);
    data.append("Order", orderDetails);
    data.append("Total", `${total} UAH`);
    data.append("Pickup method", "Office pickup");

    try {
        const response = await fetch("https://formspree.io/f/mljnwrwr", {
            method: "POST",
            body: data,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            localStorage.removeItem("purrfect-cart");

            message.textContent = "Order submitted successfully! Thank you for shopping at Purrfect!";

            form.reset();
            itemsContainer.innerHTML = "";
            totalElement.textContent = "0 UAH";
        } else {
            message.textContent = "Something went wrong. Please try again.";
            button.disabled = false;
        }

    } catch (error) {
        message.textContent = "Could not connect. Check your internet and try again.";
        button.disabled = false;
    }
});

displayOrder();