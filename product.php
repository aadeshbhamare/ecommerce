<?php
require_once 'config.php';
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- SEO Meta Tags -->
    <title>Zenith Noise Cancelling Headphones | Premium Wireless Sound | Lexeo</title>
    <meta name="description"
        content="Experience immersive, crystal-clear audio with the Zenith Noise Cancelling Headphones. 30-hour battery life, premium comfort, and advanced ANC. Free shipping on all orders.">
    <meta name="keywords"
        content="noise cancelling headphones, wireless headphones, premium audio, Zenith headphones, Lexeo electronics, bluetooth headphones">
    <meta name="author" content="Lexeo Electronics">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="./product.html">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="product">
    <meta property="og:url" content="./product.html">
    <meta property="og:title" content="Zenith Noise Cancelling Headphones | Lexeo">
    <meta property="og:description"
        content="Experience immersive sound with Zenith Noise Cancelling Headphones. Shop now at Lexeo.">
    <meta property="og:image" content="./assets/images/zenith-headphones.jpg">

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="https://www.lexeo.com/product/zenith-headphones">
    <meta property="twitter:title" content="Zenith Noise Cancelling Headphones">
    <meta property="twitter:description" content="Experience immersive sound with Zenith Noise Cancelling Headphones.">
    <meta property="twitter:image" content="https://www.lexeo.com/assets/zenith-headphones.jpg">

    <!-- EmailJS SDK -->
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
    <script type="text/javascript">
        (function () {
            if (typeof emailjs !== 'undefined') {
                emailjs.init("cfje3iSk1eWgc9x6J");
            }
        })();
    </script>

    <!-- Structured Data (JSON-LD) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": "Zenith Noise Cancelling Headphones",
      "image": [
        "https://www.lexeo.com/assets/zenith-headphones.jpg"
       ],
      "description": "Experience immersive sound with Zenith Noise Cancelling Headphones. Features 30-hour battery life, premium comfort, and crystal clear audio.",
      "sku": "ZEN-NC-001",
      "mpn": "925872",
      "brand": {
        "@type": "Brand",
        "name": "Lexeo"
      },
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Alex Johnson"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.5",
        "reviewCount": "89"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.lexeo.com/product/zenith-headphones",
        "priceCurrency": "INR",
        "price": "299.00",
        "priceValidUntil": "2027-12-31",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "Lexeo"
        }
      }
    }
    </script>

    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body>

    <!-- Header -->
    <header>
        <div class="container nav-container">
            <a href="index.php" class="logo">Lexeo<span>.</span></a>
            <nav class="nav-links">
                <a href="index.php">Home</a>
                <a href="index.php#categories">Categories</a>
                <a href="index.php#products">Shop</a>
                <a href="index.php#about">About</a>
            </nav>
            <div class="nav-icons">
                <a href="#" class="cart-icon"><i class="fas fa-shopping-bag"></i><span class="badge">
                        <?php echo getCartCount(); ?>
                    </span></a>
            </div>
        </div>
    </header>

    <!-- Product Details Section -->
    <main class="container section-padding reveal">
        <article class="product-detail">
            <div class="product-detail-grid">
                <!-- Product Image -->
                <div class="product-gallery">
                    <div class="main-image">
                        <div class="placeholder-img"
                            aria-label="Zenith Noise Cancelling Headphones - Side view showcasing premium padding"
                            style="background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%); width: 100%; height: 400px; border-radius: 20px;">
                        </div>
                    </div>
                </div>

                <!-- Product Info -->
                <div class="product-info-col">
                    <span class="product-category">Audio</span>
                    <h1>Zenith Noise Cancelling Headphones</h1>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                        <span>(89 Reviews)</span>
                    </div>
                    <div class="price-container">
                        <span class="current-price">₹299.00</span>
                    </div>
                    <p class="product-description">
                        Immerse yourself in pure audio bliss with the Zenith Noise Cancelling Headphones. Engineered
                        with advanced active noise cancellation technology, these headphones block out external noise so
                        you can focus on your music, podcasts, or calls.
                    </p>
                    <ul class="features-list">
                        <li><i class="fas fa-check"></i> Active Noise Cancellation (ANC)</li>
                        <li><i class="fas fa-check"></i> Up to 30 hours of battery life</li>
                        <li><i class="fas fa-check"></i> Premium memory foam ear cushions</li>
                        <li><i class="fas fa-check"></i> Bluetooth 5.2 connectivity</li>
                    </ul>

                    <div class="action-buttons">
                        <button class="btn btn-primary add-to-cart-btn-static" data-name="Zenith Noise Cancelling"
                            data-price="299.00" data-img="linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)">Add to
                            Cart</button>
                        <button class="btn btn-outline"><i class="far fa-heart"></i> Wishlist</button>
                    </div>
                </div>
            </div>
        </article>
    </main>

    <section class="newsletter section-padding reveal">
        <div class="container newsletter-content">
            <div class="newsletter-text center-header">
                <h2>Join Our Newsletter</h2>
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
                Thank you for subscribing!</p>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container">
            <p>&copy; 2026 Lexeo. All rights reserved.</p>
        </div>
    </footer>

    <!-- Cart Modal (Copied from index.html for consistency) -->
    <div class="cart-modal-overlay" id="cart-modal">
        <div class="cart-modal">
            <div class="cart-header">
                <h2>Your Cart</h2>
                <button class="close-cart"><i class="fas fa-times"></i></button>
            </div>
            <div class="cart-items" id="cart-items-container">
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

    <script src="https://www.paypal.com/sdk/js?client-id=sb&currency=INR"></script>
    <script src="script.js"></script>
</body>

</html>