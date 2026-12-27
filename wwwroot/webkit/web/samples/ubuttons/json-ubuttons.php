<?php

	require(__DIR__."/../../../../../core/webkit/http.php");
	require(__DIR__."/../../../../../core/webkit/phpb.php");
	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/utils.php");

	$reply = array(
		// nomes que existem nas duas familias: smallicons (win7) e bigicons (yoo)
		'a' => array('label' => 'Carrinho', 'icon' => 'cart'),
		'b' => array('label' => 'Agenda', 'icon' => 'clock'),
		'c' => array('label' => 'Etiquetas', 'icon' => 'tag-green'),
		'd' => array('label' => 'Entregas', 'icon' => 'truck'),
		'e' => array('label' => 'Favoritos', 'icon' => 'star')
	);

	echo ujson_encode($reply);

?>