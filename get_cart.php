<?php
// get_cart.php - Return current cart data as JSON
require_once 'config.php';

header('Content-Type: application/json');

$cart_data = [
    'items' => array_values($_SESSION['cart']),
    'total' => getCartTotal(),
    'count' => getCartCount()
];

echo json_encode($cart_data);
?>