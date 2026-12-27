<?php


	// - registrar log e jogar na tela
	function _log($e, $n=0){
		global $TMPDIR;
		global $VERBOSE;
		global $QUIET;
		$log = date('d/m/Y H:i:s').' | '.$e."\n";
		//if($VERBOSE || !$QUIET) echo $log;
		echo $log;
		//file_put_contents($TMPDIR.'/sdk.log', $log, FILE_APPEND);
	}

	// - alinha a esquerda mantendo espaco a direita
	function _fstr($x, $s=38){
		return substr($x.str_repeat(' ', $s), 0, $s);
	}

	// Funcoes
	// - formata numero com espacos a esquerda
	function _fnum($n, $s=10){
		$f = number_format($n, 0, ',', '.');
		return substr(str_repeat(' ', $s) . $f, -$s);
	}

	// obter conteudo do arquivo e cortar texto entre um marcador start e outro marcador end
	function cut_code($filepath, $mark_start='//@script-start', $mark_end='//@script-end'){

	    // Verifica se o arquivo existe
	    if (!file_exists($filepath)) return '';

	    // obter conteudo do arquivo
	    $content = file_get_contents($filepath);

	    // Procurar linha marcadora de inicio
	    $start_pos = strpos($content, $mark_start);
	    if($start_pos===false) return '';

	    // Cortar inicio
	    $content = substr($content, $start_pos+strlen($mark_start)+1);

	    // Procurar linha marcadora de fim
	    $end_pos = strpos($content, $mark_end);
	    if($end_pos){
	    	// localizar quebra de linha anterior

	    	$content = substr($content, 0, $end_pos);
	    }

	    $html = htmlentities($content);

	    return $html;

	    // // Recordar do inicio ate 
	    // if()
		// if (strpos($linha, '@script-start') !== false) {
	    //         $inicioEncontrado = true;
	    //         continue; // Pula a linha marcadora
	    //     }
	    // // Lê todas as linhas do arquivo
	    // $linhas = file($filepath, FILE_IGNORE_NEW_LINES);
	    // if ($linhas === false) {
	    //     return false;
	    // }
	    // $inicioEncontrado = false;
	    // $conteudo = [];
	    // foreach ($linhas as $linha) {
	    //     // Procura pela linha de início
	    //     if (strpos($linha, '@script-start') !== false) {
	    //         $inicioEncontrado = true;
	    //         continue; // Pula a linha marcadora
	    //     }
	    //     // Procura pela linha de fim
	    //     if (strpos($linha, '@script-end') !== false) {
	    //         break; // Para de coletar e pula a linha marcadora
	    //     }
	    //     // Coleta as linhas entre os marcadores
	    //     if ($inicioEncontrado) {
	    //         $conteudo[] = $linha;
	    //     }
	    // }
	    // // Se não encontrou o início, retorna false
	    // if (!$inicioEncontrado) {
	    //     return false;
	    // }
	    // // Junta as linhas e converte para HTML entities
	    // $textoCompleto = implode("\n", $conteudo);
	    // return htmlentities($textoCompleto, ENT_QUOTES, 'UTF-8');
	}

?>