<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lexeo | Premium Electronics & Wireless Audio</title>
    <meta name="description"
        content="Discover premium electronics and accessories at Lexeo. Shop the latest headphones, smartwatches, and digital cameras. Experience true innovation today.">
    <meta name="keywords" content="electronics, headphones, smartwatches, cameras, premium tech, Lexeo">
    <meta name="author" content="Lexeo Inc.">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="./index.html">
    <meta property="og:title" content="Lexeo | Premium Electronics & Wireless Audio">
    <meta property="og:description" content="Shop the latest in premium electronics. Quality, innovation, and design.">
    <meta property="og:image" content="./assets/images/og-image.jpg">

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="./index.html">
    <meta property="twitter:title" content="Lexeo | Premium Electronics">
    <meta property="twitter:description" content="Shop the latest in premium electronics.">
    <meta property="twitter:image" content="./assets/images/twitter-image.jpg">

    <!-- EmailJS SDK -->
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
    <script type="text/javascript">
        (function () {
            // Initialize EmailJS with your Public Key
            // You can find this in your EmailJS Dashboard under the 'Account' tab
            if (typeof emailjs !== 'undefined') {
                emailjs.init("cfje3iSk1eWgc9x6J");
            }
        })();
    </script>

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet">

    <link rel="stylesheet" href="style.css">

    <!-- Font Awesome for Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <style>
        /* Splash Screen Overlay */
        #bmc-splash {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.98);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-y: auto;
        }

        #bmc-splash img {
            max-width: 90%;
            max-height: 70vh;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            margin-bottom: 30px;
        }

        #bmc-splash .intro-text {
            text-align: center;
            margin-bottom: 25px;
        }

        #bmc-splash h2 {
            font-family: 'Playfair Display', serif;
            font-size: 2.5rem;
            margin-bottom: 10px;
        }

        #bmc-splash p {
            color: #666;
            font-size: 1.1rem;
        }

        .enter-btn {
            padding: 15px 40px;
            font-size: 1.2rem;
            background: #000;
            color: #fff;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            transition: transform 0.3s ease, background 0.3s ease;
            text-decoration: none;
            display: inline-block;
        }

        .enter-btn:hover {
            background: #333;
            transform: translateY(-3px);
        }

        body.hidden-scroll {
            overflow: hidden;
        }
    </style>
</head>

