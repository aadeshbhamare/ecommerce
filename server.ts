import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image_gradient?: string;
  image?: string;
  category?: string;
}

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image_gradient?: string;
}

interface Order {
  order_id: string;
  timestamp: string;
  customer_name?: string;
  customer_email?: string;
  customer_address?: string;
  payment_method?: string;
  items: OrderItem[];
  total: number;
  status: string;
}

// In-memory cart store (keyed by session or default)
let currentCart: CartItem[] = [
  {
    id: 2,
    name: "Chronos Smart Watch",
    price: 199.0,
    quantity: 1,
    image_gradient: "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)",
    category: "wearables",
  },
];

// Current logged in user state
let currentUser: { id: number; username: string; email: string } | null = {
  id: 1,
  username: "Aadesh (Demo User)",
  email: "bhamareaadesh3011@gmail.com",
};

// Captcha store
let currentCaptcha = { num1: 3, num2: 5, answer: 8, text: "3 + 5 = ?" };

function generateCaptcha() {
  const num1 = Math.floor(Math.random() * 9) + 1;
  const num2 = Math.floor(Math.random() * 9) + 1;
  currentCaptcha = {
    num1,
    num2,
    answer: num1 + num2,
    text: `${num1} + ${num2} = ?`,
  };
  return currentCaptcha;
}

function loadProducts(): any[] {
  try {
    const filePath = path.join(__dirname, "products.json");
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading products.json:", err);
  }
  return [];
}

function loadOrders(): Order[] {
  try {
    const filePath = path.join(__dirname, "orders.json");
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading orders.json:", err);
  }
  return [];
}

function saveOrders(orders: Order[]): boolean {
  try {
    const filePath = path.join(__dirname, "orders.json");
    fs.writeFileSync(filePath, JSON.stringify(orders, null, 4), "utf-8");
    return true;
  } catch (err) {
    console.error("Error saving orders.json:", err);
    return false;
  }
}

