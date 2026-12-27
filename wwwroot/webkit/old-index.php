<?php

	require("../../core/webkit/http.php");
	require("../../core/webkit/phpb.php");
	require("../../core/webkit/ujson.php");
	require('../../core/webkit/sdk.php');
	require('../../core/webkit/utils.php');
	// index antigo: manter a navegacao dentro dele mesmo
	define('SAMPLES_INDEX', '/old-index.php');
	require('web/samples/_lib.php');

	// proibir cache
	header('Cache-Control: no-cache, no-store, private');
	header('Pragma: no-cache');
	header("Expires: Mon, 17 Feb 1997 12:34:56 GMT");

	// Carregar arquivos do projeto
	sdk_set_root(server('DOCUMENT_ROOT') . '/web');
	sdk_load();

	// pagina (componente) e exemplo escolhidos
	$page = request_eregi('page', '[^a-z0-9]');
	$ex   = request_eregi('ex', '[^a-z0-9_-]');
	if($page=='') $page = 'home';

	// catalogo de componentes e exemplos (uma pasta por componente em web/samples/)
	$WIDGETS = samples_widgets();

	// resolver o que sera exibido
	// - mode: home | page (paginas especiais em _pages) | widget (indice do componente) | example | notfound
	$mode = 'notfound';
	$widget = false;
	$example = false;
	$inc_file = '';
	$prev = false;
	$next = false;
	if(isset($WIDGETS[$page])){
		$widget = $WIDGETS[$page];
		if($ex==''){
			$mode = 'widget';
		}elseif(isset($widget['examples'][$ex])){
			$mode = 'example';
			$example = $widget['examples'][$ex];
			$inc_file = $example['file'];
			// exemplos anterior e seguinte
			$slugs = array_keys($widget['examples']);
			$pos = array_search($ex, $slugs);
			if($pos > 0) $prev = $widget['examples'][$slugs[$pos-1]];
			if($pos < count($slugs)-1) $next = $widget['examples'][$slugs[$pos+1]];
		}
	}elseif($page=='home'){
		$mode = 'home';
	}elseif(is_file(SAMPLES_DIR.'/_pages/'.$page.'.php')){
		$mode = 'page';
		$inc_file = SAMPLES_DIR.'/_pages/'.$page.'.php';
	}

	// titulo da aba
	$doc_title = 'TMSoft WebSDK';
	if($widget) $doc_title = $widget['label'].' - '.$doc_title;
	if($example) $doc_title = $example['title'].' - '.$doc_title;

