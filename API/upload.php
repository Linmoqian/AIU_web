<?php
require_once __DIR__ . '/config.php';

cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  json_response(['success' => false, 'errMsg' => 'Method not allowed'], 405);
  exit;
}

if (!isset($_FILES['file']) || !is_array($_FILES['file'])) {
  json_response(['success' => false, 'errMsg' => '缺少文件参数 file']);
  exit;
}

$f = $_FILES['file'];
if ($f['error'] !== UPLOAD_ERR_OK) {
  json_response(['success' => false, 'errMsg' => '上传失败: code ' . $f['error']], 400);
  exit;
}

// 基础校验：仅允许图片，限制 5MB
$allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
$type = mime_content_type($f['tmp_name']);
if (!isset($allowed[$type])) {
  json_response(['success' => false, 'errMsg' => '仅支持 jpg/png/webp 图片']);
  exit;
}
if ($f['size'] > 5 * 1024 * 1024) {
  json_response(['success' => false, 'errMsg' => '图片大小不能超过 5MB']);
  exit;
}

$ext = $allowed[$type];
$dir = realpath(__DIR__ . '/..') . DIRECTORY_SEPARATOR . 'uploads';
if (!is_dir($dir)) { @mkdir($dir, 0775, true); }
$name = date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
$dest = $dir . DIRECTORY_SEPARATOR . $name;

if (!move_uploaded_file($f['tmp_name'], $dest)) {
  json_response(['success' => false, 'errMsg' => '保存失败']);
  exit;
}

// 返回可访问 URL（相对站点根）
$url = '/uploads/' . $name;
json_response(['success' => true, 'url' => $url]);


