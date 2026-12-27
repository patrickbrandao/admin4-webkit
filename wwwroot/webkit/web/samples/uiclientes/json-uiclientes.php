<?php

	// Clientes ficticios da area de trabalho em guias

	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$reply = array();
	function ui_string($name){ return isset($_REQUEST[$name]) && is_string($_REQUEST[$name]) ? trim($_REQUEST[$name]) : ''; }

	// estados e cidades por numero
	$places = array(
		'state' => array(1 => array(11 => 'Minas Gerais', 12 => 'São Paulo'), 2 => array(21 => 'Lisboa', 22 => 'Porto')),
		'city' => array(11 => array(111 => 'Belo Horizonte', 112 => 'Ipatinga'), 12 => array(121 => 'Campinas', 122 => 'Santos'), 21 => array(211 => 'Sintra', 212 => 'Cascais'), 22 => array(221 => 'Gaia', 222 => 'Maia'))
	);
	$cities = array();
	foreach($places['city'] as $state=>$list)
		foreach($list as $id=>$name) $cities[] = array('state' => $state, 'city' => $id, 'name' => $name);

	// base de clientes, sempre igual
	$clients = array();
	$first = array('Padaria', 'Mercado', 'Oficina', 'Livraria', 'Farmácia', 'Escola', 'Clínica', 'Hotel');
	$last = array('Central', 'Bom Dia', 'do Bairro', 'Horizonte', 'Primavera', 'Aurora');
	for($i=1; $i <= 48; $i++){
		$place = $cities[$i % count($cities)];
		$clients[$i] = array(
			'id' => $i, 'name' => $first[$i % 8].' '.$last[($i * 5 + (int)($i / 8)) % 6],
			'state' => $place['state'], 'city_id' => $place['city'], 'city' => $place['name'],
			'email' => 'contato'.$i.'@example.com', 'phone' => '(00) 0000-'.sprintf('%04d', $i),
			'year' => 2024 + $i % 3, 'month' => 1 + ($i * 7) % 12
		);
		$clients[$i]['created'] = sprintf('%02d/%02d/%d', 1 + ($i * 11) % 28, $clients[$i]['month'], $clients[$i]['year']);
	}

	switch($console){

		// opcoes de um seletor que depende de outro
		case 'places':
			$type = ui_string('type'); $parent = (int)ui_string('parent');
			$reply['p0'] = array('label' => 'Todos', 'value' => 0, 'icon' => 'globe-green');
			if(isset($places[$type][$parent]))
				foreach($places[$type][$parent] as $id=>$name) $reply['p'.$id] = array('label' => $name, 'value' => $id, 'icon' => 'map-pin');
			break;

		// busca e diretorio
		case 'find':
			$name = ui_string('name'); $limit = max(1, (int)ui_string('limit'));
			$state = (int)ui_string('state'); $city = (int)ui_string('city'); $country = (int)ui_string('country');
			$year = (int)ui_string('year'); $month = (int)ui_string('month');
			if(ui_string('limit') == '') $limit = 100;
			foreach($clients as $id=>$c){
				if(count($reply) >= $limit) break;
				if($name != '' && mb_stripos($c['name'], $name, 0, 'UTF-8') === false) continue;
				if($country && (int)($c['state'] / 10) != $country) continue;
				if($state && $c['state'] != $state) continue;
				if($city && $c['city_id'] != $city) continue;
				if($year && $c['year'] != $year) continue;
				if($month && $c['month'] != $month) continue;
				$reply[$id] = $c;
			}
			break;

		// trecho de html para o painel da direita
		case 'panel':
			header('Content-Type: text/html; charset=utf-8');
			$item = htmlspecialchars(ui_string('item'), ENT_QUOTES, 'UTF-8');
			echo '<div style="padding:14px;"><h3 style="margin:0px 0px 10px 0px;">',$item,'</h3>';
			echo '<table cellpadding="4">';
			$rows = array('Situação' => 'Em operação', 'Endereços livres' => 10 + crc32($item) % 200, 'Endereços em uso' => 5 + crc32($item.'x') % 60, 'Consulta feita em' => date('d/m/Y H:i:s'));
			foreach($rows as $k=>$v) echo '<tr><td align="right" width="150">',$k,':</td><td><b>',$v,'</b></td></tr>';
			echo '</table></div>';
			exit();
	}

	header('Content-Type: application/json');
	echo json_encode($reply);
