<?php
// Pixuild Website Lottery nomination endpoint. Fixed recipient; never an open mail relay.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function respond(int $status, bool $ok, string $message): void {
    http_response_code($status);
    echo json_encode(['ok'=>$ok,'message'=>$message], JSON_UNESCAPED_SLASHES);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST'); respond(405,false,'POST required.');
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, ['https://pixuild.com','https://www.pixuild.com'], true)) respond(403,false,'Request not allowed.');
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) respond(413,false,'Request too large.');
if (($_POST['fax'] ?? '') !== '') respond(400,false,'Invalid request.');

function field(string $name, int $max, bool $required=false): string {
    $raw=$_POST[$name] ?? '';
    if (!is_string($raw) || strlen($raw)>4*$max || !preg_match('//u',$raw)
        || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/',$raw)
        || ($name!=='reason' && preg_match('/[\r\n]/',$raw))
        || preg_match_all('/./us',$raw)>$max) {
        respond(400,false,'Invalid form field.');
    }
    $value=preg_replace('/^\s+|\s+$/u','',$raw);
    if ($required && $value==='') respond(400,false,'Complete the required fields.');
    return $value;
}
function publicLink(string $key): string {
    $link=field($key,2048);
    if ($link==='') return 'Not supplied';
    if (!preg_match('~^[a-z][a-z0-9+.-]*://~i',$link)) $link='https://'.$link;
    if (!preg_match('~^https?://~i',$link) || !filter_var($link,FILTER_VALIDATE_URL)
        || !preg_match('~^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?\\.[a-z0-9-]+$~i', (string)parse_url($link,PHP_URL_HOST))
        || parse_url($link,PHP_URL_USER)!==null) respond(400,false,'Use a valid public web address.');
    return $link;
}
$business=field('business',160,true);
$town=field('town',160,true);
$reason=field('reason',3000,true);
$site=publicLink('site');
$social=publicLink('social');
$name=field('name',160);
$email=field('email',254);
if ($email!=='' && !filter_var($email,FILTER_VALIDATE_EMAIL)) respond(400,false,'Invalid email address.');
$connection=field('connection',12);
if (!in_array($connection,['','owner','customer','other'],true)) respond(400,false,'Invalid connection.');

// Bounded server-side rate limiter: no personal message content or raw IPs are logged.
// Uses REMOTE_ADDR, not spoofable forwarded headers. Fail closed if storage is unavailable.
$dir=sys_get_temp_dir().DIRECTORY_SEPARATOR.'pixuild-nomination-'.hash('sha256',__DIR__);
if (!is_dir($dir) && !@mkdir($dir,0700,true) && !is_dir($dir)) respond(503,false,'Nominations temporarily unavailable.');
$fp=@fopen($dir.DIRECTORY_SEPARATOR.'limits.json','c+');
if (!$fp || !flock($fp,LOCK_EX)) respond(503,false,'Nominations temporarily unavailable.');
@chmod($dir.DIRECTORY_SEPARATOR.'limits.json',0600);
$raw=stream_get_contents($fp);$events=json_decode($raw?:'[]',true);
if (!is_array($events)) $events=[];
$now=time();$ip=hash('sha256',($_SERVER['REMOTE_ADDR']??'unknown').'|'.__DIR__);
$events=array_values(array_filter($events,static function($e) use($now){return is_array($e)&&isset($e['t'],$e['ip'])&&is_int($e['t'])&&$e['t']>$now-86400;}));
$recent=0;$minute=0;
foreach($events as $e){if($e['t']>$now-600&&$e['ip']===$ip)$recent++;if($e['t']>$now-60)$minute++;}
if ($recent>=4 || $minute>=8 || count($events)>=80) {flock($fp,LOCK_UN);fclose($fp);header('Retry-After: 600');respond(429,false,'Too many nominations. Try again later.');}
$events[]=['t'=>$now,'ip'=>$ip];$payload=json_encode($events);rewind($fp);
if (!ftruncate($fp,0) || fwrite($fp,$payload)!==strlen($payload) || !fflush($fp)){flock($fp,LOCK_UN);fclose($fp);respond(503,false,'Nominations temporarily unavailable.');}
flock($fp,LOCK_UN);fclose($fp);

$recipient='hello@pixuild.com';
$subject='PIXUILD Website Lottery nomination';
$body="Website Lottery nomination\n\nBusiness: $business\nTown or city: $town\nWebsite: $site\nSocial: $social\n".
    "Connection: $connection\nNominator: $name\nEmail: $email\n\nReason:\n$reason\n";
$headers=['From'=>'PIXUILD Website <hello@pixuild.com>','MIME-Version'=>'1.0',
    'Content-Type'=>'text/plain; charset=UTF-8','Content-Transfer-Encoding'=>'base64'];
if ($email!=='') $headers['Reply-To']=$email;
try {
    $accepted=@mail($recipient,$subject,chunk_split(base64_encode($body)),$headers);
} catch (Throwable $e) {
    $accepted=false;
}
if (!$accepted) respond(503,false,'Unable to submit your nomination. Please try again later.');
respond(200,true,'Nomination submitted.');
