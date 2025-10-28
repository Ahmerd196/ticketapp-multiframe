<?php
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$routes = [
  '/' => 'landing.html',
  '/login' => 'login.html',
  '/signup' => 'signup.html',
  '/dashboard' => 'dashboard.html',
  '/tickets' => 'tickets.html'
];
$file = $routes[$path] ?? ltrim($path,'/');
if(file_exists(__DIR__.'/templates/'.$file)){
  readfile(__DIR__.'/templates/'.$file);
  exit;
}
http_response_code(404); echo 'Not Found';
?>