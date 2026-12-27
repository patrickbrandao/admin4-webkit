<?php
	// @title: Estilo yoo
	// @description: Botões no estilo yoo (botões grandes com ícone acima do texto, estilo padrão): os quatro status, sem ícone, com título e alinhamento à direita e botão estático.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _click = function(_nid, _bid, _obj){
		stdlib.set_html('ub_log', 'clique: ' + _bid + ' (' + _obj.label + ')');
	};

	// 1. status do botao, com icone
	ubuttons('ub_status', {
		style: 'yoo',
		menu: {
			salvar: { label: 'Salvar', icon: 'refresh', status: 'default', description: 'Status default' },
			incluir: { label: 'Incluir', icon: 'add', description: 'Status enabled' },
			cancelar: { label: 'Cancelar', icon: 'cancel', status: 'cancel', description: 'Status cancel' },
			bloqueado: { label: 'Bloqueado', icon: 'lock', status: 'disabled', description: 'Status disabled' }
		},
		onclick: _click
	});

	// 2. sem icone
	ubuttons('ub_text', {
		style: 'yoo',
		menu: {
			confirmar: { label: 'Confirmar', status: 'default' },
			depois: { label: 'Depois' },
			nunca: { label: 'Nunca', status: 'cancel' }
		},
		onclick: _click
	});

	// 3. titulo e alinhamento
	ubuttons('ub_title', {
		style: 'yoo',
		title: 'Registros',
		align: 'right',
		menu: {
			atualizar: { label: 'Atualizar', icon: 'confirm' },
			novo: { label: 'Novo', icon: 'add' }
		},
		onclick: _click
	});

	// 4. HTML de um botao avulso
	stdlib.set_html('ub_static', ubuttons_static('yoo', 'Avulso', 'refresh', "stdlib.set_html('ub_log', 'clique: botao estatico')"));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div class="demo-card demo-scroll">
		<p class="demo-label">Status: default, enabled, cancel e disabled</p>
		<div id="ub_status"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">Sem ícone</p>
		<div id="ub_text"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">Título e alinhamento à direita</p>
		<div id="ub_title"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">Botão estático (ubuttons_static)</p>
		<div id="ub_static"></div>
	</div>
</div>
<div class="demo-output" id="ub_log">Clique em um botão.</div>

<!-- //@html-end -->
