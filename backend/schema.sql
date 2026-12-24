
-- Create our database if it does not exist
CREATE DATABASE IF NOT EXISTS message_board;

-- Select our database
USE message_board;

-- Create messages table if it does not exist
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
