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
if ($mobile === '') {
  json_response(['success'=>false,'errMsg'=>'缺少必要参数 mobile'], 400);
  exit;
}

try {
  $pdo = get_pdo();
  ensure_schema($pdo);

  // 先删除录取表中的关联记录，再删报名表
  $stmt = $pdo->prepare('DELETE FROM admissions WHERE mobile = :mobile');
  $stmt->execute([':mobile' => $mobile]);

  $stmt2 = $pdo->prepare('DELETE FROM signup WHERE mobile = :mobile');
  $stmt2->execute([':mobile' => $mobile]);

  json_response(['success'=>true]);
} catch (Throwable $e) {
  json_response(['success'=>false, 'errMsg'=>$e->getMessage()], 500);
}

?>


