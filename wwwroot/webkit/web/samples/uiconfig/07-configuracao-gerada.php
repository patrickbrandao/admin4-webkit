<?php
	// @title: Configuração gerada em texto
	// @description: Um arquivo de configuração por guia, em texto puro com borda lateral, dentro de uma janela redimensionável. O botão da barra copia a guia aberta para a área de transferência.
	// @stage: 560
	// Telas de origem: admin4-xrouter e admin4-xproxy, jrpc/natserver_genconf.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('genconf', {
		title: 'Configuração do servidor NAT 01', icon: 'script-fat',
		width: 820, min_width: 440,
		height: 380, min_height: 240,
		scroll: false,
		html: stdlib.cut_html('genconf_html'),
		onload: function(){
			jstab('genconf_tab', {
				style: 'win7',
				tabs: {
					remote: { label: 'Equipamento remoto', icon: 'script', scroll: false, html: stdlib.cut_html('genconf_remote') },
					local: { label: 'Roteador local', icon: 'bamboo', scroll: false, html: stdlib.cut_html('genconf_local') },
					info: { label: 'Informações', icon: 'info', scroll: false, html: stdlib.cut_html('genconf_info') }
				}
			});
			ubuttons('genconf_btns', {
				style: 'win7',
				menu: {
					copy: {
						label: 'Copiar', icon: 'clipboard-list', align: 'right',
						onclick: function(){
							var _tab = jstab_var('genconf_tab', 'selected');
							var _text = stdlib.getdom('genconf_'+_tab+'_text').textContent;
							// a area de transferencia exige https ou localhost
							if(navigator.clipboard) navigator.clipboard.writeText(_text).then(function(){
								ubuttons_btn_reload('genconf_btns', 'copy', { label: 'Copiado', icon: 'tick' });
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

<div id="genconf_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:28px;"><div id="genconf_tab"></div></div>
	<div id="genconf_btns" style="position:absolute;bottom:0px;height:24px;left:0px;right:0px;"></div>
</div>

<div id="genconf_remote">
	<pre id="genconf_remote_text" style="overflow:auto;height:100%;margin:0px;padding:0px 0px 0px 8px;border-left:6px solid #ececec;"># equipamento remoto
hostname nat-01
interface wan0
 address 198.51.100.2/30
interface lan0
 address 100.64.0.1/22
route default via 198.51.100.1
nat pool publico 203.0.113.0/27
nat rule 10 source 100.64.0.0/22 pool publico ports 2000
service snmp community demonstracao
end</pre>
</div>
<div id="genconf_local">
	<pre id="genconf_local_text" style="overflow:auto;height:100%;margin:0px;padding:0px 0px 0px 8px;border-left:6px solid #ececec;"># roteador local
interface vlan100
 description nat-01
 address 198.51.100.1/30
route 203.0.113.0/27 via 198.51.100.2 distance 10
end</pre>
</div>
<div id="genconf_info">
	<pre id="genconf_info_text" style="overflow:auto;height:100%;margin:0px;padding:0px 0px 0px 8px;border-left:6px solid #ececec;">Nome ........: nat-01
Situação ....: ativo
Endereços ...: 32
Clientes ....: 1024
Portas ......: 2000 por cliente</pre>
</div>

<!-- //@html-end -->
