<?php
// add_to_cart.php - Handle adding items to the session cart
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get JSON data from request body
    $data = json_decode(file_get_contents('php://input'), true);

    if (isset($data['id']) && isset($data['name']) && isset($data['price'])) {
        $id = $data['id'];
        $name = $data['name'];
        $price = (float) $data['price'];
        $image_gradient = isset($data['image_gradient']) ? $data['image_gradient'] : '';

        // Check if item already exists in cart
        if (isset($_SESSION['cart'][$id])) {
            $_SESSION['cart'][$id]['quantity'] += 1;
        } else {
            $_SESSION['cart'][$id] = [
                'name' => $name,
                'price' => $price,
                'quantity' => 1,
                'image_gradient' => $image_gradient
            ];
        }

        echo json_encode(['success' => true, 'cart_count' => getCartCount(), 'message' => "$name added to cart!"]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid product data.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
}
?>