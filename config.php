<?php
// config.php - Centralized Configuration and Session Management
session_start();

// Database configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'lexeo_db');
define('DB_USER', 'root');
define('DB_PASS', '');

// Initialize cart if it doesn't exist
if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

// Database connection
try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME, DB_USER, DB_PASS);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    // We don't want to kill the app if DB is not setup yet, just log it
    error_log("Database connection failed: " . $e->getMessage());
}

// Function to get cart total
function getCartTotal()
{
    $total = 0;
    foreach ($_SESSION['cart'] as $item) {
        $total += $item['price'] * $item['quantity'];
    }
    return $total;
}

// Function to get total item count
function getCartCount()
{
    $count = 0;
    foreach ($_SESSION['cart'] as $item) {
        $count += $item['quantity'];
    }
    return $count;
}
?>