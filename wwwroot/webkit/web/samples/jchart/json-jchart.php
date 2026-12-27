<?php

	// Amostras aleatorias para os graficos de jchart

	header('Content-Type: application/json');
	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$reply = array();

	switch($console){
		case 'ping':
			// perda de pacote: sem latencia
			$lost = rand(1,20) < 5 ? 1 : 0;
			$reply = array('us' => $lost ? 0 : rand(5000,35000), 'lost' => $lost);
			break;

		case 'rate':
			$reply = array(
				'a' => rand(200000,300000),
				'b' => rand(90000,1000000),
				'c' => rand(900000,1000000),
				'd' => rand(300000,4000000),
				'rx' => rand(500000,6000000),
				'tx' => rand(500000,6000000),
				'download' => rand(5000000,6000000),
				'upload' => rand(2000000,3000000)
			);
			break;

		case 'cpu':
			$reply = array(
				'a' => rand(10,20), 'b' => rand(20,30), 'c' => rand(30,40), 'd' => rand(50,60),
				'e' => rand(60,70), 'f' => rand(80,90), 'g' => rand(90,99), 'h' => rand(1,9)
			);
			break;

		case 'ram':
			$reply = array('total' => 4096, 'used' => rand(1000,2000), 'shared' => rand(100,200));
			break;
	}

	echo json_encode($reply);

?>