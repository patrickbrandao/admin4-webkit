<?php
	// @title: Abas com vários fieldsets
	// @description: Contato do admin4-beeping: fieldsets empilhados dentro das abas de um jstab, em janela, com checkboxes e campo de texto.
	// @stage: 460
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('fs_contact', {
		title: 'Contato',
		icon: 'user-business',
		style: 'win7',
		x: 20, y: 20, width: 460, height: 400,
		resizable: false, scroll: false,
		html: stdlib.cut_html('fs_contact_html'),
		onload: function(){

			jstab('fs_contact_tab', {
				style: 'win7',
				selected: 'notify',
				width: '100%', height: '100%',
				tabs: {
					notify: {
						label: 'Notificações', icon: 'balloon-sound', scroll: false,
						html: stdlib.cut_html('fs_contact_notify')
					},
					bgp: {
						label: 'Políticas', icon: 'traffic-light', scroll: false,
						html: stdlib.cut_html('fs_contact_policy')
					}
				},
				onload: function(){
					stdlib.set_html('fs_contact_l1', 'Filtrar por grupo');
					stdlib.set_html('fs_contact_l2', 'Tipos de notificação');
					stdlib.set_html('fs_contact_l3', 'Prioridades');

					uform('fs_contact_form', {
						style: 'win7',
						values: { group: 'servidores', recovery: 1, alert: 1, prio0: 0, prio1: 1 },
						fields: {
							group:    { domid: 'fs_contact_group', type: 'text', width: 220, icon: 'tags-label', validation: {optional: true} },
							recovery: { domid: 'fs_contact_recovery', type: 'checkbox', label: 'Recuperação', icon: 'ball-green' },
							alert:    { domid: 'fs_contact_alert', type: 'checkbox', label: 'Alerta', icon: 'ball-yellow' },
							prio0:    { domid: 'fs_contact_prio0', type: 'checkbox', label: 'Prioridade baixa' },
							prio1:    { domid: 'fs_contact_prio1', type: 'checkbox', label: 'Prioridade alta' }
						}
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

<div id="fs_contact_html">
	<div id="fs_contact_tab"></div>
</div>

<div id="fs_contact_notify">
	<div style="height: 8px;"></div>
	<fieldset style="margin: 2px 10px;">
		<legend>
			<span class="uform_legend_icon sm-eye"></span>
			<span class="uform_legend_text" id="fs_contact_l1"></span>
		</legend>
		<div style="padding: 0px 0px 10px 0px;">
			<table border="0" width="100%">
				<tr><td width="25%" height="26" align="right">Grupo:&nbsp;</td><td><div id="fs_contact_group"></div></td></tr>
			</table>
		</div>
	</fieldset>
	<fieldset style="margin: 2px 10px;">
		<legend>
			<span class="uform_legend_icon sm-eye"></span>
			<span class="uform_legend_text" id="fs_contact_l2"></span>
		</legend>
		<div style="padding: 0px 0px 10px 0px;">
			<table border="0" width="100%">
				<tr><td width="1%" height="22"></td><td><div id="fs_contact_recovery"></div></td></tr>
				<tr><td width="1%" height="22"></td><td><div id="fs_contact_alert"></div></td></tr>
			</table>
		</div>
	</fieldset>
	<fieldset style="margin: 2px 10px;">
		<legend>
			<span class="uform_legend_icon sm-eye"></span>
			<span class="uform_legend_text" id="fs_contact_l3"></span>
		</legend>
		<div style="padding: 0px 0px 10px 0px;">
			<table border="0" width="100%">
				<tr><td width="1%" height="22"></td><td><div id="fs_contact_prio0"></div></td></tr>
				<tr><td width="1%" height="22"></td><td><div id="fs_contact_prio1"></div></td></tr>
			</table>
		</div>
	</fieldset>
</div>

<div id="fs_contact_policy">
	<div style="height: 8px;"></div>
	<fieldset style="margin: 2px 10px 2px 10px;">
		<legend>
			<span class="uform_legend_icon sm-traffic-light"></span>
			<span class="uform_legend_text">Filtros de rotas</span>
		</legend>
		<div style="padding: 10px 0px 20px 0px;">
			Nenhum route-map aplicado.
		</div>
	</fieldset>
	<fieldset style="margin: 12px 10px 2px 10px;">
		<legend>
			<span class="uform_legend_icon sm-ruler"></span>
			<span class="uform_legend_text">Métricas</span>
		</legend>
		<div style="padding: 10px 0px 5px 0px;">
			Métrica padrão: 100
		</div>
	</fieldset>
</div>

<!-- //@html-end -->
