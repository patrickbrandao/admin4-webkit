<?php
	// @title: Componente JS
	// @description: fieldset() monta a caixa a partir de um HTML existente (stdlib.cut_html), como em admin4-network/nics: legenda traduzida, margem, altura, onload e id automático.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	lang.ptbr.fs_nic_info = 'Informações da interface';

	// 1. uso do admin4-network (nics.php): o conteudo da propria div vira o miolo
	fieldset('fs_nic_info1', {
		icon: 'info',
		label: '$fs_nic_info',
		html: stdlib.cut_html('fs_nic_info1'),
		style: { margin: 10 },
		onload: function(_nid){
			// o conteudo ja esta no DOM: da para preencher os campos
			stdlib.set_html('fs_nic_name', 'eth0');
			stdlib.set_html('fs_nic_mac', '00:0c:29:7d:d6:ac [VMWare]');
			stdlib.set_html('fs_nic_ip', '192.168.0.123 / 255.255.255.0');
		}
	});

	// 2. largura e altura em numero (pixels); cstyle estiliza o miolo
	var _nid = fieldset('fs_nic_stats', {
		icon: 'chart',
		label: 'Estatísticas',
		width: 380, height: 90,
		html: 'Recebidos: 98199032 bytes<br>Enviados: 187159293 bytes',
		style: { margin: 10 },
		cstyle: { padding: '8px 4px', color: '#336699' }
	});

	// o retorno e' o _nid: fd_<nid>_label, _icon, _console e _fd sao os ids gerados
	stdlib.set_html('fd_'+_nid+'_label', 'Estatísticas de eth0');

	// 3. sem sid: id automatico, destino em domid
	fieldset({
		domid: 'fs_nic_auto1', icon: 'ipv4', label: 'IPv4',
		width: '50%', style: { margin: 10 }, html: '192.168.0.123'
	});
	fieldset({
		domid: 'fs_nic_auto2', icon: 'ipv6', label: 'IPv6',
		width: '50%', style: { margin: 10 }, html: '2001:db8::123'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<div id="fs_nic_info1">
		<table border="0" width="100%">
			<tr><td width="100" height="20" align="right">Nome:&nbsp;</td><td><div id="fs_nic_name"></div></td></tr>
			<tr><td height="20" align="right">MAC:&nbsp;</td><td><div id="fs_nic_mac"></div></td></tr>
			<tr><td height="20" align="right">IP:&nbsp;</td><td><div id="fs_nic_ip"></div></td></tr>
		</table>
	</div>
	<div id="fs_nic_stats"></div>
	<div id="fs_nic_auto1"></div>
	<div id="fs_nic_auto2"></div>
</div>

<!-- //@html-end -->
