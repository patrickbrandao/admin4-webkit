<?php

	// Pagina de demonstracao do SDK.
	//
	//   /?page=<componente>&ex=<exemplo>     moldura: menu, cabecalho com as guias e iframe
	//   ...&view=code                        moldura com a guia Codigo aberta
	//   ...&embed=1                          conteudo do iframe: so o exemplo, sem cabecalho
	//   ...&embed=1&run=1                    idem, com o codigo que o visitante alterou na guia Codigo.
	//                                        Ele nunca passa pelo servidor: page.js pede a moldura
	//   ...&part=code                        editores com o codigo do exemplo (guia Codigo)
	//
	// A moldura fica em _shared/shell.{css,js}; as paginas do iframe em _shared/page.{css,js}.

	require("../../core/webkit/http.php");
	require("../../core/webkit/phpb.php");
	require("../../core/webkit/ujson.php");
	require('../../core/webkit/sdk.php');
	require('../../core/webkit/utils.php');
	require('web/samples/_lib.php');

	// proibir cache da pagina (js e css sao versionados, ver asset_url)
	header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0, private');
	header('Pragma: no-cache');
	header("Expires: Thu, 17 Feb 1983 10:00:00 GMT");
	header('Content-Type: text/html; charset=UTF-8');

	// Carregar arquivos do projeto
	$WEBDIR = server('DOCUMENT_ROOT') . '/web';
	$SDK_BUILD_ID = '';
	if(is_file($WEBDIR.'/build.id')){
		$SDK_BUILD_ID = preg_replace('/[^a-zA-Z0-9._-]/', '', trim((string)@file_get_contents($WEBDIR.'/build.id')));
	}
	sdk_set_root($WEBDIR);
	sdk_load();

	// pagina (componente), exemplo e modo de exibicao
	$page  = request_eregi('page', '[^a-z0-9]');
	$ex    = request_eregi('ex', '[^a-z0-9_-]');
	$embed = (request_eregi('embed', '[^0-9]') === '1');
	$run   = (request_eregi('run', '[^0-9]') === '1');
	$part  = request_eregi('part', '[^a-z]');
	$view  = request_eregi('view', '[^a-z]');
	if($page=='') $page = 'home';

	// gerador de URL para index.php (moldura ou conteudo do iframe)
	function index_url($widget, $slug='', $is_embed=false){
		$params = array();
		if($is_embed) $params[] = 'embed=1';
		if($widget!='' && $widget!='home') $params[] = 'page='.urlencode($widget);
		elseif($is_embed) $params[] = 'page=home';
		if($slug!='') $params[] = 'ex='.urlencode($slug);
		return '/'.(count($params) ? '?'.implode('&', $params) : '');
	}

	// link para uma pagina da demo dentro do iframe. Com a moldura presente quem navega
	// e' ela (data-page/data-ex, ver page.js); sem ela vale o href
	function index_link($widget, $slug=''){
		return 'href="'.htmlspecialchars(index_url($widget, $slug, true)).'" data-page="'.$widget.'" data-ex="'.$slug.'"';
	}

	// URL de js/css:
	// - com /run/nocache: timestamp dinamico (nunca retem cache durante desenvolvimento)
	// - com build.id (pacote compilado): versao fixa da compilacao
	// - sem build.id (dev local): data de modificacao do arquivo
	function asset_url($wpath){
		global $WEBDIR, $SDK_BUILD_ID;
		if(is_file('/run/nocache')) return '/web/'.$wpath.'?v='.time();
		if($SDK_BUILD_ID!=='') return '/web/'.$wpath.'?v='.$SDK_BUILD_ID;
		return '/web/'.$wpath.'?v='.(int)@filemtime($WEBDIR.'/'.$wpath);
	}
	function asset_css($wpath){
		return "\t".'<link rel="stylesheet" href="'.asset_url($wpath).'">'."\n";
	}
	function asset_js($wpath){
		return "\t".'<script src="'.asset_url($wpath).'"></script>'."\n";
	}

	// dados do PHP dentro de <script>. JSON_HEX_TAG impede que um texto feche a tag
	function script_json($data){
		return json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	}

	// html seguro
	function esc($text){
		return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
	}

	// catalogo de componentes e exemplos (uma pasta por componente em web/samples/)
	$WIDGETS = samples_widgets();

	// resolver o que sera exibido
	// - mode: home | widget (indice do componente) | example | notfound
	$mode = 'notfound';
	$widget = false;
	$example = false;
	if(isset($WIDGETS[$page])){
		$widget = $WIDGETS[$page];
		if($ex==''){
			$mode = 'widget';
		}elseif(isset($widget['examples'][$ex])){
			$mode = 'example';
			$example = $widget['examples'][$ex];
		}
	}elseif($page=='home'){
		$mode = 'home';
	}
	if($mode=='notfound') http_response_code(404);

	// titulo e descricao da pagina
	$doc_title = 'TMSoft WebSDK';
	$doc_description = 'Componentes de interface para navegador em JavaScript e CSS puros: janelas, tabelas, árvores, gráficos, menus e formulários.';
	if($widget){
		$doc_title = $widget['label'].' - '.$doc_title;
		$doc_description = $widget['description'];
	}
	if($example){
		$doc_title = $example['title'].' - '.$doc_title;
		$doc_description = $example['description'];
	}

	// =========================================================================
	// PARTE: codigo do exemplo, pedido pela moldura ao abrir a guia Codigo
	// =========================================================================
	if($part=='code'){
		if($mode!='example') exit;
		// o PHP de alguns exemplos gera parte do codigo: o editor recebe o resultado, que e' o
		// que o navegador consegue rodar
		$output = samples_render($example['file']);
		echo '<p class="code-file"><span>web/samples/'.esc($page.'/'.$ex).'.php</span>';
		echo '<span class="code-help"><kbd>Ctrl</kbd> <kbd>Enter</kbd> roda. <kbd>Esc</kbd> e <kbd>Tab</kbd> saem do editor.</span></p>';
		echo samples_code_editor('js', 'JavaScript', 'javascript', samples_cut($output, '//@script-start', '//@script-end'));
		echo samples_code_editor('html', 'HTML', 'html', samples_cut($output, '<!-- //@html-start -->', '<!-- //@html-end -->'));
		exit;
	}

