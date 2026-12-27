<?php

	// Resposta para os exemplos de uajax: mostra que cada requisicao chegou ao servidor.
	// So devolve dados da propria requisicao: $_SERVER e os cabecalhos completos expoem
	// caminhos e usuario do servidor e cookies do visitante

	header('Content-Type: text/html; charset=UTF-8');
	header('Cache-Control: no-store');

	$rows = array(
		'Método'  => $_SERVER['REQUEST_METHOD'],
		'Horário' => date('H:i:s'),
		'Exemplo' => isset($_GET['tst']) ? (int)$_GET['tst'] : 0
	);
	foreach(array('console', 'user') as $name){
		if(isset($_REQUEST[$name]) && is_string($_REQUEST[$name])) $rows['Campo '.$name] = substr($_REQUEST[$name], 0, 40);
	}
	$rows['Resposta nº'] = rand(1000, 9999);

	foreach($rows as $label => $value){
		echo '<div>'.htmlspecialchars($label.': '.$value, ENT_QUOTES, 'UTF-8').'</div>';
	}

?>