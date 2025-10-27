<?php
require_once __DIR__ . '/config.php';

cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  json_response(['success'=>false,'errMsg'=>'Method not allowed'], 405);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) { $data = $_POST; }

$mobile = trim($data['mobile'] ?? '');
$status = trim($data['status'] ?? ''); // admitted|rejected|interview
$department = trim($data['department'] ?? '');
$name = trim($data['name'] ?? '');

if ($mobile === '' || $status === '') {
  json_response(['success'=>false,'errMsg'=>'缺少必要参数 mobile/status']);
  exit;
}

try {
  $pdo = get_pdo();
  ensure_schema($pdo);

  $sql = "INSERT INTO admissions (name, mobile, status, department)
          VALUES (:name, :mobile, :status, :department)
          ON DUPLICATE KEY UPDATE name=VALUES(name), status=VALUES(status), department=VALUES(department)";
  $stmt = $pdo->prepare($sql);
  $stmt->execute([
    ':name' => $name ?: null,
    ':mobile' => $mobile,
    ':status' => $status,
    ':department' => $department ?: null,
  ]);

  json_response(['success'=>true]);
} catch (Throwable $e) {
  json_response(['success'=>false, 'errMsg'=>$e->getMessage()], 500);
}


