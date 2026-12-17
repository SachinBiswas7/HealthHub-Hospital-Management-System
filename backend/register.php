<?php
declare(strict_types=1);
// Standalone coursework example; not used by the public static website.
// Bind the development server to 127.0.0.1 and use fictional test accounts only.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function respond(int $code, string $message): void {
    http_response_code($code);
    echo json_encode(['message' => $message]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'Send a POST request.');
}
$name = is_string($_POST['name'] ?? null) ? trim($_POST['name']) : '';
$email = is_string($_POST['email'] ?? null) ? trim($_POST['email']) : '';
$password = is_string($_POST['password'] ?? null) ? $_POST['password'] : '';
if ($name === '' || strlen($name) > 100 || strlen($email) > 254 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 8 ||
    strlen($password) > 72 || strpos($password, "\0") !== false) {
    respond(422, 'Provide a name, valid email, and a sample password of 8–72 bytes.');
}
$host = getenv('DB_HOST') ?: '127.0.0.1';
$db = getenv('DB_NAME') ?: 'healthhub_demo';
$user = getenv('DB_USER');
$pass = getenv('DB_PASSWORD');
if ($user === false || $pass === false) {
    respond(503, 'Database environment variables are not configured.');
}
try {
    $pdo = new PDO("mysql:host={$host};dbname={$db};charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
    $stmt->execute([$name, $email, $hash]);
    respond(201, 'Sample registration recorded.');
} catch (PDOException $e) {
    if ($e->getCode() === '23000') respond(409, 'That email is already registered.');
    respond(500, 'Registration could not be completed.');
}
