<?php
require_once __DIR__ . '/config.php';

cors();
header('Content-Type: application/json; charset=utf-8');

$data = [
  'ok' => true,
  'php_version' => PHP_VERSION,
  'has_pdo' => class_exists('PDO'),
  'pdo_mysql' => extension_loaded('pdo_mysql'),
  'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? '',
  'script' => __FILE__,
];

echo json_encode($data, JSON_UNESCAPED_UNICODE);
?>


