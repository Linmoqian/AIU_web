<?php
// 返回 docs/docs.json 中定义的清单；如不存在则回退为目录扫描
header('Content-Type: application/json; charset=utf-8');

$dir = __DIR__;
$manifest = $dir . DIRECTORY_SEPARATOR . 'docs.json';

if (is_file($manifest)) {
  $raw = @file_get_contents($manifest);
  if ($raw !== false) {
    $json = json_decode($raw, true);
    if (is_array($json)) {
      // 仅透传 title 与 file 字段，保持前端预期结构
      $list = [];
      foreach ($json as $item) {
        if (!is_array($item)) continue;
        $title = isset($item['title']) ? (string)$item['title'] : '';
        $file  = isset($item['file'])  ? (string)$item['file']  : '';
        if ($file !== '') $list[] = [ 'title' => $title, 'file' => $file ];
      }
      echo json_encode($list, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
      exit;
    }
  }
}

// 回退：扫描目录生成（保证在缺少 docs.json 时仍可使用）
$files = scandir($dir);
$list = [];
foreach ($files as $f) {
  if ($f === '.' || $f === '..') continue;
  $path = $dir . DIRECTORY_SEPARATOR . $f;
  if (!is_file($path)) continue;
  $ext = strtolower(pathinfo($f, PATHINFO_EXTENSION));
  if ($ext !== 'md' && $ext !== 'markdown') continue;
  $title = $f;
  $fh = @fopen($path, 'r');
  if ($fh) {
    $first = fgets($fh, 4096);
    fclose($fh);
    if ($first !== false) {
      $first = trim($first);
      if (preg_match('/^#\s*(.+)$/u', $first, $m)) { $title = $m[1]; }
    }
  }
  $list[] = [ 'file' => $f, 'title' => $title ];
}
echo json_encode($list, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
?>


