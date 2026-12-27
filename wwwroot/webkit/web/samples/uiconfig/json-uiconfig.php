<?php

	// Dados ficticios das telas de configuracao

	header('Content-Type: application/json');
	header('Cache-Control: no-store');

	$console = isset($_REQUEST['console']) ? $_REQUEST['console'] : '';
	$reply = array();

	switch($console){

		// gravacao simulada: aceita tudo
		case 'save':
			usleep(500000);
			$reply = array('success' => 1, 'errno' => 0, 'error' => '');
			break;

		// permissoes por prefixo
		case 'acl':
			$list = array(
				array('192.0.2.0/24', 1, 1, 1, 1, 'Rede da administração'), array('198.51.100.0/24', 1, 1, 1, 0, 'Clientes'),
				array('203.0.113.0/25', 0, 1, 0, 0, 'Parceiros'), array('2001:db8::/32', 1, 1, 1, 0, 'Clientes IPv6')
			);
			foreach($list as $k=>$v)
				$reply[$k+1] = array('id' => $k+1, 'prefix' => $v[0], 'recursive' => $v[1], 'query' => $v[2], 'qcache' => $v[3], 'update' => $v[4], 'comment' => $v[5]);
			break;
	}

	echo json_encode($reply);
