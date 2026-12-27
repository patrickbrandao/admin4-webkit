<?php
	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/http.php");

	$reply = array();
	$console = request('console');
	$filter = request('filter');

	switch($console){
		case 'users':
			$reply = array(
				1 => array('id'=>1, 'status' => rand(0,7), 'user'=>'angelo', 'pass'=>'tulipa', 'comment'=>'Engenheiro de software '.rand(100,999)),
				2 => array('id'=>2, 'status' => rand(0,7), 'user'=>'walter', 'pass'=>'universe', 'comment'=>'Cientista maluco '.rand(100,999)),
				3 => array('id'=>3, 'status' => rand(0,7), 'user'=>'petter', 'pass'=>'bishop', 'comment'=>'Visitante '.rand(100,999)),
				/*
				4 => array('id'=>4, 'status' => rand(0,7), 'user'=>'olivia', 'pass'=>'dannuhum', 'comment'=>'Agente do FBI '.rand(100,999)),
				5 => array('id'=>5, 'status' => rand(0,7), 'user'=>'patrick', 'pass'=>'perola', 'comment'=>'Inventor da TMSoft '.rand(100,999)),
				6 => array('id'=>6, 'status' => rand(0,7), 'user'=>'justina', 'pass'=>'123', 'comment'=>'Analista de sistemas '),
				*/
			);
			if(rand(1,3)==1) unset($reply[2]);
			break;

		case 'rand':
			//$limit = rand(1,100);
			//$limit = 1020+(int)@date('s');
			//$limit = rand(900,990);
			$limit = request_int('limit'); // +(int)@date('s');
			if($limit < 1) $limit = 10;
			//$limit = 500;
			for($i=1; $i <= $limit; $i++){
				$reply[$i] = array(
					'id' => $i,
					'user' => 'user'.$i,
					'pass'=>'tulipa',
					'status' => rand(0,7),
					'comment' => 'Engenheiro de software '.rand(100,999),
				);
			}
			break;

		case 'serie':
			$limit = request_int('limit'); // +(int)@date('s');
			if($limit < 1) $limit = 10;
			$max = request_int('max');
			if($max > 21) $max = 21;

			$c = 0;
			for($i=1; $i <= $limit; $i++){
				$reply[$i] = array(
					'id' => $i,
					'user' => 'user'.$i,
					'pass'=>'tulipa',
					'status' => $c,
					'comment' => 'Engenheiro de software '.rand(100,999),
				);
				$c++;
				if($c > $max) $c = 0;
			}
			break;
	}

	// enviar resposta
	echo ujson_encode($reply);


exit();

/*
	$reply = array();


	$reply = array();
	
	for($i=1;$i<=20;$i++){
		$a = (int)(600+(600+$i/100));
		$b = rand(600, 3600);
		$c = time();
		$reply[$i] = array(
			'id' => $i,
			'name'=>'Especial '.$i,
			'starttime' => $a,
			'replytime' => $b,
			'lifetime' => $c,
			'uses' => rand(0,10)
		);
	}
	


if(false){
	
	mysql_connect("localhost", "root", "tulipasql");
	mysql_select_db("admin");
	$LIMIT = (int)$_REQUEST['limit'];
	if(!$LIMIT)$LIMIT=10;
	$sql = "SELECT id, user, pass, ip, mac, enable, email, homepage, groupname, info FROM login ORDER BY user LIMIT $LIMIT;";
	$rs = mysql_query($sql);
	$i=1;
	while($reg = mysql_fetch_array($rs)){
		$id = $reg['id'];
		foreach($reg as $k=>$v) if(is_numeric($k)) unset($reg[$k]);
		$reply[$i++] = $reg;
	}

}

echo ujson_encode($reply);

*/
?>