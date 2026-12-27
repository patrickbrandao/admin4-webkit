<?php

	// retorna array com todos os arquivos da pasta e sub-pastas
	function _scan_dir($directory){	
		$r = array();
		
		// alvo nao existe
		if(!is_dir($directory) && !is_link($directory)) return $r;
		
		// listar arquivos
		$d = dir($directory);
		while (false !== ($entry = $d->read())) {
			if(
				$entry=='.'||$entry=='..'||
				$entry=='_notes'||$entry=='.DS_Store'||$entry=='._DS_Store')
				continue;
			//-

			// tipo
			$x = $directory.'/'.$entry;
			$t = 3;
			if(is_file($x))
				$t = 1;
			elseif(is_link($x))
				$t = 2;
			elseif(is_dir($x)){
				$t = 0;
				// scannear sub-diretorios
				$rx = _scan_dir($x);
				foreach($rx as $k=>$v) $r[$k] = $v;
			}
			$r[$x] = $t;
		}
		$d->close();
		return $r;	
	}

	function sdk_scan_dir($fdir, $htdocs){
		$list = _scan_dir($fdir);
		$r = array();
		foreach($list as $file=>$t){
			if($t!==1) continue;
			$r[] = array(
				$file,
				str_replace($htdocs, '', $file),
				filesize($file)
			);
		}
		return $r;
	}
	//$x = sdk_scan_dir('/Users/patrickbrandao/Projects/sdk/web', '/Users/patrickbrandao/Projects/sdk');print_r($x);exit();


/*
Path...: /Users/patrickbrandao/Projects/sdk/web/css
Image..: /web/bigicons/info.png
*/

	// descobrir caminho
	function css_image_process($htdocs, $dir, $img, $import64=true){
		$webdir = str_replace($htdocs, '', $dir);
		$r = array(
			'file' => basename($img),		// nome do arquivo
			'size' => 0,					// tamanho do arquivo
			'htdocs' => $htdocs,			// pasta referida no httpd como sendo a pasta web root - HTDOCS do apache
			'refer' => $dir,				// diretorio em que se encontra o arquivo css
			'img' => $img,					// url ou uri da imagem na instrucao css
			'webfile' => '',				// caminho completo a partir do htdocs
			'refer_img' => '',				// soma do diretorio do css com o caminho da imagem, caso tenha ../ para processar
			'webdir' => $webdir,			// diretorio web do arquivo css, sem o caminho HTDOCS, caminho do arquivo na url
			'fqdn' => '',					// caminho completo da imagem no disco local
			'exist' => 0,					// arquivo da imagem existe?
			'extension' => '',				// extensao
			'mime' => '',					// tipo mime da imagem
			'md5' => '',					// md5 do conteudo da imagem
			'typedef' => ''					// referencia de tipo para instrucao de substituicao da imagem pelo base64
		);
		/*
		echo "\n\n\n";
		echo "Htdocs...: $htdocs\n";
		echo "Path.....: $dir\n";
		echo "Image....: $img\n";
		echo "\n";
		echo "webdir...: $webdir\n";
		echo "\n\n\n";
		*/
		// se a imagem estiver usando como referencia o / do htdocs, apenas unir o caminho da imagem com do htdocs
		if(substr($img, 0, 1)=='/'){
			$r['refer_img'] = str_replace('//', '/', $htdocs.'/'.$img); // htdocs pois esta no / do site
			$r['fqdn'] = $r['refer_img'];
		}else{
			// caminho relativo referenciado
			$r['refer_img'] = str_replace('//', '/', $dir.'/'.$img); // dir pois esta relativo ao arquivo css
			$r['fqdn'] = path_resume($r['refer_img']);
		}
		$r['webfile'] = str_replace($htdocs, '', $r['fqdn']);
		$r['exist'] = is_file($r['fqdn']) ? 1 : 0;
		$r['extension'] = strtolower(getextension($r['fqdn']));

		// importar
		if($r['exist']){
			$r['size'] = filesize($r['fqdn']);
			// obter extensao e descobrir tipo MIME
			switch($r['extension']){
				case 'gif': $r['mime'] = 'image/gif'; break;
				case 'png': $r['mime'] = 'image/png'; break;
				case 'jpg': case 'jpeg': $r['mime'] = 'image/jpeg'; break;
				case 'svg': $r['mime'] = 'image/svg+xml'; break;
			}
			$x = file_get_contents($r['fqdn']);
			$r['md5'] = md5($x);
			if($r['mime']!='' && $import64)
				$r['typedef']='data:'.$r['mime'].';base64,'.base64_encode($x);
			//-
		}
		return $r;
	}
	
