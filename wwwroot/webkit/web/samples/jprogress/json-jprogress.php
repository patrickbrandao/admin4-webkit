<?php

	// Percentual para as barras de jprogress

	header('Content-Type: application/json');
	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';

	switch($console){
		case 't1': $value = time() % 100; break;			// sobe com o tempo
		case 't2': $value = 100 - ( time() % 100 ); break;	// desce com o tempo
		default:   $value = rand(1,99); break;
	}

	echo json_encode(array('value' => $value, 'total' => 100));

?>