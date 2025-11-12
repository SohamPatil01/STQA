<?php
require_once '../config/config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

try {
    $conn = getDBConnection();
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Database connection error. Please check your MySQL configuration.']);
    exit;
}

// Get form data
$username = trim($_POST['username'] ?? '');
$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$confirmPassword = $_POST['confirmPassword'] ?? '';
$fullName = trim($_POST['fullName'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$age = $_POST['age'] ?? null;
$address = trim($_POST['address'] ?? '');
$city = trim($_POST['city'] ?? '');
$state = trim($_POST['state'] ?? '');
$country = trim($_POST['country'] ?? '');
$healthStatus = $_POST['healthStatus'] ?? '';
$vaccinationStatus = $_POST['vaccinationStatus'] ?? '';

// Validation patterns
$usernamePattern = '/^[a-zA-Z0-9_]{3,20}$/';
$emailPattern = '/^[^\s@]+@[^\s@]+\.[^\s@]+$/';
$passwordPattern = '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/';
$fullNamePattern = '/^[a-zA-Z\s]{2,50}$/';
$phonePattern = '/^(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/';

// Validate inputs
$errors = [];

if (empty($username) || !preg_match($usernamePattern, $username)) {
    $errors[] = 'Invalid username format';
}

if (empty($email) || !preg_match($emailPattern, $email)) {
    $errors[] = 'Invalid email format';
}

if (empty($password) || !preg_match($passwordPattern, $password)) {
    $errors[] = 'Invalid password format';
}

if ($password !== $confirmPassword) {
    $errors[] = 'Passwords do not match';
}

if (empty($fullName) || !preg_match($fullNamePattern, $fullName)) {
    $errors[] = 'Invalid full name format';
}

if (!empty($phone) && !preg_match($phonePattern, $phone)) {
    $errors[] = 'Invalid phone number format';
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    $conn->close();
    exit;
}

// Check if username or email already exists
$stmt = $conn->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
$stmt->bind_param("ss", $username, $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Username or email already exists']);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();

// Hash password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Insert user
$stmt = $conn->prepare("INSERT INTO users (username, email, password, full_name, phone) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $username, $email, $hashedPassword, $fullName, $phone);

if ($stmt->execute()) {
    $userId = $stmt->insert_id;
    $stmt->close();

    // Insert registration details if provided
    if ($age || $address || $city || $state || $country || $healthStatus || $vaccinationStatus) {
        $stmt = $conn->prepare("INSERT INTO registration_details (user_id, age, address, city, state, country, health_status, vaccination_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("iissssss", $userId, $age, $address, $city, $state, $country, $healthStatus, $vaccinationStatus);
        $stmt->execute();
        $stmt->close();
    }

    echo json_encode(['success' => true, 'message' => 'Registration successful! You can now login.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Registration failed. Please try again.']);
}

$conn->close();
?>