//	$r = css_image_process('/Users/patrickbrandao/Projects/sdk','/Users/patrickbrandao/Projects/sdk/wide/css','../ui/wide_allmim_handle.gif',true);print_r($r); exit();
	/*
		funcao para compilacao de CSS
			- importa imagens para dentro do css em formato base64
			- remove caracteres dispensaveis (quebra de linha, tabs, espacos)
			

	*/
	function css_compiler($params){
		global $OUTDOR_FILES;

		$df = array(
			'file' => '',				// arquivo, caminho web (uri)
			'root' => '',				// pasta raiz no disco
			'fqdn' => '',
			'optimize' => 1,			// optimizar!? (retirar caracteres dispensaveis)
			'import' => 0,				// importar imagens?
			'no_include' => array(),	// lista de arquivos a nao incluir (regex)
			'force_include' => array(),	// lista de arquivos que obrigatoriamente devem ser incluidos (sobrepoe no_include)

			'path' => '',				// pasta fqdn do CSS
			'css' => '',				// css optimizado
			'noinclist' => array()		// lista de arquivos (caminho relativo ao documentroot) nao incluidos no css

		);
		// parametrizar
		if(!is_array($params)) $params = array();
		foreach($df as $k=>$v) if(!isset($params[$k])) $params[$k] = $v;
		if(!is_array($params['no_include'])) $params['no_include'] = array();
		if(!is_array($params['force_include'])) $params['force_include'] = array();
		if(!is_array($params['force_list'])) $params['force_list'] = array();

		// obter caminho completo
		$params['fqdn'] = trim(str_replace('//', '/', $params['root'] . '/' . $params['file']));

		// depuracao
		//$il = strpos($params['fqdn'],'like');
		//if($il) echo "FQDN: ".$params['fqdn']."<br>";
		
		// pasta do css
		$params['path'] = '';
		$lb = strrpos($params['fqdn'], '/');
		if($lb!==false){
			$params['path'] = substr($params['fqdn'], 0, $lb);
		}

		// webpath
		$params['webpath'] = str_replace($params['root'], '', $params['path']);

		// puxar CSS
		$params['css'] = is_file($params['fqdn']) ? file_get_contents($params['fqdn']) : '';

		// reduzir CSS
		if($params['optimize']) $params['css'] = css_optimize($params['css']);

		//if($il) echo "OPTIMIZE BYTES: ".strlen($params['css'])."<br>";

		// importacao de imagens

		// importar!
		$actual_position = 0;
		$b = 0;
		while(true){
			$b++;
			if($b>900){
				_print($params);
				die("Max loop here...(".$b.")");
			}

			// coletar posição inicial
			$start_pos = strpos($params['css'], 'url(', $actual_position);

			//if($il) echo "start_pos: ".$start_pos."<br>";

			if($start_pos===false) break;
			if($start_pos<$actual_position) break;

			// coletar posição final
			$final_pos = strpos($params['css'], ')', $start_pos);
			if($final_pos===false){
				//if($il) echo "no final_pos<br>";
				break;
			}

			// coletar url da imagem
			$uri = substr($params['css'], $start_pos+4, $final_pos-$start_pos-4);

			// descobrir caminho completo
			if(substr($uri, 0, 1)=='/'){
				// caminho orientado pelo root web
				$_fqdn = trim(str_replace('//', '/', $params['root'] . '/' . $uri));
			}else{
				// caminho relativo a pasta do css
				$_fqdn = trim(str_replace('//', '/', $params['path'] . '/' . $uri));
			}
			//if($il) echo "FQDN 2: ".$_fqdn."<br>";

			// remover aspas
			$_fqdn = str_replace('"', '', $_fqdn);
			$_fqdn = str_replace("'", '', $_fqdn);
			//if($il) echo "FQDN 3: ".$_fqdn."<br>";

			// remover querystring
			$qsp = strpos($_fqdn, '?');
			if($qsp!==false) $_fqdn = substr($_fqdn, 0, $qsp);

			//if($il) echo "FQDN 4: ".$_fqdn."<br>";

			// resumir atalhos de pastas relativas
			$_fqdn = path_resume($_fqdn);

			//if($il) echo "FQDN 5: ".$_fqdn."<br>";

			// obter nome no arquivo (ficou aqui para burlar as aspas!)
			$_filename = basename($_fqdn);
			$_webfilename = str_replace($params['root'], '', $_fqdn);

			//if($il) echo "filename[$_filename] webfilename[$_webfilename]<br>";

			// analisar se deve ser importada
			$_i = $params['import'];

			// esta na lista de obrigatorios?
			foreach($params['force_include'] as $tmp){
				if(preg_match('/'.$tmp.'/i', $_webfilename)||$_webfilename==$tmp) $_i = 1;
			}
	
			// nao tem como compilar urls!!
			if(strpos($uri, 'http')!==false) $_i = 0;

			//if($il) echo "import[$_i]<br>";
		
			$_imported = 0;
			$_base64 = '';
			if($_i){
				// importar
				if(is_file($_fqdn)){
					// obter extensao e descobrir tipo MIME
					$_ext = strtolower(getextension($_fqdn));
					$_mime = '';
					switch($_ext){
						case 'gif':
							$_mime = 'image/gif';
							break;
						case 'png':
							$_mime = 'image/png';
							break;
						case 'jpg':
						case 'jpeg':
							$_mime = 'image/jpeg';
							break;
						case 'svg':
							$_mime = 'image/svg+xml';
							break;
					}
					if($_mime!=''){
						$_imported = 1;
						$_base64 = 'data:' . $_mime . ';base64,' . base64_encode(file_get_contents($_fqdn));
					}else{
						die("UNKNOW MIME TYPE IN ".$_fqdn);
					}
				}
			}
			//if($il) if($_imported) echo "imported[$_imported]<br>";

			// incrementar posição de continuacao
			$actual_position = $final_pos;

			// resultado da importacao
			if($_imported){
				// importar!
				//echo "GETED URI[ ($uri) ($_mime = $_ext) = ($_fqdn) ]";
				/* imagem incluida, remover original */
				$params['css'] = substr($params['css'], 0, $start_pos+4) . $_base64 . substr($params['css'], $final_pos);

			}else{
				// nao importado, listar no retorno
				$OUTDOR_FILES[] = array(
					'webfile' => $_webfilename,
					'sysfile' => $_fqdn
				);
			}
			unset($_base64);



			
		}

		/*
		echo "<style>* {padding: 0px; margin: 0px; }</style>";
		echo "<pre style='background-color: black; color: #0f0;'>";
		echo "COMPILAR\n";
		echo "CSS:\n<x style='color: #36f'>";
		echo $params['css'];
		echo "</x>\n\n";
		echo "Parametros: ";
		print_r($params);
		echo "\n";
		
		echo "</pre>";

		*/
		
		return($params);
	}

	// remover do css as declaracoes vazias
	function css_clear_empty($css){
		$parts = array();
		$out = '';
		$pos = -1;
		$len = strlen($css);
		while($pos++ < $len){
			// procurar fechamento
			$close_pos = strpos($css, '}', $pos);
			if($close_pos===false) break;
			// achou!
			$part = trim(substr($css, $pos, ($close_pos - $pos) + 1));

			// gravar apenas se nao for declaracao vazia
			if(substr($part, -2)!='{}') $out .= $part;

			// procurar proxima
			$pos = $close_pos;
		}
		return $out;
	}


	/* funções de limpeza */
	function css_optimize($a){
		if(!is_array($a)) $a = explode("\n", $a);
		
		// linha a linha
		$ret = '';
		foreach($a as $line){
			$line = trim($line);
			do{ $line = str_replace('  ', ' ', $line); } while(strpos($line, '  ')!==false);
			if(substr($line, 0, 2)=='/*' && substr($line, -2)=='*/') continue;
			/* retirar espacoes desnecessario entre declaracores e parametros */
			$line = str_replace("; ", ";", $line);
			$line = str_replace(" {", "{", $line);
			$line = str_replace("} ", "}", $line);
			$line = str_replace(", ", ",", $line);

			$ret .= $line;
		}
		
		// retirar comentarios
		$p = 0;
		do {
			$p = strpos($ret, '/*', $p);
			if($p===false) break;
			$e = strpos($ret, '*/', $p);
			if($e===false) break;
			
			$ret = substr($ret, 0, $p).substr($ret, $e+2);
			
		} while(true);
		
		// retirar lixo
		$l = array(':', '{', '{');
		foreach($l as $_l){
			$ret = str_replace($_l.' ', $_l, $ret);
			$ret = str_replace(' '.$_l, $_l, $ret);
		}
		$ret = str_replace(';}', '}', $ret);

		// resumir cores extensas #00ff00 por #0f0
		if($ret!=''){
			$p = 0;
			do {
				if($p>strlen($ret)) break;
				$p = strpos($ret, '#', $p);
				if($p===false) break;
				// posicao de cor encontrada, ler cor
				$cor = '';
				$new = '';
				for($i=1;$i<=8;$i++){
					$c = substr($ret, $p+$i, 1);
					$c = strtolower($c);
					if(!preg_match('/[0-9a-f]/i', $c)) break;
					$cor.=$c;
				}
				// cor completa
				if(strlen($cor)==6){
					$a = (substr($cor,0,1)==substr($cor,1,1));
					$b = (substr($cor,2,1)==substr($cor,3,1));
					$c = (substr($cor,4,1)==substr($cor,5,1));
					if($a && $b && $c) $new = substr($cor,0,1) . substr($cor,2,1) . substr($cor,4,1);
				}
				// trocar cores
				if($new != '') $ret = substr($ret, 0, $p+1).$new.substr($ret, $p+7);

				// pular para frente
				$p+=6;
			} while(true);
		}
		$ret.="\n";
		return $ret;
	}



	// resumir caminho com quebra via ..
	function path_resume($path){
		$path = trim($path);
		$p = strpos($path, '..');
		if($p!==false){
			$a = explode('/', $path);
			//foreach($a as $k=>$v) if($v=='') unset($a[$k]);
			
			// retirar pastas anteriores a ..
			$lk = -1;
			foreach($a as $k=>$v){
				if($v=='') continue;
				if($v == '..' && $lk >= 0){
					unset($a[$lk]);
					unset($a[$k]);
					return(path_resume(implode('/', $a)));
					continue;
				}
				$lk = $k;
			}
			$path = implode('/', $a);
		}

		return($path);
	}
	
	function _printweb($str, $s=false){
		static $first = 0;
		if(!$first){
			echo '<style>';
			echo '*{margin: 0px; padding: 0px;} pre{padding: 10px;}';
			echo '</style>';
			$first = 1;
		}
		if($s===false) $s = 'background-color: black; color: #fff;';
		echo '<pre style="'.$s.'">';
		if(is_array($str)||is_object($str)){
			print_r($str);
		}else{
			echo $str;
		}
		
		echo '</pre>';
	}




















































