<?php
	// @title: Um formulário em várias guias
	// @description: Configuração de servidor com cinco guias e um único uform: os campos ficam espalhados pelas guias e o botão Salvar do rodapé envia todos. Reúne radio horizontal e vertical, sliders com unidade e rótulo, lista de marcação, caixas e seletores.
	// @stage: 640
	// Tela de origem: admin4-accelppp, jrpc/pserver_open.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// sim/nao horizontal, usado em varios campos
	var _yesno = function(){
		return {
			type: 'radio', layout: 'horizontal', defaultvalue: 1,
			menu: {
				a: { label: 'Sim', icon: 'check-good', value: 1, width: 80 },
				b: { label: 'Não', icon: 'balloon-deny', value: 0, width: 80 }
			}
		};
	};

	wide('pserver', {
		title: 'Servidor PPPoE', icon: 'server-network',
		width: 800, height: 470,
		resizable: false, scroll: false,
		html: stdlib.cut_html('pserver_html'),
		onload: function(){

			// as guias entram no DOM ja na criacao: o formulario encontra todos os campos
			jstab('pserver_tab', {
				style: 'win7',
				tabs: {
					srv:  { label: 'Servidor', icon: 'server', html: stdlib.cut_html('pserver_tab_srv') },
					devs: { label: 'Interfaces', icon: 'network-ethernet', html: stdlib.cut_html('pserver_tab_devs') },
					ppp:  { label: 'Sessão PPP', icon: 'bamboos', html: stdlib.cut_html('pserver_tab_ppp') },
					auth: { label: 'Autenticação', icon: 'key', html: stdlib.cut_html('pserver_tab_auth') },
					dns:  { label: 'DNS', icon: 'tree-simple', html: stdlib.cut_html('pserver_tab_dns') }
				}
			});

			// sem domid, cada campo procura o elemento <formulario>_<campo>
			uform('pserver_form', {
				style: 'win7',
				values: {
					status: 1, concentrator: 'concentrador-01', servicename: 'internet', anyservice: 1, single: 1,
					timeout: 5, padi: 0, sessions: 2000, dvlan: 1, devs: 'eth1,eth2',
					lcp_interval: 30, lcp_failure: 3, mtu: 1492, ipv4: 1, ipv6: 1, pap: 1, chap: 1, mschap: 0,
					radius: 1, backup: 0, interim: 300, dns1: '192.0.2.53', dns2: '198.51.100.53'
				},
				fields: {
					// servidor
					status: {
						type: 'radio',
						menu: {
							a: { label: 'Ativado', icon: 'ball-green', value: 1 },
							b: { label: 'Desativado', icon: 'ball-red', value: 0 }
						}
					},
					concentrator: { type: 'text', icon: 'server', width: 300, validation: { optional: false } },
					servicename: { type: 'text', icon: 'vm-vport-shared', width: 300, validation: { optional: false } },
					anyservice: _yesno(),
					single: {
						type: 'radio', layout: 'vertical',
						menu: {
							a: { label: 'Permitir várias sessões por usuário', icon: 'flag-green', value: 0 },
							b: { label: 'Derrubar a sessão anterior', icon: 'flag-yellow', value: 1 },
							c: { label: 'Recusar a sessão nova', icon: 'flag', value: 2 }
						}
					},
					timeout: { type: 'slider', width: 300, min: 3, max: 30, interval: 1, postext: 's' },
					// labels troca o numero por um texto
					padi: { type: 'slider', width: 300, min: 0, max: 300, interval: 1, postext: '/s', labels: { 0: 'sem limite' } },
					sessions: { type: 'number', icon: 'user-share', width: 120, validation: { min: 1, max: 65535 } },

					// interfaces
					dvlan: { type: 'checkbox', label: 'Aceitar VLAN dupla' },
					devs: {
						type: 'checklist', autohide: false,
						menu: {
							eth1: { label: 'eth1 - Torre norte', icon: 'nic', value: 'eth1' },
							eth2: { label: 'eth2 - Torre sul', icon: 'nic', value: 'eth2' },
							eth3: { label: 'eth3 - Fibra do centro', icon: 'nic', value: 'eth3' },
							eth4: { label: 'eth4 - Laboratório', icon: 'nic', value: 'eth4' }
						}
					},

					// sessao
					lcp_interval: { type: 'slider', width: 300, min: 10, max: 120, interval: 10, postext: 's' },
					lcp_failure: { type: 'slider', width: 300, min: 2, max: 10, interval: 1, postext: 'x' },
					mtu: { type: 'slider', width: 300, min: 1300, max: 1500, interval: 2, postext: 'b' },
					ipv4: _yesno(),
					ipv6: _yesno(),

					// autenticacao
					pap: _yesno(),
					chap: _yesno(),
					mschap: _yesno(),
					radius: {
						type: 'select', width: 300, autoselect: true,
						menu: {
							r1: { label: 'Radius da matriz', icon: 'key', value: 1 },
							r2: { label: 'Radius da filial', icon: 'key', value: 2 }
						}
					},
					backup: {
						type: 'select', width: 300, autoselect: true,
						menu: {
							r0: { label: 'Nenhum', icon: 'slash', value: 0 },
							r2: { label: 'Radius da filial', icon: 'key', value: 2 }
						}
					},
					interim: { type: 'slider', width: 300, min: 30, max: 900, interval: 10, postext: 's' },

					// dns
					dns1: { type: 'ipv4', icon: 'ipv4', width: 200, validation: { optional: true } },
					dns2: { type: 'ipv4', icon: 'ipv4', width: 200, validation: { optional: true } },

					_s: { domid: 'pserver_submit', type: 'submit', label: 'Salvar', icon: 'save', style: 'win7' }
				},
				dataset: { url: '/web/samples/uiconfig/json-uiconfig.php', data: { console: 'save' } },
				onsetreply: function(_nid, _json, _values){
					if(!_json.success) return;
					udialog({
						clear: true, type: 'info', title: 'Configuração salva',
						text: 'Valores enviados pelo formulário:',
						content: '<pre style="margin:0px;">'+stdlib.htmlentities(JSON.stringify(_values, null, 1))+'</pre>'
					});
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="pserver_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:28px;"><div id="pserver_tab"></div></div>
	<div style="position:absolute;bottom:0px;height:24px;left:0px;right:0px;"><div id="pserver_submit" style="float:right;"></div></div>

	<div id="pserver_tab_srv">
		<table width="100%" cellpadding="5">
			<tr><td width="32%" height="4"></td><td></td></tr>
			<tr><td align="right" valign="top">Situação:</td><td><div id="pserver_form_status"></div></td></tr>
			<tr><td align="right">Nome do concentrador:</td><td><div id="pserver_form_concentrator"></div></td></tr>
			<tr><td align="right">Nome do serviço:</td><td><div id="pserver_form_servicename"></div></td></tr>
			<tr><td align="right">Aceitar qualquer serviço:</td><td><div id="pserver_form_anyservice"></div></td></tr>
			<tr><td align="right" valign="top">Sessão única:</td><td><div id="pserver_form_single"></div></td></tr>
			<tr height="36"><td align="right">Tempo limite:</td><td><div id="pserver_form_timeout"></div></td></tr>
			<tr height="36"><td align="right">Pedidos por segundo:</td><td><div id="pserver_form_padi"></div></td></tr>
			<tr><td align="right">Máximo de sessões:</td><td><div id="pserver_form_sessions"></div></td></tr>
		</table>
	</div>

	<div id="pserver_tab_devs">
		<table width="100%" cellpadding="5">
			<tr><td width="32%" height="4"></td><td></td></tr>
			<tr><td></td><td><div id="pserver_form_dvlan"></div></td></tr>
			<tr><td align="right" valign="top">Escutar em:</td><td><div id="pserver_form_devs"></div></td></tr>
		</table>
	</div>

	<div id="pserver_tab_ppp">
		<table width="100%" cellpadding="5">
			<tr><td width="32%" height="4"></td><td></td></tr>
			<tr height="36"><td align="right">Intervalo do teste de vida:</td><td><div id="pserver_form_lcp_interval"></div></td></tr>
			<tr height="36"><td align="right">Falhas até desconectar:</td><td><div id="pserver_form_lcp_failure"></div></td></tr>
			<tr height="36"><td align="right">MTU:</td><td><div id="pserver_form_mtu"></div></td></tr>
			<tr><td align="right">Negociar IPv4:</td><td><div id="pserver_form_ipv4"></div></td></tr>
			<tr><td align="right">Negociar IPv6:</td><td><div id="pserver_form_ipv6"></div></td></tr>
		</table>
	</div>

	<div id="pserver_tab_auth">
		<table width="100%" cellpadding="5">
			<tr><td width="32%" height="4"></td><td></td></tr>
			<tr><td align="right">PAP:</td><td><div id="pserver_form_pap"></div></td></tr>
			<tr><td align="right">CHAP:</td><td><div id="pserver_form_chap"></div></td></tr>
			<tr><td align="right">MS-CHAP:</td><td><div id="pserver_form_mschap"></div></td></tr>
			<tr><td align="right">Servidor principal:</td><td><div id="pserver_form_radius"></div></td></tr>
			<tr><td align="right">Servidor reserva:</td><td><div id="pserver_form_backup"></div></td></tr>
			<tr height="36"><td align="right">Intervalo de contabilização:</td><td><div id="pserver_form_interim"></div></td></tr>
		</table>
	</div>

	<div id="pserver_tab_dns">
		<table width="100%" cellpadding="5">
			<tr><td width="32%" height="4"></td><td></td></tr>
			<tr><td align="right">Primeiro servidor:</td><td><div id="pserver_form_dns1"></div></td></tr>
			<tr><td align="right">Segundo servidor:</td><td><div id="pserver_form_dns2"></div></td></tr>
		</table>
	</div>
</div>

<!-- //@html-end -->
