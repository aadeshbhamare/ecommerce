-- database.sql - SQL script to set up the Lexeo E-Commerce database and tables
CREATE DATABASE IF NOT EXISTS lexeo_db;
USE lexeo_db;

-- Table for orders
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(50) NOT NULL UNIQUE,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending/Paid',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for individual order items
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_db_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL,
    image_gradient VARCHAR(255),
    FOREIGN KEY (order_db_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Table for users (Lab 7)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
