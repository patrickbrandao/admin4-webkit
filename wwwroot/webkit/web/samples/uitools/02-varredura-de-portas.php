<?php
	// @title: Consulta demorada com resultado em tabela
	// @description: Enquanto a resposta não chega, a tabela mostra a mensagem de espera e o botão fica bloqueado com ícone animado. O resultado preenche a tabela com jtable_update(). As respostas são simuladas.
	// @stage: 560
	// Tela de origem: admin4-tools-scan, jrpc/portscan.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _wait = '<div class="sm-label-with-icon '+stdlib.icon_class('gif-loading', 'sm')+'" style="width:190px;margin:10px auto;">Consultando as portas...</div>';

	// bloquear ou liberar a tela durante a consulta
	var _busy = function(_on){
		uform_reload_field('scan_form', '_submit', _on ? { status: 'disabled', icon: 'gif-loading' } : { status: 'enabled', icon: 'magnifier' });
	};

	wide('scan', {
		title: 'Varredura de portas', icon: 'magnifier-next',
		width: 720, min_width: 620, height: 420, min_height: 300,
		scroll: false,
		html: stdlib.cut_html('scan_html'),
		onload: function(){
			jstab('scan_tab', {
				style: 'win7',
				tabs: {
					main: {
						label: 'Varredura', icon: 'magnifier-next', scroll: false,
						html: stdlib.cut_html('scan_tab_main'),
						onload: function(){
							uform('scan_form', {
								style: 'win7', entersubmit: true,
								values: { target: '192.0.2.10', port: '21-25,53,80,443', proto: 'tcp' },
								fields: {
									target: { type: 'host', icon: 'network-ip', width: 320, validation: { type: 'host', optional: false } },
									port: { type: 'text', icon: 'door', width: 200, validation: { optional: false } },
									proto: {
										type: 'select', width: 110, autoselect: true,
										menu: { a: { label: 'TCP', icon: 'truck-box', value: 'tcp' }, b: { label: 'UDP', icon: 'rubber-balloon', value: 'udp' } }
									},
									_submit: { domid: 'scan_submit', type: 'submit', label: 'Consultar', icon: 'magnifier', style: 'win7' }
								},
								onsubmit: function(_nid, _values){
									jtable_obj('scan_list').empty_msg = _wait;
									jtable_update('scan_list', {});
									_busy(true);
									uajax('scan_engine', {
										anchor: 'scan_list', datatype: 'json', tries: 1,
										url: '/web/samples/uitools/json-uitools.php',
										data: { console: 'portscan', target: _values.target, port: _values.port, proto: _values.proto },
										onreply: function(_xid, _json){
											_busy(false);
											_json = stdlib.objjoin(_json, { success: 0, error: 'Sem resposta', list: {} });
											jtable_obj('scan_list').empty_msg = 'Nenhuma porta consultada';
											jtable_update('scan_list', _json.success ? _json.list : {});
											if(!_json.success) udialog({ clear: true, type: 'error', title: 'Consulta não realizada', text: _json.error });
										}
									});
									return false;
								}
							});
							jtable('scan_list', {
								style: 'win7', show_selector: false, selmode: 1, index: 'port', orderby: 'port',
								loadmethod: 'list', list: {}, empty_msg: 'Informe o destino e as portas',
								cols: {
									port: { label: 'Porta', icon: 'door', width: 90, align: 'right' },
									service: { label: 'Serviço', icon: 'truck-empty', width: 130 },
									rtime: { label: 'Tempo', icon: 'calendar-search-result', width: 110, align: 'right' },
									reply: { label: 'Resposta', icon: 'door-next', values: { 0: 'Fechada', 1: 'Aberta' }, images: { 0: 'ball-red', 1: 'ball-green' } }
								}
							});
						}
					}
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="scan_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="scan_tab"></div></div>
</div>
<div id="scan_tab_main">
	<table cellpadding="4" style="margin:4px 0px 0px 60px;">
		<tr><td align="right">Destino:</td><td colspan="3"><div id="scan_form_target"></div></td><td><div id="scan_submit"></div></td></tr>
		<tr><td align="right">Portas:</td><td><div id="scan_form_port"></div></td><td></td><td><div id="scan_form_proto"></div></td><td></td></tr>
	</table>
	<div class="jtable_frame" style="top:80px;"><div id="scan_list"></div></div>
</div>

<!-- //@html-end -->
