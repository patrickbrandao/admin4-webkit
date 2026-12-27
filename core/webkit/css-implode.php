<?php

	// Script para importar imagens de arquivos e incluir no CSS em base64

	require('phpb.php');
	require('utils.php');
	require('css.php');
	require('libcompiler.php');

	// Constantes
	$IMPORT64 = true;
	$VERBOSE = true;
	$OPT_SKIPDUP = true;

	// Raiz onde os caminhos absolutos do CSS (/web/...) sao resolvidos.
	// E' o $TMPDIR do make.sh; o padrao mantem o valor historico.
	$PRJDIR = getenv('SDK_TMPDIR');
	if(!$PRJDIR) $PRJDIR = '/run/sdk-web';
	$PRJDIR = rtrim($PRJDIR, '/');

	// Variaveis globais
	$CSS_LIST = array();

	// Argumentos
	// - Arquivo de entrada CSS a implodir
	$CSS_FILE_INPUT	 = isset($argv[1]) ? trim($argv[1]) : '';
	if($CSS_FILE_INPUT=='' || !is_file($CSS_FILE_INPUT)){
		echo "# Arquivo de entrada nao encontrado: ", $CSS_FILE_INPUT, "\n";
		exit(91);
	}
	// - Arquivo de saida
	$CSS_FILE_OUTPUT	 = isset($argv[2]) ? trim($argv[2]) : '';
	if($CSS_FILE_OUTPUT==''){
		echo "# Arquivo de saida nao definido\n";
		exit(92);
	}

	// - Diretorio do arquivo css
	$CSSDIR = dirname($CSS_FILE_INPUT);

	echo "# Optimizar arquivo CSS: ", $CSS_FILE_INPUT, "\n";
	echo "# Diretorio base.......: ", $CSSDIR, "\n";
	echo "# Arquivo de saida ....: ", $CSS_FILE_OUTPUT, "\n";
	echo "\n";

	// obter conteudo do arquivo
	$source = file_get_contents($CSS_FILE_INPUT);
	$size = strlen($source); $size_start = $size;
	$md5 = md5($source);
	echo "# - Tamanho inicial: ",$size_start," (",(int)($size_start/1024)," KB)\n";
	echo "# - MD5 original...: ",$md5,"\n";


	// limpar css
	$source_clean = css_optimize($source);
	$size_clean = strlen($source_clean);
	echo "# - Tamanho limpo..: ",$size_clean," (",(int)($size_clean/1024)," KB)\n";

	// arquivo limpo
	// $tmp1 = $CSS_FILE_OUTPUT.'.clean';
	// echo "Gravando arquivo pos-limpeza: $tmp1\n";
	// file_put_contents($tmp1, $source_clean);

	// implodir base64
	_log(str_repeat('-', 24).'| file '.str_repeat('-', 17).'| input size | optimized|    gain | Cache   |     Time');

	// analisar imagens no CSS
	$actual_position = 0;
	$b = 0;
	$ic = 0;
	while(true){
		$b++;
		if($b>4900) _abort("CSS 64 implode: Max loop here...(".$b.") ".$CSS_FILE_INPUT);

		// coletar posição inicial
		$start_pos = strpos($source_clean, 'url(', $actual_position);			
		if($start_pos===false){
			if($VERBOSE && !$ic) _log("c> ".$CSS_FILE_INPUT." nenhuma url a analisar");
			break;
		}
		// anomalia inesperada
		if($start_pos < $actual_position) break;

		// coletar posição final
		$final_pos = strpos($source_clean, ')', $start_pos);
		if($final_pos===false){
			if($VERBOSE) _abort("c> ".$CSS_FILE_INPUT." abertura infinita");
			break;
		}

		// coletar url da imagem
		$uri = trim(substr($source_clean, $start_pos+4, $final_pos-$start_pos-4), '"'."'");
		//$uri .= "?nocache=123";

		// nao tem como compilar urls!!
		if(strpos($uri, 'http')!==false){$actual_position = $final_pos; continue;}

		// remover querystring ou ignorar?
		$qp = strpos($uri, '?');
		if($qp!==false){ $actual_position = $final_pos; continue; }
		if($qp!==false) $uri = substr($uri, 0, $qp);

		// echo "# URI: $uri\n";
	
		// coletar dados e codificar b64
		$ii = css_image_process($PRJDIR, $CSSDIR, $uri, $IMPORT64);
		$ii['cssfile'] = $CSS_FILE_INPUT;
		if(!$ii['exist']){
			print_r($ii);
			_abort("c> FATAL, nao existe\n\t css=".$CSS_FILE_INPUT."\n\t URI=".$uri."\n\tfqdn=".$ii['fqdn']."\n\n");
		}
		
		//if($VERBOSE) _log("   image: "._fstr($uri, 45).' -> '.$ii['fqdn']);
		$olen = strlen($ii['typedef']);
		$sdif = $olen - $ii['size'];
		if($VERBOSE)
			_log("      "._fstr($ii['webfile'], 45)._fnum($ii['size'], 7).' b |'._fnum($olen, 7).' b |'._fnum($sdif,8).' | ');
		//-
		$dup = 0;
		// procurar imagem duplicada pelo md5
		if($ii['md5']!='') foreach($CSS_LIST as $q=>$w){ if($ii['md5'] == $w['md5']){
			if(!$OPT_SKIPDUP){
				$dup = 1;
				echo "Assinatura md5 duplicada\n";
				echo "Primeira ocorrencia:\n";
				$CSS_LIST[$q]['typedef'] = '';
				print_r($CSS_LIST[$q]);
				echo "Segundo ocorrencia:\n";
				$ii['typedef'] = '';
				print_r($ii);
			}
			break;
		}}

		// procurar duplicado pelo caminho do arquivo
		if(!$dup && isset($CSS_LIST[$ii['webfile']])){
			if(!$OPT_SKIPDUP){
				echo "Referencia de arquivo duplicado\n";
				echo "Primeira ocorrencia:\n";
				$CSS_LIST[$ii['webfile']]['typedef'] = '';
				print_r($CSS_LIST[$ii['webfile']]);
				echo "Segunda ocorrencia:\n";
				$ii['typedef'] = '';
				print_r($ii);
				$dup = 1;
			}
		}
		if($dup) _abort("Arquivo duplicado, compilacao abortada. Resolva isso primeiro."); 
		$CSS_LIST[$ii['webfile']] = $ii;
		
		// importar?
		if($IMPORT64){
			// importar!
			//echo "GETED URI[ ($uri) ($_mime = $_ext) = ($_fqdn) ]";
			/* imagem incluida, remover original */
			$source_clean = substr($source_clean, 0, $start_pos+4) . $ii['typedef'] . substr($source_clean, $final_pos);
			
			// incrementar posicao pulando bytes usados na definicao base64
			// $actual_position = $start_pos + 4 + strlen($ii['typedef']) + 2;
		}else{
			// nao importar, copiar

			// arquivo de componente, realocar
			if(substr($ii['webfile'], 0, 5)!='/web/'){
				
				// alterar para subdiretorio web
				$ii['webfile'] = '/web'.$ii['webfile'];
				$p1 = substr($source_clean, 0, $start_pos+4);
				$p2 = substr($source_clean, $final_pos);
				//echo "P1:\n\n$p1\n\n";
				//echo "P2:\n\n$p2\n\n";
				$source_clean = $p1 . $ii['webfile'] . $p2;
				
				_log(" >>>> Copy component CSS image: ".$ii['webfile']);
				_log("            fqdn....: ".$ii['fqdn']);
				_log("            webfile.: ".$ii['webfile']);
				_log("            size....: ".$ii['size']);
				//exit();
			}else{
				// usar sempre o caminho absoluto
				if($uri != $ii['webfile'])
					$source_clean = substr($source_clean, 0, $start_pos+4) . $ii['webfile'] . substr($source_clean, $final_pos);
				//-
			}
			$FILE_LIST[] = array($ii['fqdn'], $ii['webfile'], $ii['size']);

			// incrementar posição de continuacao
			//$actual_position = $start_pos + 4 + strlen($ii['webfile']) + 2;
		}
		$actual_position = $final_pos;
	}

	// Gravar arquivo final
	echo "Gravando arquivo final: $CSS_FILE_OUTPUT\n";
	file_put_contents($CSS_FILE_OUTPUT, $source_clean);

	echo "# Concluido.\n";
	exit();


?>