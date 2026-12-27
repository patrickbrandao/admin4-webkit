<?php
	// @title: Gráfico com período
	// @description: Telas de RAM, CPU e disco do admin4-system: um fieldset reúne o formulário de datas, os botões de período rápido e a área do gráfico.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	stdlib.set_html('fs_ram_label', 'Opções do gráfico');

	uform('fs_ram_form', {
		style: 'win7',
		fields: {
			dtstart: { domid: 'fs_ram_dtstart', type: 'date', value: '01/01/2026', width: 110 },
			dtend:   { domid: 'fs_ram_dtend', type: 'date', value: '05/01/2026', width: 110 },
			_send:   { domid: 'fs_ram_submit', type: 'submit', label: 'Enviar' }
		},
		onsubmit: function(_nid, _values){
			stdlib.set_html('fs_ram_graph', 'Período: ' + _values.dtstart + ' a ' + _values.dtend);
		}
	});

	ubuttons('fs_ram_fast', {
		style: 'win7',
		menu: {
			'1y': {label: '1y', icon: 'clock-back'},
			'1m': {label: '1m', icon: 'clock-back'},
			'1d': {label: '1d', icon: 'clock-back'},
			'8h': {label: '8h', icon: 'clock-back'}
		},
		onclick: function(_nid, _bid){ stdlib.set_html('fs_ram_graph', 'Período rápido: ' + _bid); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
		<fieldset style="margin: 2px 10px;">
			<legend>
				<span class="uform_legend_icon sm-memory-ddr"></span>
				<span class="uform_legend_text" id="fs_ram_label"></span>
			</legend>
			<div style="padding: 0px 0px 10px 0px;">
				<table border="0" width="100%">
					<tr>
						<td align="right" width="15%" height="40">Início:&nbsp;</td>
						<td width="20%"><div id="fs_ram_dtstart"></div></td>
						<td align="right" width="15%">Fim:&nbsp;</td>
						<td width="20%"><div id="fs_ram_dtend"></div></td>
						<td><div id="fs_ram_submit"></div></td>
					</tr>
					<tr><td colspan="5" height="30"><div id="fs_ram_fast"></div></td></tr>
				</table>
				<div id="fs_ram_graph" style="height: 120px; line-height: 120px; text-align: center; background: #f6f8fa;">Escolha um período</div>
			</div>
		</fieldset>
</div>

<!-- //@html-end -->
