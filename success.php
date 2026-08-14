<?php require_once 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You | Lexeo</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        .success-page {
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }

        .success-card {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(20px);
            padding: 50px;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            max-width: 500px;
            width: 90%;
            animation: popIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes popIn {
            from {
                transform: scale(0.9);
                opacity: 0;
            }

            to {
                transform: scale(1);
                opacity: 1;
            }
        }

        .success-icon {
            font-size: 5rem;
            color: #4cd137;
            margin-bottom: 20px;
        }

        .success-card h1 {
            font-family: var(--font-heading);
            font-size: 2.5rem;
            margin-bottom: 15px;
        }

        .success-card p {
            color: var(--text-light);
            margin-bottom: 30px;
        }
    </style>
</head>

<body>
    <main class="success-page">
        <div class="success-card">
            <div class="success-icon"><i class="fas fa-check-circle"></i></div>
            <h1>Payment Successful!</h1>
            <p>Thank you for choosing Lexeo. Your order has been placed successfully and is being processed. You will
                receive a confirmation email shortly.</p>
            <a href="index.php" class="btn btn-primary">Back to Home</a>
        </div>
    </main>
</body>

</html>