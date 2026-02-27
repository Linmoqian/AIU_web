<?php
// 数据库配置（建议上线时改为读取环境变量）
// 你可在部署环境设置同名环境变量覆盖默认值
// 或创建 config.local.php 文件定义本地配置（不会被提交到 Git）

$DB_HOST = getenv('DB_HOST') ?: 'localhost';
$DB_PORT = getenv('DB_PORT') ?: '3306';
$DB_USER = getenv('DB_USER') ?: 'root';
$DB_PASS = getenv('DB_PASS') ?: 'your_password_here';
$DB_NAME = getenv('DB_NAME') ?: 'aiu';

// 加载本地配置文件（如果存在）
if (file_exists(__DIR__ . '/config.local.php')) {
    include __DIR__ . '/config.local.php';
}

function get_pdo(): PDO {
  global $DB_HOST, $DB_PORT, $DB_USER, $DB_PASS, $DB_NAME;

  $dsnNoDb = "mysql:host={$DB_HOST};port={$DB_PORT};charset=utf8mb4";
  $options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
  ];

  // 先连实例，确保数据库存在
  $pdo = new PDO($dsnNoDb, $DB_USER, $DB_PASS, $options);
  $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$DB_NAME}` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci");
  $pdo = null;

  // 连接到具体数据库
  $dsn = "mysql:host={$DB_HOST};port={$DB_PORT};dbname={$DB_NAME};charset=utf8mb4";
  $pdo = new PDO($dsn, $DB_USER, $DB_PASS, $options);
  return $pdo;
}

function ensure_schema(PDO $pdo): void {
  // 报名表
  $pdo->exec(<<<SQL
CREATE TABLE IF NOT EXISTS `signup` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(64) NOT NULL,
  `mobile` VARCHAR(32) NOT NULL,
  `wechat` VARCHAR(64) DEFAULT NULL,
  `birth` DATE DEFAULT NULL,
  `gender` VARCHAR(8) DEFAULT NULL,
  `political` VARCHAR(32) DEFAULT NULL,
  `college` VARCHAR(128) NOT NULL,
  `grade` VARCHAR(32) NOT NULL,
  `majorClass` VARCHAR(128) DEFAULT NULL,
  `firstChoice` VARCHAR(32) DEFAULT NULL,
  `secondChoice` VARCHAR(32) DEFAULT NULL,
  `adjustable` TINYINT(1) DEFAULT 0,
  `intro` TEXT,
  `other` TEXT,
  `avatarUrl` VARCHAR(512) DEFAULT NULL,
  `status` VARCHAR(32) DEFAULT 'interview',
  `openid` VARCHAR(128) DEFAULT NULL,
  `createdAt` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_mobile` (`mobile`),
  KEY `idx_name` (`name`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
SQL);

  // 录取表
  $pdo->exec(<<<SQL
CREATE TABLE IF NOT EXISTS `admissions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `openid` VARCHAR(128) DEFAULT NULL,
  `name` VARCHAR(64) DEFAULT NULL,
  `mobile` VARCHAR(32) NOT NULL,
  `status` VARCHAR(32) NOT NULL,
  `department` VARCHAR(32) DEFAULT NULL,
  `createdAt` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_mobile` (`mobile`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
SQL);
}

function json_response($data, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
}

function cors(): void {
  header('Access-Control-Allow-Origin: *');
  header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type, Authorization');
  if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
}