?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title><?php echo esc($doc_title); ?></title>
	<meta name="description" content="<?php echo esc($doc_description); ?>">
	<link href="/web/assets/lucide/blocks.svg" rel="icon" type="image/svg+xml">

<?php
	foreach($SDK['all_css'] as $wpath) echo asset_css($wpath);
	foreach($SDK['all_js'] as $wpath) echo asset_js($wpath);

	// =========================================================================
	// MOLDURA: menu lateral, cabecalho e iframe
	// =========================================================================
	if(!$embed){
		echo asset_css('samples/_shared/prism.css');
		echo asset_css('samples/_shared/shell.css');
?>
	<script>window.Prism = { manual: true };</script>
<?php
		echo asset_js('samples/_shared/prism.js');
		echo asset_js('samples/_shared/shell.js');
?>
	<script>
		sdk_catalog = <?php echo script_json(samples_catalog($WIDGETS)); ?>;
		sdk_current = <?php echo script_json(array('page' => $page, 'ex' => $ex, 'view' => ($mode=='example' && $view=='code' ? 'code' : 'demo'))); ?>;
	</script>
</head>
<body id="mainbody" class="sdk-body">
	<div class="sdk-shell">

		<aside class="sdk-sidebar" id="sdk_sidebar">
			<div class="sdk-bar sdk-brand">
				<a href="/" data-page="home" data-ex="">
					<span class="sdk-logo"><span class="sdk-icon" data-icon="blocks"></span></span>
					<span class="sdk-bar-title">TMSoft WebSDK</span>
				</a>
			</div>
			<div class="sdk-search">
				<span class="sdk-icon" data-icon="search"></span>
				<input type="search" id="sdk_search" placeholder="Buscar exemplo" aria-label="Buscar exemplo" autocomplete="off" spellcheck="false">
				<kbd>/</kbd>
			</div>
			<nav class="sdk-nav" id="sdk_nav" aria-label="Componentes"></nav>
			<div class="sdk-results" id="sdk_results" hidden></div>
		</aside>
		<div class="sdk-resizer" id="sdk_resizer" title="Arraste para redimensionar (duplo clique restaura a largura)"></div>
		<div class="sdk-backdrop" id="sdk_backdrop"></div>

		<main class="sdk-main" id="sdk_main">
			<header class="sdk-bar sdk-head">
				<button type="button" class="sdk-tool sdk-menu-button" id="sdk_menu_button" title="Menu" aria-label="Abrir menu"><span class="sdk-icon" data-icon="menu"></span></button>
				<a class="sdk-crumb" id="sdk_crumb" href="/" hidden></a>
				<h1 class="sdk-bar-title" id="sdk_title"><?php echo esc($example ? $example['title'] : ($widget ? $widget['label'] : 'Componentes')); ?></h1>
				<div class="sdk-tabs" id="sdk_tabs" role="tablist" aria-label="Visualização"<?php if(!$example) echo ' hidden'; ?>>
					<button type="button" role="tab" id="sdk_tab_demo" aria-controls="sdk_frame" aria-selected="true"><span class="sdk-icon" data-icon="play"></span>Exemplo</button>
					<button type="button" role="tab" id="sdk_tab_code" aria-controls="sdk_code" aria-selected="false" tabindex="-1"><span class="sdk-icon" data-icon="code"></span>Código</button>
				</div>
				<div class="sdk-tools" id="sdk_tools"<?php if(!$example) echo ' hidden'; ?>>
					<button type="button" class="sdk-tool" id="sdk_prev" aria-label="Exemplo anterior"><span class="sdk-icon" data-icon="chevron-left"></span></button>
					<span class="sdk-position" id="sdk_position"></span>
					<button type="button" class="sdk-tool" id="sdk_next" aria-label="Próximo exemplo"><span class="sdk-icon" data-icon="chevron-right"></span></button>
					<a class="sdk-tool" id="sdk_alone" target="_blank" title="Abrir só o exemplo em outra guia" aria-label="Abrir só o exemplo em outra guia"><span class="sdk-icon" data-icon="external-link"></span></a>
					<button type="button" class="sdk-tool sdk-debug-button" id="sdk_debug_button" aria-pressed="false" title="Abrir ou fechar a janela de debug"><span class="sdk-icon" data-icon="terminal"></span><span class="sdk-debug-label">Debug</span><b id="sdk_debug_count" hidden></b></button>
				</div>
			</header>
			<p class="sdk-description" id="sdk_description"<?php if(!$example) echo ' hidden'; ?>><?php if($example) echo esc($example['description']); ?></p>
			<div class="sdk-run" id="sdk_run" role="status" hidden>
				<span id="sdk_run_text"></span>
				<button type="button" id="sdk_run_edit">Editar</button>
				<button type="button" id="sdk_run_reset">Voltar ao original</button>
			</div>
			<div class="sdk-stage">
				<iframe id="sdk_frame" name="sdk_frame" class="sdk-frame" title="Exemplo"></iframe>
				<div class="sdk-code" id="sdk_code" role="tabpanel" aria-labelledby="sdk_tab_code" hidden></div>
			</div>
		</main>
	</div>
	<!-- aqui, e nao no onload: a moldura precisa estar pronta antes de o iframe comecar -->
	<script>sdk_startup();</script>
</body>
</html>
<?php
		exit;
	}

	// =========================================================================
	// CONTEUDO DO IFRAME
	// =========================================================================
	echo asset_css('samples/_shared/page.css');
	echo asset_js('samples/_shared/page.js');