<body class="<?php echo !isset($_SESSION['user_id']) ? 'hidden-scroll' : ''; ?>">

    <!-- BMC Splash Screen -->
    <?php if (!isset($_SESSION['user_id'])): ?>
        <div id="bmc-splash">
            <div class="intro-text">
                <h2>Welcome to Lexeo</h2>
                <p>E-Business Model Development | Lab Assignment 6</p>
            </div>
            <!-- Use the BMC image user provides -->
            <img src="lab_6_bmc/bmc_visual.png" alt="Lexeo Business Model Canvas">
            <div class="cta-group-splash" style="display: flex; gap: 20px; flex-wrap: wrap; justify-content: center;">
                <a href="login.php" class="enter-btn">Login to Enter &rarr;</a>
                <a href="register.php" class="enter-btn"
                    style="background: transparent; border: 2px solid #000; color: #000;">Register First</a>
                <button
                    onclick="document.getElementById('bmc-splash').style.display='none'; document.body.classList.remove('hidden-scroll');"
                    class="enter-btn" style="background: #666; font-size: 1rem; padding: 10px 25px;">Preview
                    Gallery</button>
            </div>
        </div>
    <?php endif; ?>


    <!-- Navigation -->
    <header class="navbar">
        <div class="container nav-container">
            <a href="index.php" class="logo">Lexeo<span class="dot">.</span></a>
            <nav class="nav-links">
                <a href="index.php" class="active">Home</a>
                <a href="#categories">Categories</a>
                <a href="#products">Shop</a>
                <a href="#about">About</a>
            </nav>
            <div class="search-bar-container">
                <input type="text" id="search-input" placeholder="Search products...">
                <button><i class="fas fa-search"></i></button>
            </div>
            <?php if (isset($_SESSION['username'])): ?>
                <span class="user-greeting">Hi, <?php echo htmlspecialchars($_SESSION['username']); ?></span>
                <a href="logout.php" title="Logout"><i class="fas fa-sign-out-alt"></i></a>
            <?php else: ?>
                <a href="login.php" title="Login"><i class="fas fa-user"></i></a>
            <?php endif; ?>
            <a href="#" class="cart-icon"><i class="fas fa-shopping-bag"></i><span class="badge">
                    <?php echo getCartCount(); ?>
                </span></a>
        </div>
        <div class="hamburger">
            <i class="fas fa-bars"></i>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="container hero-content">
            <div class="hero-text">
                <span class="subtitle">New Collection 2026</span>
                <h1>Experience <br>True <span class="highlight">Innovation</span></h1>
                <p>Discover our curated collection of premium electronics designed to elevate your lifestyle.</p>
                <div class="cta-group">
                    <a href="#products" class="btn btn-primary">Shop Now</a>
                    <a href="#categories" class="btn btn-outline">Explore Categories</a>
                </div>
            </div>
            <div class="hero-visual">
                <div class="visual-circle"></div>
                <div class="glass-card">
                    <div class="card-icon"><i class="fas fa-headphones-alt"></i></div>
                    <div class="card-info">
                        <h4>Ultra Sound</h4>
                        <p>Immersive Audio</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Categories Section -->
    <section id="categories" class="categories section-padding reveal">
        <div class="container">
            <div class="section-header">
                <h2>Browse by Category</h2>
                <a href="#" class="view-all">View All <i class="fas fa-arrow-right"></i></a>
            </div>
            <div class="category-grid">
                <div class="category-card reveal" data-category="audio">
                    <div class="cat-content">
                        <h3>Audio</h3>
                        <p>Headphones & Speakers</p>
                    </div>
                    <div class="cat-bg-overlay"></div>
                </div>
                <div class="category-card reveal" data-category="wearables">
                    <div class="cat-content">
                        <h3>Wearables</h3>
                        <p>Smartwatches & Fitness</p>
                    </div>
                    <div class="cat-bg-overlay"></div>
                </div>
                <div class="category-card reveal" data-category="cameras">
                    <div class="cat-content">
                        <h3>Photography</h3>
                        <p>Cameras & Lenses</p>
                    </div>
                    <div class="cat-bg-overlay"></div>
                </div>
                <div class="category-card reveal" data-category="footwear">
                    <div class="cat-content">
                        <h3>Footwear</h3>
                        <p>Sneakers & Formal Shoes</p>
                    </div>
                    <div class="cat-bg-overlay"></div>
                </div>
                <div class="category-card reveal" data-category="menswear">
                    <div class="cat-content">
                        <h3>Men's Wear</h3>
                        <p>Fashion & Style</p>
                    </div>
                    <div class="cat-bg-overlay"></div>
                </div>
                <div class="category-card reveal" data-category="ladieswear">
                    <div class="cat-content">
                        <h3>Ladies' Wear</h3>
                        <p>Elegance & Chic</p>
                    </div>
                    <div class="cat-bg-overlay"></div>
                </div>

            </div>
        </div>
    </section>

    <!-- Featured Products -->
    <section id="products" class="products section-padding reveal">
        <div class="container">
            <div class="section-header center-header">
                <span class="tagline">Selected for you</span>
                <h2>Featured Products</h2>
            </div>

            <div class="product-grid">
                <!-- Products will be dynamically inserted here by script.js -->
            </div>
        </div>
    </section>

    <section class="newsletter section-padding reveal">
        <div class="container newsletter-content">
            <div class="newsletter-text center-header">
                <h2>Join the Inner Circle</h2>
                <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            </div>
            <!-- EmailJS Marketing Workflow -->
            <div id="mc_embed_signup">
                <form action="#" method="post" id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form"
                    class="validate newsletter-form" novalidate>
                    <div id="mc_embed_signup_scroll">
                        <input type="email" value="" name="EMAIL" class="email" id="mce-EMAIL"
                            placeholder="Enter your email address" required>
                        <!-- bot protection field -->
                        <div style="position: absolute; left: -5000px;" aria-hidden="true"><input type="text"
                                name="b_YOUR_UID_HERE_YOUR_LIST_ID_HERE" tabindex="-1" value=""></div>
                        <button type="submit" name="subscribe" id="mc-embedded-subscribe"
                            class="btn btn-primary">Subscribe</button>
                    </div>
                </form>
            </div>
            <p id="subscription-message"
                style="color: var(--primary); display: none; margin-top: 15px; text-align: center; font-weight: 500;">
                Thank you for joining our inner circle!</p>
        </div>
    </section>

    <section id="contact" class="contact section-padding reveal">
        <div class="container">
            <div class="section-header center-header">
                <span class="tagline">Get in Touch</span>
                <h2>Contact Us</h2>
                <p>Have questions? We're here to help you find the perfect piece of technology.</p>
            </div>

            <div class="contact-grid">
                <div class="contact-info">
                    <div class="info-item">
                        <div class="info-icon"><i class="fas fa-map-marker-alt"></i></div>
                        <div class="info-text">
                            <h4>Our Location</h4>
                            <p>123 Tech Avenue, Silicon Valley, CA 94043</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <div class="info-icon"><i class="fas fa-envelope"></i></div>
                        <div class="info-text">
                            <h4>Email Us</h4>
                            <p>support@lexeo.com</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <div class="info-icon"><i class="fas fa-phone"></i></div>
                        <div class="info-text">
                            <h4>Call Us</h4>
                            <p>+1 (555) 123-4567</p>
                        </div>
                    </div>
                </div>

                <div class="contact-form-container">
                    <form id="contact-form" class="contact-form">
                        <div class="form-group">
                            <input type="text" name="name" placeholder="Your Name" required>
                        </div>
                        <div class="form-group">
                            <input type="email" name="email" placeholder="Your Email" required>
                        </div>
                        <div class="form-group">
                            <input type="text" name="subject" placeholder="Subject">
                        </div>
                        <div class="form-group">
                            <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Send Message</button>
                    </form>
                    <p id="contact-success"
                        style="display: none; color: var(--primary-color); margin-top: 20px; font-weight: 500;">
                        <i class="fas fa-check-circle"></i> Message sent successfully! We'll get back to you soon.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container footer-grid">
            <div class="footer-brand">
                <a href="#" class="logo">Lexeo<span class="dot">.</span></a>
                <p>Premium electronics for the modern lifestyle. Quality, innovation, and design in every product.</p>
                <div class="social-links">
                    <a href="#"><i class="fab fa-facebook-f"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-linkedin-in"></i></a>
                </div>
            </div>
            <div class="footer-links">
                <h4>Shop</h4>
                <ul>
                    <li><a href="#">New Arrivals</a></li>
                    <li><a href="#">Best Sellers</a></li>
                    <li><a href="#">Audio</a></li>
                    <li><a href="#">Accessories</a></li>
                </ul>
            </div>
            <div class="footer-links">
                <h4>Support</h4>
                <ul>
                    <li><a href="#">Help Center</a></li>
                    <li><a href="#">Shipping & Returns</a></li>
                    <li><a href="lab_6_bmc/view_bmc.html" target="_blank">Business Model (Lab 6)</a></li>
                    <li><a href="register.php">Create Account</a></li>
                    <li><a href="login.php">Secure Login</a></li>
                    <li><a href="#">Contact Us</a></li>
                </ul>
            </div>
            <div class="footer-contact">
                <h4>Contact</h4>
                <p><i class="fas fa-map-marker-alt"></i> 123 Tech Avenue, Silicon Valley, CA</p>
                <p><i class="fas fa-phone"></i> +1 (555) 123-4567</p>
                <p><i class="fas fa-envelope"></i> support@lexeo.com</p>
            </div>
        </div>
        <div class="container footer-bottom">
            <p>&copy; 2026 Lexeo Inc. All rights reserved.</p>
        </div>
    </footer>

    <!-- Cart Modal -->
    <div class="cart-modal-overlay" id="cart-modal">
        <div class="cart-modal">
            <div class="cart-header">
                <h2>Your Cart</h2>
                <button class="close-cart"><i class="fas fa-times"></i></button>
            </div>
            <div class="cart-items" id="cart-items-container">
                <!-- Cart items will be injected here -->
                <p class="empty-cart-msg">Your cart is empty.</p>
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <span>Total:</span>
                    <span id="cart-total-price">₹
                        <?php echo number_format(getCartTotal(), 2); ?>
                    </span>
                </div>
                <div id="paypal-button-container"></div>
            </div>
        </div>
    </div>

    <!-- PayPal SDK -->
    <script src="https://www.paypal.com/sdk/js?client-id=sb&currency=INR"></script>
    <script src="script.js"></script>
</body>

</html>