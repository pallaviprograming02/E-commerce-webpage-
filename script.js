// Sample products data
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 999.99,
        description: "High performance laptop",
        emoji: "💻"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 699.99,
        description: "Latest smartphone",
        emoji: "📱"
    },
    {
        id: 3,
        name: "Headphones",
        price: 199.99,
        description: "Wireless headphones",
        emoji: "🎧"
    },
    {
        id: 4,
        name: "Camera",
        price: 599.99,
        description: "Digital camera",
        emoji: "📷"
    },
    {
        id: 5,
        name: "Tablet",
        price: 449.99,
        description: "Portable tablet",
        emoji: "📱"
    },
    {
        id: 6,
        name: "Smart Watch",
        price: 299.99,
        description: "Wearable smart watch",
        emoji: "⌚"
    }
];

// Shopping cart array
let cart = [];

// Get elements from HTML
const productGrid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeBtn = document.getElementById("closeBtn");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

// Display products on page load
function displayProducts() {
    productGrid.innerHTML = "";
    
    products.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    // Check if product already in cart
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        // If already in cart, increase quantity
        cartItem.quantity += 1;
    } else {
        // Add new item to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    updateCart();
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update cart display
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = "";
        cart.forEach(item => {
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-quantity">Quantity: ${item.quantity}</p>
                </div>
                <div>
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = total.toFixed(2);
}

// Open cart modal
cartBtn.addEventListener("click", function() {
    cartModal.classList.add("show");
});

// Close cart modal
closeBtn.addEventListener("click", function() {
    cartModal.classList.remove("show");
});

// Close modal when clicking outside
window.addEventListener("click", function(event) {
    if (event.target === cartModal) {
        cartModal.classList.remove("show");
    }
});

// Initialize - display products when page loads
displayProducts();
