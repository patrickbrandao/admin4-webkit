<?php
	// @title: Estilos de janela
	// @description: Cria uma janela de cada estilo disponível (emim [padrão], dmim, white, thing, swhite, sblack, xwhite, xblack), lado a lado.
	// @stage: 540
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide_global.offset_top = 10;

	// Criar janelas de todos os estilos para demonstracao
	var _allstyles = {
		1: 'emim',
		2: 'dmim',
		3: 'white',
		4: 'thing',
		5: 'swhite',
		6: 'sblack',
		7: 'xwhite',
		8: 'xblack'
	};

	// janelas lado a lado, com ~24px de espaco entre elas (moldura soma 16px a largura)
	var _x = 20;
	var _y = 72;
	for(var _k in _allstyles){
		var _name = 'widesample_'+_k;
		var _style = _allstyles[_k];
		wide(_name, {
			style: _style,
			width: 280, height: 80,
			title: 'Estilo ('+_style + ') [' + _name + ']',
			x: _x,
			y: _y,
			html: 'HTML AQUI'
		});
		_x += 320;
		// tres por linha
		if(_k % 3 == 0){ _x = 20; _y += 140; }
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row"><button type="button" class="demo-button" onclick="wide_closeall();">Fechar todas as janelas</button></div>

<!-- //@html-end -->
