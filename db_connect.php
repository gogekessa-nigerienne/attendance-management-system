<?php


require_once "db_connect.php";

// Import environment variables from connect.env
$env = parse_ini_file(__DIR__ . '/env/connect.env'); // adjust path if needed

// Use the values from the environment file to connect
$conn = new mysqli(
    $env['host'],
    $env['user'],
    $env['password'],
    $env['database']
);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Connection successful
// echo "Connected successfully"; // optional, only for testing
?>
