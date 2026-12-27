<?php

	// funcoes para codificacao de array em objeto JSON simples (sem array)

	/* tabela de escape do JSON, montada uma unica vez por processo.
	   Usada com strtr(), que percorre a string em UMA passagem: a barra
	   invertida inserida pelo escape de um caractere nunca e reprocessada
	   (com str_replace em sequencia isso acontecia e corrompia a saida). */
	//if(!function_exists('ujson_escape_table')){
	function ujson_escape_table(){
		static $_table = null;
		if($_table !== null) return($_table);
		$_table = array(
			chr(92) => chr(92) . chr(92),	// \   -> \\
			chr(34) => chr(92) . chr(34),	// "   -> \"
			chr(8)  => chr(92) . 'b',	// BS  -> \b
			chr(9)  => chr(92) . 't',	// TAB -> \t
			chr(10) => chr(92) . 'n',	// LF  -> \n
			chr(12) => chr(92) . 'f',	// FF  -> \f
			chr(13) => chr(92) . 'r'	// CR  -> \r
		);
		// demais caracteres de controle chr(0)-chr(31): escape \u00XX
		for($_i = 0; $_i < 32; $_i++){
			$_c = chr($_i);
			if(isset($_table[$_c])) continue;
			$_table[$_c] = chr(92) . 'u' . sprintf('%04x', $_i);
		}
		return($_table);
	}
	//}

	/* converte bytes que nao formam UTF-8 valido em escapes \u00XX,
	   preservando intactas as sequencias UTF-8 corretas. Chamada apenas
	   quando a string reprova na validacao, para nao onerar o caso comum.
	   Sem isso um unico byte invalido derruba o json_decode() do navegador. */
	//if(!function_exists('ujson_utf8_fix')){
	function ujson_utf8_fix($_istr){
		$_out = '';
		$_len = strlen($_istr);
		$_i = 0;
		while($_i < $_len){
			$_b = ord($_istr[$_i]);
			// ASCII: copia direta
			if($_b < 128){ $_out .= $_istr[$_i]; $_i++; continue; }
			// quantidade de bytes de continuacao esperados
			if(($_b & 0xE0) == 0xC0) $_need = 1;
			else if(($_b & 0xF0) == 0xE0) $_need = 2;
			else if(($_b & 0xF8) == 0xF0) $_need = 3;
			else $_need = -1;
			// conferir se a sequencia completa cabe e e valida
			$_ok = ($_need > 0 && ($_i + $_need) < $_len);
			if($_ok) for($_j = 1; $_j <= $_need; $_j++){
				if((ord($_istr[$_i + $_j]) & 0xC0) != 0x80){ $_ok = false; break; }
			}
			if($_ok){
				$_seq = substr($_istr, $_i, $_need + 1);
				// preg com /u recusa codificacao longa e faixa invalida
				if(preg_match('//u', $_seq)){
					$_out .= $_seq;
					$_i += $_need + 1;
					continue;
				}
			}
			// byte solto: vira escape unicode do proprio byte
			$_out .= chr(92) . 'u' . sprintf('%04x', $_b);
			$_i++;
		}
		return($_out);
	}
	//}

	/* escapa uma string para uso entre aspas dentro de documento JSON */
	//if(!function_exists('ujson_escape')){
	function ujson_escape($_istr){
		$_istr = strtr("" . $_istr, ujson_escape_table());
		// bytes invalidos de UTF-8 tambem quebram o documento
		if($_istr !== '' && !preg_match('//u', $_istr)) $_istr = ujson_utf8_fix($_istr);
		return($_istr);
	}
	//}

	/* codifica objeto php em formato json */
	//if(!function_exists('ujson_encode')){
	function ujson_encode($_input, $_checkaskey=false){
		// tipo numerico
		if(is_float($_input) || is_int($_input)){
			$_input = "" . $_input;
			if($_checkaskey) return(chr(34) . $_input . chr(34));
			return($_input);
		}
		// tipo boleano
		if(is_bool($_input)) return($_input?'true':'false');
		// tipo null
		if(is_null($_input) || is_object($_input)) return('""');
		// tipo string
		if(is_string($_input) || is_numeric($_input)) return(chr(34) . ujson_escape($_input) . chr(34));
		if(is_array($_input)){
			// se for verificacao para chave, nao permitir arrays
			if($_checkaskey) return(false);
			$_ret = "";
			// iniciar conversao de membros do array
			$_values = array(); // array de valores para modo simples
			foreach($_input as $_k=>$_v){
				$_k = ujson_encode($_k, true);
				// chave so pode ser string, pular essa, infelizmente
				if($_k===false) continue;
				$_values[] = $_k . ":" . ujson_encode($_v, false);
			}
			$_ret = "{" . implode(',', $_values) .  "}";
			return($_ret);
		}
		return('{}');
	}
	//}

?>
