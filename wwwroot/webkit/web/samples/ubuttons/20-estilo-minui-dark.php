<?php
	// @title: Estilo minui-dark
	// @description: Botões MinUI no tema escuro: padrão, variantes pill, ghost, circle e send, e botão estático, com ícones Lucide na cor do texto.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _click = function(_nid, _bid, _obj){
		stdlib.set_html('ub_log', 'clique: ' + _bid);
	};

	// 1. status do botao
	ubuttons('ub_status', {
		style: 'minui-dark',
		menu: {
			salvar: { label: 'Salvar', icon: 'save', status: 'default' },
			incluir: { label: 'Incluir', icon: 'plus' },
			cancelar: { label: 'Cancelar', status: 'cancel' },
			bloqueado: { label: 'Bloqueado', icon: 'lock', status: 'disabled' }
		},
		onclick: _click
	});

	// 2. variante pill na barra inteira
	ubuttons('ub_pill', {
		style: 'minui-dark',
		variant: 'pill',
		menu: {
			agentes: { label: '3 agentes', icon: 'layout-grid' },
			anexos: { label: 'Anexos', icon: 'paperclip' }
		},
		onclick: _click
	});

	// 3. uma variante por botao, so' com icone
	ubuttons('ub_icons', {
		style: 'minui-dark',
		menu: {
			ghost: { variant: 'ghost', icon: 'plus', description: 'ghost' },
			circle: { variant: 'circle', icon: 'paperclip', description: 'circle' },
			send: { variant: 'send', icon: 'arrow-up', description: 'send' },
			send_off: { variant: 'send', icon: 'arrow-up', status: 'disabled', description: 'send desativado' }
		},
		onclick: _click
	});

	// 4. HTML de um botao avulso
	stdlib.set_html('ub_static', ubuttons_static('minui-dark', 'Avulso', 'refresh-cw', "stdlib.set_html('ub_log', 'clique: botao estatico')"));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack" style="max-width: 640px;">
	<div class="demo-card demo-dark">
		<p class="demo-label">Status: default, enabled, cancel e disabled</p>
		<div id="ub_status"></div>
	</div>
	<div class="demo-card demo-dark">
		<p class="demo-label">Variante pill</p>
		<div id="ub_pill"></div>
	</div>
	<div class="demo-card demo-dark">
		<p class="demo-label">Variantes ghost, circle e send</p>
		<div id="ub_icons"></div>
	</div>
	<div class="demo-card demo-dark">
		<p class="demo-label">Botão estático (ubuttons_static)</p>
		<div id="ub_static"></div>
	</div>
</div>
<div class="demo-output" id="ub_log">Clique em um botão.</div>

<!-- //@html-end -->
