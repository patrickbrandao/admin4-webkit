<?php


	// Funcoes para carregar o ambiente do SDK para testes e para
	// compressao do pacote final

	// Variaveis globais
	$ROOTDIR='';
	$SDK = array();

	// Definir diretorio raiz
	function sdk_set_root($dir){
		global $ROOTDIR;
		$ROOTDIR = $dir;
	}

	function sdk_load(){
		global $ROOTDIR;
		global $SDK;

		$css = array();
		$all_css = array(); // todos os CSS
		$js = array();
		$all_js = array();  // todos os JS

		// SDK ja compilado e minificado (container docker/webkit-bundle): nao ha fontes
		// em core/ e widgets/, a pagina usa os mesmos arquivos oferecidos para download
		if(is_file($ROOTDIR.'/js/sdk.min.js') && is_file($ROOTDIR.'/css/sdk.min.css')){
			$SDK['legacy_css'] = array('css/sdk-icons-legacy.css');
			$SDK['css'] = array('css/sdk.min.css');
			$SDK['js'] = array('js/sdk.min.js');
			$SDK['widgets_list'] = array();
			$SDK['widgets_data'] = array();
			$SDK['all_css'] = array('css/sdk.min.css', 'css/sdk-icons-legacy.css');
			$SDK['all_js']  = $SDK['js'];
			return;
		}

		// Carregar CORE
		// - CSS
		$list = _dir_files($ROOTDIR.'/core/css', '.css');
		foreach($list as $x=>$f)$css[] = str_replace($ROOTDIR.'/', '', $f);
		sort($css);
		$all_css = $css;


		// - JS
		$list = _dir_files($ROOTDIR.'/core/js', '.js');
		foreach($list as $x=>$f) $js[] = str_replace($ROOTDIR.'/', '', $f);
		sort($js);
		$all_js = $js;


		// Carregar widgets
		$list = _dir_folders($ROOTDIR.'/widgets');
		$widgets_list = array();
		foreach($list as $k=>$f){
			$rdir = str_replace($ROOTDIR.'/', '', $f);
			$wname = basename($rdir);
			$widgets_list[$wname] = $rdir;
		}
		ksort($widgets_list);

		// carregar js/css dos widgets
		$widgets_data = array();
		foreach($widgets_list as $widget_name=>$widget_rpath){
			$fpath = $ROOTDIR . '/' . $widget_rpath;

			// Carregar CSS
			$css_list = _dir_files($fpath . '/css', '.css');
			foreach($css_list as $k=>$f){
				$f = str_replace($ROOTDIR.'/', '', $f);
				$css_list[$k] = $f;
			}
			sort($css_list);
			foreach($css_list as $k=>$v) $all_css[] = $v;

			// Carregar JS
			$js_list = _dir_files($fpath . '/js', '.js');
			foreach($js_list as $k=>$f){
				$f = str_replace($ROOTDIR.'/', '', $f);
				$js_list[$k] = $f;
			}
			sort($js_list);
			foreach($js_list as $k=>$v) $all_js[] = $v;

			$widgets_data[$widget_name] = array();
			$widgets_data[$widget_name]['css'] = $css_list;
			$widgets_data[$widget_name]['js'] = $js_list;
		}



		// CSS legado de icones (classes sm-<nome>/bi-<nome>): fora do sdk.css,
		// carregado por ultimo - igual a producao (css/sdk-icons-legacy.css, webinc 10002)
		$legacy_css = array();
		$list = _dir_files($ROOTDIR.'/legacy/css', '.css');
		foreach($list as $x=>$f) $legacy_css[] = str_replace($ROOTDIR.'/', '', $f);
		sort($legacy_css);
		foreach($legacy_css as $k=>$v) $all_css[] = $v;

		// Atualizar objeto principal
		$SDK['legacy_css'] = $legacy_css;
		$SDK['css'] = $css;
		$SDK['js'] = $js;
		$SDK['widgets_list'] = $widgets_list;
		$SDK['widgets_data'] = $widgets_data;
		$SDK['all_css'] = $all_css;
		$SDK['all_js']  = $all_js;

	}



?>