<?php
require_once __DIR__ . '/config.php';

cors();

try {
  $pdo = get_pdo();
  ensure_schema($pdo);

  $q = isset($_GET['q']) ? trim($_GET['q']) : '';
  $choice = isset($_GET['choice']) ? trim($_GET['choice']) : '';
  $choiceField = isset($_GET['choiceField']) ? trim($_GET['choiceField']) : 'any'; // any|first|second
  $adjustable = isset($_GET['adjustable']) ? trim($_GET['adjustable']) : '';
  $limit = isset($_GET['limit']) ? max(1, min(500, intval($_GET['limit']))) : 200;

  $where = [];
  $params = [];

  if ($q !== '') {
    $where[] = '(s.name LIKE :kw1 OR s.mobile LIKE :kw2 OR s.wechat LIKE :kw3)';
    $params['kw1'] = '%' . $q . '%';
    $params['kw2'] = '%' . $q . '%';
    $params['kw3'] = '%' . $q . '%';
  }
  if ($choice !== '') {
    if ($choiceField === 'first') {
      $where[] = 's.firstChoice = :ch';
      $params['ch'] = $choice;
    } elseif ($choiceField === 'second') {
      $where[] = 's.secondChoice = :ch';
      $params['ch'] = $choice;
    } else {
      $where[] = '(s.firstChoice = :ch1 OR s.secondChoice = :ch2)';
      $params['ch1'] = $choice;
      $params['ch2'] = $choice;
    }
  }
  if ($adjustable !== '') {
    $where[] = 's.adjustable = :adj';
    $params['adj'] = (int) !!$adjustable;
  }

  $whereSql = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

  $sql = "SELECT s.*, a.status AS decisionStatus, a.department AS decisionDepartment, a.updatedAt AS decisionUpdatedAt
          FROM signup s
          LEFT JOIN admissions a ON a.mobile = s.mobile
          $whereSql
          ORDER BY s.updatedAt DESC
          LIMIT " . intval($limit);
  $stmt = $pdo->prepare($sql);
  $stmt->execute($params);
  $rows = $stmt->fetchAll();

  json_response(['success'=>true, 'data'=>$rows]);
} catch (Throwable $e) {
  json_response(['success'=>false, 'errMsg'=>$e->getMessage()], 500);
}


