// products.js - Product data management
const products = {
    // Category 1 products
    category1: [
        {
            id: "c1p1",
            name: "Canva 1 Bulan",
            price: "Rp 3.000",
            description: "Canva Premium + Designer 1 bulan, via link invite garansi 25 hari.",
            image: "https://coloropedia.com/wp-content/uploads/2023/01/canva-logo-color-code.jpg",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Canva%201%20Bulan%20dengan%20harga%20Rp%203.000.%20Berikut%20bukti%20pembayarannya."
        },
        {
            id: "c1p2",
            name: "Canva Edu Lifetime",
            price: "Rp 25.000",
            description: "Canva Edukasi Lifetime via link invite, Garansi 6 bulan.",
            image: "https://coloropedia.com/wp-content/uploads/2023/01/canva-logo-color-code.jpg",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Canva%20Edu%20Lifetime%20dengan%20harga%20Rp%2025.000.%20Berikut%20bukti%20pembayarannya."

        },
        {
            id: "c1p3",
            name: "Canva Pro Head 1 Bulan",
            price: "Rp 20.000",
            description: "Login via email, bisa invite 100 member/designer, garansi 25 hari.",
            image: "https://coloropedia.com/wp-content/uploads/2023/01/canva-logo-color-code.jpg",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Canva%20Pro%20Head%201%20Bulan%20dengan%20harga%20Rp%2020.000.%20Berikut%20bukti%20pembayarannya."

        }
    ],
    
    // Category 2 products
    category2: [
        {
            id: "c2p1",
            name: "Alight Motion Premium",
            price: "Rp 20.000",
            description: "Alight Motion 1 Tahun private, garansi 6 bulan.",
            image: "https://th.bing.com/th/id/OIP.rbah0E52wccbZKNvITdCVwHaEK?cb=iwp2&rs=1&pid=ImgDetMain",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Alight%20Motion%20Premium%20dengan%20harga%20Rp%2020.000.%20Berikut%20bukti%20pembayarannya."

        },
        {
            id: "c2p2",
            name: "VIU 1 Tahun",
            price: "Rp 12.000",
            description: "VIU Premium 1 Tahun Anti limit, garansi 10 bulan.",
            image: "https://logodix.com/logo/2127958.png",
            checkoutUrl: "https://wa.me/6289525459709?text=Hay%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Social%20Media%20Kit%20dengan%20harga%20Rp%20349.000.%20Berikut%20bukti%20pembayarannya."
        },
        {
            id: "c2p3",
            name: "VIU 3 Bulan",
            price: "Rp 5.000",
            description: "VIU Premium 3 Bulan Anti limit, garansi 2 bulan.",
            image: "https://logodix.com/logo/2127958.png",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20VIU%203%20Bulan%20dengan%20harga%20Rp%205.000.%20Berikut%20bukti%20pembayarannya."
        }
    ],
    
    // Category 3 products
    category3: [
        {
            id: "c3p1",
            name: "Netflix 1 Bulan",
            price: "Rp 35.000",
            description: "Netflix Semi Private 1 Bulan max login 2 device, garansi 23 hari.",
            image: "https://wallpaperaccess.com/full/6075689.png",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Netflix%201%20Bulan%20dengan%20harga%20Rp%2035.000.%20Berikut%20bukti%20pembayarannya."
        },
        {
            id: "c3p2",
            name: "Zoom Pro 14 Day",
            price: "Rp 10.000",
            description: "Zoom Pro 14 Day, maksimal 100 peserta, private, 10 Day garansi.",
            image: "https://logos-world.net/wp-content/uploads/2021/02/Zoom-Symbol.jpg",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Zoom%20Pro%2014%20Day%20dengan%20harga%20Rp%2010.000.%20Berikut%20bukti%20pembayarannya."

        },
        {
            id: "c3p3",
            name: "Blackbox AI",
            price: "Rp 40.000",
            description: "Akun Login Google, Bisa generate gambar, clone website (front end) GPT 4, Claude 3.7, Deepseek, dll.",
            image: "https://th.bing.com/th/id/OIP.oMq3wc9akGIcfImcR6Wd0QHaDt?cb=iwp2&w=1024&h=512&rs=1&pid=ImgDetMain",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Blackbox%20AI%20dengan%20harga%20Rp%2040.000.%20Berikut%20bukti%20pembayarannya."
        }
    ],
    
    // Category 4 products
    category4: [
        {
            id: "c4p1",
            name: "Domain 1 Tahun",
            price: "Rp 10.000",
            description: "Domain 1 tahun khusus biz.id dan my.id bebas request nama domain.",
            image: "https://images-platform.99static.com/1XRUHkpQ-FVvcx84BeNaMMVu2iw=/288x0:880x592/fit-in/500x500/99designs-contests-attachments/12/12628/attachment_12628186",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Domain%201%20Tahun%20dengan%20harga%20Rp%2010.000.%20Berikut%20bukti%20pembayarannya."
        },
        {
            id: "c4p2",
            name: "Capcut 1 Bulan Private",
            price: "Rp 20.000",
            description: "Akses Capcut Pro 1 Bulan Private, email dari seller, garansi 7 hari",
            image: "https://imgur.com/cLMaubU.png",
            checkoutUrl: "https://wa.me/6289525459709?text=Hai%20Min%2C%20saya%20ingin%20konfirmasi%20pembelian%20produk%20Capcut%201%20Bulan%20Private%20dengan%20harga%20Rp%2020.000.%20Berikut%20bukti%20pembayarannya."
         }
    ]
};

// Function to generate HTML for product cards
function generateProductCards(categoryId) {
    const category = products[categoryId];
    if (!category) return '<p>Category not found</p>';
    
    let cardsHTML = '<div class="product-grid">';
    
    category.forEach(product => {
        cardsHTML += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-details">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <span class="price">${product.price}</span>
                    <button class="buy-btn" data-product-id="${product.id}">Buy Now</button>
                </div>
            </div>
        `;
    });
    
    cardsHTML += '</div>';
    return cardsHTML;
}

// Function to load products for a specific tab
function loadProductsForTab(tabId) {
    const categoryMapping = {
        'product1': 'category1',
        'product2': 'category2',
        'product3': 'category3',
        'product4': 'category4'
    };
    
    const categoryId = categoryMapping[tabId];
    const tabElement = document.getElementById(tabId);
    
    if (tabElement && categoryId) {
        tabElement.innerHTML = generateProductCards(categoryId);
    }
}

// Function to get checkout URL for a product
function getCheckoutUrl(productId) {
    // Search through all categories for the product
    for (const category in products) {
        const productFound = products[category].find(p => p.id === productId);
        if (productFound) {
            return productFound.checkoutUrl;
        }
    }
    return null;
}

// Load products when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Load initial products
    loadProductsForTab('product1');
    
    // Add event handlers to Buy buttons
    document.addEventListener('click', function(e) {
        if (e.target && e.target.classList.contains('buy-btn')) {
            const productId = e.target.getAttribute('data-product-id');
            // Navigate to checkout page with product ID
            window.location.href = `checkout.html?id=${productId}`;
        }
    });
});

// Export for use in other scripts if needed
window.productManager = {
    products,
    loadProductsForTab,
    getCheckoutUrl
};
