<?php
// save_order.php - Persist cart data to a JSON file for "manual" viewing
require_once 'config.php';

header('Content-Type: application/json');

if (!empty($_SESSION['cart'])) {
    $ordersFile = 'orders.json';

    // Format the new order
    $newOrder = [
        'order_id' => 'ORD-' . time(),
        'timestamp' => date('Y-m-d H:i:s'),
        'items' => array_values($_SESSION['cart']),
        'total' => getCartTotal(),
        'status' => 'Pending/Paid'
    ];

    // Read existing orders
    $existingOrders = [];
    if (file_exists($ordersFile)) {
        $json = file_get_contents($ordersFile);
        $existingOrders = json_decode($json, true) ?: [];
    }

    // Append new order
    $existingOrders[] = $newOrder;

    // Save back to file
    if (file_put_contents($ordersFile, json_encode($existingOrders, JSON_PRETTY_PRINT))) {
        echo json_encode(['success' => true, 'order_id' => $newOrder['order_id']]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to save order to file.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Cart is empty.']);
}
?>