<?php
	// @title: Lucide: formulário em janela
	// @description: Janela com fieldsets e campos usando só ícones Lucide, no mesmo arranjo IPv4/IPv6 do admin4-network.
	// @stage: 360
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('fs_luwin', {
		title: 'Interface eth0',
		style: 'white', icon_prefix: 'lu', icon: 'ethernet-port',
		x: 20, y: 20, width: 460, height: 300,
		resizable: false, scroll: false,
		html: '<div id="fs_luwin_v4"></div><div id="fs_luwin_v6"></div>',
		onload: function(){

			fieldset('fs_luwin_v4', {
				icon: 'lu:globe', label: 'IPv4',
				style: { margin: '8px 10px' },
				html: stdlib.cut_html('fs_luwin_html4')
			});
			fieldset('fs_luwin_v6', {
				icon: 'lu:waypoints', label: 'IPv6',
				style: { margin: '8px 10px' },
				html: stdlib.cut_html('fs_luwin_html6')
			});

			uform('fs_luwin_form', {
				style: 'win7',
				values: { addr4: '192.168.0.123', mask4: '255.255.255.0', addr6: '2001:db8::123' },
				fields: {
					addr4: { domid: 'fs_luwin_addr4', type: 'ipv4', icon: 'lu:map-pin', width: 220 },
					mask4: { domid: 'fs_luwin_mask4', type: 'text', icon: 'lu:ruler', width: 220 },
					addr6: { domid: 'fs_luwin_addr6', type: 'text', icon: 'lu:map-pin', width: 220 }
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="fs_luwin_html4">
	<table border="0" width="100%">
		<tr><td width="30%" height="28" align="right">Endereço:&nbsp;</td><td><div id="fs_luwin_addr4"></div></td></tr>
		<tr><td width="30%" height="28" align="right">Máscara:&nbsp;</td><td><div id="fs_luwin_mask4"></div></td></tr>
	</table>
</div>
<div id="fs_luwin_html6">
	<table border="0" width="100%">
		<tr><td width="30%" height="28" align="right">Endereço:&nbsp;</td><td><div id="fs_luwin_addr6"></div></td></tr>
	</table>
</div>

<!-- //@html-end -->
