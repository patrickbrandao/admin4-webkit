<?php


	// Enviar cabecalhos padrao em todas as respostas
	// Aceitar como argumento opcional o codigo
	// HTTP a ser enviado na resposta

	// Declarar RJSON para usar nas funcoes, mas
	// o codigo de API quem deve preenche-lo com o JSON
	// enviado no payload (body) da requisicao
	$RJSON = false;
	$RJSON_BYTES = '';
	$RJSON_SIZE  = 0;
	// Carregar RJSON
	function &http_rjson(){
		global $RJSON;
		global $RJSON_BYTES;
		global $RJSON_SIZE;

		// Ja foi processado (ou carregado de outra forma)
		if(is_array($RJSON)) return $RJSON;

		// Verificar corpo em busca do JSON postado no corpo
		$RJSON = array();

		// Payload enviado para a API
		$RJSON_BYTES = file_get_contents("php://input");
		$RJSON_SIZE  = strlen($RJSON_BYTES);
		if($RJSON_SIZE && substr($RJSON_BYTES, 0, 1)=='{'){
		    // Interpretar JSON
		    $RJSON = json_decode($RJSON_BYTES, true);
		    // Somente array/objeto e' admitido
		    if(!is_array($RJSON)) $RJSON = array();
		}
		return $RJSON;
	}

	// httpv: 10 = 1.0
	// httpv: 11 = 1.1
	function http_header($http_code=0, $httpv=11, $inc_vendor=1, $inc_nocache=1){
		// HTTP padrao: 1.1
		$http = 'HTTP/1.1';
		if($httpv===10) $http = 'HTTP/1.0';

		// Status
		switch($http_code){
			case 100: header($http . " ".$http_code." Continue\n"); break; 
			case 101: header($http . " ".$http_code." Switching Protocols\n"); break; 

			case 200: header($http . " ".$http_code." OK\n"); break; 
			case 201: header($http . " ".$http_code." Created\n"); break; 
			case 202: header($http . " ".$http_code." Accepted\n"); break; 
			case 203: header($http . " ".$http_code." Non-Authoritative Information\n"); break; 
			case 204: header($http . " ".$http_code." No Content\n"); break; 
			case 205: header($http . " ".$http_code." Reset Content\n"); break; 

			case 300: header($http . " ".$http_code." Multiple Choices\n"); break; 
			case 301: header($http . " ".$http_code." Moved Permanently\n"); break; 
			case 302: header($http . " ".$http_code." " . ($httpv===10? 'Moved Temporarily' : 'Found') . "\n"); break;
			case 303: header($http . " ".$http_code." See Other\n"); break; 
			case 304: header($http . " ".$http_code." Not Modified\n"); break; 
			case 305: header($http . " ".$http_code." Use Proxy\n"); break; 
			case 306: header($http . " ".$http_code." Unused\n"); break; 
			case 307: header($http . " ".$http_code." Temporary Redirect\n"); break; 

			case 400: header($http . " ".$http_code." Bad Request\n"); break; 
			case 401: header($http . " ".$http_code." Unauthorized\n"); break; 
			case 402: header($http . " ".$http_code." Payment Required\n"); break; 
			case 403: header($http . " ".$http_code." Forbidden\n"); break; 
			case 404: header($http . " ".$http_code." Not Found\n"); break; 
			case 405: header($http . " ".$http_code." Method Not Allowed\n"); break; 
			case 406: header($http . " ".$http_code." Not Acceptable\n"); break; 
			case 407: header($http . " ".$http_code." Unused\n"); break; 
			case 408: header($http . " ".$http_code." Request Timeout\n"); break; 
			case 409: header($http . " ".$http_code." Conflict\n"); break; 
			case 410: header($http . " ".$http_code." Gone\n"); break; 

			case 411: header($http . " ".$http_code." Length Required\n"); break; 
			case 412: header($http . " ".$http_code." Unused\n"); break; 
			case 413: header($http . " ".$http_code." Payload Too Large\n"); break; 
			case 414: header($http . " ".$http_code." URI Too Long\n"); break; 
			case 415: header($http . " ".$http_code." Unsupported Media Type\n"); break; 
			case 416: header($http . " ".$http_code." Unused\n"); break; 
			case 417: header($http . " ".$http_code." Expectation Failed\n"); break; 
			case 426: header($http . " ".$http_code." Upgrade Required\n"); break; 

			case 500: header($http . " ".$http_code." Internal Server Error\n"); break; 
			case 501: header($http . " ".$http_code." Not Implemented\n"); break; 
			case 502: header($http . " ".$http_code." Bad Gateway\n"); break; 
			case 503: header($http . " ".$http_code." Service Unavailable\n"); break; 
			case 504: header($http . " ".$http_code." Gateway Timeout\n"); break; 
			case 505: header($http . " ".$http_code." HTTP Version Not Supported\n"); break; 

			default:
				header($http . " 200 OK\n");
		}
		if($inc_vendor){
			header("Server: TMSoft-Admin4");
			header("X-Software-Info: admin4-admin-std, TMSoft Solucoes\n");
			header("X-Software-Author: Patrick Brandao, github.com/patrickbrandao\n");
		}
		if($inc_nocache){
			http_nocache_headers();
		}
	}

	// Encerrar com erro http, mensagem opcional
	function http_die($http_code, $content=''){
		http_header($http_code);
		if($content!='') echo $content;
		exit();
	}

	// Cabecalhos para evitar cache do navegador/agent
	function http_nocache_headers(){
		header_remove('ETag');
		header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0, private');
		header('Pragma: no-cache');
		//header("Expires: Mon, 17 Feb 1997 12:34:56 GMT");
		header("Expires: Thu, 17 Feb 1983 10:00:00 GMT");
	}

	// procurar variavel HTTP, seja GET ou POST
	function &request($vname, $df=''){
		global $RJSON;
		http_rjson();
		// Prioridade de chave no corpo
		if(is_array($RJSON) && array_key_exists($vname, $RJSON)){
			$vle = $RJSON[$vname];
			return $vle;
		}
		// Procurar no GET (query-string)
		if(is_array($_REQUEST) && array_key_exists($vname, $_REQUEST)){
			$vle = &$_REQUEST[$vname];
			return $vle;
		}
		// Nao encontrado, retornar valor padrao
		$vle = $df;
		return $vle;
	}

	// request com filtro de limpeza
	function &request_eregi($vname, $regex){
		$_r = preg_replace('/'.$regex.'/i', '', request($vname));
		return $_r;
	}

	// obter variaveis de request que estejam presentes
	// num array modelo
	function &request_list($list){
		global $RJSON;
		http_rjson();

		// lista nao informada
		if(!is_array($list)) return $list;

		// nao ha listas de onde obter os dados
		if(!is_array($_REQUEST) && !is_array($RJSON)){
			return $list;
		}

		// Tentar encontrar
		foreach ($list as $vname=>$stdvle){
			// ordem de prioridade: RJSON, query-string
			// tentar encontrar no json do corpo
			if(array_key_exists($vname, $RJSON)){
				// encontrado na query-string
				$list[$vname] = is_int($stdvle) ? (int)$RJSON[$vname] : $RJSON[$vname];
				continue;
			}
			if(array_key_exists($vname, $_REQUEST)){
				// encontrado na query-string
				$list[$vname] = is_int($stdvle) ? (int)$_REQUEST[$vname] : $_REQUEST[$vname];
				continue;
			}
		}
		return $list;
	}

	// procurar variavel HTTP numa lista de apelidos, seja GET ou POST
	function &request_alias($vlist=false, $stdvle=''){
		global $RJSON;
		http_rjson();
		// nenhuma lista de fonte para processar
		if(!is_array($vlist)||!is_array($_REQUEST)||!is_array($RJSON)) return $stdvle;
		// procurar um dos nomes na lista de variaveis postadas
		foreach($vlist as $k=>$vname){
			// ordem de prioridade: RJSON, query-string
			// tentar encontrar no json do corpo
			if(array_key_exists($vname, $RJSON)){
				// encontrado na query-string
				$ret = is_int($stdvle) ? (int)$RJSON[$vname] : $RJSON[$vname];
				return $ret;
			}
			// tentar encontrar na query-string
			if(array_key_exists($vname, $_REQUEST)){
				$ret = is_int($stdvle) ? (int)$_REQUEST[$vname] : $_REQUEST[$vname];
				return $ret;
			}
		}
		// nao achou nenhum alias, retornar valor padrao
		return $stdvle;
	}

	// procurar variavel HTTP, GET apenas, so pegar na query-string
	function &get($vname, $stdvle=''){
		if(is_array($_GET) && array_key_exists($vname, $_GET)) $df = &$_GET[$vname];
		return $stdvle;
	}
	// modo exclusivamente get de obter query-string
	// function &get($vname, $stdvle=''){
	//     if(is_array($_GET) && array_key_exists($vname, $_GET)) $stdvle = &$_GET[$vname];
	//     return $stdvle;
	// }

	// procurar variavel HTTP, POST apenas, fallback no JSON de payload
	function &post($vname, $stdvle=''){
		global $RJSON;
		http_rjson();
		// post com preferencia no corpo upload JSON:
		if(isset($RJSON) && is_array($RJSON) && array_key_exists($vname, $RJSON)){
			$stdvle = $RJSON[$vname];
		}elseif(is_array($_POST) && array_key_exists($vname, $_POST)){
			// Em seguida, post pelo payload do form-encoded
			$stdvle = &$_POST[$vname];
		}
		return $stdvle;
	}

	// retornar todas as variaveis de envio
	function &request_getall(){
		global $RJSON;
		http_rjson();
		$_r = array_merge($_REQUEST, $RJSON);
		return $_r;
	}
	function &post_getall(){
		global $RJSON;
		http_rjson();
		$post = array_merge($_POST, $RJSON);
		return $post;
	}
	function &get_getall(){ return $_GET; }

	// verificar se a variavel foi enviada
	function &request_isset($vname){
		global $RJSON;
		http_rjson();
		$ret = false;
		// definida no rjson?
		if(is_array($RJSON) && array_key_exists($vname, $RJSON)){
			// encontrado no RJSON
			$ret = true;
		}elseif(array_key_exists($vname, $_REQUEST)){
			// encontrado no REQUEST
			$ret = true;
		}
		return $ret;
	}
	function &post_isset($vname){
		global $RJSON;
		http_rjson();
		$ret = false;
		// definida no rjson?
		if(is_array($RJSON) && array_key_exists($vname, $RJSON)){
			// encontrado no RJSON
			$ret = true;
		}elseif(array_key_exists($vname, $_POST)){
			// encontrado no REQUEST
			$ret = true;
		}
		return $ret;
	}
	function &get_isset($vname){
		$ret = (array_key_exists($vname, $_GET) ? true : false);
		return $ret;
	}

	// util
	function &request_int($vname, $stdvle=0){
		global $RJSON;
		http_rjson();
		$stdvle = (int)request($vname, $stdvle);
		return $stdvle;
	}

	// procurar variavel do servidor
	function &server($vname, $stdvle=''){
		if(is_array($_SERVER) && array_key_exists($vname, $_SERVER)) $stdvle = &$_SERVER[$vname];
		return $stdvle;
	}

	function &cookie($vname, $stdvle=''){
		if(is_array($_COOKIE) && array_key_exists($vname, $_COOKIE)) $stdvle = &$_COOKIE[$vname];
		return $stdvle;
	}

	function &cookie_int($vname, $stdvle=''){
		$stdvle = (int)cookie($vname, $stdvle);
		return $stdvle;
	}

	function cookie_delete($vname){
		// remover cookie da memorie em execucao
		if(isset($_COOKIE[$vname])) unset($_COOKIE[$vname]);
		// remover cookie do navegador
		setcookie($vname, NULL, -1);
	}

	// lembrar de variavel armazenada na sessao caso omissa no request e salvar na sessao caso presente
	function remember($varname, $stdvle=''){
		$value = $stdvle;
		if(request_isset($varname)){
			// variavel enviada informada
			$value = request($varname);
			// salvar para se lembrar na proxima
			$_SESSION[$varname]=$value;
		}else{
			// tentar recuperar
			$value = session($varname, $stdvle);
		}
		return $value;
	}

	// IP remoto
	// Suporta deteccao do IP de origem
	// em ambientes com proxy-reverso anterior ao site PHP
	function remote_addr(){
		$ip = '';
		if(isset($_SERVER['REMOTE_ADDR'])) $ip = $_SERVER['REMOTE_ADDR'];
		if(isset($_SERVER['HTTP_X_REAL_IP'])) $ip = $_SERVER['HTTP_X_REAL_IP'];
		if(isset($_SERVER['HTTP_X_FORWARDED_FOR'])) $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
		return $ip;
	}


?>