<?php
	// @title: Guias em janelas xwhite e xblack
	// @description: Estilo minui dentro das janelas wide: um único estilo de guias que herda o tema claro (xwhite) ou escuro (xblack) da janela, com ícones Lucide na cor do texto, guia fechável e guia especial.
	// @layout: full
	// @stage: 420
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// posicao do palco na pagina, para colocar as janelas sobre os fundos claro/escuro
	var _stage = document.getElementById('jstab_minui_stage').getBoundingClientRect();
	var _top = _stage.top + window.scrollY + 40;
	var _left = _stage.left + window.scrollX;

	// mesma configuracao de guias para as duas janelas: o tema vem da janela
	var _make_tabs = function(_sid){
		jstab(_sid, {
			style: 'minui',
			tabs: {
				geral: { label: 'Geral', icon: 'settings', html: 'Conteúdo da guia Geral.' },
				logs: { label: 'Logs', icon: 'terminal', html: 'Conteúdo da guia Logs.' },
				arquivo: { label: 'Arquivo', icon: 'file-text', html: 'Esta guia pode ser fechada.', closeable: 1 },
				alertas: { label: 'Alertas', icon: 'bell', html: 'Guia especial, para chamar a atenção.', special: 1 }
			}
		});
	};

	// tema claro
	wide('jstabminui_xwhite', {
		style: 'xwhite',
		width: 420, height: 240,
		title: 'Janela xwhite', icon: 'lu:app-window',
		x: _left + 40, y: _top,
		resizable: 1, minimize: 1,
		html: '<div id="jstab_xwhite"></div>',
		onload: function(){ _make_tabs('jstab_xwhite'); }
	});

	// tema escuro
	wide('jstabminui_xblack', {
		style: 'xblack',
		width: 420, height: 240,
		title: 'Janela xblack', icon: 'lu:app-window',
		x: _left + 540, y: _top,
		resizable: 1, minimize: 1,
		html: '<div id="jstab_xblack"></div>',
		onload: function(){ _make_tabs('jstab_xblack'); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="jstab_minui_stage" style="display:flex; margin:0; height:380px;">
	<div style="flex:0 0 500px; background:#f5f5f2;"></div>
	<div style="flex:1 1 auto; background:#070707;"></div>
</div>

<!-- //@html-end -->
