<?php
require_once __DIR__ . '/config.php';

cors();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

$mobile = isset($_GET['mobile']) ? trim($_GET['mobile']) : '';
$name = isset($_GET['name']) ? trim($_GET['name']) : '';

if ($mobile === '' && $name === '') {
  json_response(['success'=>false, 'errMsg'=>'缺少查询参数 name 或 mobile'], 400);
  exit;
}

function normalize_status(string $s): string {
  $s = strtolower($s);
  if ($s === 'accepted') return 'admitted';
  if ($s === 'admit') return 'admitted';
  if ($s === 'pass') return 'admitted';
  if ($s === 'reject' || $s === 'rejected' || $s === 'fail') return 'rejected';
  if ($s === 'interview' || $s === 'pending' || $s === 'applied') return 'interview';
  return $s ?: 'interview';
}

try {
  $pdo = get_pdo();
  ensure_schema($pdo);

  // 1) 优先 admissions 最终结论
  if ($mobile !== '') {
    $stmt = $pdo->prepare('SELECT * FROM admissions WHERE mobile = :mobile ORDER BY updatedAt DESC LIMIT 1');
    $stmt->execute([':mobile'=>$mobile]);
  } else {
    $stmt = $pdo->prepare('SELECT * FROM admissions WHERE name = :name ORDER BY updatedAt DESC LIMIT 1');
    $stmt->execute([':name'=>$name]);
  }
  $ad = $stmt->fetch();
  if ($ad) {
    $resp = [
      'status' => normalize_status($ad['status'] ?? ''),
      'department' => $ad['department'] ?? null,
      'name' => $ad['name'] ?? null,
      'mobile' => $ad['mobile'] ?? null,
    ];
    json_response(['success'=>true, 'data'=>$resp]);
    exit;
  }

  // 2) 回落到 signup 进度
  if ($mobile !== '') {
    $stmt = $pdo->prepare('SELECT * FROM signup WHERE mobile = :mobile ORDER BY updatedAt DESC LIMIT 1');
    $stmt->execute([':mobile'=>$mobile]);
  } else {
    $stmt = $pdo->prepare('SELECT * FROM signup WHERE name = :name ORDER BY updatedAt DESC LIMIT 1');
    $stmt->execute([':name'=>$name]);
  }
  $sg = $stmt->fetch();
  if ($sg) {
    $status = $sg['status'] ?? '';
    if (!$status && !empty($sg['admittedDept'])) { $status = 'admitted'; }
    $resp = [
      'status' => normalize_status($status ?: 'interview'),
      'department' => $sg['admittedDept'] ?? ($sg['dept'] ?? ($sg['firstChoice'] ?? ($sg['first'] ?? ($sg['first_choice'] ?? ($sg['secondChoice'] ?? null))))),
      'firstChoice' => $sg['firstChoice'] ?? ($sg['first'] ?? ($sg['first_choice'] ?? null)),
      'name' => $sg['name'] ?? null,
      'mobile' => $sg['mobile'] ?? null,
    ];
    json_response(['success'=>true, 'data'=>$resp]);
    exit;
  }

  // 3) 未命中
  json_response(['success'=>true, 'data'=>null]);
} catch (Throwable $e) {
  json_response(['success'=>false, 'errMsg'=>$e->getMessage()], 500);
}


