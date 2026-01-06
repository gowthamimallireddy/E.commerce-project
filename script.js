
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let allProducts = [];

const productsData = {
    "electronics": [
        {id: 1, title: "Smartphone Pro", price: 2199, description: "Latest smartphone with advanced features", image: "https://img.freepik.com/free-photo/elegant-smartphone-composition_23-2149437106.jpg?semt=ais_hybrid&w=740&q=80"},
        {id: 2, title: "Wireless Headphones", price: 1499, description: "Premium noise-cancelling headphones", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNhzvzKJxLjowcveny5ehUQq-mTXPpIg_8PA&s"},
        {id: 3, title: "Smart Watch", price: 1999, description: "Fitness tracking smartwatch", image: "https://fujiokadistribuidor.vteximg.com.br/arquivos/ids/359407"},
        {id: 4, title: "Gaming Laptop", price: 90999, description: "High-performance gaming laptop", image: "https://images.jdmagicbox.com/quickquotes/images_main/asus-rog-strix-hero-gaming-laptop-gl504-15-6-144hz-ips-type-slim-display-intel-core-i7-8750h-processor-up-to-3-9ghz-113434402-8iqea.jpg"},
        {id: 5, title: "Tablet 12in", price: 70999, description: "Large screen tablet for productivity", image: "https://p3-ofp.static.pub/fes/cms/2023/02/22/5rhddw9d8vm9xfkexcwzvvi9lindg8985574.png"},
        {id: 6, title: "Bluetooth Speaker", price: 899, description: "Portable wireless speaker", image: "https://avstore.in/cdn/shop/files/1.AVStore-JBL-PartyBox-Encore-Essential-Portable-Bluetooth-Speaker-With-Light-Display-Front-Angled-View-Hero.jpg?v=1682414405&width=2048"},
        {id: 7, title: "Power Bank", price: 499, description: "High-capacity portable charger", image: "https://media.istockphoto.com/id/1126642401/photo/power-bank-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=FMMhXxZql2guHigJvPDsi6S5Bp_QT6OsfZnD6kqcc3U="},
        {id: 8, title: "Gaming Mouse", price: 299, description: "Precision gaming mouse", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbhSVxT6D9Z1PE9co37KdceIXnV8XP_EzyMQ&s"},
        {id: 9, title: "4K Webcam", price: 999, description: "High-quality video conferencing webcam", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIrhrBPRXJEFxNBCPqvFj3OqNGw0BaH__dbg&s"},
        {id: 10, title: "SSD Drive 1TB", price: 699, description: "Fast 1TB solid state drive", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRa-bEIgo6Qvs1srlS7gH-OQ2avg2F9sv57w&s"}
    ],
    "jewelery": [
        {id: 11, title: "Gold Necklace", price: 190999, description: "Elegant 18K gold necklace", image: "https://d25g9z9s77rn4i.cloudfront.net/uploads/product/1045/1734095843_07b820a76898df6c14f8.jpg"},
        {id: 12, title: "Diamond Ring", price: 149999, description: "Sparkling diamond engagement ring", image: "https://www.jewellerygraphics.net/cdn/shop/files/A31012DiamondRIngSoftCloth-watermark.jpg?v=1701881557&width=480"},
        {id: 13, title: "Silver Bracelet", price: 4999, description: "Sterling silver charm bracelet", image: "https://www.curiocottage.in/cdn/shop/products/WBC0030_1.jpg?v=1754039782"},
        {id: 14, title: "Pearl Earrings", price: 9999, description: "Classic freshwater pearl earrings", image: "https://assets.ajio.com/medias/sys_master/root/20230516/MTWm/646388bf42f9e729d78c8f2e/-1117Wx1400H-466160475-gold-MODEL.jpg"},
        {id: 15, title: "Gold Watch", price: 49999, description: "Luxury gold wristwatch", image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/27151102/2024/4/4/af4913ee-c800-4be8-bf76-1886dddcb29d1712223803807-Fastrack-Women-Vyb-Runway-Embellished-Stainless-Steel-Straps-7.jpg"},
        {id: 16, title: "Emerald Pendant", price: 899, description: "Stunning emerald gemstone pendant", image: "https://www.kirtilals.com/images/media/products/21885/500x500/elegant-diamond-emerald-gold-pendant-21885-6.png"},
        {id: 17, title: "Ruby Ring", price: 1199, description: "Vibrant ruby gemstone ring", image: "https://i.etsystatic.com/15408855/r/il/e8c081/4799660096/il_570xN.4799660096_25jb.jpg"},
        {id: 18, title: "Sapphire Bracelet", price: 2999, description: "Royal blue sapphire bracelet", image: "https://www.gehnaindia.com/_next/image?url=https%3A%2F%2Fcdn-assets.gehnaindia.com%2Faetww2g74mja89eaxafibgo11fkz&w=3840&q=75"},
        {id: 19, title: "Gold Chain", price: 69999, description: "Classic gold chain necklace", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ15TxYJfTljxVZIW65ZoCusxWcVyuPBPRZg&s"},
        {id: 20, title: "Diamond Studs", price: 190999, description: "Timeless diamond stud earrings", image: "https://m.media-amazon.com/images/I/61BQVuC9n-L._AC_UY1100_.jpg"}
    ],
    "men's clothing": [
        {id: 21, title: "Leather Jacket", price: 499, description: "Premium genuine leather jacket", image: "https://4.imimg.com/data4/OG/YW/MY-9360415/am1e-500x500.jpg"},
        {id: 22, title: "Slim Fit Jeans", price: 399, description: "Comfortable stretch denim jeans", image: "https://www.iconicindia.com/cdn/shop/products/2401-ICM-JEA-6738_1.jpg?v=1757093520"},
        {id: 23, title: "Polo Shirt", price: 359, description: "Breathable cotton polo shirt", image: "https://img.tatacliq.com/images/i11/437Wx649H/MP000000017663464_437Wx649H_202305241722051.jpeg"},
        {id: 24, title: "Sneakers", price: 129, description: "Stylish casual sneakers", image: "https://fausto.in/cdn/shop/files/FSTKI-698WHITE_MoodShot_1_400x.jpg?v=1716306331"},
        {id: 25, title: "Hoodie", price: 599, description: "Cozy fleece hoodie", image: "https://campussutra.com/cdn/shop/products/AWIN21_HHH_M_PLN_BLGR_F.webp?v=1661863853"},
        {id: 26, title: "Dress Shirt", price: 349, description: "Formal cotton dress shirt", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKM75YgjUUu_yaJccfQ-Q7oIPwKYUvKP5ZFg&s"},
        {id: 27, title: "Chinos", price: 259, description: "Slim-fit chino pants", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmPyJfqdHlg2p2fE110QMXZa8nEHUcalkY_g&s"},
        {id: 28, title: "Cardigan", price: 449, description: "Warm wool cardigan sweater", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPaZSbVjQtJswhM1Bo0H5PJFagwd2KjXWWxA&s"},
        {id: 29, title: "Loafers", price: 859, description: "Comfortable leather loafers", image: "https://hitz.co.in/cdn/shop/files/1073-BLACK_e76d1c9c-9532-4505-b147-82fd73899d33.jpg?v=1755618820"},
        {id: 30, title: "T-Shirt", price: 199, description: "Premium cotton graphic tee", image: "https://assets.ajio.com/medias/sys_master/root/20240920/wv4r/66ed61ec260f9c41e8173c64/-473Wx593H-700412130-white-MODEL.jpg"}
    ],
    "women's clothing": [
        {id: 31, title: "Maxi Dress", price: 899, description: "Flowy summer maxi dress", image: "https://rukminim2.flixcart.com/image/480/640/xif0q/dress/l/u/6/l-lw-9102-bl-tilton-original-imagh2wk2suqng7z.jpeg?q=90"},
        {id: 32, title: "High Heels", price: 429, description: "Elegant stiletto heels", image: "https://i.pinimg.com/736x/1c/86/0c/1c860c6b48cc600cfc93742ebbe7f2dd.jpg"},
        {id: 33, title: "Blouse", price: 449, description: "Silk chiffon blouse", image: "https://shrus.com/cdn/shop/products/WhatsAppImage2021-07-22at1.41.06PM_1.jpg?v=1627328263&width=2048"},
        {id: 34, title: "Skirt", price: 369, description: "A-line midi skirt", image: "https://shop.jaipurkurti.com/cdn/shop/files/1A24SKIRR003-INDIGOBLUE_1.jpg?v=1722503972"},
        {id: 35, title: "Handbag", price: 299, description: "Designer leather handbag", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8OBb4wCmG5c6sN7y1fsbBYgYbORBIHmPgHA&s"},
        {id: 36, title: "Sunglasses", price: 79, description: "UV protection sunglasses", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHTSbD3EVLf3-ZESsX9YbUIknHrUKG2jc8sA&s"},
        {id: 37, title: "Jumpsuit", price: 209, description: "Chic one-piece jumpsuit", image: "https://www.ordinaree.com/cdn/shop/files/ordinaree-326.jpg?v=1756703171"},
        {id: 38, title: "Cardigan", price: 359, description: "Lightweight knit cardigan", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXkHDVVWRH_6E3Eok5WTKZ_ZtlLoGqDvHYeA&s"},
        {id: 39, title: "Flats", price: 389, description: "Comfortable ballet flats", image: "https://www.jiomart.com/images/product/original/rvy5osgs3d/gulmeren-women-flats-fashion-slippers-stylish-model-flat-casual-daily-use-product-images-rvy5osgs3d-0-202311061829.jpg?im=Resize=(500,630)"},
        {id: 40, title: "Scarf", price: 89, description: "Luxury silk scarf", image: "https://tiimg.tistatic.com/fp/1/008/324/skin-friendly-long-length-printed-cotton-women-scarf-021.jpg"}
    ],
    "home & garden": [
        {id: 41, title: "Sofa Set", price: 5199, description: "Modern 3-seater fabric sofa", image: "https://cdn.shopaccino.com/plusone/products/10-462742_l.jpg"},
        {id: 42, title: "Dining Table", price: 1599, description: "Solid wood dining table (6 seats)", image: "https://www.casafurnishing.in/wp-content/uploads/2022/11/Hd02006d264ca49cfb57371a26961a115o-1-1-1.jpg"},
        {id: 43, title: "Bed Frame", price: 6999, description: "Queen size wooden bed frame", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP7VvDXg0bmPmkjWdvHQq4QwF_LPB61qI8yg&s"},
        {id: 44, title: "Desk Lamp", price: 499, description: "Adjustable LED desk lamp", image: "https://img.freepik.com/free-photo/simple-wood-desk-with-lamp-notebook_23-2148267482.jpg?semt=ais_hybrid&w=740&q=80"},
        {id: 45, title: "Rug 8x10", price: 299, description: "Hand-knotted wool area rug", image: "https://m.media-amazon.com/images/I/81jN0f-HhXL._AC_UF894,1000_QL80_.jpg"},
        {id: 46, title: "Plant Pot", price: 89, description: "Ceramic indoor plant pot", image: "https://m.media-amazon.com/images/I/71FfPN-zUGL._AC_UF1000,1000_QL80_.jpg"},
        {id: 47, title: "Curtains", price: 99, description: "Blackout thermal curtains (pair)", image: "https://www.homemonde.in/cdn/shop/files/LD_HM152-063-BGE-1_NEW_2619830c-e01f-4488-8903-5140fc854d35.jpg?v=1755064989"},
        {id: 48, title: "Bookshelf", price: 549, description: "Modern floating bookshelf", image: "https://m.media-amazon.com/images/I/71ukwuqRtkL.jpg"},
        {id: 49, title: "Mirror", price: 189, description: "Full-length dressing mirror", image: "https://nestasia.in/cdn/shop/files/DSCF3863.jpg?v=1689316133"},
        {id: 50, title: "Vase", price: 79, description: "Handcrafted ceramic vase", image: "https://market99.com/cdn/shop/files/WW10005158_1.jpg?v=1751007648"}
    ],
    "sports": [
        {id: 51, title: "Running Shoes", price: 729, description: "Professional running shoes", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVFLZWrVQoitYN8rry4hyUJjBmtsK-Uo2z1Q&s"},
        {id: 52, title: "Yoga Mat", price: 69, description: "Extra thick yoga mat", image: "https://m.media-amazon.com/images/I/419qHeB4U1L._AC_UF894,1000_QL80_.jpg"},
        {id: 53, title: "Dumbbells 20lb", price: 179, description: "Adjustable dumbbell set", image: "https://m.media-amazon.com/images/I/71ZnXMjVjiL._AC_UF894,1000_QL80_.jpg"},
        {id: 54, title: "Basketball", price: 89, description: "Official size basketball", image: "https://t3.ftcdn.net/jpg/06/44/16/94/360_F_644169438_0qPaZutXfAmUxLr0qKgEOFLcMPU3kNoa.jpg"},
        {id: 55, title: "Tennis Racket", price: 159, description: "Professional tennis racket", image: "https://img.freepik.com/free-vector/two-racket-tennis-ball-illustration_24877-60158.jpg?semt=ais_hybrid&w=740&q=80"},
        {id: 56, title: "Gym Bag", price: 159, description: "Water-resistant gym duffel", image: "https://m.media-amazon.com/images/I/61bxVzL2WnL._AC_UY1100_.jpg"},
        {id: 57, title: "Jump Rope", price: 39, description: "Speed jump rope with counters", image: "https://cdn.thewirecutter.com/wp-content/media/2024/09/jumpropes-2048px-4037.jpg?auto=webp&quality=75&width=1024"},
        {id: 58, title: "Bike Helmet", price: 389, description: "Lightweight cycling helmet", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlP1ksfer3CfTKZAiX8dC7f7Kaq9_NbNMhJA&s"},
        {id: 59, title: "Resistance Bands", price: 429, description: "Full set resistance bands", image: "https://images.naptol.com/usr/local/csp/staticContent/product_images/horizontal/750x750/11-in-1-Resistance-band-1.jpg"},
        {id: 60, title: "Fitness Tracker", price: 699, description: "Advanced fitness smartwatch", image: "https://m.media-amazon.com/images/I/61AeGQhwjxL.jpg"}
    ],
    "books": [
        {id: 61, title: "Self-Help Book", price: 219, description: "Bestseller self-improvement book", image: "https://m.media-amazon.com/images/I/71Z2NaEz8xL.jpg"},
        {id: 62, title: "Cookbook", price: 129, description: "Complete recipe collection", image: "https://shop.champneys.com/cdn/shop/files/recipe.png?v=1694095214"},
        {id: 63, title: "Mystery Novel", price: 189, description: "Gripping mystery thriller", image: "https://m.media-amazon.com/images/I/814VmTlrhNL._UF1000,1000_QL80_.jpg"},
        {id: 64, title: "Biography", price: 125, description: "Inspiring life story", image: "https://m.media-amazon.com/images/I/81y0LXoNs-L.jpg"},
        {id: 65, title: "Sci-Fi Novel", price: 232, description: "Epic science fiction adventure", image: "https://m.media-amazon.com/images/I/41aqZYu1ZaL._AC_UF1000,1000_QL80_.jpg"},
        {id: 66, title: "Children's Book", price: 142, description: "Illustrated children's story", image: "https://thumbs.dreamstime.com/b/open-book-cute-cartoon-kids-playing-green-park-sports-recreation-78982203.jpg"},
        {id: 67, title: "Business Guide", price: 235, description: "Entrepreneurship strategies", image: "https://righthuman.in/public/product/images1/1718090700.jpg"},
        {id: 68, title: "Poetry Collection", price: 218, description: "Beautiful poetry anthology", image: "https://www.crossword.in/cdn/shop/files/essential-poetry-collection-box-set-of-11-bk0515118-44634182549721.jpg?v=1746645788"},
        {id: 69, title: "History Book", price: 128, description: "Comprehensive history overview", image: "https://thumbs.dreamstime.com/b/old-book-flying-letters-magic-light-background-bookshelf-library-ancient-books-as-symbol-knowledge-history-218722219.jpg"},
        {id: 70, title: "Travel Guide", price: 124, description: "Complete travel destination guide", image: "https://m.media-amazon.com/images/I/71fq5az6E5L._UF1000,1000_QL80_.jpg"}
    ],
    "beauty": [
        {id: 71, title: "Lipstick Set", price: 239, description: "10 shades lipstick collection", image: "https://m.media-amazon.com/images/I/61RFhvrGTkL._AC_UF1000,1000_QL80_.jpg"},
        {id: 72, title: "Skincare Kit", price: 589, description: "Complete 5-step skincare routine", image: "https://82e.com/cdn/shop/files/Combo-CHP-Turmeric-01_1.png?v=1738561442"},
        {id: 73, title: "Perfume 100ml", price: 99, description: "Long-lasting designer fragrance", image: "https://www.lavieworld.com/cdn/shop/files/PFPGX1451041K11_0.jpg?v=1756507217"},
        {id: 74, title: "Makeup Brush Set", price: 149, description: "20-piece professional brush set", image: "https://www.jiomart.com/images/product/original/rvnbphdcgc/roslet-makeup-brushes-15pcs-makeup-brush-set-premium-synthetic-kabuki-cosmetic-brush-product-images-orvnbphdcgc-p597695469-1-202301190806.jpg?im=Resize=(420,420)"},
        {id: 75, title: "Moisturizer", price: 135, description: "Hydrating day cream 50ml", image: "https://plumgoodness.com/cdn/shop/files/nia-gel-moodshot-website.jpg?v=1760599846&width=1214"},
        {id: 76, title: "Eyeliner Pen", price: 119, description: "Waterproof liquid eyeliner", image: "https://shop.recodestudios.com/cdn/shop/products/Sketchliner.jpg?v=1670683478"},
        {id: 77, title: "Face Serum", price: 259, description: "Vitamin C brightening serum", image: "https://www.botanichearth.in/cdn/shop/files/3_5c503344-dc61-4a50-b857-fcaf8e5a13ec.jpg?v=1720078214&width=640"},
        {id: 78, title: "Nail Polish Set", price: 229, description: "12 colors nail polish kit", image: "https://bellavitaorganic.com/cdn/shop/files/1_66d33be6-b31b-4eff-b283-c33ef87951ee.jpg?v=1732617444"},
        {id: 79, title: "Hair Dryer", price: 669, description: "Professional 1800W hair dryer", image: "https://havells.com/media/catalog/product/cache/844a913d283fe95e56e39582c5f2767b/g/h/ghpddabkbk12_4__1.jpg"},
        {id: 80, title: "Mascara", price: 125, description: "Volume & length mascara", image: "https://www.reneecosmetics.in/cdn/shop/files/Volumax-Mascara_Listing-PI_03.jpg?v=1742483403&width=1445"}
    ]
};

function loadCategoriesAndProducts() {
    updateCartCount();
    updateLoginStatus();
    
    const categories = Object.keys(productsData);
    const container = document.getElementById('categories-container');
    container.innerHTML = '';
    allProducts = [];
    categories.forEach(cat => {
        productsData[cat].forEach(product => allProducts.push(product));
    });

    categories.forEach(cat => {
        const catSection = document.createElement('section');
        catSection.className = 'category-section';
        catSection.innerHTML = `<h2 class="category-title">${capitalize(cat.replace(/'/g, ''))}</h2><div class="products" id="cat-${cat}"></div>`;
        container.appendChild(catSection);
        renderProductList(productsData[cat], `cat-${cat}`);
    });
}

function renderProductList(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.title}" class="product-img" onerror="this.src='https://via.placeholder.com/300x300/9E9E9E/FFFFFF?text=🛒'; this.style.fontSize='64px';">
            <h3>${p.title}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="detail-btn" onclick="goToDetail(${p.id})">View Details</button>
        `;
        container.appendChild(card);
    });
}

function searchProducts() {
    const query = document.getElementById('search').value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = title.includes(query) ? 'flex' : 'none';
    });
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function loadProductDetail(id) {
    updateCartCount();
    updateLoginStatus();
    const product = allProducts.find(p => p.id == id);
    if (product) {
        renderProductDetail(product);
    } else {
        document.getElementById('product-detail').innerHTML = '<p>Product not found!</p>';
    }
}

function renderProductDetail(p) {
    const container = document.getElementById('product-detail');
    if (!container) return;
    container.innerHTML = `
        <img src="${p.image}" alt="${p.title}" class="product-img-large" onerror="this.src='https://via.placeholder.com/400x400/9E9E9E/FFFFFF?text=🛒';">
        <div>
            <h2>${p.title}</h2>
            <p><strong>Price:</strong> $${p.price}</p>
            <p><strong>Category:</strong> ${getCategoryName(p)}</p>
            <p>${p.description}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <a href="index.html" class="back-btn">← Back to Shop</a>
        </div>
    `;
}

function getCategoryName(product) {
    const category = Object.keys(productsData).find(cat => 
        productsData[cat].some(p => p.id === product.id)
    );
    return capitalize(category || 'General');
}

function goToDetail(id) {
    window.location.href = `product.html?id=${id}`;
}

// Cart functions (unchanged from previous)
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.title} added to cart!`);
    }
}

function renderCart() {
    updateCartCount();
    const itemsContainer = document.getElementById('cart-items');
    const summaryContainer = document.getElementById('cart-summary');
    
    if (!itemsContainer || !summaryContainer) return;
    
    itemsContainer.innerHTML = '';
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p>Your cart is empty. <a href="index.html">Continue Shopping</a></p>';
        summaryContainer.innerHTML = '';
        return;
    }

    let total = 0;
    cart.forEach((item, idx) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-img" onerror="this.src='https://via.placeholder.com/100x100/9E9E9E/FFFFFF?text=🛒';">
            <div class="cart-item-details">
                <div>${item.title}</div>
                <div>$${item.price}</div>
            </div>
            <button onclick="removeCartItem(${idx})">Remove</button>
        `;
        itemsContainer.appendChild(div);
    });
    
    summaryContainer.innerHTML = `
        <div>Total: $${total.toFixed(2)}</div>
        <button onclick="checkout()">Checkout</button>
    `;
}

function removeCartItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function checkout() {
    alert('Order placed successfully! Thank you for shopping with ShopEase! 🛒✨');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    const span = document.getElementById('cart-count');
    if (span) span.innerText = cart.length;
}

function updateLoginStatus() {
    const loginNav = document.getElementById('loginNav');
    if (!loginNav) return;
        
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                const user = JSON.parse(userData);
                if (user.loggedIn === true) {
                    loginNav.innerHTML = `
                        <span style="color:black;font-weight:bold;">${user.email}</span>
                        <a href="#" onclick="logoutUser()" style="color:white;margin-left:15px;">Logout</a>
                    `;
                    return;
                }
            } catch(e) {}
        }
        loginNav.innerHTML = '<a href="login.html" style="color:white;">Login</a>';
    }

    function logoutUser() {
        localStorage.removeItem('user');
        updateLoginStatus();
    }

    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
         const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        const message = document.getElementById('loginMessage');
        
        if (!email || !password) {
            message.innerText = 'Please enter both email and password';
            return;
        }
        
        localStorage.setItem('user', JSON.stringify({ 
            email: email, 
            loggedIn: true,
            timestamp: Date.now()
        }));
        
        message.innerHTML = '✅ <strong>Login successful!</strong> Redirecting...';
        message.style.color = '#27ae60';
        updateLoginStatus();
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateLoginStatus);
    } else {
        updateLoginStatus();
    }
