<?php

	// Funcoes basicas para o ambiente de teste

	// - abortar execucao
	function _abort($e, $n=1){
		if($n) echo "ABORTADO, ERRO ",$n,"\n"; echo $e,"\n"; exit($n);
	}

	// obter itens de um diretorio
	function getfiles($dir){
		$r = array();
		if(!is_dir($dir)) return($r);
		$d = dir($dir);
		if($d){
			while (false !== ($entry = $d->read())) {
				if($entry=='.'||$entry=='..'||substr($entry, 0, 1)=='.'||substr($entry, 0, 2)=='_n') continue;
				$r[] = $entry;
			}
			$d->close();
		}
		
		return($r);
	}

	// funcão para abortar o codigo e produzir saida coerente para nao prejudicar
	// datasources
	function abort($_errno=0, $_error=''){
		echo "[ABORTED] ERRNO=".$_errno." ERROR=".$_error;
		exit();
	}

	// retorna o timstamp javascript: timestamp com microtime
	function utime(){
		$r = 0;
		list($usec, $sec) = explode(" ", microtime());
		if(strpos($usec,".")!==false) list($r, $usec) = explode(".", $usec);
		$r = (float)($sec . substr($usec . "0000", 0, 3));
		return ($r); 
	}
	// Timestamp com milisegundos
	function mtime(){
		$r = 0;
		list($usec, $sec) = explode(" ", microtime());
		if(strpos($usec,".")!==false) list($r, $usec) = explode(".", $usec);
		$r = (float)($sec . substr($usec . "0000", 0, 3));
		return ($r); 
	}
	// calcular diferença entre valores
    function calc_dif($_start, $_end){
    	$dif= ($_end > $_start ? $_end - $_start : $_start - $_end);
    	if($dif < 1) $dif=0;
    	return $dif;
    }

	// calcular diferença entre valores continuos, sem suporte a reinicializacao (retorno zero)
    function calc_dif_flow($_prev_counter, $_act_counter){
    	$dif = $_act_counter > $_prev_counter ? $_act_counter - $_prev_counter : 0;
    	if($dif < 1) $dif = 0;
    	return $dif;
    }

	// Dividir valor sem risco de divisao por zero (inteiro, arredonado para baixo)
	function calc_div_int($ivalue=0, $divisor=0){
		$ret = 0;
		if($ivalue && $divisor) $ret = (int)($ivalue/$divisor);
		return $ret;
	}
	// Dividir valor sem risco de divisao por zero (inteiro, arredonado para cima)
	function calc_div_int_ceil($ivalue=0, $divisor=0){
		$ret = 0;
		if($ivalue && $divisor) $ret = ceil($ivalue/$divisor);
		return $ret;
	}
	// Dividir valor sem risco de divisao por zero (long/float)
	function calc_div($ivalue=0, $divisor=0){
		$ret = 0;
		if($ivalue && $divisor) $ret = ($ivalue/$divisor);
		return $ret;
	}

    // calcular porcentagem em valor inteiro
    // Argumento:
    //   total: valor total (100%)
    //   part: valor pa parte (x%)
    // Calcular x
    // Retornar x
    function calc_pc_int($total, $part){
    	if($total < 1) return 0;
    	if($part < 1) return 0;
    	$pc = (int)( (100*$part) / $total);
    	return $pc;
    }
    // Semelhante a calc_pc_int, porem arredonda para cima
    function calc_pc_ceil($total, $part){
    	if($total < 1) return 0;
    	if($part < 1) return 0;
    	$pc = ceil( (100*$part) / $total);
    	return $pc;
    }

	// sleep em ms
	function msleep($ms){ if($ms) usleep($ms*1000); }
	// sleep em decimos de segundos
	function dsleep($ms){ if($ms)usleep($ms*100000); }


	// Calcular velocidade de fluxo baseado na diferenca de tempo entre medicoes
	function time_flow_calc($t_init, $t_end, $u_init, $u_end, $permit_reset=0){
		$flow = 0;

		$t_diff = calc_dif($t_init, $t_end);
		$u_diff = calc_dif($u_init, $u_end);

		// Caso nao seja permitido calcular com o uso de dados que foram
		// reiniciados, retornar flow zerado
		if(!$permit_reset && ($t_init > $t_end || $u_init > $u_end)) return $flow;

		// Calcular diferenca
		if($t_diff && $u_diff){
			// diferenca de tempo e unidades detectadas
			$flow = (int)($u_diff / $t_diff);
		}

		return $flow;
	}


	// verificar se um tempo limite passou
	// last_time: tempo do evento passado
	// act_time: tempo atual (timestamp, mtime ou utime)
	// timeout: tempo de diferenca entre os tempos para
	//       diferenca menor que timeout..: retorna TTL da informacao em cache, sempre 1 ou maior
	//       diferanca maior/igual timeout: returna zero
	// retorno:
	//       diferenca de tempo abaixo do timeout (TTL, tempo restante para timeout), zero para expirado
	function time_out($last_time, $act_time, $timeout=30){
		$expiretime = $last_time + $timeout;
		$diff = $expiretime - $act_time;
		if($diff < 0) $diff = 0;
		return $diff;
	}

	// - eregi php5 to php7
	if(!function_exists('eregi')){
		function eregi($regex, $str){
			return preg_match("/".$regex."/i", $str);
		}
	}
	// - ereg php5 to php7
	if(!function_exists('ereg')){
		function ereg($regex, $str){
			return preg_match("/".$regex."/", $str);
		}
	}
	// - ereg_replace php5 to php7
	if(!function_exists('ereg_replace')){
		function ereg_replace($pattern, $replacement, $string){
			return preg_replace('/'.$pattern.'/', $replacement, $string);
		}
	}
	// - eregi_replace php5 to php7
	if(!function_exists('eregi_replace')){
		function eregi_replace($pattern, $replacement, $string){
			return preg_replace('/'.$pattern.'/i', $replacement, $string);
		}
	}

	// obter chave de um array 
	function &_array(&$_arr, $_var, $_df=''){
		if (is_array($_arr) && array_key_exists($_var, $_arr)){
			$r =& $_arr[$_var];
		}else{
			$r = $_df;
		}
		return($r);
	}

	// codigos para depuração
	function _print($_debug_var, $_style='', $_title=false){
		if($_style==''){
			$_color_list = array('#fff','#36f','#4f4','#f44','#44f','#f4f','#ff4','#4ff');
			$_style = 'background-color: black; color: '.$_color_list[rand(0,7)];
		}
		echo '<pre style="'.$_style.'">';
		if($_title!==false) echo '<h1>'.$_title.'</h1>';
		print_r($_debug_var);
		echo '</pre>';
	}

	// função de log em arquivo
	function log_file($_file, $_str){
		// file: nome do arquivo na pasta de log
		// log: string a ser gravada no final do arquivo
		if($_file == '' || $_str == '') return(0);
		return(file_put_contents($_file, date("Y-m-d H:i:s") . " ".$_str."\n", FILE_APPEND));
	}
	
	// apagar arquivo sem warning
	function _unlink($_file){
		if(is_file($_file)) @unlink($_file);
	}
	// Apagar diretorio
	function _undir($_dir){
		if(is_dir($_dir)) @rmdir($_dir);
	}
	
	// detecta modo de operacao do script
	// apx: rodando sob apache
	// cli: rodando em linha de comando
	function getmode(){ return(isset($GLOBALS['argc'])?'cli':'apx'); }

	// replace - trocar totalmente todas as ocorrencias em uma string pela nova ocorrencia
	function replace($_old, $_new, $_str){

		$_len = strlen($_str);
		if(!$_len) return($_str);
		
		$_i = 0;
		do {
			if(strpos($_str, $_old)!==false){
				$_str = str_replace($_old, $_new, $_str);
			}else{
				break;
			}
			$_i++;
		} while($_i<=$_len);
		return($_str);
	}

	// str_filter - limpar uma string
	// deixa apenas caracteres presentes em $_permited
	function &str_filter($_str, $_permited=false){
		$_ret = $_str;
		if(!is_string($_permited)) return($_ret);
		$_ret = '';
		$_len = strlen($_str);
		for($_i=0;$_i<$_len;$_i++){
			$_chr = substr($_str, $_i, 1);
			if(strpos($_permited, $_chr)!==false) $_ret.=$_chr;
		}
		return($_ret);
	}

	// encurtador de nomes
	function str_shortname($_name, $lang='pt'){	
		$_name = trim($_name);

		// converter nome para minusculas
		$xname = trim(strtolower($_name));
		
		// palavras ignoradas por linguagem
		$langs_ignore = array(
			'pt' => array('da', 'das', 'de', 'do', 'dos')
		);
		if(!isset($langs_ignore[$lang])) $lang = 'pt';
		
		// remover conects
		foreach($langs_ignore[$lang] as $cn) $xname = str_replace(' '.$cn.' ', ' ', $xname);
		// remover espacos duplos
		while(strpos($xname, '  ')!==false) $xname = str_replace('  ', ' ', $xname);
		
		// quebrar nome em partes
		$_parts = explode(' ', $xname);
		$wc = count($_parts);
		if($wc > 1){
			$sname = array();
			foreach($_parts as $k=>$w){
				// primeira e ultima palavra, ou palavra ja abreviada
				if(!$k || $k+1==$wc || (strlen($w)==2 && substr($w, -1)=='.')){
					$sname[] = ucfirst($w);
					continue;
				}
				// palavra do meio, abreviar
				$sname[] = strtoupper(substr($w, 0, 1)).'.';
			}
			$sname = implode(' ', $sname);
		}else{
			// nome ja abreviado ou nome unitario, usar original mesmo
			$sname = $_name;
		}
		return($sname);
	}


	// le arquivo com suporte a leitura partical do inicio e com controle e tamanho dos blocos e numero e linha
	function &read_file($_file, $_max_lines = 0, $_block_size = 4096){
		$_file_content = "";
		$_line_num = 1;
		if(file_exists($_file)){
			if($_H = fopen($_file, 'r')){
				while(!feof($_H)){
					$_file_content .= fgets( $_H, $_block_size );
					if($_max_lines <= $_line_num && $_max_lines != 0) break;
					$_line_num++;
				}
				fclose($_H);
			}
		}
		return($_file_content);
	}

	// obter extensao de arquivo
	function file_extension($filename){
		$ext = '';
		$pp = strrpos($filename, '.');
		if($pp!==false) $ext = strtolower(substr($filename, $pp+1));
		return($ext);
	}

	// obter numero de arquivo
	function file_get_number($f){
		$n = 0;
		if(is_file($f)) $n = (int)@file_get_contents($f);
		return $n;
	}

	// obter conteudo de arquivo
	function file_get($f){
		if($f != '' && is_file($f)) return @file_get_contents($f);
		return '';
	}


	// facilitar exibicao de numeros inteiros
	function int_sep($int){
		if(!is_int($int)) $int = (int)$int;
		return number_format($int, 0, ',', '.');
	}


	// remover acentos e cedilhas e afins
	function strplain($str){
		$a = array(
			'á' => 'a',
			'à' => 'a',
			'ã' => 'a',
			'â' => 'a',
			'í' => 'i',
			'ó' => 'o',
			'ô' => 'o',
			'õ' => 'o',
			'ú' => 'u',
			'ü' => 'u',
			'ç' => 'c',
			'Á' => 'A',
			'À' => 'A',
			'Ã' => 'A',
			'Â' => 'A',
			'É' => 'E',
			'Ê' => 'E',
			'Í' => 'I',
			'Ó' => 'O',
			'Ô' => 'O',
			'Õ' => 'O',
			'Ú' => 'U',
			'Ü' => 'U',
			'Ç' => 'C'
		);
		// conversao rapida de utf
		$str = str_replace(array_keys($a), array_values($a), $str);
		
		// conversao de acentos ascii
		return $str;
		/*
		
		$o = "áàãâéêíóôõúüçÁÀÃÂÉÊÍÓÔÕÚÜÇ";
		$n = "aaaaeeiooouucAAAAEEIOOOUUC";
		$l = strlen($o);
		for($i=0;$i<$l;$i++){
			$_o = substr($o, $i, 1); // caracter antigo
			$_n = substr($n, $i, 1); // caracter novo
			$str = str_replace($o, $n, $str);
		}
		return($str);
		*/
	}

	// listagem de elementos (diretorios, arquivos, links) em um diretorio
	// - nao retorno . e ..
	// - tipos: 0=diretorio, 1=arquivo, 2=link, 3=outro
	function &_dir($directory){
		$r = array();
		
		// alvo nao existe
		if(!is_dir($directory) && !is_link($directory)) return $r;
		
		// listar arquivos
		$d = dir($directory);
		while (false !== ($entry = $d->read())) {
			if($entry=='.'||$entry=='..') continue;
			
			// tipo
			$x = $directory.'/'.$entry;
			$t = 3;
			if(is_file($x))
				$t = 1;
			elseif(is_link($x))
				$t = 2;
			elseif(is_dir($x))
				$t = 0;
			//-

			$r[$x] = $t;
		}
		$d->close();
		return $r;
	}

	// listagem de sub-diretorios em um diretorio
	// - nao retorno . e ..
	function &_dir_folders($directory){
		$r = array();

		// alvo nao existe
		if(!is_dir($directory) && !is_link($directory)) return $r;

		// listar arquivos
		$d = dir($directory);
		$c = 0;
		while (false !== ($entry = $d->read())) {
			if($entry=='.'||$entry=='..') continue;
			// apenas diretorio
			$x = $directory.'/'.$entry;
			if(is_dir($x)) $r[$c] = $x;
			$c++;
		}
		$d->close();
		return $r;
	}

	// listagem de arquivos em um diretorio
	// - nao retorno . e ..
	// - tipos: 0=diretorio, 1=arquivo, 2=link, 3=outro
	function &_dir_files($directory, $filter_extension=''){
		$retlist = array();
		
		// alvo nao existe
		if(!is_dir($directory) && !is_link($directory)) return $retlist;

		// Filtro de extensao
		$elen = strlen($filter_extension);
		$extlen = 0; $ext = '';
		if($elen){
			$ext = ( substr($filter_extension, 0, 1) == '.') ? $filter_extension : '.' . $filter_extension;
			$extlen = strlen($ext);
		}

		// listar arquivos
		$d = dir($directory);
		$c = 0;
		while (false !== ($entry = $d->read())) {
			if($entry=='.'||$entry=='..') continue;			
			// tipo
			$x = $directory.'/'.$entry;
			if(!is_file($x)) continue;
			if($extlen){
				// echo "> COMP EXT ext[$ext] extlen[$extlen]\n";
				if(substr($x, -($extlen))!==$ext) continue;
			}
			$retlist[$c] = $x;
			$c++;
		}
		$d->close();
		return $retlist;
	}

	// criar diretorio recursivamente, garantir existencia
	function makedir($directory, $mode=0755){

		// limpar cache e previnir enganos
		clearstatcache();

		// ja existe
		if(is_dir($directory)) return true;

		// criar diretorio
		return mkdir($directory, $mode, true);

	}

	// Forcar gravacao de arquivos e limpar cache interno do php
	function sync(){
		flush();
		clearstatcache();
	}


	// Combinar array de entrada com modelo de array padrao
	// Argumentos:
	//  - input_data: array de dados de entrada
	//  - default_data: array com modelo de chaves e tipos de valores (e valores default)
	//  - aditivie_merge: permite que chaves nao declaradas sejam repassadas no retorno
	//
	// Retorno: array padronizando chaves e valores pelo tipo, e valores default
	//
	function &ajoin($input_data, $default_data, $aditivie_merge=false){
		// Validar argumentos
		if(!is_array($default_data)){
			// Nao ha modelo de dados, retornar
			// dado de entrada (precisa ser array)
			if(!is_array($input_data)) $input_data = array();
			return $input_data;
		}
		// Nao informou um array valido na entrada
		if(!is_array($input_data)){
			// Dado de entrada nem e' array!
			// devolver array modelo
			// Sempre retornar array:
			if(!is_array($default_data)) $default_data = array();
			return $default_data;
		}

		// Padronizar array
		$ret = array();
		if($aditivie_merge) $ret = $input_data;

		// Dado de origem presente, importar em conformidade
		foreach($default_data as $key=>$dfvle){
			if(isset($input_data[$key])){
				// Chave existe no valor de entrada
				$vle = $input_data[$key];
				// Dar conformidade
				if(is_int($dfvle))   $vle = (int)$vle;
				if(is_float($dfvle)) $vle = (float)$vle;
			}else{
				// Chave omitida, usar valor padrao
				$vle = $dfvle;
			}
			// Colocar no retorno
			$ret[$key] = $vle;
		}
		return $ret;

	}




?>