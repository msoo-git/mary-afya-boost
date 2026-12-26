// Sample products and placeholder prices
const products = [
    {id: 1, name: "Spirulina", price: 2720, image: "images/spirulina.png"},
    {id: 2, name: "Deepsea Fish Oil", price: 3800, image: "images/deepsea.png"},
    {id: 3, name: "Cardio Power", price: 2600, image: "images/cardiopower.png"},
    {id: 4, name: "Zinc", price: 2400, image: "images/zinc.png"},
    {id: 5, name: "Ginko Biloba", price: 3150, image: "images/ginkobiloba.png"},
    {id: 6, name: "Multivitamin", price: 3300, image: "images/multivitamin.png"},
    {id: 7, name: "Eye Care", price: 3500, image: "images/eyecare.png"},
    {id: 8, name: "ProstaCare", price: 4410, image: "images/prostacare.png"}
// ];
]
let cart = []

// Display products
function displayProducts() {
    const container = document.getElementById("product-list");

    container.innerHTML = products.map(product => `
        <div class="product-card">

            ${product.image ? `<img src="${product.image}" alt="${product.name}" class="product-image">` : ""}
            <h3>${product.name}</h3>
            <p>Price: KSh ${product.price.toLocaleString()}</p>
            <button id="add-btn-${product.id}" onclick="addToCart(${product.id})">
    Add to Cart
</button>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (!existing) {
        cart.push({ ...product, quantity: 1 });
    }

    const button = document.getElementById(`add-btn-${id}`);
    button.textContent = "Added ✓";
    button.classList.add("added");

    const sound = new Audio("add-to-cart.mp3");
    sound.play().catch(() => {});

    updateCart();
}

// Update shopping cart
function updateCart() {
    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;

    const items = document.getElementById("cart-items");

    items.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name}</span>

<button onclick="changeQuantity(${item.id}, -1)">-</button>

<span>${item.quantity}</span>

<button onclick="changeQuantity(${item.id}, 1)">+</button>

<button onclick="removeItem(${item.id})">Remove</button>
        </div>
    `).join("");

   const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
);

document.getElementById("cart-total").textContent =
    `KSh ${total.toLocaleString()}`;
    const deliveryMethod = document.getElementById("delivery-method").value;

let deliveryFee = 0;

if (deliveryMethod === "Delivery") {
    deliveryFee = 300;
}

document.getElementById("delivery-fee").textContent =
    `Delivery fee: KSh ${deliveryFee.toLocaleString()}`;

document.getElementById("checkout-total").textContent =
    `Order total: KSh ${(total + deliveryFee).toLocaleString()}`; 
}

// Remove product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}
// Change product quantity
function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Open cart
function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

// Open checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    closeCart();
    document.getElementById("checkout-modal").style.display = "flex";
    const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
);
document.getElementById("delivery-method").addEventListener("change", updateDeliveryFee);

document.getElementById("customer-address").addEventListener("input", updateDeliveryFee);

document.getElementById("checkout-total").textContent =
    "Order total: KSh " + total.toLocaleString();

updateDeliveryFee();
}
function updateDeliveryFee() {
    const method = document.getElementById("delivery-method").value;
    const address = document.getElementById("customer-address").value.toLowerCase();

    let fee = 0;

   let note = "";

if (method === "Delivery") {
    if (address.includes("nyeri")) {
        fee = 100;
        note = "Delivery within Nyeri town: KSh 100";
    } else if (address.length > 0) {
        note = "Delivery fee will be confirmed based on your location.";
    }
}

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    document.getElementById("delivery-fee").textContent =
        "Delivery fee: KSh " + fee.toLocaleString();
        document.getElementById("delivery-note").textContent = note;

    document.getElementById("checkout-total").textContent =
        "Order total: KSh " + (total + fee).toLocaleString();
}
function closeCheckout() {
    document.getElementById("checkout-modal").style.display = "none";
}

// Process a demonstration order
document.getElementById("checkout-form").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const address = document.getElementById("customer-address").value.trim();
        const method = document.getElementById("delivery-method").value;

        if (!name || !phone || !address || !method) {
            alert("Please fill in all checkout details.");
            return;
        }

        if (!/^07\d{8}$/.test(phone) && !/^01\d{8}$/.test(phone)) {
            alert("Please enter a valid Kenyan phone number.");
            return;
        }

        document.getElementById("order-message").textContent =
            `Thank you ${name}! Your order details have been received successfully.This is a demonstration order.Our online payment and order processing system is not yet active.`;

        console.log({
            customer: name,
            phone: phone,
            delivery: method,
            products: cart
        });
        let orderDetails = cart.map(item =>
    `${item.name} x ${item.quantity} - KSh ${(item.price * item.quantity).toLocaleString()}`
).join("\n");

let message = `NEW ORDER - MARY AFYA BOOST

Customer: ${name}
Phone: ${phone}
Delivery: ${method}
Address: ${address}

Products:
${orderDetails}`;

let whatsappURL = "https://wa.me/254798154949?text=" + encodeURIComponent(message);

window.open(whatsappURL, "_blank");

        cart = [];
        updateCart();
        document.getElementById("checkout-form").reset();
    }
);

// Load products when the page opens
displayProducts();
updateCart();