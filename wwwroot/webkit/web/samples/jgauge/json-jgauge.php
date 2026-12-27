<?php
	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/http.php");

	$console = '';
	if(isset($_REQUEST['console'])) $console = $_REQUEST['console'];

	$reply = array();
	switch($console){
		case 'turbine':
			$reply['value'] = rand(0,100);
			$reply['total'] = 100;
			break;
		case 'tst':
			$reply['value'] = rand(10,90);
			$reply['total'] = 100;
			break;
		case 'multi':
		case 'cpu':
			break;
		default:
			$reply['value'] = rand(1, 2) == 2 ? 0 : rand(10,90);
			//$reply['value'] = (400);
			$reply['total'] = 100;
	}
	echo ujson_encode($reply);

?>