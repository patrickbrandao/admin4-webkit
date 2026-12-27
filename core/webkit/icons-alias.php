<?php

	// Gera o mapa de aliases de icones (web/core/js/85-icons_alias.js) a partir
	// dos CSS legados de icones. Ferramenta de desenvolvimento: rodar sempre que
	// os CSS legados mudarem.
	//
	//   php core/webkit/icons-alias.php
	//
	// Para cada classe "<prefixo>-<nome>" com background-image:url(...):
	// - se o arquivo for <pasta-da-familia>/<nome>.<ext-padrao>, nao gera alias
	//   (o resolvedor acha o arquivo pelo proprio nome);
	// - se for a mesma pasta com outro nome, o alias e' o nome do arquivo;
	// - se for outra pasta ou outra extensao, o alias e' o caminho absoluto.
	// Classe declarada mais de uma vez: vale a ultima (mesma regra do CSS).

	$WEBDIR = realpath(__DIR__.'/../../wwwroot/webkit/web');
	if(!$WEBDIR){ echo "# Diretorio web nao encontrado\n"; exit(1); }

	// familia => [pasta, extensao padrao, classe legada, arquivos CSS]
	$FAMILIES = array(
		'sm' => array('/web/assets/smallicons/', 'png', 'sm-', array('legacy/css/60-smallicons.css', 'core/css/61-ui.css')),
		'bi' => array('/web/assets/bigicons/',   'png', 'bi-', array('legacy/css/62-bigicons.css'))
	);

	$OUTPUT = $WEBDIR.'/core/js/85-icons_alias.js';

	$out = array();
	foreach($FAMILIES as $fam => $f){
		list($path, $ext, $legacy, $files) = $f;
		$map = array();
		foreach($files as $cssfile){
			$css = file_get_contents($WEBDIR.'/'.$cssfile);
			if($css===false){ echo "# Falha ao ler ", $cssfile, "\n"; exit(2); }
			// remover comentarios
			$css = preg_replace('#/\*.*?\*/#s', '', $css);
			// regras: seletores { corpo }
			preg_match_all('#([^{}]+)\{([^{}]*)\}#', $css, $rules, PREG_SET_ORDER);
			foreach($rules as $r){
				if(!preg_match('#background-image\s*:\s*url\(\s*["\']?([^"\')]+)["\']?\s*\)#i', $r[2], $u)) continue;
				$url = trim($u[1]);
				$q = preg_quote($legacy, '#');
				if(!preg_match_all('#\.'.$q.'([A-Za-z0-9_-]+)\b#', $r[1], $cls)) continue;
				foreach($cls[1] as $name){
					$base = basename($url);
					$dir = substr($url, 0, strlen($url)-strlen($base));
					$fext = strtolower(pathinfo($base, PATHINFO_EXTENSION));
					$fname = pathinfo($base, PATHINFO_FILENAME);
					if($dir===$path && $fext===$ext){
						if($fname===$name){ unset($map[$name]); continue; }
						$map[$name] = $fname;
					}else{
						$map[$name] = $url;
					}
				}
			}
		}
		ksort($map, SORT_STRING);
		$out[$fam] = $map;
		echo "# ", $fam, ": ", count($map), " aliases\n";
	}

	$js  = "/* mapa de aliases de icones - GERADO por core/webkit/icons-alias.php, nao editar a mao */\n\n";
	$js .= "\t// familia => { nome usado: arquivo (na pasta da familia, sem extensao) ou caminho absoluto }\n";
	foreach($out as $fam => $map){
		$js .= "\tstdlib_icon.alias.".$fam." = ".json_encode((object)$map, JSON_UNESCAPED_SLASHES).";\n";
	}
	file_put_contents($OUTPUT, $js);
	echo "# Gravado: ", $OUTPUT, " (", strlen($js), " bytes)\n";
