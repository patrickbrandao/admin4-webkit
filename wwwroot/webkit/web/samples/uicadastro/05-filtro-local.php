<?php
	// @title: Filtro aplicado no navegador
	// @description: Janela branca (estilo white) com registro de conexões. O formulário filtra as linhas já carregadas, sem nova consulta: jtable_filter_enable() liga a função onfilter, que testa o endereço em duas colunas e a porta dentro do intervalo.
	// @stage: 560
	// Telas de origem: admin4-firewall, jrpc/cgnatv4_acct.php e cgnatv4_report.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('acct', {
		title: 'Registro de conexões', icon: 'dbs',
		style: 'white', scroll: false,
		width: 1060, min_width: 800,
		height: 440, min_height: 300,
		html: '<div id="acct_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('acct_tab', {
				style: 'win7',
				tabs: {
					acct: {
						label: 'Registro', icon: 'dbs',
						html: stdlib.cut_html('acct_html'),
						onload: function(){

							uform('acct_form', {
								entersubmit: true,
								fields: {
									ip: { type: 'text', width: 140, validation: { optional: true } },
									port: { type: 'number', width: 80, validation: { optional: true } },
									_s: { domid: 'acct_submit', type: 'submit', label: 'Filtrar', style: 'win7', icon: 'find' },
									_clear: {
										domid: 'acct_clear', type: 'button', label: 'Limpar', style: 'win7', icon: 'clear',
										onclick: function(){
											uform_values('acct_form', { ip: '', port: '' });
											jtable_filter_disable('acct_list');
										}
									}
								},
								onsubmit: function(_nid, _values){
									var _ip = stdlib.trim(_values.ip);
									var _port = stdlib.toint(_values.port);
									// guardar os criterios na propria tabela, lidos em onfilter
									if(_ip!='' || _port) jtable_filter_enable('acct_list', { _ip: _ip, _port: _port });
									else jtable_filter_disable('acct_list');
									return false;
								}
							});

							jtable('acct_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'acct' },
								interval: 10, selmode: 1, index: 'id',

								onfilter: function(_nid, _row){
									var _ip = jtable_var(_nid, '_ip');
									var _port = jtable_var(_nid, '_port');
									if(_ip && _row.srcaddr.indexOf(_ip) < 0 && _row.pubaddr.indexOf(_ip) < 0) return false;
									if(_port && (_port < stdlib.toint(_row.portbegin) || _port > stdlib.toint(_row.portend))) return false;
									return true;
								},

								cols: {
									id: { visible: false },
									tslog: { label: 'Data', icon: 'date-next', width: 150, type: 'timestamp' },
									status: {
										label: 'Operação', icon: 'hand-point', width: 110,
										values: { 0: 'Encerrada', 1: 'Iniciada' },
										images: { 0: 'stop-red', 1: 'play-green' }
									},
									user: { label: 'Usuário', icon: 'user-white' },
									srcaddr: { label: 'Endereço interno', icon: 'cloud-hgreen-shared', fix_image: 'cloud-hgreen-shared', width: 170 },
									pubaddr: { label: 'Endereço público', icon: 'webshare', fix_image: 'webshare', width: 170 },
									portbegin: { label: 'Porta inicial', icon: 'door', width: 110, align: 'right' },
									portend: { label: 'Porta final', icon: 'door', width: 110, align: 'right' }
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

<div id="acct_html">
	<div style="position:absolute;top:0px;left:0px;height:30px;">
		<table>
			<tr>
				<td width="90"><span class="sm-label-with-icon sm-ipv4">Filtrar</span></td>
				<td align="right">Endereço:&nbsp;</td>
				<td><div id="acct_form_ip"></div></td>
				<td width="70" align="right">Porta:&nbsp;</td>
				<td><div id="acct_form_port"></div></td>
				<td width="10"></td>
				<td><div id="acct_submit"></div></td>
				<td width="10"></td>
				<td><div id="acct_clear"></div></td>
			</tr>
		</table>
	</div>
	<div class="jtable_frame" style="top:32px;"><div id="acct_list"></div></div>
</div>

<!-- //@html-end -->
