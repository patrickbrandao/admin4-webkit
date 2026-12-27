<?php
	require(__DIR__."/../../../../../core/webkit/ujson.php");
	require(__DIR__."/../../../../../core/webkit/http.php");

	// Endpoint falso que alimenta samples/uform/01-formulario-completo.php
	//  - console=datasource : devolve os valores iniciais do formulario
	//  - console=dataset    : recebe os valores submetidos e responde o resultado

	$reply = array();
	$console = request('console');

	switch($console){

		// ---------------------------------------------------------------
		// DATASOURCE: valores iniciais dos campos.
		// O uform le a chave 'version': so aplica os valores quando a
		// versao remota for maior que a versao ja conhecida localmente.
		// Manter a versao fixa evita que o intervalo de polling sobrescreva
		// o que o usuario esta digitando.
		case 'datasource':
			$reply = array(
				'version'  => 1,

				'nome'     => 'Angelo Baroni',
				'login'    => 'angelo',
				'senha'    => '',
				'email'    => 'angelo@exemplo.com.br',
				'site'     => 'https://www.exemplo.com.br',
				'ipv4'     => '10.20.30.40',
				'rede6'    => '2001:db8:cafe::/48',
				'mac'      => '00:1B:44:11:3A:B7',
				'porta'    => 8080,
				'mensal'   => '149,90',
				'validade' => date('d/m/Y', time() + (86400 * 30)),
				'cor'      => '#0099BB',

				'perfil'   => 2,
				'idioma'   => 'ptbr',
				'ativo'    => 1,
				'permissoes' => array('leitura' => 1, 'escrita' => 1, 'remocao' => 0),
				'nota'     => 8,
				'banda'    => 60,

				'observacao' => "Conta de demonstração.\nEditável à vontade: nada é gravado."
			);
			break;

		// ---------------------------------------------------------------
		// DATASET: recepcao do submit.
		// O uform espera { success, errno, error } na resposta.
		case 'dataset':
			$_login = trim(request('login'));

			if($_login == 'root'){
				// erro proposital, para exercitar o ramo de falha do onsetreply
				$reply = array(
					'success' => 0,
					'errno'   => 12,
					'error'   => 'invaliduser'
				);
				break;
			}

			$reply = array(
				'success' => 1,
				'errno'   => 0,
				'error'   => '',
				// eco do que chegou, so para o exemplo poder exibir
				'echo'    => $_REQUEST
			);
			break;

		default:
			$reply = array('success' => 0, 'errno' => 1, 'error' => 'unknowconsole');
			break;
	}

	header('Content-Type: application/json; charset=utf-8');
	echo ujson_encode($reply);
?>
