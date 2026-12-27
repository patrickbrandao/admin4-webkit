<?php
	// @title: Ficha do equipamento
	// @description: Imagem grande à esquerda e características à direita. As quantidades aparecem também em ícones repetidos: um processador por soquete e um chip por núcleo.
	// @stage: 480
	// Tela de origem: admin4-system, jrpc/appliance.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('appliance', {
		title: 'Equipamento', icon: 'server',
		width: 800, height: 330,
		resizable: false, scroll: false,
		html: stdlib.cut_html('appliance_html'),
		onload: function(){

			// repetir um icone de acordo com a quantidade
			var _repeat = function(_icon, _count){
				var _html = '<span style="float:left;width:50px;">'+_count+'</span>';
				for(var _i=0; _i<_count; _i++) _html += '<span class="sm-only-icon '+stdlib.icon_class(_icon, 'sm')+'" style="float:left;"></span>';
				return _html;
			};
			var _rows = [
				['Fabricante', 'Empresa Exemplo'],
				['Produto', 'Servidor de demonstração 2U'],
				['Versão', 'Revisão 3'],
				['Processador', 'Processador de 8 núcleos a 2,40 GHz'],
				['Soquetes', _repeat('processor', 2)],
				['Núcleos por soquete', _repeat('corecpu', 8)],
				['Linhas por núcleo', _repeat('master-red', 2)],
				['Frequência', '2400 MHz &nbsp; <b>Mínima</b> 800 MHz &nbsp; <b>Máxima</b> 3600 MHz'],
				['Memória', _repeat('memory-ddr', 4)+' &nbsp; 4 x 32 GB']
			];
			var _html = '<table cellpadding="3">';
			for(var _i=0; _i<_rows.length; _i++) _html += '<tr height="24"><td width="150"><b>'+_rows[_i][0]+':</b></td><td>'+_rows[_i][1]+'</td></tr>';

			jstab('appliance_tab', {
				style: 'win7',
				tabs: {
					main: {
						label: 'Equipamento', icon: 'server', scroll: false,
						html: stdlib.cut_html('appliance_tab_main'),
						onload: function(){ stdlib.set_html('appliance_info', _html+'</table>'); }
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

<div id="appliance_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="appliance_tab"></div></div>
</div>
<div id="appliance_tab_main">
	<img src="/web/assets/icon256/server-rack-mounting.png" width="220" height="220" alt="Servidor" style="float:left;margin:20px;">
	<div id="appliance_info" style="float:left;margin-top:16px;"></div>
</div>

<!-- //@html-end -->
