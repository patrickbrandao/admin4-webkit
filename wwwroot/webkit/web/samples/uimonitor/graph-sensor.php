<!DOCTYPE html>
<html lang="pt-br">
<head><meta charset="utf-8"><title>Gráfico do sensor</title><style>body{margin:0px;background-color:#fff;}</style></head>
<body><?php
	// Pagina do grafico exibida no iframe do exemplo 05
	$_REQUEST['console'] = 'graph';
	ob_start(function($html){ header('Content-Type: text/html; charset=utf-8'); return $html; });
	require(__DIR__.'/json-uimonitor.php');
