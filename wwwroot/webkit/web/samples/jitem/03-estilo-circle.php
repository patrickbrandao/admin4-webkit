<?php
	// @title: Estilo circle
	// @description: Itens circulares arrastáveis, o estilo padrão: um simples, um com conteúdo e cores próprias e um fixo.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// posicao do palco na pagina
	var _stage = document.getElementById('jit_stage').getBoundingClientRect();
	var _top = _stage.top + window.scrollY + 40;
	var _left = _stage.left + window.scrollX + 40;

	// 1. moldura padrao
	jitem('jit_plain', { style: 'circle', x: _left, y: _top, width: 60, height: 60, scroll: false });

	// 2. conteudo e cores proprias (wstyle), com a posicao durante o arraste
	jitem('jit_color', {
		style: 'circle',
		x: _left + 120, y: _top,
		width: 80, height: 80,
		scroll: false,
		wstyle: 'border: 2px solid #1a5fb4; background-color: #e6eefa;',
		html: '<div style="line-height: 76px; text-align: center;">Arraste</div>',
		onmove: function(_nid, _x, _y){ stdlib.set_html('jit_log', 'onmove: ' + _x + ' / ' + _y); },
		onmoved: function(_nid, _x, _y){ stdlib.set_html('jit_log', 'onmoved: ' + _x + ' / ' + _y); }
	});

	// 3. item fixo
	jitem('jit_fixed', {
		style: 'circle',
		x: _left + 260, y: _top,
		width: 80, height: 80,
		scroll: false,
		drag: false,
		wstyle: 'border: 2px dashed #98a2b3;',
		html: '<div style="line-height: 76px; text-align: center;">Fixo</div>'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" id="jit_stage" style="height: 220px;"></div>
<div class="demo-output" id="jit_log">Arraste o item azul.</div>

<!-- //@html-end -->
