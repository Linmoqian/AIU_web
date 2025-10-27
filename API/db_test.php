<?php
require_once __DIR__ . '/config.php';

cors();
header('Content-Type: application/json; charset=utf-8');

$ret = [ 'can_connect' => false, 'error' => null ];
try {
  $pdo = get_pdo();
  ensure_schema($pdo);
  $stmt = $pdo->query('SELECT NOW() AS now_time');
  $row = $stmt->fetch();
  $ret['can_connect'] = true;
  $ret['now'] = $row ? $row['now_time'] : null;
} catch (Throwable $e) {
  $ret['error'] = $e->getMessage();
}
echo json_encode($ret, JSON_UNESCAPED_UNICODE);
?>


