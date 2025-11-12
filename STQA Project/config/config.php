<?php
// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
// IMPORTANT: Set your MySQL password here if you have one
// If no password, leave as empty string ''
define('DB_PASS', 'sohamzoey3');
define('DB_NAME', 'covid19_db');

// Create database connection
function getDBConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    if ($conn->connect_error) {
        // Better error handling for JSON responses
        if (php_sapi_name() !== 'cli') {
            header('Content-Type: application/json');
            echo json_encode([
                'success' => false, 
                'message' => 'Database connection failed. Please check config/config.php and ensure MySQL is running and database exists.',
                'error' => $conn->connect_error
            ]);
            exit;
        } else {
            die("Connection failed: " . $conn->connect_error);
        }
    }
    
    return $conn;
}

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
?>