?>
<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8" />
	<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
	<title><?php echo htmlspecialchars($doc_title); ?></title>

	<meta name="author" content="Patrick Brandao" />
	<meta name="description" content="Bem vindo a TMSoft Soluçoes, somos uma empresa especializada em soluções para rede de computadores, internet e provedores de acesso." />
	<meta name="keywords" content="TMSoft, MyAuth, SuperCache, Mikrotik, Ubiquiti, UBNT, Provedor de internet, Consultoria, Proxy, Patrick Brandao" />

	<link href="/favicon.ico" rel="shortcut icon" type="image/x-icon" />

	<?php
		// sufixo anti-cache: o navegador sempre baixa a versao atual de cada arquivo (ambiente de dev)
		$nocache = '?nocache='.time();
	?>
	<link href="/web/samples/_shared/prism.css<?php echo $nocache; ?>" rel="stylesheet">
	<script language="javascript" src="/web/samples/_shared/prism.js<?php echo $nocache; ?>"></script>

	<?php

		// Incluir CSS
		$list = $SDK['all_css'];
		echo "\n";
		foreach($list as $k=>$wpath) echo "\t",'<link type="text/css" rel="stylesheet" href="/web/'.$wpath.$nocache.'"></link>', "\n";
		echo "\n";

		// Incluir JS
		$list = $SDK['all_js'];
		echo "\n";
		foreach($list as $k=>$wpath) echo "\t",'<script language="javascript" src="/web/'.$wpath.$nocache.'"></script>', "\n";
		echo "\n";

	?>

	<script>

		startup_function = false;

		function startup(){

			// janela com a arvore de componentes (pastas) e exemplos (itens)
			wide('s'+stdlib.time(), {
				style: 'dmim',
				title: 'TMSoft WebSDK',
				icon: 'wand',
				position: 'tr',
				html: '<div id="maintree"></div>',
				width: 240, height: 560,
				closeable: false,
				onload: function(){
					jstree('maintree', {
						style: 'simple',
						title: 'Componentes',
						onclick: function(_nid, _bid, _obj){ if(_obj['url']) location.href=_obj['url']; },
						menu: <?php echo ujson_encode(samples_menu($WIDGETS, $page, $ex)); ?>
					});
				}
			});

			// funcao de startup preenchida pelo script do exemplo carregado no corpo
			if(typeof(startup_function)=='function') startup_function();
		}

	</script>
	<style>

		body {
			background-color: #f1f1f1;
			margin: 0;
			font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
		}

		.container {
			max-width: 1200px;
			margin: 0 auto;
			background: white;
			padding: 20px;
			border-radius: 8px;
			box-shadow: 0 2px 10px rgba(0,0,0,0.1);
		}
		h1, h2 {
			color: #333;
		}
		.code-section {
			margin: 20px 0;
		}
		pre {
			margin: 0;
			border-radius: 5px;
		}
		.file-name {
			background: #2d3748;
			color: white;
			padding: 10px 15px;
			margin: 0;
			border-radius: 5px 5px 0 0;
			font-size: 14px;
			font-weight: bold;
		}

		/* cabecalho do exemplo / indice do componente */
		.samples-header {
			margin: 0 270px 0 0;
			padding: 12px 20px;
			background: #fff;
			border-bottom: 1px solid #ddd;
			font-size: 13px;
			color: #555;
		}
		.samples-header a { color: #1a5fb4; text-decoration: none; }
		.samples-header a:hover { text-decoration: underline; }
		.samples-header h1 { margin: 6px 0 4px 0; font-size: 22px; font-weight: 400; }
		.samples-header p { margin: 0; }
		.samples-nav { float: right; }
		.samples-nav a { margin-left: 14px; }
		.samples-stage { position: relative; }
		.samples-code { margin: 30px 270px 0 20px; }
		.samples-code h2 { font-size: 16px; font-weight: 600; }
		.samples-file { font-size: 11px; color: #888; font-family: Menlo, Consolas, monospace; }

		.samples-grid { margin: 20px 270px 20px 20px; display: flex; flex-wrap: wrap; gap: 14px; }
		.samples-card {
			display: block; width: 260px; padding: 14px 16px; background: #fff; color: #333;
			border: 1px solid #ddd; border-radius: 6px; text-decoration: none;
		}
		.samples-card:hover { border-color: #1a5fb4; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
		.samples-card strong { display: block; font-size: 14px; margin-bottom: 4px; }
		.samples-card span { display: block; font-size: 12px; color: #666; line-height: 1.4; }
		.samples-card em { display: block; font-style: normal; font-size: 11px; color: #999; margin-top: 6px; }
		.samples-catalog { margin: 20px 270px 20px 20px; max-width: 1200px; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); text-align: left; }
		.samples-catalog .samples-grid { margin: 20px 0; }
		.samples-catalog h2 { font-weight: 400; }

	</style>

</head>

<body id="mainbody" onLoad="startup()">
<?php

	// ------------------------------------------------------------------ cabecalho
	if($mode=='example'){
		echo '<div class="samples-header">';
		echo '<span class="samples-nav">';
		if($prev) echo '<a href="'.samples_url($page, $prev['slug']).'">&larr; '.htmlspecialchars($prev['title']).'</a>';
		if($next) echo '<a href="'.samples_url($page, $next['slug']).'">'.htmlspecialchars($next['title']).' &rarr;</a>';
		echo '</span>';
		echo '<a href="/old-index.php">Home</a> &rsaquo; <a href="'.samples_url($page).'">'.htmlspecialchars($widget['label']).'</a>';
		echo ' &rsaquo; '.htmlspecialchars($example['title']);
		echo '<h1>'.htmlspecialchars($example['title']).'</h1>';
		if($example['description']!='') echo '<p>'.htmlspecialchars($example['description']).'</p>';
		echo '</div>';
	}

	// ------------------------------------------------------------------ conteudo
	if($mode=='widget'){
		// indice do componente: um cartao por exemplo
		echo '<div class="samples-header">';
		echo '<a href="/old-index.php">Home</a> &rsaquo; '.htmlspecialchars($widget['label']);
		echo '<h1>'.htmlspecialchars($widget['label']).'</h1>';
		if($widget['description']!='') echo '<p>'.htmlspecialchars($widget['description']).'</p>';
		echo '</div>';
		echo '<div class="samples-grid">';
		foreach($widget['examples'] as $slug=>$e){
			echo '<a class="samples-card" href="'.samples_url($page, $slug).'">';
			echo '<strong>'.htmlspecialchars($e['title']).'</strong>';
			if($e['description']!='') echo '<span>'.htmlspecialchars($e['description']).'</span>';
			echo '<em>'.htmlspecialchars($page.'/'.$slug).'.php</em>';
			echo '</a>';
		}
		if(!count($widget['examples'])) echo '<p>Nenhum exemplo cadastrado.</p>';
		echo '</div>';

	}elseif($mode=='notfound'){
		echo '<div class="samples-header"><a href="/old-index.php">Home</a><h1>Pagina nao encontrada</h1>';
		echo '<p>Componente/exemplo inexistente: '.htmlspecialchars($page.($ex!='' ? '/'.$ex : '')).'</p></div>';

	}elseif($mode=='example'){
		// area de demonstracao do exemplo
		echo '<div class="samples-stage"'.($example['stage'] ? ' style="min-height: '.$example['stage'].'px;"' : '').'>';
		require($inc_file);
		echo '</div>';

	}elseif($mode=='page'){
		// paginas especiais
		require($inc_file);
	}

	// ------------------------------------------------------------------ catalogo na home
	if($mode=='home'){
		echo '<div class="samples-catalog" id="componentes">';
		echo '<h2>Componentes e exemplos</h2>';
		echo '<div class="samples-grid">';
		foreach($WIDGETS as $name=>$w){
			echo '<a class="samples-card" href="'.samples_url($name).'">';
			echo '<strong>'.htmlspecialchars($w['label']).'</strong>';
			if($w['description']!='') echo '<span>'.htmlspecialchars($w['description']).'</span>';
			echo '<em>'.count($w['examples']).' exemplo(s)</em>';
			echo '</a>';
		}
		echo '</div></div>';
	}

	// ------------------------------------------------------------------ codigo do exemplo
	if($mode=='example'){
		echo '<div class="samples-code">';
		echo '<div class="samples-file">web/samples/'.htmlspecialchars($page.'/'.$ex).'.php</div>';
		echo samples_code_block('JavaScript', 'javascript', cut_code($inc_file, '//@script-start', '//@script-end'));
		echo samples_code_block('HTML', 'html', cut_code($inc_file, '<!-- //@html-start -->', '<!-- //@html-end -->'));
		echo '</div>';
?>

	<div id="debug" style="
		width: 1400px;
		min-height: 200px;
		overflow: auto;
		background-color:#333;
		color: #ffffff;
		font-family: Tahoma, Arial, Helvetica;
		font-size: 11px;
		font-style: normal;
		font-variant: normal;
		font-weight: normal;
		opacity: 0.8;
		white-space: pre;
		padding: 4px;">
	</div>
<?php
	}
?>

</body>
</html>