/* compila componente ubuttons e retornar arquivo do projeto */

/* funcoes ------------------------------------------------------------------- */

	/* converte arquivo em formato base64 para uso em explicito em css/html */
	function uri2base64($file,$mime){
		$base64 = base64_encode(file_get_contents($file));
		return('data:' . $mime . ';base64,' . $base64);
	}

/* Tratamento de JavaScript funções de limpeza

	level:
		0 - apenas limpeza basica
		1 - tambem limpar quebras de linha
		2 - limpeza forte
		7 - limpeza total

*/
	function js_optimize($a, $level=0){
		if(!is_array($a)) $a = explode("\n", $a);

		/* linha a linha */
		$ret = '';
		foreach($a as $k=>$line){
			$line = trim($line);
			$line = str_replace("\t", ' ', $line);
			do{ $line = trim(str_replace('  ', ' ', $line)); } while(strpos($line, '  ')!==false);
			/* linha comentada */
			if($line == '' || substr($line, 0, 2)=='//' || (substr($line, 0, 2)=='/*' && substr($line, -2)=='*/')){
				unset($a[$k]);
				continue;
			}
			/* comentario ao final de linha */
			$bb = strpos($line, '//');
			if($bb!==false){
				$b1 = chr(47); /* barra: / */
				$b2 = chr(92); /* barra: \ */
				
				/* bom, para extrair o comantario com //, precisamos processar byte a byte ate encontra-lo
				fora de uma string de texto ou valor de variavel */
				$char_at = '';
				$char_before = '';
				$char_after = '';
				$in_str = false;
				$len=strlen($line);
				$i=0;
				$new_line = '';
				while($i<$len){
					$char_at = substr($line, $i, 1);
					$char_after = '';
					if($i+1<$len) $char_after = substr($line, $i+1, 1);
					$char_before = '';
					if($i) $char_before = substr($line, $i-1, 1);
					
					if($char_at == '"' && $char_before != $b2){
						$in_str = !$in_str;
					}
					if(!$in_str && $char_at == $b1 && $char_after == $b1){
						/* // encontrado! */
						break;
					}
					
					$new_line .= $char_at;

					$i++;					
				}
				$line = trim($new_line);
			}
			$a[$k] = $line;
		}
		$txt = implode("\n", $a);
		// parte comentada
		$c=0;
		do {
			$p=strpos($txt, '/*');
			if($p===false) break;
			$f=strpos($txt, '*/', $p);
			if($f===false)break;
			$p1 = substr($txt, 0, $p);
			$p2 = substr($txt, $f+2);
			$txt = $p1 . trim($p2);
			$c++; if($c==100) break;
		} while(true);
		
		// reducoes basicas
		if($level){
			$txt = str_replace('} else', '}else', $txt);
			$txt = str_replace('else {', 'else{', $txt);
			$l = array('||', '>', '>=', '<', '<=', '+=', '+', '=', '-', '-=', '&', 'while', '|', ',', 'for', ')', '*', '%', '^', '?', ':', '}', '{', ')', '(');
			foreach($l as $_l){
				$txt = str_replace($_l.' ', $_l, $txt);
				$txt = str_replace(' '.$_l, $_l, $txt);
			}
			$txt = str_replace("}\n}", '}}', $txt);
			$txt = str_replace("{\n{", '{{', $txt);
			$txt = str_replace("if (", 'if(', $txt);
			$txt = str_replace(") {", '){', $txt);
			
		}
		// super reducao
		if($level==7||$level==2){
			$txt = str_replace(";\n}", ";}", $txt);
			
			// linhas finalizadas com ;
			$txt = str_replace(";\n", ';', $txt);
			
			// espaco apos ;
			$txt = str_replace("; ", ';', $txt);
			
			// ){ e ' [' e ') '
			$txt = str_replace("){\n", '){', $txt);
			$txt = str_replace("{\n", '{', $txt);
			$txt = str_replace(";\n}", ';}', $txt);
			$txt = str_replace(",\n", ',', $txt);
			$txt = str_replace(" [", '[', $txt);
			$txt = str_replace(") ", ')', $txt);
			$txt = str_replace(" )", ')', $txt);
			
			// ponto e virgula seguido de novo codigo
			/*
			$txt = preg_replace('/}\n([a-z_])/i', '};\\1', $txt);
			$txt = preg_replace('/};\n([a-z_])/i', '};\\1', $txt);
			// dois pontos seguido de novo codigo
			$txt = preg_replace('/:\n([a-z_])/i', ':\\1', $txt);

			// remover duplo enceramento de linha
			$txt = str_replace(";;", ';', $txt);
			*/
			
/*

str,len,pad
				
		
			// troca de variaveis
			$vars = array(
				'ba' => 'binarray',
				'clt' => 'classtrue',
				'clf' => 'classfalse',
				'cls' => 'classeshow',
				'clh' => 'classehide',
				'cx' => 'cmp',
				'cc' => 'char',
				'cy' => 'checklist',
				'dx' => 'delimiter',
				'di' => 'domid',
				'hx' => 'haystack',
				'hy' => 'html',
				'ix' => 'ITEM',
				'ist' => 'installed',
				'lx' => 'len',
				'nx' => 'needle',
				'ox' => 'offset',
				'oj' => 'obj',
				'px' => 'pieces',
				'ps' => '_props',
				'pu' => 'prop',
				'pd' => 'pad',
				'sx' => 'str',
				'ssx' => 'sstr',
				'sti' => 'slt_id',
				'sl_r' => 'slots_resize',
				'sl_l' => 'slots_load',
				'sl_u' => 'slots_unload',
				'sl_m' => 'slots_move',
				'stx' => '_sel_tab_id',
				'tu' => 'truelist',
				'tx' => 'start',
				't1' => 'tst',
				'xx' => 'XMLR',
				'vx' => 'value'
			);
			foreach($vars as $new=>$old){
				$txt = preg_replace('/([^a-z_])'.$old.'([^a-z_])/i', '\\1'.$new.'\\2', $txt);
				$txt = preg_replace('/([^a-z_])'.$old.'([^a-z_])/i', '\\1'.$new.'\\2', $txt);
			}
*/
		}
	
		return($txt);
	}