?>
	<script>
		// preenchida pelo script do exemplo carregado no corpo
		startup_function = false;
		page_current = <?php echo script_json(array('page' => $page, 'ex' => $ex, 'title' => $doc_title)); ?>;
	</script>
</head>
<body id="mainbody" class="page-<?php echo $mode; ?>" onload="page_startup()">
<?php

	// ------------------------------------------------------------------ exemplo
	if($mode=='example'){
		// destino de stdlib.logit()/debug(); page.js repassa cada linha para a janela da moldura
		echo '<div id="debug" hidden></div>', "\n";
		echo '<div class="demo-stage demo-'.($example['layout']=='full' ? 'full' : 'page').'"';
		if($example['stage']) echo ' style="min-height: '.$example['stage'].'px;"';
		echo '>', "\n";
		if($run) echo '<script>page_run_write('.script_json(samples_render($example['file'])).');</script>';
		else require($example['file']);
		echo "\n</div>\n";
	}

	// ------------------------------------------------------------------ indice do componente
	if($mode=='widget'){
		echo '<div class="cat">';
		echo '<header class="cat-head"><span class="cat-icon"><span data-icon="'.esc($widget['icon']).'"></span></span>';
		echo '<div><h1>'.esc($widget['label']).'</h1><p>'.esc($widget['description']).'</p></div></header>';
		echo '<div class="cat-grid">';
		$n = 0;
		foreach($widget['examples'] as $slug => $e){
			echo '<a class="cat-card" '.index_link($page, $slug).'><i>'.(++$n).'</i>';
			echo '<strong>'.esc($e['title']).'</strong><span>'.esc($e['description']).'</span></a>';
		}
		echo '</div></div>';
	}

	// ------------------------------------------------------------------ pagina inicial
	if($mode=='home'){
		$total = 0;
		foreach($WIDGETS as $w) $total += count($w['examples']);
		// as pastas de "Interfaces prontas" sao telas montadas, nao componentes
		$components = count($WIDGETS) - count(samples_group_widgets($WIDGETS, 'ready'));
?>
	<div class="cat">
		<section class="hero">
			<div>
				<h1>Interfaces web completas em JavaScript e CSS puros</h1>
				<p>Um SDK livre com janelas, tabelas, árvores, gráficos, menus e formulários prontos para sistemas administrativos. São <?php echo $components; ?> componentes e <?php echo $total; ?> exemplos funcionando, cada um com o código aberto para você alterar e rodar.</p>
				<p class="hero-links"><a class="hero-main" href="<?php echo SAMPLES_REPOSITORY; ?>" target="_blank" rel="noopener"><span data-icon="lu:code"></span>Código no GitHub</a><a href="#componentes">Ver os componentes</a></p>
			</div>
			<div class="hero-code">
				<pre id="hero_code">wide('ola', {
	title: 'Olá, mundo',
	style: 'xwhite',
	icon: 'lu:sparkles',
	width: 320, height: 90,
	html: 'Janela criada com uma chamada.'
});</pre>
				<button type="button" id="hero_run"><span data-icon="lu:play"></span>Executar</button>
			</div>
		</section>
		<section class="about">
			<div>
				<h2>O que é</h2>
				<p>O admin4-webkit é a camada de interface do sistema Admin4, criada para telas de operação: provedores, redes, servidores, cadastros. Cada componente é uma função global que recebe o id de um elemento e um objeto de configuração.</p>
				<p>Os dados chegam por JSON. Um motor compartilhado cuida das requisições, das repetições e da limpeza quando a janela fecha.</p>
			</div>
			<dl>
				<dt>Sem dependências</dt><dd>JavaScript e CSS escritos à mão. Não há framework, npm nem empacotador.</dd>
				<dt>Dois arquivos</dt><dd>Em produção a página carrega <code>sdk.js</code> e <code>sdk.css</code>. No desenvolvimento, basta editar e recarregar.</dd>
				<dt>Ícones por nome</dt><dd><code>lu:save</code> usa o Lucide; outras famílias têm o próprio prefixo.</dd>
				<dt>Fontes incluídas</dt><dd>Inter, Roboto, Droid Sans, Ubuntu Mono e Noto Color Emoji, baixadas só quando a página usa.</dd>
			</dl>
		</section>

		<section class="about">
			<div>
				<h2>Como começar</h2>
				<p>Para ver esta demonstração no seu computador você só precisa do PHP. Depois dos comandos, abra <code>http://localhost:8000</code>.</p>
				<p>Para usar em um projeto, baixe o <a href="<?php echo SAMPLES_REPOSITORY; ?>/releases/latest/download/sdk.tgz">sdk.tgz</a>, extraia a pasta <code>web/</code> na raiz do site e chame os dois arquivos.</p>
			</div>
			<div class="about-code">
				<pre>git clone <?php echo SAMPLES_REPOSITORY; ?>.git
cd admin4-webkit
php -S localhost:8000 -t wwwroot/webkit</pre>
				<pre>&lt;link rel="stylesheet" href="/web/css/sdk.css"&gt;
&lt;script src="/web/js/sdk.js"&gt;&lt;/script&gt;</pre>
			</div>
		</section>

<?php
		// so no container docker/webkit-bundle, que publica o SDK compilado
		$downloads = samples_downloads(server('DOCUMENT_ROOT'));
		if(count($downloads)){
			$columns = array('js_min' => '.min.js', 'js' => '.js', 'css_min' => '.min.css', 'css' => '.css');
?>
		<section class="about" id="downloads">
			<div>
				<h2>Baixar</h2>
				<p>O pacote traz a pasta <code>web/</code> completa: SDK compilado, versão minificada, ícones, imagens, fontes e licenças.</p>
				<p class="hero-links"><a class="hero-main" href="/download/sdk.zip" download><span data-icon="lu:download"></span>sdk.zip (<?php echo samples_size($downloads['zip']); ?>)</a><a href="/download/sdk.zip.sha256" download>SHA-256</a></p>
				<p>Os arquivos avulsos servem para usar só a base e alguns componentes: carregue o <code>sdk-core</code> antes de cada <code>widget</code>. Ícones e fontes continuam vindo de <code>/web/assets/</code>.</p>
				<p>Módulos do Admin4 usam o <a href="/admin4-webkit.zst" download>admin4-webkit.zst</a>, com os mesmos arquivos em <code>admin/share/webkit/</code>.</p>
			</div>
			<div class="about-files">
				<table>
					<thead><tr><th>Arquivo</th><th>JS minificado</th><th>JS</th><th>CSS minificado</th><th>CSS</th></tr></thead>
					<tbody>
<?php
			foreach($downloads['files'] as $name => $sizes){
				echo '<tr><th>'.esc($name).'</th>';
				foreach($columns as $key => $suffix){
					echo '<td>';
					if(isset($sizes[$key])){
						$file = $name.$suffix;
						echo '<a href="/web/'.substr($key, 0, strcspn($key, '_')).'/'.esc($file).'" title="'.esc($file).'" download>'.samples_size($sizes[$key]).'</a>';
					}
					echo '</td>';
				}
				echo "</tr>\n";
			}
?>
					</tbody>
				</table>
			</div>
		</section>
<?php } ?>

		<div id="componentes"></div>
<?php
		foreach(samples_group_labels() as $gid => $glabel){
			$list = samples_group_widgets($WIDGETS, $gid);
			if(!count($list)) continue;
			echo '<section class="cat-group"><h2>'.esc($glabel).'</h2><div class="cat-grid">';
			foreach($list as $name => $w){
				$c = count($w['examples']);
				echo '<a class="cat-card" '.index_link($name).'><span class="cat-icon"><span data-icon="'.esc($w['icon']).'"></span></span>';
				echo '<strong>'.esc($w['label']).'</strong><span>'.esc($w['description']).'</span>';
				echo '<em>'.$c.($c==1 ? ' exemplo' : ' exemplos').'</em></a>';
			}
			echo '</div></section>';
		}
?>

		<section class="about about-credits">
			<div>
				<h2>Licença e créditos</h2>
				<p>Criado por <a href="https://github.com/patrickbrandao" target="_blank" rel="noopener">Patrick Brandão</a>, TMSoft Soluções em Informática LTDA.</p>
				<p>Software livre sob a <a href="<?php echo SAMPLES_REPOSITORY; ?>/blob/main/LICENSE" target="_blank" rel="noopener">licença MIT</a>: use, altere, distribua e venda, em projeto livre ou comercial, mantendo o aviso de autoria.</p>
			</div>
			<dl>
				<dt>Ícones</dt><dd><a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a> (ISC), <a href="https://p.yusukekamiyamane.com/" target="_blank" rel="noopener">Fugue</a>, de Yusuke Kamiyamane (CC BY 3.0), e <a href="http://www.famfamfam.com/lab/icons/silk/" target="_blank" rel="noopener">Silk</a>, de Mark James (CC BY 2.5).</dd>
				<dt>Fontes</dt><dd>Inter, Roboto e Noto Color Emoji (SIL OFL), Droid Sans (Apache 2.0) e Ubuntu Mono (Ubuntu Font Licence).</dd>
				<dt>Código</dt><dd>metal-fx, de Jakub Antalik, Cult UI, Locutus e Prism (MIT); MD5 de Paul Johnston (BSD).</dd>
				<dt>Lista completa</dt><dd><a href="<?php echo SAMPLES_REPOSITORY; ?>/blob/main/CREDITS.md" target="_blank" rel="noopener">CREDITS.md</a>, com as licenças e os itens de origem não identificada.</dd>
			</dl>
		</section>
	</div>
<?php
	}

	// ------------------------------------------------------------------ nao encontrada
	if($mode=='notfound'){
		echo '<div class="cat"><header class="cat-head"><div><h1>Página não encontrada</h1>';
		echo '<p>Não existe o exemplo '.esc($page.($ex!='' ? '/'.$ex : '')).'. <a '.index_link('home').'>Ver todos os componentes</a></p></div></header></div>';
	}
?>

</body>
</html>
