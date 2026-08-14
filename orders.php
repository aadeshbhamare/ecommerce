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
    <title>Lexeo | Order Management</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .admin-panel {
            padding: 50px 0;
            min-height: 80vh;
        }

        .order-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 30px;
            background: white;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }

        .order-table th,
        .order-table td {
            padding: 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }

        .order-table th {
            background: var(--primary);
            color: white;
        }

        .status-badge {
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            background: #e1f5fe;
            color: #01579b;
        }
    </style>
</head>

<body>
    <header class="navbar">
        <div class="container nav-container">
            <a href="index.php" class="logo">Lexeo<span>. Admin</span></a>
            <nav class="nav-links">
                <a href="index.php">Back to Shop</a>
            </nav>
        </div>
    </header>

    <main class="admin-panel container">
        <h1>Recent Orders</h1>
        <p>This data is stored in <code>orders.json</code>. You can edit that file manually if needed.</p>

        <table class="order-table">
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <?php
                $ordersFile = 'orders.json';
                if (file_exists($ordersFile)) {
                    $orders = json_decode(file_get_contents($ordersFile), true);
                    if ($orders) {
                        foreach (array_reverse($orders) as $order) {
                            $itemNames = [];
                            foreach ($order['items'] as $item) {
                                $itemNames[] = $item['name'] . ' (x' . $item['quantity'] . ')';
                            }
                            echo "<tr>
                                <td>#{$order['order_id']}</td>
                                <td>{$order['timestamp']}</td>
                                <td>" . implode(', ', $itemNames) . "</td>
                                <td>₹" . number_format($order['total'], 2) . "</td>
                                <td><span class='status-badge'>{$order['status']}</span></td>
                            </tr>";
                        }
                    } else {
                        echo "<tr><td colspan='5'>No orders found yet.</td></tr>";
                    }
                } else {
                    echo "<tr><td colspan='5'>No orders file created yet.</td></tr>";
                }
                ?>
            </tbody>
        </table>
    </main>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 Lexeo Admin Dashboard</p>
        </div>
    </footer>
</body>

</html>