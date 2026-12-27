<?php
	// @title: Estilos xwhite e xblack
	// @description: Variantes do visual MinUI sem a moldura interna: o conteúdo vai direto no fundo do painel, com o mesmo espaçamento de 8px até a borda dos demais estilos, e o próprio conteúdo decide se terá moldura. A segunda janela de cada tema monta a sua própria moldura.
	// @layout: full
	// @stage: 490
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// posicao do palco na pagina, para colocar as janelas dentro dos paineis de fundo
	var _stage = document.getElementById('wide_minui_x_stage').getBoundingClientRect();
	var _top = _stage.top + window.scrollY + 30;
	var _left = _stage.left + window.scrollX;

	// conteudo "cru": ocupa todo o espaco livre do painel
	var _raw = '<div style="padding:0 6px 6px 6px;">Conteúdo direto no fundo do painel, sem moldura.</div>';

	// conteudo que cria a propria moldura (aqui, um bloco arredondado que ocupa 100% do espaco util)
	var _framed = function(_bg, _line){
		return '<div style="width:100%; height:100%; box-sizing:border-box;'
			+ ' border-radius:8px; background:' + _bg + '; box-shadow: inset 0 0 0 1px ' + _line + ';'
			+ ' padding:12px;">Moldura criada pelo próprio conteúdo.</div>';
	};

	// tema claro
	wide('wideminui_xwhite', {
		style: 'xwhite',
		width: 340, height: 110,
		title: 'Janela xwhite',
		x: _left + 30, y: _top,
		resizable: 1, minimize: 1,
		html: _raw
	});
	wide('wideminui_xwhite2', {
		style: 'xwhite',
		width: 340, height: 130,
		title: 'xwhite com moldura própria',
		x: _left + 30, y: _top + 170,
		resizable: 1, minimize: 1,
		html: _framed('#eef2ff', 'rgba(37, 99, 235, 0.25)')
	});

	// tema escuro
	wide('wideminui_xblack', {
		style: 'xblack',
		width: 340, height: 110,
		title: 'Janela xblack',
		x: _left + 430, y: _top,
		resizable: 1, minimize: 1,
		html: _raw
	});
	wide('wideminui_xblack2', {
		style: 'xblack',
		width: 340, height: 130,
		title: 'xblack com moldura própria',
		x: _left + 430, y: _top + 170,
		resizable: 1, minimize: 1,
		html: _framed('#13201a', 'rgba(80, 220, 140, 0.25)')
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="wide_minui_x_stage" style="display:flex; gap:0; margin:0; height:420px;">
	<div style="flex:0 0 400px; background:#f5f5f2;"></div>
	<div style="flex:1 1 auto; background:#070707;"></div>
</div>
<div class="demo-row" style="padding: 16px 20px;"><button type="button" class="demo-button" onclick="wide_closeall();">Fechar todas as janelas</button></div>

<!-- //@html-end -->
