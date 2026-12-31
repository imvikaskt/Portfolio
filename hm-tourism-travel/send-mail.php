<?php
/**
 * HM Tourism & Travel: sends the website enquiry form to TO_EMAIL.
 * Needs PHP 7.4+ hosting with mail() enabled. For good inbox delivery, create the mailbox
 * no-reply@your-domain in the hosting panel and write that address in FROM_EMAIL below.
 */
declare(strict_types=1);
const TO_EMAIL   = 'hm1023company@gmail.com';
const FROM_EMAIL = ''; // for example no-reply@your-domain.com. Empty = no-reply@ this server's name.

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
function respond(int $code, array $data): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, ['ok' => false]);
if (!empty($_POST['website'])) respond(200, ['ok' => true]); // hidden field that only bots fill

@session_start();
if (time() - (int)($_SESSION['last'] ?? 0) < 10) respond(429, ['ok' => false, 'error' => 'Please wait a few seconds.']);

function clean(string $k, int $max): string {
    $v = isset($_POST[$k]) && is_string($_POST[$k]) ? trim(strip_tags($_POST[$k])) : '';
    return mb_substr((string)preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v), 0, $max);
}
$fields = ['full_name' => ['Name', 120], 'phone' => ['Phone', 30], 'email' => ['Email', 160], 'travel_type' => ['Need', 60],
           'destination' => ['Place', 160], 'travel_date' => ['Date', 20], 'travelers' => ['People', 6], 'message' => ['Message', 3000]];
$d = []; $text = "New enquiry from the website\n\n";
foreach ($fields as $k => [$label, $max]) { $d[$k] = clean($k, $max); if ($d[$k] !== '') $text .= "$label: {$d[$k]}\n"; }
$digits = strlen((string)preg_replace('/\D/', '', $d['phone']));
if (mb_strlen($d['full_name']) < 2 || $digits < 10 || $digits > 15) respond(422, ['ok' => false, 'error' => 'Name and phone are needed.']);
if ($d['email'] !== '' && !filter_var($d['email'], FILTER_VALIDATE_EMAIL)) respond(422, ['ok' => false, 'error' => 'Check the email address.']);

$host = preg_replace('/^www\.|[^a-z0-9.\-]/i', '', $_SERVER['SERVER_NAME'] ?? 'localhost');
$from = FROM_EMAIL !== '' ? FROM_EMAIL : "no-reply@$host";
$head = ["From: HM Tourism & Travel Website <$from>", 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64'];
if ($d['email'] !== '') $head[] = "Reply-To: {$d['email']}";
$subject = mb_encode_mimeheader(str_replace(["\r", "\n"], ' ', "Enquiry: {$d['travel_type']}, {$d['full_name']}"), 'UTF-8');
if (!@mail(TO_EMAIL, $subject, chunk_split(base64_encode($text)), implode("\r\n", $head))) respond(500, ['ok' => false, 'error' => 'Mail could not be sent.']);
$_SESSION['last'] = time();
respond(200, ['ok' => true]);
