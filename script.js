/**
 * Lexeo E-Commerce - Core Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // Application State
    let products = [];
    let cart = { items: [], count: 0, total: 0 };
    let activeCategory = 'all';
    let currentSearchTerm = '';
    let currentSort = 'featured';
    let discountRate = 0; // e.g. 0.20 for 20%
    let activePromoCode = '';
    let wishlistedIds = JSON.parse(localStorage.getItem('lexeo_wishlist') || '[]');
    let currentUser = null;

    // DOM Elements
    const productGrid = document.getElementById('product-grid');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const categoryPills = document.querySelectorAll('.filter-pills .pill');
    const categoryCards = document.querySelectorAll('.category-card');
    const sortSelect = document.getElementById('sort-select');
    const activeFilterIndicator = document.getElementById('active-filter-indicator');
    const filterLabel = document.getElementById('filter-label');
    const resetFilterBtn = document.getElementById('reset-filter-btn');

    // Cart Elements
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartBadge = document.getElementById('cart-badge');
    const cartHeaderCount = document.getElementById('cart-header-count');
    const cartSubtotalPrice = document.getElementById('cart-subtotal-price');
    const cartDiscountPrice = document.getElementById('cart-discount-price');
    const discountRow = document.getElementById('discount-row');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const promoInput = document.getElementById('promo-input');
    const applyPromoBtn = document.getElementById('apply-promo-btn');
    const promoMessage = document.getElementById('promo-message');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

    // Product Modal
    const productDetailModal = document.getElementById('product-detail-modal');
    const productModalBody = document.getElementById('product-modal-body');
    const closeProductModal = document.getElementById('close-product-modal');

    // Checkout Modal
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutModal = document.getElementById('close-checkout-modal');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutFinalTotal = document.getElementById('checkout-final-total');

    // Success Modal
    const orderSuccessModal = document.getElementById('order-success-modal');
    const receiptDetails = document.getElementById('receipt-details');
    const successViewOrdersBtn = document.getElementById('success-view-orders-btn');
    const successContinueBtn = document.getElementById('success-continue-btn');

    // Auth Elements
    const userBtn = document.getElementById('user-btn');
    const userDropdown = document.getElementById('user-dropdown');
    const userGreeting = document.getElementById('user-greeting');
    const dropdownUsername = document.getElementById('dropdown-username');
    const dropdownEmail = document.getElementById('dropdown-email');
    const dropdownAuthBtn = document.getElementById('dropdown-auth-btn');
    const dropdownLogoutBtn = document.getElementById('dropdown-logout-btn');
    const authModal = document.getElementById('auth-modal');
    const closeAuthModal = document.getElementById('close-auth-modal');
    const tabLoginBtn = document.getElementById('tab-login-btn');
    const tabRegisterBtn = document.getElementById('tab-register-btn');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const demoLoginBtn = document.getElementById('demo-login-btn');
    const authFeedback = document.getElementById('auth-feedback');
    const loginCaptchaLabel = document.getElementById('login-captcha-label');
    const regCaptchaLabel = document.getElementById('reg-captcha-label');

    // Navigation & Other
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');
    const ordersTableBody = document.getElementById('orders-table-body');
    const refreshOrdersBtn = document.getElementById('refresh-orders-btn');
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterFeedback = document.getElementById('newsletter-feedback');
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');
    const copyCodeBtn = document.getElementById('copy-code-btn');

    // Category icon mapper
    const categoryIcons = {
        audio: 'fa-headphones',
        wearables: 'fa-clock',
        cameras: 'fa-camera',
        footwear: 'fa-shoe-prints',
        menswear: 'fa-tshirt',
        ladieswear: 'fa-female'
    };

    /* -------------------------------------------------------------------------- */
    /*                               Toast Utilities                              */
    /* -------------------------------------------------------------------------- */
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
        toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    /* -------------------------------------------------------------------------- */
    /*                              Helper Functions                              */
    /* -------------------------------------------------------------------------- */
    function formatCurrency(amount) {
        return `₹${Number(amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    function getStarRating(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (rating >= i) {
                stars += '<i class="fas fa-star"></i>';
            } else if (rating >= i - 0.5) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars;
    }

    /* -------------------------------------------------------------------------- */
    /*                              Load Data & Init                              */
    /* -------------------------------------------------------------------------- */
    async function initApp() {
        await Promise.all([
            fetchProducts(),
            fetchCart(),
            fetchCurrentUser(),
            fetchOrders(),
            refreshCaptcha()
        ]);
        setupEventListeners();
    }

    async function fetchProducts() {
        try {
            const res = await fetch('/api/products');
            if (res.ok) {
                products = await res.json();
            } else {
                throw new Error('API failed');
            }
        } catch (err) {
            console.warn('Fallback to local products list', err);
            products = [
                { id: 1, name: "Zenith Noise Cancelling", category: "audio", price: 299, rating: 4.5, image_gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
                { id: 2, name: "Chronos Smart Watch", category: "wearables", price: 199, old_price: 249, rating: 5.0, image_gradient: "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)" },
                { id: 3, name: "Lumina Digital Camera", category: "cameras", price: 850, rating: 4.0, image_gradient: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)" },
                { id: 4, name: "Apex Running Shoes", category: "footwear", price: 120, rating: 3.8, image_gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)" },
                { id: 5, name: "Sonic Boom Speaker", category: "audio", price: 149, rating: 4.7, image_gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
                { id: 6, name: "Vision Pro Lens", category: "cameras", price: 450, rating: 4.9, image_gradient: "linear-gradient(120deg, #f6d365 0%, #fda085 100%)" },
                { id: 7, name: "Fitness Tracker X", category: "wearables", price: 89, rating: 4.2, image_gradient: "linear-gradient(to right, #4facfe 0%, #00f2fe 100%)" },
                { id: 8, name: "Studio Master Headphones", category: "audio", price: 349, rating: 4.8, image_gradient: "linear-gradient(to top, #30cfd0 0%, #330867 100%)" },
                { id: 9, name: "Elite Chronograph", category: "wearables", price: 599, rating: 4.9, image_gradient: "linear-gradient(135deg, #232526 0%, #414345 100%)" },
                { id: 10, name: "Urban Leather Sneakers", category: "footwear", price: 180, rating: 4.6, image_gradient: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)" },
                { id: 11, name: "Oxford Classic", category: "footwear", price: 220, rating: 4.7, image_gradient: "linear-gradient(135deg, #3d3393 0%, #2b0504 100%)" },
                { id: 12, name: "Tailored Slate Blazer", category: "menswear", price: 250, rating: 4.8, image_gradient: "linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)" },
                { id: 13, name: "Minimalist Smartwatch", category: "wearables", price: 299, rating: 4.8, image_gradient: "linear-gradient(135deg, #e6e9f0 0%, #eef1f5 100%)" },
                { id: 14, name: "Classic Blue Shirt", category: "menswear", price: 85, rating: 4.4, image_gradient: "linear-gradient(135deg, #2980b9 0%, #6dd5fa 100%)" },
                { id: 15, name: "Evening Silk Dress", category: "ladieswear", price: 450, rating: 4.9, image_gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
                { id: 16, name: "Designer Handbag", category: "ladieswear", price: 850, rating: 5.0, image_gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)" }
            ];
        }
        renderCatalog();
    }

    /* -------------------------------------------------------------------------- */
    /*                            Render Catalog Grid                             */
    /* -------------------------------------------------------------------------- */
    function renderCatalog() {
        let filtered = [...products];

        // Filter by category
        if (activeCategory !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
        }

        // Filter by search
        if (currentSearchTerm.trim()) {
            const q = currentSearchTerm.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q)
            );
        }

        // Sort items
        if (currentSort === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (currentSort === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        // Update active filter badge
        if (activeCategory !== 'all' || currentSearchTerm) {
            activeFilterIndicator.style.display = 'flex';
            filterLabel.textContent = `${activeCategory !== 'all' ? activeCategory.toUpperCase() : ''} ${currentSearchTerm ? `(Search: "${currentSearchTerm}")` : ''}`.trim();
        } else {
            activeFilterIndicator.style.display = 'none';
        }

        if (filtered.length === 0) {
            productGrid.innerHTML = `
                <div class="no-results-box">
                    <i class="fas fa-search" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 12px;"></i>
                    <h3>No products found</h3>
                    <p style="color: #64748b; margin-top: 6px;">Try adjusting your search query or selecting a different category.</p>
                    <button class="btn btn-outline" style="margin-top: 16px;" onclick="document.getElementById('reset-filter-btn').click();">Show All Items</button>
                </div>
            `;
            return;
        }

        productGrid.innerHTML = filtered.map(product => {
            const isWishlisted = wishlistedIds.includes(product.id);
            const iconClass = categoryIcons[product.category] || 'fa-box';
            const priceDisplay = product.old_price
                ? `<span class="current-price">${formatCurrency(product.price)}</span> <span class="old-price">${formatCurrency(product.old_price)}</span>`
                : `<span class="current-price">${formatCurrency(product.price)}</span>`;

            return `
                <div class="product-card" data-id="${product.id}">
                    <div class="product-image-wrap">
                        <div class="placeholder-img" style="background: ${product.image_gradient || 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'};">
                            <i class="fas ${iconClass}"></i>
                        </div>
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="Add to Wishlist">
                            <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                        <button class="quick-view-overlay-btn" data-id="${product.id}">
                            <i class="fas fa-eye"></i> Quick View
                        </button>
                    </div>
                    <div class="product-info">
                        <span class="product-category-tag">${product.category}</span>
                        <h3 class="product-title-click" data-id="${product.id}">${product.name}</h3>
                        <div class="rating">
                            ${getStarRating(product.rating)}
                            <span class="rating-count">(${product.rating})</span>
                        </div>
                        <div class="price-row">
                            ${priceDisplay}
                        </div>
                        <button class="add-to-cart-btn" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    /* -------------------------------------------------------------------------- */
    /*                                Cart Logic                                  */
    /* -------------------------------------------------------------------------- */
    async function fetchCart() {
        try {
            const res = await fetch('/api/cart');
            if (res.ok) {
                cart = await res.json();
                updateCartUI();
            }
        } catch (err) {
            console.error('Error fetching cart:', err);
        }
    }

    function updateCartUI() {
        cartBadge.textContent = cart.count || 0;
        cartHeaderCount.textContent = cart.count || 0;
        cartBadge.style.display = cart.count > 0 ? 'flex' : 'none';

        const subtotal = cart.total || 0;
        const discount = subtotal * discountRate;
        const finalTotal = Math.max(0, subtotal - discount);

        cartSubtotalPrice.textContent = formatCurrency(subtotal);
        cartDiscountPrice.textContent = `-${formatCurrency(discount)}`;
        cartTotalPrice.textContent = formatCurrency(finalTotal);
        checkoutFinalTotal.textContent = formatCurrency(finalTotal);

        if (discountRate > 0) {
            discountRow.style.display = 'flex';
        } else {
            discountRow.style.display = 'none';
        }

        if (!cart.items || cart.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty-state">
                    <i class="fas fa-shopping-bag"></i>
                    <h3>Your cart is empty</h3>
                    <p>Discover our new collection and add premium tech items to your bag.</p>
                </div>
            `;
            proceedCheckoutBtn.disabled = true;
            proceedCheckoutBtn.style.opacity = '0.6';
            clearCartBtn.style.display = 'none';
            return;
        }

        proceedCheckoutBtn.disabled = false;
        proceedCheckoutBtn.style.opacity = '1';
        clearCartBtn.style.display = 'block';

        cartItemsContainer.innerHTML = cart.items.map(item => {
            const iconClass = categoryIcons[item.category] || 'fa-box';
            return `
                <div class="cart-item-row" data-id="${item.id}">
                    <div class="cart-thumb" style="background: ${item.image_gradient || 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'};">
                        <i class="fas ${iconClass}"></i>
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="item-unit-price">${formatCurrency(item.price)} each</div>
                        <div class="cart-qty-stepper">
                            <button class="cart-qty-btn decrease-qty" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="cart-qty-btn increase-qty" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="remove-cart-item-btn" data-id="${item.id}" title="Remove item">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                        <div class="cart-item-total">${formatCurrency(item.price * item.quantity)}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    async function addToCart(productId, quantity = 1) {
        const product = products.find(p => p.id === Number(productId));
        if (!product) return;

        try {
            const res = await fetch('/api/cart/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image_gradient: product.image_gradient,
                    category: product.category
                })
            });

            if (res.ok) {
                cart = await res.json();
                updateCartUI();
                showToast(`Added "${product.name}" to cart!`);
            }
        } catch (err) {
            console.error('Error adding to cart:', err);
        }
    }

    async function updateCartItemQuantity(id, newQty) {
        try {
            const res = await fetch('/api/cart/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, quantity: newQty })
            });
            if (res.ok) {
                cart = await res.json();
                updateCartUI();
            }
        } catch (err) {
            console.error('Error updating cart quantity:', err);
        }
    }

    async function removeCartItem(id) {
        try {
            const res = await fetch('/api/cart/remove', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            if (res.ok) {
                cart = await res.json();
                updateCartUI();
                showToast('Item removed from cart', 'info');
            }
        } catch (err) {
            console.error('Error removing item:', err);
        }
    }

    async function clearCart() {
        try {
            const res = await fetch('/api/cart/clear', { method: 'POST' });
            if (res.ok) {
                cart = await res.json();
                updateCartUI();
                showToast('Cart cleared', 'info');
            }
        } catch (err) {
            console.error('Error clearing cart:', err);
        }
    }

    /* -------------------------------------------------------------------------- */
    /*                          Product Details / Quick View                      */
    /* -------------------------------------------------------------------------- */
    function openProductModal(productId) {
        const product = products.find(p => p.id === Number(productId));
        if (!product) return;

        const iconClass = categoryIcons[product.category] || 'fa-box';
        const priceHtml = product.old_price
            ? `<span>${formatCurrency(product.price)}</span> <span style="font-size: 1.1rem; color: #94a3b8; text-decoration: line-through; margin-left: 8px;">${formatCurrency(product.old_price)}</span>`
            : `<span>${formatCurrency(product.price)}</span>`;

        productModalBody.innerHTML = `
            <div class="product-modal-gallery" style="background: ${product.image_gradient || 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'};">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="product-modal-details">
                <span class="product-category-tag">${product.category}</span>
                <h2>${product.name}</h2>
                <div class="product-meta">
                    <div class="rating">
                        ${getStarRating(product.rating)}
                        <span class="rating-count">(${product.rating} / 5.0 • 89 Verified Reviews)</span>
                    </div>
                </div>
                <div class="price-wrap">
                    ${priceHtml}
                </div>
                <p class="desc">
                    Experience elite acoustic balance and precision craftsmanship with the <strong>${product.name}</strong>. Built from lightweight aircraft-grade materials with ultra-responsive hardware components designed for maximum performance.
                </p>

                <ul class="product-specs-list">
                    <li><i class="fas fa-check-circle"></i> High-Resolution Audio / Precision Sensor</li>
                    <li><i class="fas fa-check-circle"></i> 30-Hour Ultra Battery Life</li>
                    <li><i class="fas fa-check-circle"></i> 2-Year Full Hardware Warranty</li>
                    <li><i class="fas fa-check-circle"></i> Quick-Charge USB-C Integration</li>
                </ul>

                <div class="qty-add-row">
                    <button class="btn btn-primary btn-block modal-add-cart-btn" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Shopping Bag
                    </button>
                </div>
            </div>
        `;

        productDetailModal.classList.add('open');
    }

    /* -------------------------------------------------------------------------- */
    /*                               Orders Management                            */
    /* -------------------------------------------------------------------------- */
    async function fetchOrders() {
        try {
            const res = await fetch('/api/orders');
            if (res.ok) {
                const orders = await res.json();
                renderOrdersTable(orders);
            }
        } catch (err) {
            console.error('Error fetching orders:', err);
        }
    }

    function renderOrdersTable(orders) {
        if (!orders || orders.length === 0) {
            ordersTableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: #64748b;">
                        <i class="fas fa-box-open" style="font-size: 2.5rem; color: #cbd5e1; margin-bottom: 10px; display: block;"></i>
                        No orders recorded yet. Complete a checkout above to view your order history!
                    </td>
                </tr>
            `;
            return;
        }

        ordersTableBody.innerHTML = [...orders].reverse().map(order => {
            const itemsSummary = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
            return `
                <tr>
                    <td><strong>#${order.order_id}</strong></td>
                    <td>${order.timestamp}</td>
                    <td>${itemsSummary}</td>
                    <td>${order.customer_name || 'Guest Shopper'}</td>
                    <td><strong>${formatCurrency(order.total)}</strong></td>
                    <td><span class="status-badge"><i class="fas fa-check"></i> ${order.status}</span></td>
                    <td>
                        <button class="btn btn-outline view-receipt-btn" data-order='${JSON.stringify(order).replace(/'/g, "&apos;")}'>
                            <i class="fas fa-receipt"></i> Invoice
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    /* -------------------------------------------------------------------------- */
    /*                              User Authentication                           */
    /* -------------------------------------------------------------------------- */
    async function fetchCurrentUser() {
        try {
            const res = await fetch('/api/auth/me');
            if (res.ok) {
                const data = await res.json();
                currentUser = data.user;
                updateUserUI();
            }
        } catch (err) {
            console.error('Error fetching user status:', err);
        }
    }

    function updateUserUI() {
        if (currentUser) {
            userGreeting.textContent = `Hi, ${currentUser.username.split(' ')[0]}`;
            dropdownUsername.textContent = currentUser.username;
            dropdownEmail.textContent = currentUser.email;
            dropdownAuthBtn.style.display = 'none';
            dropdownLogoutBtn.style.display = 'flex';
        } else {
            userGreeting.textContent = 'Hi, Guest';
            dropdownUsername.textContent = 'Guest User';
            dropdownEmail.textContent = 'Not signed in';
            dropdownAuthBtn.style.display = 'flex';
            dropdownLogoutBtn.style.display = 'none';
        }
    }

    async function refreshCaptcha() {
        try {
            const res = await fetch('/api/auth/captcha');
            if (res.ok) {
                const data = await res.json();
                if (loginCaptchaLabel) loginCaptchaLabel.textContent = data.text;
                if (regCaptchaLabel) regCaptchaLabel.textContent = data.text;
            }
        } catch (err) {
            console.error('Error refreshing captcha:', err);
        }
    }

    /* -------------------------------------------------------------------------- */
    /*                             Event Listeners Setup                          */
    /* -------------------------------------------------------------------------- */
    function setupEventListeners() {
        // Search Input
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value;
            clearSearchBtn.style.display = currentSearchTerm ? 'block' : 'none';
            renderCatalog();
        });

        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            currentSearchTerm = '';
            clearSearchBtn.style.display = 'none';
            renderCatalog();
        });

        // Category Pills
        categoryPills.forEach(pill => {
            pill.addEventListener('click', () => {
                categoryPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                activeCategory = pill.getAttribute('data-filter');
                renderCatalog();
            });
        });

        // Category Cards on Home
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const cat = card.getAttribute('data-category');
                activeCategory = cat;
                categoryPills.forEach(p => {
                    if (p.getAttribute('data-filter') === cat) p.classList.add('active');
                    else p.classList.remove('active');
                });
                renderCatalog();
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Reset Filter Button
        resetFilterBtn.addEventListener('click', () => {
            activeCategory = 'all';
            currentSearchTerm = '';
            searchInput.value = '';
            clearSearchBtn.style.display = 'none';
            categoryPills.forEach(p => {
                if (p.getAttribute('data-filter') === 'all') p.classList.add('active');
                else p.classList.remove('active');
            });
            renderCatalog();
        });

        // View All Categories Header Button
        const viewAllCatsBtn = document.getElementById('view-all-cats-btn');
        if (viewAllCatsBtn) {
            viewAllCatsBtn.addEventListener('click', () => {
                activeCategory = 'all';
                categoryPills.forEach(p => {
                    if (p.getAttribute('data-filter') === 'all') p.classList.add('active');
                    else p.classList.remove('active');
                });
                renderCatalog();
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Sort Control
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderCatalog();
        });

        // Product Grid Delegated Events
        productGrid.addEventListener('click', (e) => {
            const addBtn = e.target.closest('.add-to-cart-btn');
            const quickBtn = e.target.closest('.quick-view-overlay-btn');
            const titleClick = e.target.closest('.product-title-click');
            const wishBtn = e.target.closest('.wishlist-btn');

            if (addBtn) {
                const id = addBtn.getAttribute('data-id');
                addToCart(id);
            } else if (quickBtn || titleClick) {
                const id = (quickBtn || titleClick).getAttribute('data-id');
                openProductModal(id);
            } else if (wishBtn) {
                const id = Number(wishBtn.getAttribute('data-id'));
                if (wishlistedIds.includes(id)) {
                    wishlistedIds = wishlistedIds.filter(x => x !== id);
                    wishBtn.classList.remove('active');
                    wishBtn.innerHTML = '<i class="far fa-heart"></i>';
                    showToast('Removed from wishlist', 'info');
                } else {
                    wishlistedIds.push(id);
                    wishBtn.classList.add('active');
                    wishBtn.innerHTML = '<i class="fas fa-heart"></i>';
                    showToast('Added to wishlist!');
                }
                localStorage.setItem('lexeo_wishlist', JSON.stringify(wishlistedIds));
            }
        });

        // Cart Modal Drawer
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartModal.classList.add('open');
        });

        closeCartBtn.addEventListener('click', () => {
            cartModal.classList.remove('open');
        });

        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) cartModal.classList.remove('open');
        });

        // Cart Items Delegation (Stepper, Remove)
        cartItemsContainer.addEventListener('click', (e) => {
            const decBtn = e.target.closest('.decrease-qty');
            const incBtn = e.target.closest('.increase-qty');
            const remBtn = e.target.closest('.remove-cart-item-btn');

            if (decBtn) {
                const id = decBtn.getAttribute('data-id');
                const item = cart.items.find(i => String(i.id) === String(id));
                if (item) updateCartItemQuantity(id, item.quantity - 1);
            } else if (incBtn) {
                const id = incBtn.getAttribute('data-id');
                const item = cart.items.find(i => String(i.id) === String(id));
                if (item) updateCartItemQuantity(id, item.quantity + 1);
            } else if (remBtn) {
                const id = remBtn.getAttribute('data-id');
                removeCartItem(id);
            }
        });

        // Promo Code
        applyPromoBtn.addEventListener('click', () => {
            const code = promoInput.value.trim().toUpperCase();
            if (code === 'LEXEO20') {
                discountRate = 0.20;
                activePromoCode = code;
                promoMessage.className = 'promo-message success';
                promoMessage.textContent = '🎉 20% discount applied successfully!';
                promoMessage.style.display = 'block';
                updateCartUI();
                showToast('Promo code LEXEO20 applied!');
            } else {
                promoMessage.className = 'promo-message error';
                promoMessage.textContent = 'Invalid promo code. Try LEXEO20';
                promoMessage.style.display = 'block';
            }
        });

        // Copy Promo Code from Top Bar
        if (copyCodeBtn) {
            copyCodeBtn.addEventListener('click', () => {
                navigator.clipboard.writeText('LEXEO20');
                showToast('Copied promo code "LEXEO20" to clipboard!');
            });
        }

        // Clear Cart Button
        clearCartBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear your shopping bag?')) {
                clearCart();
            }
        });

        // Proceed to Checkout
        proceedCheckoutBtn.addEventListener('click', () => {
            cartModal.classList.remove('open');
            checkoutModal.classList.add('open');
            if (currentUser) {
                document.getElementById('order-customer-name').value = currentUser.username;
                document.getElementById('order-customer-email').value = currentUser.email;
            }
        });

        closeCheckoutModal.addEventListener('click', () => checkoutModal.classList.remove('open'));
        checkoutModal.addEventListener('click', (e) => {
            if (e.target === checkoutModal) checkoutModal.classList.remove('open');
        });

        // Payment Method Selectors in Checkout
        document.querySelectorAll('.payment-option').forEach(opt => {
            opt.addEventListener('click', () => {
                document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                const radio = opt.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });

        // Checkout Form Submit
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('order-customer-name').value;
            const email = document.getElementById('order-customer-email').value;
            const address = document.getElementById('order-customer-address').value;
            const city = document.getElementById('order-customer-city').value;
            const zip = document.getElementById('order-customer-zip').value;
            const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'Card / UPI';

            const submitBtn = document.getElementById('place-order-btn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Order...';

            try {
                const res = await fetch('/api/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        customer_name: name,
                        customer_email: email,
                        customer_address: `${address}, ${city} - ${zip}`,
                        payment_method: paymentMethod
                    })
                });

                const data = await res.json();
                if (data.success && data.order) {
                    checkoutModal.classList.remove('open');

                    // Populate success receipt
                    receiptDetails.innerHTML = `
                        <div class="receipt-row"><span>Order Reference:</span> <strong>#${data.order.order_id}</strong></div>
                        <div class="receipt-row"><span>Placed On:</span> <span>${data.order.timestamp}</span></div>
                        <div class="receipt-row"><span>Customer:</span> <span>${data.order.customer_name} (${data.order.customer_email})</span></div>
                        <div class="receipt-row"><span>Shipping Address:</span> <span>${data.order.customer_address}</span></div>
                        <div class="receipt-row"><span>Payment Status:</span> <strong style="color: #10b981;">Paid (${data.order.payment_method})</strong></div>
                        <hr style="margin: 12px 0; border: none; border-top: 1px solid #e2e8f0;">
                        <div class="receipt-row" style="font-size: 1.1rem;"><span>Total Amount:</span> <strong>${formatCurrency(data.order.total)}</strong></div>
                    `;

                    orderSuccessModal.classList.add('open');
                    await fetchCart();
                    await fetchOrders();
                    showToast('🎉 Order placed successfully!');
                } else {
                    alert(data.message || 'Could not place order');
                }
            } catch (err) {
                console.error('Checkout error:', err);
                alert('Something went wrong. Please try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Confirm & Place Order';
            }
        });

        // Success Modal Actions
        successViewOrdersBtn.addEventListener('click', () => {
            orderSuccessModal.classList.remove('open');
            document.getElementById('orders').scrollIntoView({ behavior: 'smooth' });
        });

        successContinueBtn.addEventListener('click', () => {
            orderSuccessModal.classList.remove('open');
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });

        // Product Modal Close & Add
        closeProductModal.addEventListener('click', () => productDetailModal.classList.remove('open'));
        productDetailModal.addEventListener('click', (e) => {
            if (e.target === productDetailModal) productDetailModal.classList.remove('open');
        });

        productModalBody.addEventListener('click', (e) => {
            const addBtn = e.target.closest('.modal-add-cart-btn');
            if (addBtn) {
                const id = addBtn.getAttribute('data-id');
                addToCart(id);
                productDetailModal.classList.remove('open');
            }
        });

        // User Account Dropdown
        userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            userDropdown.classList.remove('show');
        });

        dropdownAuthBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.classList.add('open');
            refreshCaptcha();
        });

        dropdownLogoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                await fetch('/api/auth/logout', { method: 'POST' });
                currentUser = null;
                updateUserUI();
                showToast('Signed out successfully', 'info');
            } catch (err) {
                console.error('Logout error:', err);
            }
        });

        // Auth Tabs (Login / Register)
        tabLoginBtn.addEventListener('click', () => {
            tabLoginBtn.classList.add('active');
            tabRegisterBtn.classList.remove('active');
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
            authFeedback.style.display = 'none';
        });

        tabRegisterBtn.addEventListener('click', () => {
            tabRegisterBtn.classList.add('active');
            tabLoginBtn.classList.remove('active');
            registerForm.classList.add('active');
            loginForm.classList.remove('active');
            authFeedback.style.display = 'none';
        });

        closeAuthModal.addEventListener('click', () => authModal.classList.remove('open'));
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) authModal.classList.remove('open');
        });

        // Demo Login Button
        demoLoginBtn.addEventListener('click', async () => {
            try {
                const res = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username: 'Aadesh Bhamare',
                        password: 'demoPassword123'
                    })
                });
                const data = await res.json();
                if (data.success) {
                    currentUser = data.user;
                    updateUserUI();
                    authModal.classList.remove('open');
                    showToast(`Welcome, ${currentUser.username}!`);
                }
            } catch (err) {
                console.error('Demo login error:', err);
            }
        });

        // Login Form Submit
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            const captcha = document.getElementById('login-captcha').value;

            try {
                const res = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password, captcha })
                });
                const data = await res.json();
                if (data.success) {
                    currentUser = data.user;
                    updateUserUI();
                    authModal.classList.remove('open');
                    showToast(data.message);
                } else {
                    authFeedback.className = 'auth-feedback error';
                    authFeedback.textContent = data.message;
                    authFeedback.style.display = 'block';
                    refreshCaptcha();
                }
            } catch (err) {
                console.error('Login error:', err);
            }
        });

        // Register Form Submit
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const captcha = document.getElementById('reg-captcha').value;

            try {
                const res = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, password, captcha })
                });
                const data = await res.json();
                if (data.success) {
                    currentUser = data.user;
                    updateUserUI();
                    authModal.classList.remove('open');
                    showToast(data.message);
                } else {
                    authFeedback.className = 'auth-feedback error';
                    authFeedback.textContent = data.message;
                    authFeedback.style.display = 'block';
                    refreshCaptcha();
                }
            } catch (err) {
                console.error('Register error:', err);
            }
        });

        // BMC Tabs Switcher
        document.querySelectorAll('.bmc-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.bmc-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const target = tab.getAttribute('data-tab');
                if (target === 'visual') {
                    document.getElementById('bmc-visual-panel').classList.add('active');
                    document.getElementById('bmc-interactive-panel').classList.remove('active');
                } else {
                    document.getElementById('bmc-interactive-panel').classList.add('active');
                    document.getElementById('bmc-visual-panel').classList.remove('active');
                }
            });
        });

        // BMC Hero Button
        const heroBmcBtn = document.getElementById('hero-bmc-btn');
        if (heroBmcBtn) {
            heroBmcBtn.addEventListener('click', () => {
                document.getElementById('bmc').scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Toggle BMC View Modal Button
        const toggleBmcViewBtn = document.getElementById('toggle-bmc-view-btn');
        if (toggleBmcViewBtn) {
            toggleBmcViewBtn.addEventListener('click', () => {
                const interactiveTab = document.querySelector('.bmc-tab[data-tab="interactive"]');
                if (interactiveTab) interactiveTab.click();
                showToast('Switched to complete 9-block strategic canvas');
            });
        }

        // Refresh Orders Button
        refreshOrdersBtn.addEventListener('click', async () => {
            refreshOrdersBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
            await fetchOrders();
            setTimeout(() => {
                refreshOrdersBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh Orders';
                showToast('Orders refreshed from orders.json');
            }, 400);
        });

        // View Receipt Delegation
        ordersTableBody.addEventListener('click', (e) => {
            const receiptBtn = e.target.closest('.view-receipt-btn');
            if (receiptBtn) {
                const orderData = JSON.parse(receiptBtn.getAttribute('data-order'));
                receiptDetails.innerHTML = `
                    <div class="receipt-row"><span>Order Reference:</span> <strong>#${orderData.order_id}</strong></div>
                    <div class="receipt-row"><span>Placed On:</span> <span>${orderData.timestamp}</span></div>
                    <div class="receipt-row"><span>Customer:</span> <span>${orderData.customer_name || 'Customer'} (${orderData.customer_email || ''})</span></div>
                    <div class="receipt-row"><span>Delivery Address:</span> <span>${orderData.customer_address || 'Silicon Valley, CA'}</span></div>
                    <div class="receipt-row"><span>Payment:</span> <strong style="color: #10b981;">${orderData.payment_method || 'Paid Online'}</strong></div>
                    <hr style="margin: 12px 0; border: none; border-top: 1px solid #e2e8f0;">
                    <div class="receipt-row" style="font-size: 1.1rem;"><span>Total Amount:</span> <strong>${formatCurrency(orderData.total)}</strong></div>
                `;
                orderSuccessModal.classList.add('open');
            }
        });

        // Newsletter Submit
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletter-email').value;
            const submitBtn = document.getElementById('newsletter-submit-btn');

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

            try {
                const res = await fetch('/api/newsletter', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                });
                const data = await res.json();
                newsletterFeedback.textContent = data.message;
                newsletterFeedback.style.display = 'block';
                showToast('🎉 20% Discount code LEXEO20 is now active!');
            } catch (err) {
                console.error('Newsletter error:', err);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Get Promo Code</span> <i class="fas fa-arrow-right"></i>';
            }
        });

        // Contact Form Submit
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const subject = document.getElementById('contact-subject').value;
            const message = document.getElementById('contact-message').value;
            const submitBtn = document.getElementById('contact-submit-btn');

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, subject, message })
                });
                const data = await res.json();
                contactFeedback.innerHTML = `<i class="fas fa-check-circle"></i> ${data.message}`;
                contactFeedback.style.display = 'block';
                contactForm.reset();
                showToast('Message sent to customer support!');
            } catch (err) {
                console.error('Contact form error:', err);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }
        });

        // Mobile Hamburger
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });

        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
            });
        });

        // Floating Glass Card 3D tilt on hero
        const floatingCard = document.getElementById('floating-glass-card');
        if (floatingCard) {
            window.addEventListener('mousemove', (e) => {
                const x = (window.innerWidth / 2 - e.pageX) / 45;
                const y = (window.innerHeight / 2 - e.pageY) / 45;
                floatingCard.style.transform = `rotate(-4deg) translate(${x}px, ${y}px)`;
            });
        }
    }

    // Initialize the application
    initApp();
});
