<?php
	// @title: Estilos swhite e sblack
	// @description: Janelas no visual MinUI: swhite (tema claro) e sblack (tema escuro), cada uma sobre um fundo do seu tema. Teste arrastar, redimensionar, minimizar e alternar o foco.
	// @layout: full
	// @stage: 490
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// posicao do palco na pagina, para colocar as janelas dentro dos paineis de fundo
	var _stage = document.getElementById('wide_minui_stage').getBoundingClientRect();
	var _top = _stage.top + window.scrollY + 40;
	var _left = _stage.left + window.scrollX;

	// tema claro
	wide('wideminui_swhite', {
		style: 'swhite',
		width: 340, height: 160,
		title: 'Janela swhite',
		x: _left + 30,
		y: _top,
		resizable: 1,
		minimize: 1,
		html: '<div style="padding:14px;">Conteúdo da janela no tema claro.</div>'
	});

	// tema escuro
	wide('wideminui_sblack', {
		style: 'sblack',
		width: 340, height: 160,
		title: 'Janela sblack',
		x: _left + 430,
		y: _top,
		resizable: 1,
		minimize: 1,
		html: '<div style="padding:14px;">Conteúdo da janela no tema escuro.</div>'
	});

	// janela sem botao de fechar, sobre o fundo escuro
	wide('wideminui_sblack2', {
		style: 'sblack',
		width: 300, height: 70,
		title: 'Sem fechar (closeable: 0)',
		x: _left + 460,
		y: _top + 240,
		closeable: 0,
		html: '<div style="padding:14px;">Janela fixa.</div>'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="wide_minui_stage" style="display:flex; gap:0; margin:0; height:420px;">
	<div style="flex:0 0 400px; background:#f5f5f2;"></div>
	<div style="flex:1 1 auto; background:#070707;"></div>
</div>
<div class="demo-row" style="padding: 16px 20px;"><button type="button" class="demo-button" onclick="wide_closeall();">Fechar todas as janelas</button></div>

<!-- //@html-end -->
