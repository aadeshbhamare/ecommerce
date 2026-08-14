<?php
require_once 'config.php';

$message = '';
$message_type = '';

// Simple Math CAPTCHA
if (!isset($_SESSION['captcha'])) {
    $num1 = rand(1, 9);
    $num2 = rand(1, 9);
    $_SESSION['captcha'] = $num1 + $num2;
    $_SESSION['captcha_text'] = "$num1 + $num2 = ?";
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    $user_captcha = (int) $_POST['captcha'];

    if ($user_captcha !== $_SESSION['captcha']) {
        $message = "Incorrect CAPTCHA.";
        $message_type = "error";
        // Log failed CAPTCHA
        file_put_contents('security.log', "[" . date('Y-m-d H:i:s') . "] [FAIL] CAPTCHA mismatch for $username from IP " . $_SERVER['REMOTE_ADDR'] . "\n", FILE_APPEND);
    } else {
        try {
            $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
            $stmt->execute([$username]);
            $user = $stmt->fetch();

            if ($user && password_verify($password, $user['password'])) {
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['username'] = $user['username'];

                // Log success
                file_put_contents('security.log', "[" . date('Y-m-d H:i:s') . "] [SUCCESS] Login successful for $username from IP " . $_SERVER['REMOTE_ADDR'] . "\n", FILE_APPEND);

                header("Location: index.php");
                exit();
            } else {
                $message = "Invalid username or password.";
                $message_type = "error";
                // Log failed attempt
                file_put_contents('security.log', "[" . date('Y-m-d H:i:s') . "] [FAIL] Failed login attempt for $username from IP " . $_SERVER['REMOTE_ADDR'] . "\n", FILE_APPEND);
            }
        } catch (PDOException $e) {
            $message = "Error: " . $e->getMessage();
            $message_type = "error";
        }
    }

    // Reset CAPTCHA for next attempt
    $num1 = rand(1, 9);
    $num2 = rand(1, 9);
    $_SESSION['captcha'] = $num1 + $num2;
    $_SESSION['captcha_text'] = "$num1 + $num2 = ?";
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lexeo | Login</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .auth-container {
            max-width: 400px;
            margin: 100px auto;
            padding: 30px;
            background: #fff;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .auth-container h2 {
            text-align: center;
            margin-bottom: 25px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
        }

        .form-group input {
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-sizing: border-box;
        }

        .captcha-box {
            background: #f3f4f6;
            padding: 10px;
            border-radius: 8px;
            text-align: center;
            font-weight: bold;
            margin-bottom: 10px;
            font-size: 1.2rem;
        }

        .auth-btn {
            width: 100%;
            padding: 12px;
            background: #000;
            color: #fff;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 1rem;
        }

        .message {
            padding: 10px;
            margin-bottom: 15px;
            border-radius: 5px;
            text-align: center;
        }

        .error {
            background: #fee2e2;
            color: #dc2626;
        }

        .auth-links {
            text-align: center;
            margin-top: 15px;
            font-size: 0.9rem;
        }
    </style>
</head>

<body>
    <div class="auth-container">
        <h2>Secure Login</h2>
        <?php if ($message): ?>
            <div class="message <?php echo $message_type; ?>">
                <?php echo $message; ?>
            </div>
        <?php endif; ?>
        <form method="POST">
            <div class="form-group">
                <label>Username</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" required>
            </div>
            <div class="form-group">
                <label>Security Question</label>
                <div class="captcha-box">
                    <?php echo $_SESSION['captcha_text']; ?>
                </div>
                <input type="number" name="captcha" placeholder="Answer" required>
            </div>
            <button type="submit" class="auth-btn">Login</button>
        </form>
        <div class="auth-links">
            Don't have an account? <a href="register.php">Register here</a>
        </div>
    </div>
</body>

</html>