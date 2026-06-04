<?php
// Create First Admin Script

$dbPath = __DIR__ . '/app.db';

if (!file_exists($dbPath)) {
    echo "Database does not exist. Please run sqlite_init.php first.";
    exit;
}

try {
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $email = 'admin@admin.com';
    $password = 'admin123'; // Default password - should be changed
    $fullName = 'Super Admin';
    $whatsapp = '0000000000';
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $db->prepare("INSERT INTO users (email, whatsapp, password_hash, full_name, is_verified, status) VALUES (?, ?, ?, ?, 1, 'ACTIVE')");
    $stmt->execute([$email, $whatsapp, $passwordHash, $fullName]);

    echo "Admin user created successfully.";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
