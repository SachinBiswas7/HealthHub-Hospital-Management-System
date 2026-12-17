-- Local development only. Contains no real user data.
CREATE DATABASE IF NOT EXISTS healthhub_demo
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE healthhub_demo;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
