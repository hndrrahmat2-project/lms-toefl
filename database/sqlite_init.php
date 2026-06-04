<?php
// SQLite Initialization Script

$dbPath = __DIR__ . '/app.db';
$schemaPath = __DIR__ . '/schema.sql';

if (file_exists($dbPath)) {
    echo "Database already exists.";
    exit;
}

try {
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $schema = file_get_contents($schemaPath);
    if ($schema === false) {
        throw new Exception("Could not read schema file.");
    }

    $db->exec($schema);
    echo "Database initialized successfully.";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
