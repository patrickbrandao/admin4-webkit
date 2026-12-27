<?php
	// @title: Janela com formulário
	// @description: Regra de DNAT do admin4-firewall: dois fieldsets dentro de uma janela wide, com os campos de um único uform distribuídos entre eles.
	// @stage: 420
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('fs_dnat', {
		title: 'Regra de DNAT',
		icon: 'door-next',
		style: 'win7',
		x: 20, y: 20, width: 460, height: 360,
		resizable: false, scroll: false,
		html: stdlib.cut_html('fs_dnat_html'),
		onload: function(){

			// legendas preenchidas depois, como fazem os modulos
			stdlib.set_html('fs_dnat_label_fd1', 'Conexão original');
			stdlib.set_html('fs_dnat_label_fd2', 'Novo destino');

			uform('fs_dnat_form', {
				style: 'win7',
				values: { src: '', dst: '200.200.200.1', proto: 2, inport: 80, newaddr: '192.168.0.10', newport: 8080 },
				fields: {
					src:     { domid: 'fs_dnat_src', type: 'ipv4hn', icon: 'ip-src', width: 200, validation: {optional: true} },
					dst:     { domid: 'fs_dnat_dst', type: 'ipv4hn', icon: 'ip-dst', width: 200, validation: {optional: true} },
					proto:   {
						domid: 'fs_dnat_proto', type: 'select', width: 200, autoselect: true, defaultvalue: 1,
						menu: {
							1: {label: 'TCP e UDP', icon: 'hand-shake', value: 1},
							2: {label: 'TCP', icon: 'hand-shake', value: 2},
							3: {label: 'UDP', icon: 'hand-point', value: 3}
						}
					},
					inport:  { domid: 'fs_dnat_inport', type: 'number', icon: 'door-open', width: 90, validation: {min: 0, max: 65535} },
					newaddr: { domid: 'fs_dnat_newaddr', type: 'ipv4', icon: 'pp-next', width: 160, validation: {optional: true} },
					newport: { domid: 'fs_dnat_newport', type: 'number', icon: 'door-next', width: 90, validation: {min: 0, max: 65535} }
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="fs_dnat_html">
	<div style="height: 10px;"></div>
	<fieldset style="height: auto; width: 92%; margin: 0px 0px 0px 9px;">
		<legend>
			<span class="uform_legend_icon sm-play-green"></span>
			<span class="uform_legend_text" id="fs_dnat_label_fd1"></span>
		</legend>
		<div style="display: block; height: auto; width: auto;">
			<table border="0" width="100%">
				<tr><td width="45%" height="26" align="right">Origem:&nbsp;</td><td><div id="fs_dnat_src"></div></td></tr>
				<tr><td width="45%" height="26" align="right">Destino:&nbsp;</td><td><div id="fs_dnat_dst"></div></td></tr>
				<tr><td width="45%" height="26" align="right">Protocolo:&nbsp;</td><td><div id="fs_dnat_proto"></div></td></tr>
				<tr><td width="45%" height="26" align="right">Porta:&nbsp;</td><td><div id="fs_dnat_inport"></div></td></tr>
			</table>
		</div>
	</fieldset>
	<div style="height: 10px;"></div>
	<fieldset style="height: auto; width: 92%; margin: 0px 0px 0px 9px;">
		<legend>
			<span class="uform_legend_icon sm-play-blue"></span>
			<span class="uform_legend_text" id="fs_dnat_label_fd2"></span>
		</legend>
		<div style="display: block; height: auto; width: auto;">
			<table border="0" width="100%">
				<tr><td width="45%" height="26" align="right">Novo IP:&nbsp;</td><td><div id="fs_dnat_newaddr"></div></td></tr>
				<tr><td width="45%" height="26" align="right">Nova porta:&nbsp;</td><td><div id="fs_dnat_newport"></div></td></tr>
			</table>
		</div>
	</fieldset>
</div>

<!-- //@html-end -->
