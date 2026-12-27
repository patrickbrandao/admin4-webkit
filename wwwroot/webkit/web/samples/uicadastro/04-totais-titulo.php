<?php
	// @title: Totais no título da janela
	// @description: A cada carga da tabela o evento onfill soma a lista e atualiza o título com wide_title(). A latência aparece em uma etiqueta colorida pela faixa de valor e os filtros valem assim que são trocados (onchange do formulário).
	// @stage: 560
	// Tela de origem: admin4-xrouter, jrpc/reports_prefixes4.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('prefixes', {
		title: 'Relatório de prefixos', icon: 'ip-dual',
		width: 1040, height: 430,
		html: '<div id="prefixes_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('prefixes_tab', {
				style: 'win7',
				tabs: {
					list: {
						label: 'Prefixos IPv4', icon: 'ip-dual',
						html: stdlib.cut_html('prefixes_html'),
						onload: function(){

							uform('prefixes_form', {
								style: 'win7',
								fields: {
									tech: {
										type: 'select', width: 180, value: '_all', autoselect: true,
										menu: {
											_all: { label: 'Todos', icon: 'user-green', value: '_all' },
											helena: { label: 'helena', icon: 'user-white', value: 'helena' },
											marcos: { label: 'marcos', icon: 'user-white', value: 'marcos' },
											beatriz: { label: 'beatriz', icon: 'user-white', value: 'beatriz' }
										}
									},
									admstatus: {
										type: 'select', width: 150, value: '_all', autoselect: true,
										menu: {
											_all: { label: 'Todos', icon: 'bamboos', value: '_all' },
											on: { label: 'Ativado', icon: 'ball-green', value: 1 },
											off: { label: 'Desativado', icon: 'ball-black', value: 0 }
										}
									}
								},
								onchange: function(_nid, _values){
									jtable_refresh('prefixes_list', { edata: { tech: _values.tech, status: _values.admstatus } });
								}
							});

							jtable('prefixes_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'prefixes' },
								interval: 3, selmode: 1, index: 'id', orderby: 'id',

								// somar a lista exibida
								onfill: function(_nid){
									var _total = 0, _active = 0;
									var _list = jtable_list[_nid].list;
									for(var _idx in _list){
										var _count = stdlib.toint(_list[_idx].ipv4_count);
										_total += _count;
										if(stdlib.toint(_list[_idx].admstatus)) _active += _count;
									}
									wide_title('prefixes', 'Relatório de prefixos - IPs totais: '+_total+' Ativos: '+_active+' Desativados: '+(_total - _active));
								},

								cols: {
									id: { label: 'ID', icon: 'key', width: 70, align: 'right' },
									admstatus: {
										label: 'Situação', icon: 'half', width: 120,
										values: { 0: 'Desativado', 1: 'Ativado' },
										images: { 0: 'ball-black', 1: 'ball-green' }
									},
									prefix4: { label: 'Prefixo', icon: 'ip-dual', width: 180 },
									ipv4_count: { label: 'Endereços', icon: 'leaf', width: 110, align: 'right' },
									server: { label: 'Servidor', icon: 'bamboo-shared' },
									tech: { label: 'Responsável', icon: 'user-white', width: 130 },
									ulatency: { label: 'Latência', icon: 'clock-network', width: 100, align: 'right' }
								},
								celltemplate: {
									ulatency: function(_nid, _row_id, _row){
										var _us = stdlib.toint(_row.ulatency);
										var _color = '#a00';
										if(_us < 200000) _color = '#a33';
										if(_us < 150000) _color = '#e90';
										if(_us < 100000) _color = '#00a';
										if(_us < 50000) _color = '#0a0';
										return '<span style="background:'+_color+';border-radius:6px;padding:1px 6px;color:#fff;">'+stdlib.toint(_us / 1000)+' ms</span>';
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

<div id="prefixes_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;height:30px;">
		<div style="float:left;margin:8px 2px 0px 6px;">Responsável:&nbsp;</div>
		<div style="float:left;"><div id="prefixes_form_tech"></div></div>
		<div style="float:left;margin:8px 2px 0px 16px;">Situação:&nbsp;</div>
		<div style="float:left;"><div id="prefixes_form_admstatus"></div></div>
	</div>
	<div class="jtable_frame" style="top:34px;"><div id="prefixes_list"></div></div>
</div>

<!-- //@html-end -->
