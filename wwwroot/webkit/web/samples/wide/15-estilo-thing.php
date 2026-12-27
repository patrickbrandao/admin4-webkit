<?php
	// @title: Estilo thing
	// @description: Janelas no estilo thing (moldura fina de 1px, para janelas pequenas): completa, com campos e botões; fixa, sem botões no título; e com conteúdo maior que a área visível.
	// @stage: 470
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// as janelas sao posicionadas sobre o palco da pagina
	var _stage = document.getElementById('wide_stage').getBoundingClientRect();
	var _top = _stage.top + window.scrollY + 24;
	var _left = _stage.left + window.scrollX + 24;

	// 1. janela completa: arrastar, redimensionar, minimizar, maximizar e fechar
	wide('west_full', {
		style: 'thing',
		title: 'Editar equipamento',
		icon: 'lu:server',
		x: _left, y: _top,
		width: 340, height: 170,
		html: '<div style="padding: 14px;"><div id="west_nome"></div><div id="west_ip" style="margin: 12px 0 16px 0;"></div><div id="west_botoes"></div></div>',
		onload: function(){
			uform_input('west_nome', { style: 'me', width: 240, value: 'Roteador da filial' });
			uform_input('west_ip', { style: 'me', type: 'ipv4', width: 240, value: '192.0.2.10' });
			ubuttons('west_botoes', {
				style: 'win7',
				menu: {
					salvar: { label: 'Salvar', icon: 'save', status: 'default' },
					fechar: { label: 'Fechar', onclick: function(){ wide_close('west_full'); } }
				}
			});
		}
	});

	// 2. janela fixa: sem botoes no titulo e sem redimensionar
	wide('west_fixed', {
		style: 'thing',
		title: 'Janela fixa',
		x: _left + 390, y: _top,
		width: 300, height: 60,
		closeable: 0, minimize: 0, maximize: 0, resizable: 0,
		html: '<div style="padding: 14px;">Só pode ser arrastada.</div>'
	});

	// 3. conteudo maior que a janela: barra de rolagem
	var _lines = '';
	for(var _i = 1; _i <= 20; _i++) _lines += '<div style="padding: 4px 14px;">Registro ' + _i + '</div>';
	wide('west_scroll', {
		style: 'thing',
		title: 'Registros',
		icon: 'lu:list',
		x: _left + 390, y: _top + 140,
		width: 300, height: 130,
		html: _lines
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="wide_stage" style="height: 400px; background: #e9ebef;"></div>
<div class="demo-row" style="padding: 16px 20px;"><button type="button" class="demo-button" onclick="wide_closeall();">Fechar todas as janelas</button></div>

<!-- //@html-end -->
