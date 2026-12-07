<?php
/* Обработчик форм RuLogist. Укажите свою почту: */
$TO = 'info@rulogist.ru';
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
$in = $_POST ?: (json_decode(file_get_contents('php://input'), true) ?: []);
if (!empty($in['_honey'])) { echo '{"ok":true}'; exit; } // антиспам
$labels = ['from'=>'Откуда','to'=>'Куда','weight'=>'Вес, кг','volume'=>'Объём, м3','name'=>'Имя','phone'=>'Телефон','email'=>'E-mail','topic'=>'Тема','message'=>'Сообщение'];
$body = "Новая заявка с сайта RuLogist\n\n";
foreach ($labels as $k => $l) if (!empty($in[$k])) $body .= $l . ': ' . strip_tags($in[$k]) . "\n";
$body .= "\nIP: " . $_SERVER['REMOTE_ADDR'] . " | " . date('d.m.Y H:i');
$subj = '=?UTF-8?B?' . base64_encode('Заявка с сайта RuLogist') . '?=';
$host = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['SERVER_NAME'] ?: 'localhost');
$headers = "MIME-Version: 1.0\r\nContent-type: text/plain; charset=utf-8\r\nFrom: RuLogist <no-reply@$host>\r\n";
echo json_encode(['ok' => (bool)mail($TO, $subj, $body, $headers)]);