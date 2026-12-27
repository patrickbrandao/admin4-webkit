<?php

	require(__DIR__."/../../../../../core/webkit/http.php");
	require(__DIR__."/../../../../../core/webkit/phpb.php");
	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/utils.php");


	$module  =& request_eregi('module', '[^a-z0-9]');
	$console =& request_eregi('console', '[^a-z0-9]');
	$user    =& request_eregi('user', '[^a-z0-9]');

	$jfile = 'json-jinterface-'.$module . '_' . $console . '.js';
	if(is_file($jfile)){
		$ret = file_get_contents($jfile);
		echo $ret;
	}else{
		echo '{error:"not found '.$jfile.'"}',"\n";
	}

	// latencia randomica para testes de timeout
	//sleep(rand(1,3));

	exit();

?>