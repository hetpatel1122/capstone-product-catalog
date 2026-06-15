const app = document.getElementById("app");

const products = [
    {
        id: 1,
        name: "Wireless Keyboard",
        category: "Computer Accessories",
        price: 799,
        image: "keyboard.jpg",
        description: "Comfortable wireless keyboard for daily typing and office work."
    },
    {
        id: 2,
        name: "Bluetooth Mouse",
        category: "Computer Accessories",
        price: 499,
        image: "mouse.jpg",
        description: "Smooth and lightweight mouse suitable for laptops and desktops."
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 1299,
        image: "speaker.jpg",
        description: "Portable speaker with clear sound and good battery backup."
    },
    {
        id: 4,
        name: "Power Bank",
        category: "Mobile Accessories",
        price: 1499,
        image: "powerbank.jpg",
        description: "Reliable power bank for charging devices while travelling."
    }
];

let cart = JSON.parse(localStorage.getItem("cartData")) || [];

function saveCart() {
    localStorage.setItem("cartData", JSON.stringify(cart));
}

function homePage() {
    app.innerHTML = `
        <section class="hero">
            <h2>Welcome to HP Tech Store</h2>
            <p>
                This is my capstone product catalog project developed using HTML, CSS and JavaScript.
                Users can browse products, search products and manage their shopping cart.
            </p>
            <a href="#products" class="btn">View Products</a>
        </section>

        <section class="section-box">
            <h2>Project Features</h2>
            <p>
                Product catalog, product search, cart management, localStorage support,
                client-side routing and responsive design.
            </p>
        </section>
    `;
}

function productsPage() {
    app.innerHTML = `
        <section class="section-box">
            <h2>Products</h2>

            <div class="search-box">
                <input type="text" id="searchInput" placeholder="Search product by name">
            </div>

            <div id="productList" class="product-grid"></div>
        </section>
    `;

    showProducts(products);

    document.getElementById("searchInput").addEventListener("input", function () {
        const searchText = this.value.toLowerCase();

        const filteredProducts = products.filter(function (product) {
            return product.name.toLowerCase().includes(searchText);
        });

        showProducts(filteredProducts);
    });
}

function showProducts(productArray) {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";

    if (productArray.length === 0) {
        productList.innerHTML = "<p>No matching product found.</p>";
        return;
    }

    productArray.forEach(function (product) {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <p>${product.description}</p>
            <p class="price">₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        productList.appendChild(card);
    });
}

function addToCart(productId) {
    const selectedProduct = products.find(function (product) {
        return product.id === productId;
    });

    cart.push(selectedProduct);
    saveCart();

    alert("Product added to cart successfully.");
}

function cartPage() {
    let totalAmount = 0;

    app.innerHTML = `
        <section class="section-box">
            <h2>My Cart</h2>
            <div id="cartList"></div>
            <h3 id="totalPrice"></h3>
        </section>
    `;

    const cartList = document.getElementById("cartList");

    if (cart.length === 0) {
        cartList.innerHTML = "<p>Your cart is currently empty.</p>";
        return;
    }

    cartList.innerHTML = "";

    cart.forEach(function (item, index) {
        totalAmount += item.price;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <button class="remove-btn" onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartList.appendChild(cartItem);
    });

    document.getElementById("totalPrice").textContent =
        "Total Amount: ₹" + totalAmount;
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    cartPage();
}

function aboutPage() {
    app.innerHTML = `
        <section class="section-box">
            <h2>About This Project</h2>
            <p>
                HP Tech Store is a simple e-commerce product catalog created as a web development capstone project.
            </p>
            <p>
                It demonstrates client-side routing, localStorage usage, product search,
                shopping cart management and responsive design.
            </p>
        </section>
    `;
}

function router() {
    const route = window.location.hash || "#home";

    if (route === "#products") {
        productsPage();
    } else if (route === "#cart") {
        cartPage();
    } else if (route === "#about") {
        aboutPage();
    } else {
        homePage();
    }
}

window.addEventListener("hashchange", router);
router();