<?php
/*
	funcoes para tratar sintaxe e interpretaçao de CSS
	
*/

	// palavras reservadas da linguagem CSS
	$yreserved = array(
		100 => 'accelerator',
		110 => 'azimuth',
		120 => 'background',
		130 => 'background-attachment',
		140 => 'background-color',
		150 => 'background-image',
		160 => 'background-position',
		170 => 'background-position-x',
		180 => 'background-position-y',
		190 => 'background-repeat',
		200 => 'behavior',
		210 => 'border',
		220 => 'border-bottom',
		230 => 'border-bottom-color',
		240 => 'border-bottom-style',
		250 => 'border-bottom-width',
		260 => 'border-collapse',
		270 => 'border-color',
		280 => 'border-left',
		290 => 'border-left-color',
		300 => 'border-left-style',
		310 => 'border-left-width',
		320 => 'border-right',
		330 => 'border-right-color',
		340 => 'border-right-style',
		350 => 'border-right-width',
		360 => 'border-spacing',
		370 => 'border-style',
		380 => 'border-top',
		390 => 'border-top-color',
		400 => 'border-top-style',
		410 => 'border-top-width',
		420 => 'border-width',
		430 => 'bottom',
		450 => 'caption-side',
		460 => 'clear',
		470 => 'clip',
		480 => 'color',
		490 => 'content',
		500 => 'counter-increment',
		510 => 'counter-reset',
		520 => 'cue',
		530 => 'cue-after',
		540 => 'cue-before',
		550 => 'cursor',
		570 => 'direction',
		580 => 'display',
		590 => 'elevation',
		600 => 'empty-cells',
		620 => 'filter',
		630 => 'float',
		640 => 'font',
		650 => 'font-family',
		660 => 'font-size',
		670 => 'font-size-adjust',
		680 => 'font-stretch',
		690 => 'font-style',
		700 => 'font-variant',
		710 => 'font-weight',
		730 => 'height',
		740 => 'ime-mode',
		750 => 'include-source',
		770 => 'layer-background-color',
		780 => 'layer-background-image',
		790 => 'layout-flow',
		800 => 'layout-grid',
		810 => 'layout-grid-char',
		820 => 'layout-grid-char-spacing',
		830 => 'layout-grid-line',
		840 => 'layout-grid-mode',
		850 => 'layout-grid-type',
		860 => 'left',
		870 => 'letter-spacing',
		880 => 'line-break',
		890 => 'line-height',
		900 => 'list-style',
		910 => 'list-style-image',
		920 => 'list-style-position',
		930 => 'list-style-type',
		940 => 'margin',
		950 => 'margin-bottom',
		960 => 'margin-left',
		970 => 'margin-right',
		980 => 'margin-top',
		990 => 'marker-offset',
		1100 => 'marks',
		1110 => 'max-height',
		1120 => 'max-width',
		1130 => 'min-height',
		1140 => 'min-width',
		1150 => '-moz-binding',
		1160 => '-moz-border-radius',
		1170 => '-moz-border-radius-topleft',
		1180 => '-moz-border-radius-topright',
		1190 => '-moz-border-radius-bottomright',
		1200 => '-moz-border-radius-bottomleft',
		1210 => '-moz-border-top-colors',
		1220 => '-moz-border-right-colors',
		1230 => '-moz-border-bottom-colors',
		1240 => '-moz-border-left-colors',
		1250 => 'orphans',
		1260 => 'outline',
		1270 => 'outline-color',
		1280 => 'outline-style',
		1290 => 'outline-width',
		1300 => 'overflow',
		1310 => 'overflow-X',
		1320 => 'overflow-Y',
		1330 => 'padding',
		1340 => 'padding-bottom',
		1350 => 'padding-left',
		1360 => 'padding-right',
		1370 => 'padding-top',
		1380 => 'page',
		1390 => 'page-break-after',
		1400 => 'page-break-before',
		1410 => 'page-break-inside',
		1420 => 'pause',
		1430 => 'pause-after',
		1440 => 'pause-before',
		1450 => 'pitch',
		1460 => 'pitch-range',
		1470 => 'play-during',
		1480 => 'position',
		1490 => 'quotes',
		1500 => '-replace',
		1510 => 'richness',
		1520 => 'right',
		1530 => 'ruby-align',
		1540 => 'ruby-overhang',
		1550 => 'ruby-position',
		2101 => '-set-link-source',
		2102 => 'size',
		2103 => 'speak',
		2104 => 'speak-header',
		2105 => 'speak-numeral',
		2106 => 'speak-punctuation',
		2107 => 'speech-rate',
		2108 => 'stress',
		2109 => 'scrollbar-arrow-color',
		2111 => 'scrollbar-base-color',
		2112 => 'scrollbar-dark-shadow-color',
		2113 => 'scrollbar-face-color',
		2114 => 'scrollbar-highlight-color',
		2115 => 'scrollbar-shadow-color',
		2116 => 'scrollbar-3d-light-color',
		2117 => 'scrollbar-track-color',
		2118 => 'table-layout',
		2119 => 'text-align',
		2121 => 'text-align-last',
		2122 => 'text-decoration',
		2123 => 'text-indent',
		2124 => 'text-justify',
		2125 => 'text-overflow',
		2126 => 'text-shadow',
		2127 => 'text-transform',
		2128 => 'text-autospace',
		2129 => 'text-kashida-space',
		2131 => 'text-underline-position',
		2132 => 'top',
		2133 => 'unicode-bidi',
		2134 => '-use-link-source',
		2135 => 'vertical-align',
		2136 => 'visibility',
		2137 => 'voice-family',
		2138 => 'volume',
		2139 => 'white-space',
		2141 => 'widows',
		2142 => 'width',
		2143 => 'word-break',
		2144 => 'word-spacing',
		2145 => 'word-wrap',
		2146 => 'writing-mode'
	);

	// controle de escopo
	$ybasics = array(
		1 => array('(', 'c_open_param'),
		2 => array(')', 'c_close_param'),
		3 => array('{', 'c_open_block'),
		4 => array('}', 'c_close_block'),
		5 => array('[', 'c_open_key'),
		6 => array(']', 'c_close_key'),
		7 => array('.', 'c_dot'),
		8 => array(',', 'c_virg'),
		9 => array(';', 'c_separator'),
		10 => array('@', 'c_arroba'),
		11 => array('=', 'c_equal'),
		12 => array('&', 'c_ee'),
		13 => array('!', 'c_doinvert'),
		14 => array('*', 'c_mmultiplier'),
		15 => array('-', 'c_mminus'),
		16 => array('<', 'c_cmp_small'),
		17 => array('>', 'c_cmp_large'),
		18 => array('?', 'c_intor'),
		19 => array(':', 'c_double_dot'),
		20 => array('+', 'c_mplus'),
		21 => array('%', 'c_mrest'),
		22 => array('^', 'c_melev'),
		23 => array('/', 'c_mdiv'),
		24 => array('\\', 'c_escapechar'),
		25 => array('~', 'c_til'),
		26 => array('|', 'c_orbit')

	);

	// ordenar por tamanho da palavra
	$tmp = array();
	$i = 0;
	foreach($yreserved as $kid=>$word){
		$i++;
		$l = strlen($word);
		// lancar grandeza
		$n = $l*1000;
		$tmp[$n+$i] = $word;
	}
	krsort($tmp);
	$swords = array_values($tmp);

	// gerar indice de palavras como chave e id como valor
	$ywords = array();
	foreach($yreserved as $kid=>$word) $ywords[$word] = $kid;



	// organizar indices da lista de tokens
	function css_serialize($tokens){
		// reordenar indice
		$newtokens = array();
		$MK = 0;
		foreach($tokens as $oldk=>$token) $newtokens[$MK++] = $token;
		return($newtokens);
	}



	// funcao de tokenizer
	function css_tokenizer($src){
		global $yoperators;
		global $ybasics;
		global $yreserved;
		global $yreserved_ctrl;
		global $ywords;
		$debug = true;
		$debug = false;
		$len = strlen($src);
		$tokens = array();
		
		/*
			onde estou?
			0 = no codigo fonte
			1 = dentro de uma string dupla "
			2 = dentro de uma string simples '

			4 = em comentario de linha
			5 = em comentario de block
		*/
		$stat = 0;
		
		// nome de palavra definida pelo programador
		$entry = '';

		// processar byte a byte!	
		$MASTER_KEY = 0;
		for($i=0;$i<$len;$i++){
			$MASTER_KEY++;
			
			// pegar bytes
			$_P = ''; if($i) $_P = substr($src, $i-1, 1);	// anterior
			$_A = substr($src, $i, 1);						// atual
			$_N = ''; if($i<$len) $_N = substr($src, $i+1, 1);
			
			
			// analise de comentario em bloco
			if($_A == '/' && $_N == '*'){
				// inicio de comentario em bloco encontrado
				// procurar fim do bloco e coletar comentario
				$tmp = strpos($src, '*/', $i+2);
				if($tmp===false){
					// problema fatal
					die("ERRO FATAL: comentario em bloco iniciando em ".$i." nao foi finalizado.");
				}
				$tmp++; // avancar uma posicao para cobrir o /
				// coletar comentario
				$cmt = substr($src, $i, $tmp-$i+1);
				$tokens[$MASTER_KEY] = array(0=>c_comment, 1=>$cmt, 2=>$i);
				if($debug) echo "COMMENT BLOCK: [<pink>".$cmt."</pink>]\n";
				// avancar para posicao apos comentario
				$i = $tmp;
				continue;
			}

			// analise de comentario em linha
			if($_A == '/' && $_N == '/'){
				// procurar fim da linha e coletar comentario
				$tmp = strpos($src, "\n", $i+2);
				if($tmp===false){
					// problema fatal
					die("ERRO FATAL: comentario em linha iniciando em ".$i." nao foi finalizado.");
				}
				// coletar comentario
				$cmt = substr($src, $i, $tmp-$i);
				$tokens[$MASTER_KEY] = array(0=>c_comment, 1=>$cmt, 2=>$i);
				if($debug) echo "COMMENT LINE.: [<magenta>$cmt</magenta>] from $i to $tmp, ".($tmp-$i)."/".strlen($cmt)." bytes\n";

				// avancar para posicao apos comentario, mas nao pular quebra de linha
				$i = $tmp-1;
				continue;
			}
			

			// analise de string  -----------------------------------------------------------------------------
			if($_A == '"' || $_A == "'"){
				// inicio de aspas duplas
				$str = $_A;
				$markpos = $i;

				// avancar para proximo byte, posterior a abertura da string
				$i++;
				
				// iniciar busca
				$found = false;
				while(!$found && $i<$len){
					// coletar byte atual
					$instr_actual = substr($src, $i, 1);		// caracter atual
					$instr_next = substr($src, $i+1, 1);	// proximo caracter
					$str .= $instr_actual;

					// analise de escape do proximo byte, se o proximo estiver escapado, envolve-lo e seguir apos ambos
					if($instr_actual=='\\'){ $str.=$instr_next; $i+=2; continue; }

					// encontrei o mesmo byte que abriu a string, string finalizada
					if($instr_actual==$_A){
						$found = true;
						break;
					}
					$i++;
				}
				if(!$found){
					// erro, fim da string nao encontrado
					die("ERRO fatal, string iniciada em ".$markpos." nao foi finalizada com byte [".$_A."]");
				}
				
				// analisar se a aspas duplas sao necessarias
				if(substr($str, 0, 1)=='"'){
					$tmp = substr($str, 1, -1);
					if(strpos($tmp, '\\')===false && strpos($tmp, "'")===false) $str = "'".$tmp."'";
				}
				
				// string coletada com sucesso
				$tokens[$MASTER_KEY] = array(0=>c_encapsed_string, 1=>$str, 2=>$markpos);
				if($debug) echo "STRING.......: [<string>".$str."</string>]\n";
				continue;
			}


			// WHITESPACE  ---------------------------------------------------------------------------
			if($_A == ' ' || $_A == "\t" || $_A == "\n" || $_A == "\r" || $_A == "\v" || $_A == "\f"){
				// espaco em banco!
				$tokens[$MASTER_KEY] = array(0=>c_whitespace, 1=>$_A, 2=>$i);
				if($debug) echo "WHITE SPACE..: [<yellow>".ord($_A)."</yellow>]\n";
				continue;
			}

			// sequencias grandes de operadores ------------------------------------------------------
			$found = false;
			$word_len = 0;
			foreach($yoperators as $x=>$a){
				$find = $a[0];
				$word_len = strlen($find);
				if(substr($src, $i, $word_len)==$find){
					// sequencia encontrada
					$tokens[$MASTER_KEY] = array(0=>$x, 1=>$find, 2=>$i);
					$found = true;
					if($debug) echo "OPP..........: [<green>$find (".$word_len.")</green>]\n";
					break;
				}
				// $i += $word_len;
			}
			// coletado, seguir adiante
			if($found){
				$i += ($word_len-1);
				continue;
			}


			// caracteres de controle de bloco ------------------------------------------------------
			$found = false;
			$word_len = 0;
			foreach($ybasics as $x=>$a){
				$find = $a[0];
				$word_len = strlen($find);
				if($_A==$find){
					// byte de controle encontrado
					$tokens[$MASTER_KEY] = array(0=>$x, 1=>$find, 2=>$i);

					if($find=='}'){
						// token adicional para evitar erro de interpretacao
						// de funcao armazenada seguida de outra:
						// stdlib.a = function(){} stdlib.b = {};
						//$tokens[++$MASTER_KEY] = array(0=>c_separator, 1=>';', 2=>$i);
					}


					$found = true;
					if($debug) echo "BASIC RSV....: [<basic>".$find."</basic>]\n";
					break;
				}
			}
			// coletado, seguir adiante
			if($found){
				$i += ($word_len-1);
				continue;
			}


			// procurar palavras reservadas, o byte posterior a analise nao pode ser a-z0-9_ pois
			// caracterizaria uso de palavra reservada como parte do nome, exemplo: functionalize tem function no nome
			// mas nao é palavra reservada
			// procurar da maior para menor para evitar de uma palavra reservada
			// ser parte de outra
			$found = 0;
			$next_byte = 0;
			$previus_byte = 0;
			$word_len = 0;
			foreach($ywords as $word=>$wid){
				// tamanho da palavra reservada
				$word_len = strlen($word);

				// pegar pedaco do fonte do tamanho da palavra reservada
				$source_part = substr($src, $i, $word_len);

				// compara pedaco do fonte com a palavra
				if($word == $source_part){
					
					
					// encontrou, previnir enganos com byte pos-palavra
					// caracter posterior a palavra
					$next_byte = ord(substr($src, $i+$word_len, 1));
					$previus_byte = ord(substr($src, $i-1, 1));

					// 65-90		A-Z
					// 97-122		a-z
					// 48-57		0-9
					// 95			_
					$found = 1;
					
					// byte anterior nao pode ser ascii
					if(
						($previus_byte <= 90 && $previus_byte >= 65) ||
						($previus_byte <= 122 && $previus_byte >= 97) ||
						($previus_byte <= 57 && $previus_byte >= 48) ||
						($previus_byte == 95)
					){
						// caracter de continuacao de palavra que nao é reservada
						$found = 0;
					}

					// byte posterior nao pode ser ascii
					if(
						($next_byte <= 90 && $next_byte >= 65) ||
						($next_byte <= 122 && $next_byte >= 97) ||
						($next_byte <= 57 && $next_byte >= 48) ||
						($next_byte == 95)
					){
						// caracter de continuacao de palavra que nao é reservada
						$found = 0;
					}
					
					// byte anterior nao pode ser ascii
					

					if($found){
						// avancar para depois da palavra
						$i += $word_len-1;
						// coletar
						$tokens[$MASTER_KEY] = array(0=>$wid, 1=>$word, 2=>$i);
						if($debug) echo "WORD RSV.....: [<reserved>".$word."</reserved>]\n";

						break;
					}
				}
			}
			//if($debug) echo "PAROU: x($wid) word[$word] txp[$source_part] la[$word_len] i[$i] pw[$next_byte] {".chr($next_byte)."}\n";
			// palavra encontrada, continuar
			if($found){
				continue;
			}
			// $yreserved
			

			// desconhecida, ler palavra ate seu fim ----------------------------------------------------------
			$tokens[$MASTER_KEY] = array(0=>c_unknow, 1=>$_A, 2=>$i);
			if($debug) echo "UNKNOW.......: [<unknow>".$_A."</unknow>]\n";
		}

		// reordenar indice
		$newtokens = array();
		$MASTER_KEY = 0;
		foreach($tokens as $oldk=>$token){
			$MASTER_KEY++;
			$newtokens[$MASTER_KEY] = $token;
		}
		$tokens = $newtokens;
		
		return($tokens);
	}

	// converter tokens em codigo-fonte
	function css_implode($tokens){
		$yoined = '';
		foreach($tokens as $k=>$token)$yoined .= $token[1];
		return($yoined);
	}

	function css_len($tokens){
		$c = 0;
		foreach($tokens as $k=>$token) $c+=strlen($token[1]);
		return($c);
	}


?>