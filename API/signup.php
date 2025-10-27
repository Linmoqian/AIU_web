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

$name = trim($data['name'] ?? '');
$mobile = trim($data['mobile'] ?? ($data['phone'] ?? ''));
$college = trim($data['college'] ?? '');
$grade = trim($data['grade'] ?? '');
if ($name === '' || $mobile === '' || $college === '' || $grade === '') {
  json_response(['success'=>false,'errMsg'=>'缺少必填字段 name/mobile/college/grade']);
  exit;
}

try {
  $pdo = get_pdo();
  ensure_schema($pdo);

  $sql = "INSERT INTO signup
    (name, mobile, wechat, birth, gender, political, college, grade, majorClass, firstChoice, secondChoice, adjustable, intro, other, avatarUrl, status, openid)
    VALUES
    (:name, :mobile, :wechat, :birth, :gender, :political, :college, :grade, :majorClass, :firstChoice, :secondChoice, :adjustable, :intro, :other, :avatarUrl, :status, :openid)
    ON DUPLICATE KEY UPDATE
      name=VALUES(name), wechat=VALUES(wechat), birth=VALUES(birth), gender=VALUES(gender), political=VALUES(political),
      college=VALUES(college), grade=VALUES(grade), majorClass=VALUES(majorClass), firstChoice=VALUES(firstChoice), secondChoice=VALUES(secondChoice),
      adjustable=VALUES(adjustable), intro=VALUES(intro), other=VALUES(other), avatarUrl=VALUES(avatarUrl), status=VALUES(status), openid=VALUES(openid)";

  $stmt = $pdo->prepare($sql);
  $stmt->execute([
    ':name' => $name,
    ':mobile' => $mobile,
    ':wechat' => $data['wechat'] ?? null,
    ':birth' => ($data['birth'] ?? null) ?: null,
    ':gender' => $data['gender'] ?? null,
    ':political' => $data['political'] ?? null,
    ':college' => $college,
    ':grade' => $grade,
    ':majorClass' => $data['majorClass'] ?? ($data['major'] ?? null),
    ':firstChoice' => $data['firstChoice'] ?? ($data['first'] ?? null),
    ':secondChoice' => $data['secondChoice'] ?? ($data['second'] ?? null),
    ':adjustable' => isset($data['adjustable']) ? (int)!!$data['adjustable'] : (isset($data['adjust']) ? (int)($data['adjust']==='是') : 0),
    ':intro' => $data['intro'] ?? null,
    ':other' => $data['other'] ?? null,
    ':avatarUrl' => $data['avatarUrl'] ?? null,
    ':status' => $data['status'] ?? 'interview',
    ':openid' => $data['openid'] ?? null,
  ]);

  json_response(['success'=>true]);
} catch (Throwable $e) {
  json_response(['success'=>false, 'errMsg'=>$e->getMessage()], 500);
}