/* Tratamento de CSS ---------------------------------------------------------------------------- */

/* função de conversão de imagem em formato base64 */
	$css_remove_list = array();
	$css_notfound_list = array();
	function css_encode_uri($uri, $pwd){
		global $css_remove_list;
		$r = "";
		/* filtrar caracteres proibidos */
		$fu = str_replace('"', '', $uri);
		$fu = str_replace("'", '', $fu);
		$fu = trim($fu);
		$fu = str_replace("//", "/", $pwd ."/". $fu);
		
		/* arquivo nao existe, deixar intocavel */
		if(!is_file($fu)){
			$css_notfound_list[]=$fu . " in css_encode_uri($uri, $pwd)";
			return($uri);
		}
		
		/* descobrir extensão */
		$pe = strrpos($fu, '.');
		if($pe===false){
			//$output .= "/* css_encode_uri($uri) = no extension [$fu] */\n";
			return($uri);
		}
		
		/* extensao */
		$ex = strtolower(substr($fu, $pe+1));
		$mime = '';
		switch($ex){
			case 'gif':
				$mime = 'image/gif'; break;
			case 'png':
				$mime = 'image/png'; break;
			case 'jpg':
			case 'jpeg':
				$mime = 'image/jpeg'; break;
			default:
				/* extensao/tipo nao reconhecido, abortar */
				//$output .= "/* unknow extension: $ex */\n";
				return($uri);
		}
		/* converter para base64 */
		$r = uri2base64($fu, $mime);

		/* marcar para ser removida, remover aspas do caminho, caso haja.p */
		$file = $pwd.str_replace('"', '', $uri);
		$file = str_replace("'", '', $file);
		if(!isset($css_remove_list[$file])) $css_remove_list[$file] = 0;
		$css_remove_list[$file]++;

		return($r);
	}


	/* remover comentarios */
	function css_remove_comments($css){	
		/* remover todos os comentarios */
		$actual_position = 0;
		$len = strlen($css);
		while($actual_position<$len){
			// coletar posição inicial
			$start_pos = strpos($css, '/*', $actual_position);
			if($start_pos===false) break;
			if($start_pos<$actual_position) break;	

			// coletar posição final
			$final_pos = strpos($css, '*/', $start_pos);
			if($final_pos===false) break;

			// incrementar posição de continuacao
			$actual_position = $final_pos;
			$css = substr($css, 0, $start_pos) . substr($css, $final_pos+2);
			$len = strlen($css);
		}
		return($css);
	}

	/* troca caminhos de arquivos por representação base 64 */
	function css_images_to_b64($css_text, $ref_path=''){
		$actual_position = 0;
		while(true){
			// coletar posição inicial
			$start_pos = strpos($css_text, 'url(', $actual_position);
			if($start_pos===false) break;
			if($start_pos<$actual_position) break;

			// coletar posição final
			$final_pos = strpos($css_text, ')', $start_pos);

			// coletar url da imagem
			$uri = substr($css_text, $start_pos+4, $final_pos-$start_pos-4);

			// obter conversao de caminho
			//echo "ENCODE_URI: $uri / $ref_path<br>";
			$du = css_encode_uri($uri, $ref_path);
			
			// incrementar posição de continuacao
			$actual_position = $start_pos+strlen($du);;

			if($du==$uri){
				continue;
			}
			/* imagem incluida, remover original */
			$css_text = substr($css_text, 0, $start_pos+4) . $du . substr($css_text, $final_pos);
		}
		return($css_text);
	}


