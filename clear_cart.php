<?php
// clear_cart.php - Clear the session cart after checkout
require_once 'config.php';

header('Content-Type: application/json');

$_SESSION['cart'] = [];

echo json_encode(['success' => true]);
?>