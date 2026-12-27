<?php

	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/http.php");

	http_nocache_headers();
	header('Content-Type: application/json');

	$reply = array();
	$console = request('console');
	$filter = request_int('filter');

	switch($console){
		case 'cgnatv4':

			$reply = array(
				1 => array('id'=>1,'priv_ip'=>'100.64.0.0', 'pub_ip'=>'45.255.128.0', 'port_begin'=>10001, 'port_end' => 10999),
				2 => array('id'=>2,'priv_ip'=>'100.64.0.1', 'pub_ip'=>'45.255.128.0', 'port_begin'=>11001, 'port_end' => 11999),
				3 => array('id'=>3,'priv_ip'=>'100.64.0.2', 'pub_ip'=>'45.255.128.0', 'port_begin'=>12001, 'port_end' => 12999),
				4 => array('id'=>4,'priv_ip'=>'100.64.0.3', 'pub_ip'=>'45.255.128.0', 'port_begin'=>13001, 'port_end' => 13999),
				5 => array('id'=>5,'priv_ip'=>'100.64.0.4', 'pub_ip'=>'45.255.128.1', 'port_begin'=>14001, 'port_end' => 14999),
				6 => array('id'=>6,'priv_ip'=>'100.64.0.5', 'pub_ip'=>'45.255.128.1', 'port_begin'=>15001, 'port_end' => 15999),
				7 => array('id'=>7,'priv_ip'=>'100.64.0.6', 'pub_ip'=>'45.255.128.1', 'port_begin'=>16001, 'port_end' => 16999),
				8 => array('id'=>8,'priv_ip'=>'100.64.0.7', 'pub_ip'=>'45.255.128.1', 'port_begin'=>17001, 'port_end' => 17999)
			);
			break;

		case 'users':
			$reply = array(
				1 => array('id'=>1, 'user'=>'torio',  'status' => 1, 'pass'=>'tulipa',   'comment'=>'Engenheiro de software '.rand(100,999), 'count'=>1),
				2 => array('id'=>2, 'user'=>'walter', 'status' => 0, 'pass'=>'universe', 'comment'=>'Cientista maluco '.rand(100,999), 'count'=>2),
				3 => array('id'=>3, 'user'=>'petter', 'status' => 0, 'pass'=>'bishop',   'comment'=>'Visitante '.rand(100,999), 'count'=>3),
				4 => array('id'=>4, 'user'=>'olivia', 'status' => 0, 'pass'=>'dannuhum', 'comment'=>'Agente do FBI '.rand(100,999)),
				5 => array('id'=>5, 'user'=>'paulo',  'status' => 1, 'pass'=>'perola',   'comment'=>'Inventor '.rand(100,999)),
				6 => array('id'=>6, 'user'=>'julia',  'status' => 1, 'pass'=>'123',      'comment'=>'Analista de sistemas '),
				7 => array('id'=>7, 'user'=>'katia',  'status' => 0, 'pass'=>'2631',     'comment'=>'Administradora '.rand(100,999)),
				8 => array('id'=>8, 'user'=>'farula', 'status' => 0, 'pass'=>'cafe',     'comment'=>'Secretária '.rand(100,999))
			);
			// filtro aleatorio
			if($filter){
				foreach($reply as $k=>$v) if(rand(1,3)==1) unset($reply[$k]);
			}
			break;
	}

	// enviar resposta
	echo ujson_encode($reply);

	exit();

?>