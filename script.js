
// 1. Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Backpack",
        price: 899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
];

// 2. Shopping cart
let cart = [];

// 3. Display products
const productList = document.getElementById("product-list");

function displayProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// 4. Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// 5. Display cart items
function displayCart() {
    const cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn"
                    onclick="removeItem(${item.id})">Remove</button>
            </div>
        </div>
    `).join("");
}

// 6. Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// 7. Remove item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// 8. Calculate total and item count
function updateCart() {
    displayCart();

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").textContent = totalItems;
    document.getElementById("total-price").textContent = totalPrice;
}

// 9. Checkout modal
const modal = document.getElementById("checkout-modal");

document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    const details = document.getElementById("checkout-details");

    details.innerHTML = cart.map(item => `
        <p>${item.name} × ${item.quantity} = ₹${item.price * item.quantity}</p>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("checkout-total").textContent = total;

    modal.style.display = "flex";
});

// 10. Close modal
document.getElementById("close-modal").addEventListener("click", () => {
    modal.style.display = "none";
});

// 11. Confirm demo order
document.getElementById("confirm-btn").addEventListener("click", () => {
    alert("Your demo order has been confirmed!");
    cart = [];
    updateCart();
    modal.style.display = "none";
});

// 12. Initial display
displayProducts();
updateCart();
