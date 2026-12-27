<?php
	// @title: Sessão com dados e gráfico
	// @description: Dados da conexão em campos somente leitura, atualizados pelo datasource do uform, sobre o gráfico de tráfego. A segunda guia lista os atributos da sessão, e o botão Desconectar ocupa o canto livre da barra de guias.
	// @stage: 700
	// Tela de origem: admin4-accelppp, jrpc/session_open.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _url = '/web/samples/uimonitor/json-uimonitor.php';
	// campo somente leitura; os principais tem fundo azulado
	var _info = function(_width, _main, _align){
		return { type: 'text', readonly: true, width: _width, align: _align ? _align : 'left', _style: _main ? 'background-color:#eaffff;' : '' };
	};

	wide('session', {
		title: 'Sessão de cliente.demo', icon: 'bamboos',
		width: 780, height: 530,
		resizable: false, scroll: false,
		html: stdlib.cut_html('session_html'),
		onload: function(){
			jstab('session_tab', {
				style: 'win7',
				tabs: {
					info: {
						label: 'Sessão', icon: 'user-white', scroll: false,
						html: stdlib.cut_html('session_tab_info'),
						onload: function(){
							uform('session_form', {
								style: 'win7',
								fields: {
									user: _info(200, true), ifname: _info(230, true),
									ipv4: _info(200, true), ipv6: _info(230, true),
									mac: _info(200, true), service: _info(230),
									dev: _info(200), started: _info(230),
									uptime: _info(200), rx: _info(200, false, 'right'), tx: _info(230, false, 'right')
								},
								datasource: { interval: 2, url: _url, data: { console: 'session' } }
							});
							jchart('session_chart', {
								loadmethod: 'json', url: _url, data: { console: 'rate' }, interval: 1,
								width: 720, height: 270, color: '#666', bgcolor: 'transparent',
								type: 'rate', dataformat: 'bit', columns: 30, border: 'none',
								series: {
									rx: { label: 'Download', type: 'area', linecolor: '#33aa33', areacolor: '#22992255', linewidth: 1, shadow: 0 },
									tx: { label: 'Upload', type: 'line', linecolor: '#3366aa', linewidth: 2, shadow: 0 }
								}
							});
						}
					},
					attrs: {
						label: 'Atributos', icon: 'key',
						html: '<div class="jtable_frame" style="top:0px;"><div id="session_attrs"></div></div>',
						onload: function(){
							jtable('session_attrs', {
								style: 'win7', show_selector: false, selmode: 1, index: 'id',
								loadmethod: 'json', url: _url, data: { console: 'attrs' }, interval: 0,
								cols: {
									id: { visible: false },
									attr: { label: 'Atributo', icon: 'database-table', width: 260 },
									value: { label: 'Valor', icon: 'db-property' }
								}
							});
						}
					}
				}
			});

			// botoes por cima da barra de guias, a direita
			ubuttons('session_btns', {
				style: 'win7',
				menu: {
					drop: {
						label: 'Desconectar', icon: 'scissors',
						onclick: function(){
							udialog({
								type: 'confirm', title: 'Desconectar', text: 'Encerrar a sessão de cliente.demo?',
								onconfirm: function(){ udialog_clear(); wide_close('session'); }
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

<div id="session_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="session_tab"></div></div>
	<div id="session_btns" style="position:absolute;top:0px;right:0px;"></div>
</div>
<div id="session_tab_info">
	<table width="100%" cellpadding="2">
		<tr><td width="17%" height="4"></td><td width="31%"></td><td width="18%"></td><td></td></tr>
		<tr><td align="right">Usuário:</td><td><div id="session_form_user"></div></td><td align="right">Interface:</td><td><div id="session_form_ifname"></div></td></tr>
		<tr><td align="right">Endereço IPv4:</td><td><div id="session_form_ipv4"></div></td><td align="right">Prefixo IPv6:</td><td><div id="session_form_ipv6"></div></td></tr>
		<tr><td align="right">Endereço MAC:</td><td><div id="session_form_mac"></div></td><td align="right">Serviço:</td><td><div id="session_form_service"></div></td></tr>
		<tr><td align="right">Porta:</td><td><div id="session_form_dev"></div></td><td align="right">Início:</td><td><div id="session_form_started"></div></td></tr>
		<tr><td align="right">Bytes recebidos:</td><td><div id="session_form_rx"></div></td><td align="right">Bytes enviados:</td><td><div id="session_form_tx"></div></td></tr>
		<tr><td align="right">Tempo conectado:</td><td><div id="session_form_uptime"></div></td><td></td><td></td></tr>
	</table>
	<div id="session_chart" style="margin:4px 0px 0px 20px;"></div>
</div>

<!-- //@html-end -->
