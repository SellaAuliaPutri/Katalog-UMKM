
const products = [
    {
        id: 1,
        name: "Strawberry Cake",
        category: "Cake",
        price: 85000,
        badge: "Best Seller",
        description: "Kue lembut dengan cream strawberry yang manis dan segar.",
        stock: 15,
        image: "images/Strawberry Cake.jpg"
    },
    {
        id: 2,
        name: "Pink Dessert Box",
        category: "Dessert",
        price: 35000,
        badge: "Popular",
        description: "Dessert box dengan lapisan cream lembut dan topping cantik.",
        stock: 20,
        image: "images/Pink Dessert Box.jpg"
    },
    {
        id: 3,
        name: "Strawberry Cupcake",
        category: "Cake",
        price: 25000,
        badge: "New Arrival",
        description: "Cupcake lembut dengan dekorasi cream pink.",
        stock: 12,
        image: "images/Strawberry Cupcake.jpg"
    },
    {
        id: 4,
        name: "Sweet Pink Cookies",
        category: "Cookies",
        price: 45000,
        badge: "Best Seller",
        description: "Cookies renyah dengan rasa manis yang pas.",
        stock: 30,
        image: "images/Sweet Pink Cookies.jpg"
    },
    {
        id: 5,
        name: "Mini Birthday Cake",
        category: "Cake",
        price: 65000,
        badge: "New",
        description: "Mini cake dengan dekorasi pink aesthetic.",
        stock: 10,
        image: "images/Mini Birthday Cake.jpg"
    },
    {
        id: 6,
        name: "Pink Gift Hampers",
        category: "Hampers",
        price: 120000,
        badge: "Special",
        description: "Hampers cantik untuk hadiah orang tersayang.",
        stock: 8,
        image: "images/Pink Gift Hampers.jpg"
    },
    {
        id: 7,
        name: "Sweet Macarons",
        category: "Cookies",
        price: 55000,
        badge: "Popular",
        description: "Macarons warna pastel dengan rasa yang istimewa.",
        stock: 25,
        image: "images/Sweet Macarons.jpg"
    },
    {
        id: 8,
        name: "Pink Pudding",
        category: "Dessert",
        price: 20000,
        badge: "New Arrival",
        description: "Pudding lembut dengan rasa manis dan segar.",
        stock: 18,
        image: "images/Pink Pudding.jpg"
    },
    {
        id: 9,
        name: "Red Velvet Cake",
        category: "Cake",
        price: 95000,
        badge: "Popular",
        description: "Kue red velvet lembut dengan cream cheese yang creamy.",
        stock: 12,
        image: "images/Red Velvet Cake.jpg"
    },
    {
        id: 10,
        name: "Fudgy Brownies",
        category: "Dessert",
        price: 40000,
        badge: "Best Seller",
        description: "Brownies cokelat fudgy dengan taburan choco chips.",
        stock: 20,
        image: "images/Fudgy Brownies.jpg"
    },
    {
        id: 11,
        name: "Choco Lava Cake",
        category: "Dessert",
        price: 28000,
        badge: "Popular",
        description: "Cake cokelat hangat dengan isian cokelat lumer.",
        stock: 15,
        image: "images/Choco Lava Cake.jpg"
    },
    {
        id: 12,
        name: "Cheese Tart",
        category: "Cake",
        price: 32000,
        badge: "New",
        description: "Tart renyah dengan isian keju yang lembut dan gurih.",
        stock: 18,
        image: "images/Cheese Tart.jpg"
    },
    {
        id: 13,
        name: "Nastar Butter Cookies",
        category: "Cookies",
        price: 60000,
        badge: "Special",
        description: "Kue nastar lembut dengan selai nanas homemade.",
        stock: 25,
        image: "images/Nastar Butter Cookies.jpg"
    },
    {
        id: 14,
        name: "Cinnamon Roll",
        category: "Roti & Pastry",
        price: 22000,
        badge: "Fresh Daily",
        description: "Roti gulung kayu manis lembut dengan glaze manis.",
        stock: 16,
        image: "images/Cinnamon Roll.jpg"
    },
    {
        id: 15,
        name: "Butter Croissant",
        category: "Roti & Pastry",
        price: 18000,
        badge: "Fresh Daily",
        description: "Croissant renyah berlapis dengan aroma butter.",
        stock: 20,
        image: "images/Butter Croissant.jpg"
    },
    {
        id: 16,
        name: "Strawberry Milk",
        category: "Minuman",
        price: 18000,
        badge: "Favorite",
        description: "Susu segar dengan rasa strawberry yang manis dan creamy.",
        stock: 20,
        image: "images/Strawberry Milk.jpg"
    },
    {
        id: 17,
        name: "Iced Chocolate",
        category: "Minuman",
        price: 20000,
        badge: "Popular",
        description: "Minuman cokelat dingin yang pekat dan menyegarkan.",
        stock: 20,
        image: "images/Iced Chocolate.jpg"
    },
    {
        id: 18,
        name: "Lemon Cake",
        category: "Cake",
        price: 78000,
        badge: "Fresh",
        description: "Kue lembut dengan aroma lemon dan lapisan glaze segar.",
        stock: 12,
        image: "images/Lemon Cake.jpg"
    },
    {
        id: 19,
        name: "Chocolate Fudge Cake",
        category: "Cake",
        price: 88000,
        badge: "Best Seller",
        description: "Kue cokelat moist dengan frosting cokelat yang kaya rasa.",
        stock: 10,
        image: "images/Chocolate Fudge Cake.jpg"
    },
    {
        id: 20,
        name: "Tiramisu Cup",
        category: "Dessert",
        price: 30000,
        badge: "Popular",
        description: "Tiramisu lembut dalam cup dengan taburan bubuk kakao.",
        stock: 18,
        image: "images/Tiramisu Cup.jpg"
    },
    {
        id: 21,
        name: "Mango Panna Cotta",
        category: "Dessert",
        price: 27000,
        badge: "Fresh",
        description: "Panna cotta creamy dengan saus mangga yang segar.",
        stock: 15,
        image: "images/Mango Panna Cotta.jpg"
    },
    {
        id: 22,
        name: "Matcha Dessert Box",
        category: "Dessert",
        price: 38000,
        badge: "New",
        description: "Lapisan cake dan cream matcha dengan rasa manis seimbang.",
        stock: 16,
        image: "images/Matcha Dessert Box.jpg"
    },
    {
        id: 23,
        name: "Choco Chip Cookies",
        category: "Cookies",
        price: 48000,
        badge: "Best Seller",
        description: "Cookies renyah dengan choco chips di setiap gigitan.",
        stock: 24,
        image: "images/Choco Chip Cookies.jpg"
    },
    {
        id: 24,
        name: "Almond Crispy Cookies",
        category: "Cookies",
        price: 52000,
        badge: "Favorite",
        description: "Cookies tipis dan renyah dengan taburan almond panggang.",
        stock: 20,
        image: "images/Almond Crispy Cookies.jpg"
    },
    {
        id: 25,
        name: "Kastengel Keju",
        category: "Cookies",
        price: 65000,
        badge: "Savory",
        description: "Kastengel gurih dengan keju melimpah dan tekstur renyah.",
        stock: 20,
        image: "images/Kastengel Keju.jpg"
    },
    {
        id: 26,
        name: "Birthday Sweet Hamper",
        category: "Hampers",
        price: 175000,
        badge: "Special",
        description: "Paket kue dan cookies untuk hadiah ulang tahun.",
        stock: 6,
        image: "images/Birthday Sweet Hamper.jpg"
    },
    {
        id: 27,
        name: "Cookie Gift Box",
        category: "Hampers",
        price: 110000,
        badge: "Gift Idea",
        description: "Kotak hadiah berisi pilihan cookies homemade.",
        stock: 8,
        image: "images/Cookie Gift Box.jpg"
    },
    {
        id: 28,
        name: "Mini Celebration Hamper",
        category: "Hampers",
        price: 95000,
        badge: "Special",
        description: "Hampers mungil berisi dessert pilihan untuk momen spesial.",
        stock: 8,
        image: "images/Mini Celebration Hamper.jpg"
    },
    {
        id: 29,
        name: "Chocolate Danish",
        category: "Roti & Pastry",
        price: 24000,
        badge: "Fresh Daily",
        description: "Pastry berlapis dengan isian cokelat yang lembut.",
        stock: 14,
        image: "images/Chocolate Danish.jpg"
    },
    {
        id: 30,
        name: "Cheese Bread",
        category: "Roti & Pastry",
        price: 20000,
        badge: "Savory",
        description: "Roti empuk dengan isian keju gurih.",
        stock: 16,
        image: "images/Cheese Bread.jpg"
    },
    {
        id: 31,
        name: "Fruit Danish",
        category: "Roti & Pastry",
        price: 26000,
        badge: "Fresh Daily",
        description: "Pastry renyah dengan topping buah dan krim lembut.",
        stock: 12,
        image: "images/Fruit Danish.jpg"
    },
    {
        id: 32,
        name: "Matcha Latte",
        category: "Minuman",
        price: 22000,
        badge: "Favorite",
        description: "Matcha latte creamy dengan rasa teh hijau yang khas.",
        stock: 20,
        image: "images/Matcha Latte.jpg"
    },
    {
        id: 33,
        name: "Iced Caramel Latte",
        category: "Minuman",
        price: 24000,
        badge: "Popular",
        description: "Kopi susu dingin dengan sentuhan karamel manis.",
        stock: 20,
        image: "images/Iced Caramel Latte.jpg"
    },
    {
        id: 34,
        name: "Lemon Tea",
        category: "Minuman",
        price: 16000,
        badge: "Refreshing",
        description: "Teh dingin dengan perasan lemon yang menyegarkan.",
        stock: 20,
        image: "images/Lemon Tea.jpg"
    }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const shopeeFoodUrl = "https://shopee.co.id/m/shopeefood";

const formatPrice = price =>
    "Rp " + price.toLocaleString("id-ID");

function saveData() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    if (page === "favorite") renderFavorites();
    if (page === "cart") renderCart();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function productCard(product) {
    const selected = favorites.includes(product.id);

    return `
        <div class="product-card">
            <div class="product-image" onclick="showDetail(${product.id})">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${product.badge}</span>
            </div>

            <button class="favorite-btn ${selected ? 'selected' : ''}"
                onclick="toggleFavorite(${product.id})">
                ${selected ? "♥" : "♡"}
            </button>

            <div class="product-info">
                <small>${product.category}</small>
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <div class="product-bottom">
                    <span class="price">${formatPrice(product.price)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">
                        + Add
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderProducts(list, elementId) {
    const element = document.getElementById(elementId);

    element.innerHTML = list.length
        ? list.map(productCard).join("")
        : `<div class="empty-state">
            <span>🌸</span>
            <h3>Produk tidak ditemukan</h3>
            <p>Coba cari produk lainnya ya!</p>
           </div>`;
}

function renderHome() {
    renderProducts(products.slice(0, 4), "home-products");
}

function renderCatalog(list = products) {
    renderProducts(list, "catalog-products");
}

function showDetail(id) {
    const product = products.find(p => p.id === id);

    document.getElementById("detail-content").innerHTML = `
        <div class="detail-layout">
            <img src="${product.image}" alt="${product.name}">

            <div>
                <span class="sub-title">${product.category}</span>
                <h1>${product.name}</h1>
                <div class="detail-price">${formatPrice(product.price)}</div>
                <p>${product.description}</p>
                <p>♡ Stok tersedia: ${product.stock}</p>

                <label>Pilih varian:</label><br>
                <select id="variant">
                    <option>Regular</option>
                    <option>Special Packaging</option>
                    <option>Gift Edition</option>
                </select>

                <br>
                <button class="primary-btn"
                    onclick="addToCart(${product.id})">
                    Add to Cart 🛍
                </button>

                <button class="primary-btn"
                    onclick="orderWhatsApp('Halo BANACHA, saya ingin memesan ${product.name}')">
                    Pesan Sekarang →
                </button>
                <button class="secondary-btn"
                    onclick="orderShopeeFood()">
                    Pesan via ShopeeFood
                </button>
                <p class="order-note">ShopeeFood akan dibuka di tab baru. Pilih kembali produk di aplikasi.</p>
            </div>
        </div>
    `;

    showPage("detail");
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    saveData();
    renderHome();
    renderCatalog();
    renderFavorites();
}

function renderFavorites() {
    const list = products.filter(p => favorites.includes(p.id));
    renderProducts(list, "favorite-products");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        if (existing.qty >= product.stock) {
            alert("Jumlah melebihi stok yang tersedia.");
            return;
        }
        existing.qty++;
    } else {
        cart.push({ id: id, qty: 1 });
    }

    saveData();
    alert(product.name + " berhasil ditambahkan ke keranjang!");
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").textContent = count;
}

function renderCart() {
    const container = document.getElementById("cart-content");

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span>🛍</span>
                <h3>Keranjang masih kosong</h3>
                <p>Yuk, pilih produk favoritmu!</p>
                <button class="primary-btn" onclick="showPage('catalog')">
                    Belanja Sekarang
                </button>
            </div>`;
        return;
    }

    let total = 0;

    const items = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        const subtotal = product.price * item.qty;
        total += subtotal;

        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <p>${formatPrice(product.price)}</p>
                    <small>Jumlah: ${item.qty}</small>
                </div>

                <button onclick="changeQty(${item.id}, -1)">−</button>
                <button onclick="changeQty(${item.id}, 1)">+</button>
                <button onclick="removeCart(${item.id})">✕</button>
            </div>
        `;
    }).join("");

    container.innerHTML = `
        ${items}
        <div class="cart-total">
            <h3>Total: ${formatPrice(total)}</h3>
            <button class="primary-btn" onclick="checkout()">
                Checkout via WhatsApp →
            </button>
            <button class="secondary-btn" onclick="orderShopeeFood()">
                Pesan via ShopeeFood
            </button>
            <p class="order-note">ShopeeFood akan dibuka di tab baru. Keranjang ini tidak otomatis dipindahkan.</p>
        </div>`;
}

function changeQty(id, amount) {
    const item = cart.find(p => p.id === id);
    const product = products.find(p => p.id === id);

    if (amount > 0 && item.qty >= product.stock) {
        alert("Stok produk tidak mencukupi.");
        return;
    }

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveData();
    renderCart();
}

function removeCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveData();
    renderCart();
}

function checkout() {
    let message = "Halo BANACHA! Saya ingin memesan:\n\n";
    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        const subtotal = product.price * item.qty;

        message += `${product.name} x ${item.qty} = ${formatPrice(subtotal)}\n`;
        total += subtotal;
    });

    message += `\nTotal: ${formatPrice(total)}`;
    orderWhatsApp(message);
}

function orderWhatsApp(message) {
    const phone = "6281234567890";
    window.open(
        "https://wa.me/" + phone + "?text=" + encodeURIComponent(message),
        "_blank"
    );
}

function orderShopeeFood() {
    window.open(shopeeFoodUrl, "_blank", "noopener,noreferrer");
}

function filterCategory(category) {
    document.getElementById("category-filter").value = category;
    renderCatalog(products.filter(p => p.category === category));
    showPage("catalog");
}

document.getElementById("search").addEventListener("input", function() {
    const keyword = this.value.toLowerCase();
    const category = document.getElementById("category-filter").value;

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(keyword) &&
        (category === "all" || p.category === category)
    );

    renderCatalog(filtered);
});

document.getElementById("category-filter").addEventListener("change", function() {
    const category = this.value;
    const keyword = document.getElementById("search").value.toLowerCase();

    renderCatalog(products.filter(p =>
        (category === "all" || p.category === category) &&
        p.name.toLowerCase().includes(keyword)
    ));
});

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const message = document.getElementById("contact-message").value;

    const text = `Halo BANACHA!\nNama: ${name}\nEmail: ${email}\nPesan: ${message}`;

    orderWhatsApp(text);
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        showPage(this.dataset.page);
    });
});

renderHome();
renderCatalog();
updateCartCount();
