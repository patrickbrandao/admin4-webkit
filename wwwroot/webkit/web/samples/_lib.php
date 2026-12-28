<?php

	// Catalogo de exemplos da pagina de demonstracao (somente desenvolvimento).
	//
	// Estrutura:
	//   samples/<componente>/_widget.php      metadados do componente (retorna array)
	//   samples/<componente>/NN-<slug>.php    um exemplo por arquivo (ordem pelo prefixo NN)
	//   samples/<componente>/<outros>         endpoints json e dados usados pelos exemplos
	//   samples/_*                            pastas/arquivos de infraestrutura (ignorados no catalogo)
	//
	// Cabecalho de um exemplo (comentarios PHP no topo do arquivo):
	//   // @title: Titulo do exemplo
	//   // @description: Uma frase explicando o que o exemplo demonstra
	//   // @stage: 300   (opcional) altura minima em px da area de demonstracao, para
	//                   haver rolagem ate componentes posicionados (menus abertos, janelas)
	//   // @layout: full (opcional) exemplo encosta nas bordas da pagina; o padrao (page)
	//                   deixa uma margem de 20px em volta
	//   // @debug: 1     (opcional) 1 = abrir a janela de debug junto com o exemplo, 0 = nao abrir.
	//                   Sem esta linha: abre se o exemplo chama stdlib.logit() ou stdlib.debug()

	define('SAMPLES_DIR', __DIR__);
	// repositorio publico do projeto
	define('SAMPLES_REPOSITORY', 'https://github.com/patrickbrandao/admin4-webkit');

	// grupos do menu e da pagina inicial, na ordem de exibicao ('group' do _widget.php)
	function samples_group_labels(){
		return array(
			'windows' => 'Janelas e diálogos',
			'nav'     => 'Menus e navegação',
			'data'    => 'Dados e gráficos',
			'form'    => 'Formulários',
			'ready'   => 'Interfaces prontas',
			'base'    => 'Base do SDK'
		);
	}

	// ler cabecalho @chave: valor de um arquivo de exemplo
	function samples_header($filepath){
		$ret = array('title' => '', 'description' => '', 'stage' => 0, 'layout' => 'page', 'debug' => '');
		$content = (string)@file_get_contents($filepath);
		$head = substr($content, 0, 2048);
		if(preg_match_all('/@(title|description|stage|layout|debug)\s*:\s*(.+)$/m', $head, $m, PREG_SET_ORDER)){
			foreach($m as $x) $ret[$x[1]] = trim($x[2]);
		}
		$ret['stage'] = (int)$ret['stage'];
		// o exemplo escreve no log? (linhas comentadas nao contam)
		if($ret['debug']=='') $ret['debug'] = preg_match('/^(?!\s*\/\/).*stdlib\.(logit|debug)\(/m', $content);
		$ret['debug'] = (int)$ret['debug'];
		return $ret;
	}

	// listar exemplos de um componente: slug => info
	function samples_examples($widget){
		$ret = array();
		$dir = SAMPLES_DIR.'/'.$widget;
		$files = glob($dir.'/[0-9][0-9]-*.php');
		if(!is_array($files)) return $ret;
		sort($files);
		foreach($files as $f){
			$slug = basename($f, '.php');
			if(!preg_match('/^[0-9]{2}-[a-z0-9_-]+$/', $slug)) continue;
			$h = samples_header($f);
			if($h['title']=='') $h['title'] = ucfirst(str_replace(array('_','-'), ' ', substr($slug, 3)));
			$h['slug'] = $slug;
			$h['file'] = $f;
			$ret[$slug] = $h;
		}
		return $ret;
	}

	// listar componentes: nome => info (ordenado por 'order' e depois por nome)
	function samples_widgets(){
		$ret = array();
		$dirs = glob(SAMPLES_DIR.'/*', GLOB_ONLYDIR);
		if(!is_array($dirs)) return $ret;
		foreach($dirs as $d){
			$name = basename($d);
			if($name[0]=='_' || !preg_match('/^[a-z0-9]+$/', $name)) continue;
			$info = array();
			if(is_file($d.'/_widget.php')) $info = include($d.'/_widget.php');
			if(!is_array($info)) $info = array();
			$info = array_merge(array('label' => $name, 'icon' => 'folder', 'order' => 999, 'group' => 'base', 'description' => ''), $info);
			$info['name'] = $name;
			$info['examples'] = samples_examples($name);
			$ret[$name] = $info;
		}
		uasort($ret, function($a, $b){
			if($a['order']!=$b['order']) return $a['order'] < $b['order'] ? -1 : 1;
			return strcmp($a['name'], $b['name']);
		});
		return $ret;
	}

	// catalogo completo para o javascript da moldura (menu, titulo, anterior/seguinte)
	function samples_catalog($widgets){
		$ret = array('groups' => array(), 'widgets' => array());
		foreach(samples_group_labels() as $id => $label){
			$names = array_keys(samples_group_widgets($widgets, $id));
			if(count($names)) $ret['groups'][] = array('id' => $id, 'label' => $label, 'widgets' => $names);
		}
		foreach($widgets as $name => $w){
			$list = array();
			foreach($w['examples'] as $slug => $e){
				$list[] = array('slug' => $slug, 'title' => $e['title'], 'description' => $e['description'], 'debug' => $e['debug']);
			}
			$ret['widgets'][$name] = array(
				'label' => $w['label'], 'icon' => $w['icon'], 'description' => $w['description'], 'examples' => $list
			);
		}
		return $ret;
	}

	// componentes de um grupo; grupo desconhecido vale 'base'
	function samples_group_widgets($widgets, $group){
		$labels = samples_group_labels();
		$ret = array();
		foreach($widgets as $name => $w){
			$g = isset($labels[$w['group']]) ? $w['group'] : 'base';
			if($g==$group) $ret[$name] = $w;
		}
		return $ret;
	}

	// arquivos do SDK compilado que esta instalacao oferece para baixar. So existem no
	// container docker/webkit-bundle; no desenvolvimento devolve um array vazio.
	//   zip: pacote completo; files: nome => tamanhos de cada versao (js, js_min, css, css_min)
	function samples_downloads($docroot){
		$zip = $docroot.'/download/sdk.zip';
		if(!is_file($zip)) return array();
		$ret = array('zip' => filesize($zip), 'files' => array());
		foreach(array('js', 'css') as $ext){
			foreach((array)glob($docroot.'/web/'.$ext.'/*.'.$ext) as $f){
				$name = basename($f, '.'.$ext);
				$key = $ext;
				if(substr($name, -4)=='.min'){ $name = substr($name, 0, -4); $key .= '_min'; }
				$ret['files'][$name][$key] = filesize($f);
			}
		}
		// o SDK completo primeiro, depois as partes
		uksort($ret['files'], function($a, $b){
			$pa = strpos($a, 'widget-')===0 ? 1 : 0;
			$pb = strpos($b, 'widget-')===0 ? 1 : 0;
			return $pa!=$pb ? $pa - $pb : strcmp($a, $b);
		});
		return $ret;
	}

	// tamanho de arquivo para leitura
	function samples_size($bytes){
		if($bytes >= 1048576) return number_format($bytes/1048576, 1, ',', '.').' MB';
		return max(1, round($bytes/1024)).' KB';
	}

	// URL de um componente ou exemplo
	// (o old-index.php define SAMPLES_INDEX antes de incluir este arquivo)
	if(!defined('SAMPLES_INDEX')) define('SAMPLES_INDEX', '/');
	function samples_url($widget, $slug=''){
		$url = SAMPLES_INDEX.'?page='.urlencode($widget);
		if($slug!='') $url .= '&ex='.urlencode($slug);
		return $url;
	}

	// menu do jstree: uma pasta por componente, um item por exemplo
	function samples_menu($widgets, $page, $ex){
		$menu = array();
		$menu['home'] = array(
			'label' => 'Home', 'icon' => 'home', 'url' => SAMPLES_INDEX.'?page=home',
			'start_selected' => ($page=='home' ? 1 : 0)
		);
		foreach($widgets as $name => $w){
			$fid = 'w_'.$name;
			$menu[$fid] = array(
				'label' => $w['label'].' ('.count($w['examples']).')',
				'icon' => $w['icon'],
				'url' => samples_url($name),
				'start_open' => ($page==$name ? 1 : 0)
			);
			foreach($w['examples'] as $slug => $e){
				$menu[$fid.'__'.str_replace('-', '_', $slug)] = array(
					'label' => $e['title'],
					'parent' => $fid,
					'icon' => 'document-code',
					'description' => $e['description'],
					'url' => samples_url($name, $slug),
					'start_selected' => ($page==$name && $ex==$slug ? 1 : 0)
				);
			}
		}
		return $menu;
	}

	// bloco de codigo formatado com Prism
	function samples_code_block($title, $lang, $code){
		$code = samples_code_trim($code);
		if(strlen(trim(html_entity_decode($code))) < 3) return '';
		return '<section class="code-section"><header class="code-head"><h2>'.$title.'</h2>'
			.'<button type="button" class="code-copy">Copiar</button></header>'
			.'<pre><code class="language-'.$lang.'">'.$code.'</code></pre></section>';
	}

	// saida de um exemplo como o navegador a recebe, com o PHP dele ja executado
	function samples_render($filepath){
		ob_start();
		require($filepath);
		return ob_get_clean();
	}

	// trecho entre dois marcadores ('' se algum faltar)
	function samples_cut($text, $mark_start, $mark_end){
		$start = strpos($text, $mark_start);
		if($start===false) return '';
		$start += strlen($mark_start);
		$end = strpos($text, $mark_end, $start);
		return $end===false ? '' : substr($text, $start, $end - $start);
	}

	// editor de codigo da guia Codigo. $part identifica o trecho para o shell.js (js ou html),
	// que pinta o <pre> com Prism sob o texto transparente do <textarea>
	function samples_code_editor($part, $title, $lang, $code){
		$button = function($class, $icon, $label, $attrs=''){
			return '<button type="button" class="code-button '.$class.'"'.$attrs.'><span class="sdk-icon" data-icon="'.$icon.'"></span><span class="code-label">'.$label.'</span></button>';
		};
		return '<section class="code-section" data-part="'.$part.'" data-lang="'.$lang.'">'
			.'<header class="code-head"><h2>'.$title.'</h2><div class="code-tools">'
			.$button('code-reset', 'undo-2', 'Restaurar', ' title="Desfazer as alterações deste editor" hidden')
			.$button('code-copy', 'copy', 'Copiar')
			.$button('code-run', 'play', 'Rodar', ' title="Rodar o exemplo com o código dos editores (Ctrl+Enter)"')
			.'</div></header>'
			.'<div class="code-editor"><div class="code-lines" aria-hidden="true"></div><div class="code-area">'
			.'<pre aria-hidden="true"><code class="language-'.$lang.'"></code></pre>'
			.'<textarea wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Código '.$title.'"'
			.' placeholder="Este exemplo não usa '.$title.' próprio.">'
			.htmlspecialchars(samples_code_trim($code), ENT_QUOTES, 'UTF-8').'</textarea>'
			.'</div></div></section>';
	}

	// remover linhas vazias das pontas e a indentacao comum a todas as linhas
	function samples_code_trim($code){
		$lines = explode("\n", str_replace("\r", '', $code));
		while(count($lines) && trim($lines[0])=='') array_shift($lines);
		while(count($lines) && trim($lines[count($lines)-1])=='') array_pop($lines);
		$min = -1;
		foreach($lines as $l){
			if(trim($l)=='') continue;
			$n = strspn($l, "\t");
			if($min < 0 || $n < $min) $min = $n;
		}
		if($min > 0) foreach($lines as $k => $l) $lines[$k] = (trim($l)=='' ? '' : substr($l, $min));
		return implode("\n", $lines);
	}

?>
