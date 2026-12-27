<?php
	// @title: Resumo com filtro digitado
	// @description: Lista de monitoramento com filtro enquanto se digita (espera 0,8s depois da última tecla), seletores que filtram na hora, prioridade desenhada no seletor da linha e célula de situação colorida.
	// @stage: 540
	// Tela de origem: admin4-beeping, jrpc/resume.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// cor de fundo, cor do texto e nome de cada situacao
	var _opstatus = {
		1: ['#0a0', '#fff', 'Normal'], 2: ['#08f', '#fff', 'Oscilando'], 3: ['#fd0', '#333', 'Lento'],
		4: ['#d00', '#fff', 'Fora do ar'], 5: ['#444', '#fff', 'Desativado'], 9: ['#f80', '#fff', 'Sem dados']
	};
	var _prio_icons = { 0: 'host', 1: 'king-bronze', 2: 'king-silver', 3: 'king' };
	var _timer = 0;

	// aplicar os filtros agora
	var _refresh = function(){
		window.clearTimeout(_timer);
		var _form = uform_get('resume_filter');
		jtable_refresh('resume_list', { edata: { priority: _form.priority, opstatus: _form.opstatus, filter: _form.filter } });
	};
	// aplicar quando a digitacao parar
	var _refresh_later = function(){
		window.clearTimeout(_timer);
		_timer = window.setTimeout(_refresh, 800);
	};

	wide('resume', {
		title: 'Resumo do monitoramento', icon: 'clipboard-task',
		width: 960, min_width: 750,
		height: 420, min_height: 300,
		html: '<div id="resume_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('resume_tab', {
				style: 'win7',
				tabs: {
					main: {
						label: 'Equipamentos', icon: 'clipboard-list',
						html: stdlib.cut_html('resume_html'),
						onload: function(){

							uform('resume_filter', {
								fields: {
									priority: {
										type: 'select', width: 170, value: '0', autoselect: true,
										menu: {
											all: { label: 'Todas as prioridades', icon: 'clipboard-task', value: '0' },
											p1: { label: 'Comum', icon: 'host', value: '1' },
											p2: { label: 'Bronze', icon: 'king-bronze', value: '2' },
											p3: { label: 'Prata', icon: 'king-silver', value: '3' },
											p4: { label: 'Ouro', icon: 'king', value: '4' }
										},
										onchange: _refresh
									},
									opstatus: {
										type: 'select', width: 170, value: '0', autoselect: true,
										menu: {
											all: { label: 'Todas as situações', icon: 'clipboard-task', value: '0' },
											s1: { label: 'Normal', icon: 'ball-green', value: '1' },
											s2: { label: 'Oscilando', icon: 'ball-cblue', value: '2' },
											s3: { label: 'Lento', icon: 'ball-yellow', value: '3' },
											s4: { label: 'Fora do ar', icon: 'ball-red', value: '4' },
											s5: { label: 'Desativado', icon: 'ball-black', value: '5' },
											s9: { label: 'Sem dados', icon: 'info-orange', value: '9' }
										},
										onchange: _refresh
									},
									filter: {
										type: 'text', icon: 'ip', width: 180, placeholder: 'Nome ou endereço',
										onkeyup: function(){ _refresh_later(); },
										onenter: function(){ _refresh(); }
									}
								}
							});

							jtable('resume_list', {
								style: 'win7', show_selector: true,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'hosts' },
								interval: 2, selmode: 1, index: 'id', orderby: 'opstatus', asc: false,
								cols: {
									id: { visible: false },
									priority: { visible: false },
									name: { label: 'Equipamento', icon: 'host' },
									target: { label: 'Endereço', icon: 'ip', width: 150 },
									latency: { label: 'Latência', icon: 'clock-arrow', width: 100, align: 'right' },
									jitter: { label: 'Variação', icon: 'monitor-system', width: 100, align: 'right' },
									opstatus: { label: 'Situação', icon: 'status', width: 130, align: 'center' }
								},
								// prioridade no lugar do seletor
								seltemplate: function(_nid, _row_id, _row){
									return { value: '<span style="margin-left:4px;" class="sm-only-icon '+stdlib.icon_class(_prio_icons[_row.priority], 'sm')+'"></span>' };
								},
								celltemplate: {
									opstatus: function(_nid, _row_id, _row){
										var _op = _opstatus[_row.opstatus];
										return {
											style: 'display:block;line-height:23px;font-weight:bold;background-color:'+_op[0]+';color:'+_op[1],
											value: _op[2]
										};
									}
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

<div id="resume_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;height:28px;">
		<table>
			<tr>
				<td width="60" align="right">Filtrar:&nbsp;</td>
				<td><div id="resume_filter_priority"></div></td>
				<td><div id="resume_filter_opstatus"></div></td>
				<td><div id="resume_filter_filter"></div></td>
			</tr>
		</table>
	</div>
	<div class="jtable_frame" style="top:34px;"><div id="resume_list"></div></div>
</div>

<!-- //@html-end -->