function getCartStats() {
  const count = currentCart.reduce((sum, item) => sum + item.quantity, 0);
  const total = currentCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { items: currentCart, count, total };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Expose static assets
  app.use("/lab_6_bmc", express.static(path.join(__dirname, "lab_6_bmc")));
  app.use("/assets", express.static(path.join(__dirname, "assets")));

  /* -------------------------------------------------------------------------- */
  /*                                PRODUCTS API                                */
  /* -------------------------------------------------------------------------- */
  app.get("/api/products", (req, res) => {
    const products = loadProducts();
    const { category, search, sort } = req.query;

    let filtered = [...products];

    if (category && category !== "all") {
      filtered = filtered.filter(
        (p) => String(p.category).toLowerCase() === String(category).toLowerCase()
      );
    }

    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.category && p.category.toLowerCase().includes(q))
      );
    }

    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    res.json(filtered);
  });

  app.get("/api/products/:id", (req, res) => {
    const products = loadProducts();
    const id = parseInt(req.params.id, 10);
    const product = products.find((p) => p.id === id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  /* -------------------------------------------------------------------------- */
  /*                                  CART API                                  */
  /* -------------------------------------------------------------------------- */
  app.get("/api/cart", (req, res) => {
    res.json(getCartStats());
  });

  // Legacy PHP compatibility for get_cart.php
  app.get("/get_cart.php", (req, res) => {
    res.json(getCartStats());
  });

  app.post(["/api/cart/add", "/add_to_cart.php"], (req, res) => {
    const { id, name, price, image_gradient, image, category } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ success: false, message: "Invalid product data" });
    }

    const numericPrice = parseFloat(price);
    const existingIndex = currentCart.findIndex(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );

    if (existingIndex > -1) {
      currentCart[existingIndex].quantity += 1;
    } else {
      currentCart.push({
        id: id || Date.now(),
        name,
        price: numericPrice,
        quantity: 1,
        image_gradient: image_gradient || "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)",
        image: image || "",
        category: category || "general",
      });
    }

    const stats = getCartStats();
    res.json({
      success: true,
      message: `Added "${name}" to your cart!`,
      ...stats,
    });
  });

  app.post(["/api/cart/update", "/update_cart.php"], (req, res) => {
    const { id, quantity } = req.body;
    const item = currentCart.find((i) => i.id === Number(id));
    if (item) {
      const q = parseInt(quantity, 10);
      if (q > 0) {
        item.quantity = q;
      } else {
        currentCart = currentCart.filter((i) => i.id !== Number(id));
      }
    }
    res.json({ success: true, ...getCartStats() });
  });

  app.post(["/api/cart/remove", "/remove_from_cart.php"], (req, res) => {
    const { id, name } = req.body;
    if (id !== undefined) {
      currentCart = currentCart.filter((item) => String(item.id) !== String(id));
    } else if (name) {
      currentCart = currentCart.filter((item) => item.name !== name);
    }
    res.json({ success: true, ...getCartStats() });
  });

  app.all(["/api/cart/clear", "/clear_cart.php"], (req, res) => {
    currentCart = [];
    res.json({ success: true, ...getCartStats() });
  });

  /* -------------------------------------------------------------------------- */
  /*                                 ORDERS API                                 */
  /* -------------------------------------------------------------------------- */
  app.get("/api/orders", (req, res) => {
    const orders = loadOrders();
    res.json(orders);
  });

  app.post(["/api/orders", "/save_order.php"], (req, res) => {
    const { customer_name, customer_email, customer_address, payment_method, items: customItems } = req.body || {};
    const itemsToOrder = (customItems && customItems.length > 0) ? customItems : currentCart;

    if (!itemsToOrder || itemsToOrder.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    const total = itemsToOrder.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    const orderId = `ORD-${Date.now().toString().slice(-8)}`;
    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    const newOrder: Order = {
      order_id: orderId,
      timestamp,
      customer_name: customer_name || (currentUser ? currentUser.username : "Guest Shopper"),
      customer_email: customer_email || (currentUser ? currentUser.email : "customer@example.com"),
      customer_address: customer_address || "123 Tech Street, Silicon City",
      payment_method: payment_method || "Online / Card / PayPal",
      items: itemsToOrder.map((i: any) => ({
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image_gradient: i.image_gradient || "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
      })),
      total,
      status: "Paid & Confirmed",
    };

    const existingOrders = loadOrders();
    existingOrders.push(newOrder);
    saveOrders(existingOrders);

    // Empty cart upon successful order
    currentCart = [];

    res.json({
      success: true,
      message: "Order placed successfully!",
      order: newOrder,
      ...getCartStats(),
    });
  });

  /* -------------------------------------------------------------------------- */
  /*                                  AUTH API                                  */
  /* -------------------------------------------------------------------------- */
  app.get("/api/auth/me", (req, res) => {
    res.json({
      authenticated: !!currentUser,
      user: currentUser,
    });
  });

  app.get("/api/auth/captcha", (req, res) => {
    const captcha = generateCaptcha();
    res.json({ text: captcha.text, question: captcha.text });
  });

  app.post(["/api/auth/login", "/login.php"], (req, res) => {
    const { username, password, captcha } = req.body;

    if (captcha && parseInt(captcha, 10) !== currentCaptcha.answer) {
      return res.status(400).json({
        success: false,
        message: "Incorrect CAPTCHA answer. Please try again.",
      });
    }

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required.",
      });
    }

    currentUser = {
      id: Date.now(),
      username: username.trim(),
      email: `${username.trim().toLowerCase()}@lexeo.com`,
    };

    // Regenerate captcha for next attempt
    generateCaptcha();

    res.json({
      success: true,
      message: `Welcome back, ${currentUser.username}!`,
      user: currentUser,
    });
  });

  app.post(["/api/auth/register", "/register.php"], (req, res) => {
    const { username, email, password, captcha } = req.body;

    if (captcha && parseInt(captcha, 10) !== currentCaptcha.answer) {
      return res.status(400).json({
        success: false,
        message: "Incorrect CAPTCHA answer.",
      });
    }

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    currentUser = {
      id: Date.now(),
      username: username.trim(),
      email: email.trim(),
    };

    generateCaptcha();

    res.json({
      success: true,
      message: `Account created! Welcome, ${currentUser.username}!`,
      user: currentUser,
    });
  });

  app.post(["/api/auth/logout", "/logout.php"], (req, res) => {
    currentUser = null;
    res.json({ success: true, message: "Logged out successfully." });
  });

  /* -------------------------------------------------------------------------- */
  /*                               CONTACT & NEWSLETTER                         */
  /* -------------------------------------------------------------------------- */
  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    res.json({
      success: true,
      message: "Thank you for subscribing! Use promo code LEXEO20 for 20% off your first purchase.",
      promoCode: "LEXEO20",
    });
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Please fill in all required fields." });
    }
    res.json({
      success: true,
      message: "Message sent successfully! Our customer support team will contact you within 24 hours.",
    });
  });

  // Direct file handlers for existing PHP link targets
  app.get("/orders.php", (req, res) => {
    res.redirect("/#orders");
  });
  app.get("/login.php", (req, res) => {
    res.redirect("/#auth");
  });
  app.get("/register.php", (req, res) => {
    res.redirect("/#auth");
  });
  app.get("/product.php", (req, res) => {
    res.redirect("/#products");
  });
  app.get("/success.php", (req, res) => {
    res.redirect("/#orders");
  });

  /* -------------------------------------------------------------------------- */
  /*                           VITE / STATIC SERVING                            */
  /* -------------------------------------------------------------------------- */
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
