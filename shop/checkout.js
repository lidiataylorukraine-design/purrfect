const cart = JSON.parse(localStorage.getItem("purrfect-cart")) || [];

const itemsContainer = document.getElementById("checkout-items");
const totalElement = document.getElementById("checkout-total");

function displayOrder() {
    if (cart.length === 0) {
        itemsContainer.textContent = "Your cart is empty!";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemElement = document.createElement("p");

        itemElement.textContent =
            `${item.name} × ${item.quantity} = ${item.price * item.quantity}₴`;

        itemsContainer.appendChild(itemElement);

        total += item.price * item.quantity;
    });

    totalElement.textContent = total;
}

displayOrder();

document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const contact = document.getElementById("customer-contact").value;

    const order = {
        name: name,
        contact: contact,
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        pickup: "Office pickup"
    };

    console.log("New order:", order);

    document.getElementById("checkout-message").textContent =
        "Checkout form works! Email notifications are not configured yet.";

});