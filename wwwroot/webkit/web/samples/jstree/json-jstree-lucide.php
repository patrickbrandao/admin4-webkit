<?php

	require(__DIR__."/../../../../../core/webkit/ujson.php");

	// nomes de icones sem prefixo: a arvore define icon_prefix 'lu'
	$reply = array(
		'usuarios'   => array('label'=>'Usuários',         'icon'=>'users'),
		'ana'        => array('label'=>'Ana',              'icon'=>'user-check', 'parent'=>'usuarios'),
		'bruno'      => array('label'=>'Bruno',            'icon'=>'user',       'parent'=>'usuarios'),
		'servidores' => array('label'=>'Servidores',       'icon'=>'server'),
		'disco'      => array('label'=>'Armazenamento',    'icon'=>'hard-drive', 'parent'=>'servidores'),
		'cpu'        => array('label'=>'Processamento',    'icon'=>'cpu',        'parent'=>'servidores'),
		'monitor'    => array('label'=>'Monitoramento',    'icon'=>'activity',   'parent'=>'servidores'),
		'seguranca'  => array('label'=>'Segurança',        'icon'=>'lock'),
		'chaves'     => array('label'=>'Chaves de acesso', 'icon'=>'key',        'parent'=>'seguranca'),
		'alertas'    => array('label'=>'Alertas',          'icon'=>'bell')
	);

	echo ujson_encode($reply);

?>
