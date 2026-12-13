const products = [
    {
        id: 1,
        name: "Rosy Liquid Blush",
        price: 299,
        stock: 15,
        image: "images/blush.png"
    },
    {
        id: 2,
        name: "Velvet Matte Lipstick",
        price: 250,
        stock: 20,
        image: "images/lipstick.jpg"
    },
    {
        id: 3,
        name: "Glossy Lip Tint",
        price: 199,
        stock: 25,
        image: "images/liptint.webp"
    },
    {
        id: 4,
        name: "Silky Pressed Powder",
        price: 350,
        stock: 10,
        image: "images/powder.png"
    },
    {
        id: 5,
        name: "Pink Glow Highlighter",
        price: 320,
        stock: 12,
        image: "images/highlighter.webp"
    },
    {
        id: 6,
        name: "Dewy Face Mist",
        price: 280,
        stock: 18,
        image: "images/facemist.jpg"
    }
];

let cart = [];

function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₱${product.price.toFixed(2)}</p>
            <p>Available stock: ${product.stock}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart 🛒
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const cartItem = cart.find(item => item.id === id);

    const currentQuantity = cartItem ? cartItem.quantity : 0;

    if (currentQuantity >= product.stock) {
        alert("Sorry! Not enough stock available.");
        return;
    }

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    let total = 0;

    cartItems.innerHTML = cart.map(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        return `
            <p>
                ${item.name} × ${item.quantity}
                — ₱${subtotal.toFixed(2)}
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </p>
        `;
    }).join("");

    totalElement.textContent = `Total: ₱${total.toFixed(2)}`;
}

function changeQuantity(id, change) {
    const item = cart.find(product => product.id === id);
    const product = products.find(product => product.id === id);

    if (!item) return;

    if (change > 0 && item.quantity >= product.stock) {
        alert("Maximum stock reached!");
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    displayCart();
}


document.getElementById("checkout-btn").addEventListener("click", async () => {
    const message = document.getElementById("message");

    if (cart.length === 0) {
        message.textContent = "Your cart is empty!";
        return;
    }

    try {
        message.textContent = "Processing your order...";

        const response = await fetch("/api/checkout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                items: cart.map(item => ({
                    id: item.id,
                    quantity: item.quantity
                }))
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            message.textContent = result.message;
            return;
        }


const purchasedItems = cart.map(item => ({
    name: item.name,
    quantity: item.quantity,
    price: item.price,
    subtotal: item.price * item.quantity
}));

const order = {
    orderNumber: "BB-" + Date.now().toString().slice(-6),
    date: new Date().toLocaleString(),
    items: purchasedItems,
    total: result.total
};

sessionStorage.setItem("lastOrder", JSON.stringify(order));

window.location.href = "receipt.html";
return;

    cart = [];
    displayCart();

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        console.error(error);
    }
});

displayProducts();
displayCart();