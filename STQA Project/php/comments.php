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

$username = trim($_POST['username'] ?? '');
$commentText = trim($_POST['commentText'] ?? '');

// Validation
$commentPattern = '/^.{10,500}$/';

if (empty($username)) {
    echo json_encode(['success' => false, 'message' => 'Username is required']);
    $conn->close();
    exit;
}

if (empty($commentText) || !preg_match($commentPattern, $commentText)) {
    echo json_encode(['success' => false, 'message' => 'Comment must be between 10 and 500 characters']);
    $conn->close();
    exit;
}

// Get user_id from username
$stmt = $conn->prepare("SELECT id FROM users WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'User not found']);
    $stmt->close();
    $conn->close();
    exit;
}

$user = $result->fetch_assoc();
$userId = $user['id'];
$stmt->close();

// Insert comment
$stmt = $conn->prepare("INSERT INTO comments (user_id, username, comment_text) VALUES (?, ?, ?)");
$stmt->bind_param("iss", $userId, $username, $commentText);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Comment posted successfully!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to post comment. Please try again.']);
}

$stmt->close();
$conn->close();
?>

