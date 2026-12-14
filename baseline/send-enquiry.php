<?php
// Pixuild homepage enquiry endpoint. Fixed recipient; never an open mail relay.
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
if (($_POST['website'] ?? '') !== '') respond(400,false,'Invalid request.');
function field(string $name, int $max, bool $required=true): string {
    $v=$_POST[$name] ?? '';
    if (!is_string($v) || strlen($v)>$max || !preg_match('//u',$v) || strpos($v,"\0")!==false) respond(400,false,'Invalid form field.');
    $v=trim($v);
    if ($required && $v==='') respond(400,false,'Complete the required fields.');
    return $v;
}
// Byte limits allow multibyte names and details; browser also caps character counts.
$name=field('name',640); $email=field('email',254); $company=field('company',640,false);
$need=field('need',960); $details=field('details',24000);
$consultation=field('consultation',32,false);
$consultationLabels=[''=>'Not specified','yes'=>'Yes — strategic consultation requested','no'=>'No — existing brief','unsure'=>'Unsure — discuss consultation'];
if (!array_key_exists($consultation,$consultationLabels)) respond(400,false,'Invalid consultation option.');
$consultationLabel=$consultationLabels[$consultation];
if (preg_match('/[\r\n]/',$email) || !filter_var($email,FILTER_VALIDATE_EMAIL)) respond(400,false,'Enter a valid email address.');
// Bounded server-side rate limiter: no personal message content or raw IPs are logged.
// Uses REMOTE_ADDR, not spoofable forwarded headers. Fail closed if storage is unavailable.
$dir=sys_get_temp_dir().DIRECTORY_SEPARATOR.'pixuild-enquiry-'.hash('sha256',__DIR__);
if (!is_dir($dir) && !@mkdir($dir,0700,true) && !is_dir($dir)) respond(503,false,'Enquiries temporarily unavailable.');
$fp=@fopen($dir.DIRECTORY_SEPARATOR.'limits.json','c+');
if (!$fp || !flock($fp,LOCK_EX)) respond(503,false,'Enquiries temporarily unavailable.');
@chmod($dir.DIRECTORY_SEPARATOR.'limits.json',0600);
$raw=stream_get_contents($fp);$events=json_decode($raw?:'[]',true);
if (!is_array($events)) $events=[];
$now=time();$ip=hash('sha256',($_SERVER['REMOTE_ADDR']??'unknown').'|'.__DIR__);
$events=array_values(array_filter($events,static function($e) use($now){return is_array($e)&&isset($e['t'],$e['ip'])&&is_int($e['t'])&&$e['t']>$now-86400;}));
$recent=0;$minute=0;
foreach($events as $e){if($e['t']>$now-600&&$e['ip']===$ip)$recent++;if($e['t']>$now-60)$minute++;}
if ($recent>=4 || $minute>=8 || count($events)>=80) {flock($fp,LOCK_UN);fclose($fp);header('Retry-After: 600');respond(429,false,'Too many enquiries. Try again later.');}
$events[]=['t'=>$now,'ip'=>$ip];rewind($fp);
if (!ftruncate($fp,0) || fwrite($fp,json_encode($events))===false || !fflush($fp)){flock($fp,LOCK_UN);fclose($fp);respond(503,false,'Enquiries temporarily unavailable.');}
flock($fp,LOCK_UN);fclose($fp);
$recipient='hello@pixuild.com';
$subject='PIXUILD website project enquiry';
$body="New enquiry from pixuild.com\n\nName: $name\nEmail: $email\nCompany: ".($company!==''?$company:'Not provided')."\nService: $need\nConsultation: $consultationLabel\n\nProject details:\n$details\n";
$headers=['From'=>'PIXUILD Website <hello@pixuild.com>','Reply-To'=>$email,'MIME-Version'=>'1.0','Content-Type'=>'text/plain; charset=UTF-8'];
try{$accepted=@mail($recipient,$subject,$body,$headers);}catch(Throwable $e){$accepted=false;}
if (!$accepted) respond(503,false,'Unable to submit your enquiry. Please email hello@pixuild.com directly.');
// mail() true means accepted by the hosting mail system, not verified inbox delivery.
respond(200,true,'Enquiry submitted.');