// obter extensao de um arquivo
	function getextension($filename){
		$r = '';
		// posicao do ultimo ponto
		$pe = strrpos($filename, '.');
		if($pe===false) return($r);

		// coletar extensao - tudo depois do ultimo ponto
		$r = strtolower(substr($filename, $pe+1));
		return($r);
	}

// optimizacao de codigo php ***********************************************************************

	// troca aspas por outro caracter, para permitir manobras
	function php_encode_escapes($txt){
		// escape de escape
		$new_escesc = chr(177) . chr(178);
		$escesc = chr(92) . chr(92);		
		// escape de aspas
		$txt = str_replace($escesc, $new_escesc, $txt);
		return($txt);
	}
	// destroca aspas por outro caracter, para permitir manobras
	function php_decode_escapes($txt){
		// escape de escape
		$new_escesc = chr(177) . chr(178);
		$escesc = chr(92) . chr(92);
		$txt = str_replace($new_escesc, $escesc, $txt);
		return($txt);
	}

	// retirar comentarios de paragrafos e de //
	function php_remove_comments($source){
		// processar codigo
		$map = array();
		$ESC = chr(92);

		$source = php_encode_escapes($source);

		// analisar codigo fonte
		$in_string = 0;		// dentro de string com aspas
		$in_astring = 0;	// dentro de string com apostrofes
		$in_comment = 0;	// dentro de um comentário
		$line = 1;
		$len = strlen($source);
		$part = '';			// parte de string em processo
		for($i=0;$i<$len;$i++){			
			$pv = '';		// caracter anterior
			if($i) $pv = substr($source, $i-1, 1);

			$p = '';		// caracter atual
			$p = substr($source, $i, 1);

			$pn = '';		// caracter posterior
			if($i<$len-1) $pn = substr($source, $i+1, 1);
	
			$jpv = $pv . $p;	// junçao anterior com atual
			$jpn = $p . $pn;	// junçao atual com proximo
		
			if($p=="\n") $line++;	// contador de linhas

			// flag para fechar
			$close = 0;

			// string apostrofe
			if($p=="'" && $pv != $ESC){
				if($in_astring){ // fim encontrado
					$in_astring = 0;
				}else{
					// nova string (nao pode estar dentro de string comum)
					if(!$in_string) $in_astring = 1;
				}
			}
			// string comum
			if($p=='"' && $pv != $ESC){
				if($in_string){ // fim encontrado
					$in_string = 0;
				}else{
					// nova string comum (nao pode estar dentro de string apostrofe)
					if(!$in_astring) $in_string = 1;
				}
			}
			// procurar comentário
			if(!$in_string && !$in_astring){
				// comentario simples
				if( $pv != $ESC && (($p == '/' && $pn == '/') || $p == '#'  ) ){
					$pbreak = strpos($source, "\n", $i);
					if($pbreak===false){
						echo("Erro fatal, comentario simples sem fim encontrado\n");
						exit(254);
					}
					$comment = substr($source, $i, $pbreak - $i);
					$map[] = array(
						'comment' => $comment,
						'start' => $i,
						'stop' => $pbreak,
						'line' => $line
					);
					// saltar commentario
					$i = $pbreak;
				}
				// comentario delimitado
				if( $pv != $ESC && $p == '/' && $pn == '*' ){
					$pbreak = strpos($source, "*/", $i);
					if($pbreak===false){
						echo("Erro fatal, comentario delimitado sem fim encontrado\n");
						exit(253);
					}
					$pbreak+=2;
					$comment = substr($source, $i, $pbreak - $i);
					$map[] = array(
						'comment' => $comment,
						'start' => $i,
						'stop' => $pbreak,
						'line' => $line
					);
					// saltar commentario
					$i = $pbreak;
				}				
			}
			
		}

		// remover comentarios
		krsort($map);
		//print_r($map);
		foreach($map as $i=>$inf){
			$start = $inf['start'];
			$stop = $inf['stop'];
			$p1 = substr($source, 0, $start);
			$p2 = substr($source, $stop);
			$source = $p1 . $p2;
		}
		$source = php_decode_escapes($source);
		return($source);			
	}

	// reduzir tamanho do codigo fonte, tirar quebras de linhas, tabs, espacos inuteis, etc...
	function php_clean($source){

		// analisar codigo fonte
		$in_string = 0;		// dentro de string com aspas
		$in_astring = 0;	// dentro de string com apostrofes
		$in_comment = 0;	// dentro de um comentário
		$line = 1;
		$len = strlen($source);
		$part = '';			// parte de string em processo
		$output = '';
		for($i=0;$i<$len;$i++){
			// PREVIUS
			$pv = '';		// caracter anterior
			if($i) $pv = substr($source, $i-1, 1);

			// ATUAL
			$p = '';		// caracter atual
			$p = substr($source, $i, 1);
			$cod = (int)ord($p);

			// NEXT
			$pn = '';		// caracter posterior
			if($i<$len-1) $pn = substr($source, $i+1, 1);
	
			// junçao anterior com atual
			$jpv = $pv . $p;
			// junçao atual com proximo
			$jpn = $p . $pn;

			// fora da string
			if(!$in_string && !$in_astring){
				
				$rm = 0;
				if($cod==9) $rm = 1;
				if($cod==10) $rm = 1;
				if($cod==13) $rm = 1;
				if($rm){
					$p=' ';
					if($pv==' '||$pn==' ') continue;
				}
			
				/*
				if($i<40){
					echo "-($p)=cod($cod)=[$rm]\n";
					
				}else die("Break here");
				*/
			}




			// flag para fechar
			$close = 0;

			// string apostrofe
			if($p=="'" && $pv != $ESC){
				if($in_astring){ // fim encontrado
					$in_astring = 0;
				}else{
					// nova string (nao pode estar dentro de string comum)
					if(!$in_string) $in_astring = 1;
				}
			}
			// string comum
			if($p=='"' && $pv != $ESC){
				if($in_string){ // fim encontrado
					$in_string = 0;
				}else{
					// nova string comum (nao pode estar dentro de string apostrofe)
					if(!$in_astring) $in_string = 1;
				}
			}
			$output .= $p;
		}
	
		while(strpos($output, '  ')!==false) $output = str_replace('  ', ' ', $output);
		$output = str_replace('?><?php', ' ', $output);
		while(strpos($output, '  ')!==false) $output = str_replace('  ', ' ', $output);
		
		
		return($output);	
	}


?>