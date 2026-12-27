<?php
	// @title: Árvore com painel carregado do servidor
	// @description: Divisão clássica em duas partes, sem janela nem guias: o clique na árvore busca um trecho de HTML pronto e o uajax (datatype html) coloca o conteúdo no painel da direita.
	// @stage: 520
	// @layout: full
	// Tela de origem: admin4-dhcp-basic, jrpc/main.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _menu = {
		service: { label: 'Serviço', icon: 'server-property', start_selected: 1 },
		nics: { label: 'Interfaces', icon: 'pci' },
		leases: { label: 'Concessões', icon: 'folder-timer' },
		reservations: { label: 'Reservas', icon: 'network_hosts' },
		report: { label: 'Relatório', icon: 'list-check' }
	};
	for(var _i=1; _i<=3; _i++){
		_menu['nic'+_i] = { label: 'eth'+_i, icon: 'network-ethernet', parent: 'nics' };
		_menu['net'+_i] = { label: '192.0.2.'+((_i - 1) * 64)+'/26', icon: 'network-cloud', parent: 'nic'+_i };
	}

	var _open = function(_label){
		uajax('panel_engine', {
			datatype: 'html', domid: 'panel_console',
			url: '/web/samples/uiclientes/json-uiclientes.php', data: { console: 'panel', item: _label }
		});
	};

	jtree('panel_tree', {
		title: 'Distribuição de endereços', icon: 'network-clouds',
		menu: _menu, expand: true,
		onclick: function(_nid, _item_id, _item){ _open(_item.label); }
	});
	_open('Serviço');

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="position:absolute;top:6px;bottom:6px;left:6px;width:230px;overflow:auto;background-color:#fff;border:1px solid #999;"><div id="panel_tree"></div></div>
<div id="panel_console" style="position:absolute;top:6px;bottom:6px;left:244px;right:6px;overflow:auto;background-color:#fff;border:1px solid #999;"></div>

<!-- //@html-end -->
