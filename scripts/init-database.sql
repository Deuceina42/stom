CREATE DATABASE IF NOT EXISTS song_gift_db;
USE song_gift_db;

CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,

    recipient_name VARCHAR(100) NOT NULL,
    recipient_gender ENUM('male', 'female', 'other') NOT NULL,
    recipient_age INT,
    occasion VARCHAR(100) NOT NULL,
    song_style VARCHAR(100) NOT NULL,
    song_mood VARCHAR(100) NOT NULL,
    additional_details TEXT,

    customer_phone VARCHAR(20),
    telegram_username VARCHAR(100),
    telegram_chat_id VARCHAR(50),

    status ENUM('awaiting_phone', 'pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'awaiting_phone',
    audio_path VARCHAR(500),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,

    INDEX idx_status (status),
    INDEX idx_order_number (order_number),
    INDEX idx_phone (customer_phone)
);

CREATE TABLE admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
