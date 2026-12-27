<?php
	// @title: Diretório em árvore com lista
	// @description: A árvore da esquerda é gerada por código, com anos e meses, e cada item carrega os próprios dados (ano, mês). O clique repassa esses dados à lista da direita com jtable_reload().
	// @stage: 620
	// @layout: full
	// Tela de origem: admin4-entities, jrpc/clients_directory.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

	// year e month sao propriedades livres: voltam no onclick
	var _menu = { all: { label: 'Todos os clientes', icon: 'folder-search', start_selected: 1, year: 0, month: 0 } };
	for(var _y=2024; _y<=2026; _y++){
		_menu['y'+_y] = { label: 'Cadastro em '+_y, icon: 'folder-stand', year: _y, month: 0 };
		for(var _m=1; _m<=12; _m++) _menu['y'+_y+'m'+_m] = { label: _months[_m - 1], icon: 'calendar-select-days-span', parent: 'y'+_y, year: _y, month: _m };
	}

	var _open = function(_nid, _item_id, _item){
		jtable_reload('dir_list', { edata: { year: _item.year, month: _item.month } });
	};

	jtabopt.top = 6;
	jtab('directory', {
		label: 'Diretório de clientes', icon: 'folder-stand',
		html: stdlib.cut_html('dir_html'),
		onload: function(){
			jtree('dir_tree', { title: 'Clientes', icon: 'folder-stand', menu: _menu, onclick: _open, onfolderclick: _open });
			jtable('dir_list', {
				style: 'win7', show_selector: false, selmode: 1, index: 'id', orderby: 'name',
				loadmethod: 'json', url: '/web/samples/uiclientes/json-uiclientes.php', data: { console: 'find' }, interval: 0,
				empty_msg: 'Nenhum cliente cadastrado neste período',
				cols: {
					id: { label: 'Código', icon: 'asterisk', width: 80, align: 'right' },
					name: { label: 'Nome', icon: 'user-white', width: 240 },
					created: { label: 'Cadastro', icon: 'calendar', width: 110, align: 'center' },
					city: { label: 'Cidade', icon: 'map-pin', width: 160 },
					email: { label: 'E-mail', icon: 'mail' }
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="dir_html">
	<div style="position:absolute;top:0px;bottom:0px;left:0px;width:230px;overflow:auto;"><div id="dir_tree"></div></div>
	<div class="jtable_frame" style="top:0px;left:236px;"><div id="dir_list"></div></div>
</div>

<!-- //@html-end -->
