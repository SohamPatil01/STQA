<?php
require_once '../config/config.php';

header('Content-Type: application/json');

$conn = getDBConnection();

$sql = "SELECT c.id, c.username, c.comment_text, c.created_at 
        FROM comments c 
        ORDER BY c.created_at DESC 
        LIMIT 50";

$result = $conn->query($sql);

$comments = [];
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $comments[] = $row;
    }
}

echo json_encode([
    'success' => true,
    'comments' => $comments
]);

$conn->close();
?>

