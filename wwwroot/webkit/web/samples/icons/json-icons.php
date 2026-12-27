<?php

	// Lista de todos os icones acessiveis pelo resolvedor (stdlib.icon_class),
	// lida direto das pastas em assets/ - icone novo aparece sem cadastro.
	//
	// Retorno:
	//   families: { fam: {label, vector, icons: {arquivo: conteudo_svg | ''}} }
	//   tags:     { nome lucide: "palavras relacionadas, separadas por virgula" }
	//   terms:    { termo em portugues: "palavras em ingles usadas nos nomes" }

	require(__DIR__."/../../../../../core/webkit/ujson.php");

	header('Content-Type: application/json; charset=utf-8');

	$assets = __DIR__.'/../../assets/';

	// prefixo => pasta (mesmas familias de core/js/84-icons.js)
	$families = array(
		'lu'  => array('label' => 'Lucide',     'dir' => 'lucide'),
		'sm'  => array('label' => 'Smallicons', 'dir' => 'smallicons'),
		'bi'  => array('label' => 'Bigicons',   'dir' => 'bigicons'),
		'mi'  => array('label' => 'Micons',     'dir' => 'micons'),
		'hi'  => array('label' => 'Halficons',  'dir' => 'halficons'),
		'net' => array('label' => 'Neticons',   'dir' => 'neticons')
	);

	// tags oficiais do Lucide: copia literal do tags.json do pacote lucide-static, na
	// mesma versao de assets/lucide/VERSION. Ao atualizar os SVG, atualize este arquivo
	$tags = json_decode((string)@file_get_contents(__DIR__.'/lucide-tags.json'), true);
	if(!is_array($tags)) $tags = array();

	// busca em portugues: os nomes dos arquivos sao em ingles
	$terms = array(
		'abrir' => 'open', 'adicionar' => 'add plus', 'agenda' => 'calendar notebook', 'agente' => 'bot', 'ajuda' => 'help question',
		'alerta' => 'alert warning bell', 'anexo' => 'paperclip attach', 'apagar' => 'delete trash eraser remove',
		'arquivo' => 'file document', 'arvore' => 'tree', 'atualizar' => 'refresh reload', 'aviso' => 'alert warning',
		'baixar' => 'download', 'banco' => 'database bank landmark', 'bandeira' => 'flag', 'bateria' => 'battery',
		'bloquear' => 'lock ban block', 'busca' => 'search find', 'buscar' => 'search find', 'cadeado' => 'lock',
		'calendario' => 'calendar', 'camera' => 'camera', 'cancelar' => 'cancel x ban', 'carrinho' => 'cart',
		'carro' => 'car', 'carta' => 'mail letter email', 'casa' => 'house home', 'chave' => 'key', 'chuva' => 'rain',
		'cliente' => 'client user customer', 'codigo' => 'code', 'configuracao' => 'settings config wrench cog gear',
		'configurar' => 'settings config wrench cog gear', 'copiar' => 'copy', 'coracao' => 'heart', 'cor' => 'color palette',
		'data' => 'calendar date', 'desfazer' => 'undo', 'dinheiro' => 'money coins banknote dollar',
		'direita' => 'right', 'disco' => 'disk disc drive', 'documento' => 'document file', 'editar' => 'edit pencil pen',
		'engrenagem' => 'cog gear settings', 'enviar' => 'send upload', 'erro' => 'error', 'escudo' => 'shield',
		'esquerda' => 'left', 'estrela' => 'star', 'excluir' => 'delete trash remove', 'fechar' => 'close x',
		'ferramenta' => 'tool wrench hammer', 'filtro' => 'filter funnel', 'fogo' => 'fire flame', 'fone' => 'phone headphones',
		'foto' => 'camera image photo picture', 'globo' => 'globe world earth', 'grafico' => 'chart graph',
		'grupo' => 'group users', 'imagem' => 'image picture', 'impressora' => 'printer', 'imprimir' => 'printer print',
		'inicio' => 'home house', 'janela' => 'window', 'lampada' => 'lightbulb lamp bulb', 'lapis' => 'pencil',
		'lista' => 'list', 'livro' => 'book', 'lixeira' => 'trash bin', 'lua' => 'moon', 'lupa' => 'search magnifier zoom',
		'mapa' => 'map', 'mensagem' => 'message comment mail', 'monitor' => 'monitor screen', 'musica' => 'music',
		'nuvem' => 'cloud clouds', 'olho' => 'eye', 'pagina' => 'page file', 'parar' => 'stop', 'pasta' => 'folder directory',
		'pausa' => 'pause', 'pessoa' => 'user person', 'porta' => 'door port', 'predio' => 'building', 'raio' => 'zap lightning',
		'rede' => 'network lan wifi', 'robo' => 'bot', 'relogio' => 'clock watch', 'roteador' => 'router', 'sair' => 'exit logout out',
		'salvar' => 'save disk', 'seguranca' => 'shield security lock', 'senha' => 'password key lock', 'servidor' => 'server',
		'seta' => 'arrow chevron', 'sino' => 'bell', 'sol' => 'sun', 'som' => 'sound volume', 'tabela' => 'table',
		'teclado' => 'keyboard', 'telefone' => 'phone telephone', 'tempo' => 'time clock timer', 'usuario' => 'user',
		'usuarios' => 'users group', 'video' => 'video film'
	);

	$reply = array('families' => array(), 'terms' => $terms);
	foreach($families as $fam => $info){
		$is_vector = ($fam == 'lu');
		$icons = array();
		$files = scandir($assets.$info['dir']);
		if(!is_array($files)) $files = array();
		foreach($files as $file){
			if(!preg_match('/\.(svg|png|gif|jpg)$/i', $file)) continue;
			$body = '';
			if($is_vector){
				// so o miolo do SVG: a tag <svg> e' refeita no navegador com o tamanho e traco escolhidos
				$svg = (string)file_get_contents($assets.$info['dir'].'/'.$file);
				if(!preg_match('/<svg[^>]*>(.*)<\/svg>/s', $svg, $m)) continue;
				$body = trim(preg_replace('/>\s+</', '><', $m[1]));
			}
			$icons[$file] = $body;
		}
		$reply['families'][$fam] = array('label' => $info['label'], 'vector' => ($is_vector ? 1 : 0), 'icons' => $icons);
	}

	// nomes antigos do Lucide (alert-circle) nao tem tags: herdam as do icone
	// atual com o mesmo desenho (circle-alert)
	$body_tags = array();
	foreach($reply['families']['lu']['icons'] as $file => $body){
		$name = basename($file, '.svg');
		if(!empty($tags[$name])) $body_tags[$body] = $tags[$name];
	}
	$reply['tags'] = array();
	foreach($reply['families']['lu']['icons'] as $file => $body){
		$name = basename($file, '.svg');
		$list = !empty($tags[$name]) ? $tags[$name] : (isset($body_tags[$body]) ? $body_tags[$body] : array());
		if(count($list)) $reply['tags'][$name] = implode(', ', $list);
	}

	echo ujson_encode($reply);

?>
