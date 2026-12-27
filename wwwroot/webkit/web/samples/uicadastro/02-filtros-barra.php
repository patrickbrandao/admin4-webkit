<?php
	// @title: Filtros na barra de ferramentas
	// @description: Botões no estilo jadm e seletores de filtro na mesma barra. Aplicar recarrega a tabela com novos parâmetros (jtable_reload com edata); Limpar devolve os seletores ao valor inicial. A situação usa valores e imagens por coluna.
	// @stage: 560
	// Tela de origem: admin4-training, jrpc/classe_manager.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('classe', {
		title: 'Gerenciar turma <b>12 - Redes para iniciantes</b>',
		icon: 'magic',
		width: 1040, min_width: 600,
		height: 430, min_height: 300,
		html: stdlib.cut_html('classe_html'),
		onload: function(){

			jstab('classe_tab', {
				style: 'win7',
				tabs: {
					students: {
						label: 'Alunos', icon: 'users',
						html: stdlib.cut_html('classe_tab_students'),
						onload: function(){

							ubuttons('classe_btns', {
								style: 'jadm',
								menu: {
									add:  { label: 'Matricular', icon: 'user-add' },
									edit: { label: 'Editar', icon: 'user-edit', status: 'disabled' },
									remove: {
										label: 'Excluir', icon: 'remove', status: 'disabled',
										onclick: function(){
											var _sel = jtable_getselect('classe_list');
											if(!_sel.count) return;
											udialog({
												clear: true, type: 'confirm',
												title: 'Excluir matrícula',
												text: 'Excluir a matrícula de <b>'+_sel.row.name+'</b>?',
												onconfirm: function(){ jtable_refresh('classe_list'); }
											});
										}
									}
								}
							});

							// os campos usam domid padrao: <formulario>_<campo>
							uform('classe_filter', {
								fields: {
									seller: {
										style: 'win7', type: 'select', width: 170, value: 'all', defaultvalue: 'all',
										menu: {
											all: { label: 'Todos os vendedores', icon: 'layer-ellipse', value: 'all' },
											v1: { label: 'helena', icon: 'user-business', value: 1 },
											v2: { label: 'marcos', icon: 'user-white', value: 2 },
											v3: { label: 'beatriz', icon: 'user-white', value: 3 }
										}
									},
									status: {
										style: 'win7', type: 'select', width: 170, value: 'all', defaultvalue: 'all',
										menu: {
											all: { label: 'Todas as situações', icon: 'layer-ellipse', value: 'all' },
											s00: { label: 'Interessado', icon: 'ball-gray', value: 0 },
											s01: { label: 'Reservado', icon: 'ball-black', value: 1 },
											s02: { label: 'Aguardando', icon: 'ball-orange', value: 2 },
											s03: { label: 'Parcial', icon: 'ball-cblue', value: 3 },
											s04: { label: 'Pago', icon: 'ball-green', value: 4 },
											s05: { label: 'Concluído', icon: 'ball-dgreen', value: 5 },
											s10: { label: 'Desistente', icon: 'ball-dorange', value: 10 },
											s11: { label: 'Cancelado', icon: 'ball-red', value: 11 }
										}
									},
									apply: { style: 'jadm', type: 'submit', label: 'Aplicar', icon: 'filter-next' },
									clear: {
										style: 'jadm', type: 'button', label: 'Limpar', icon: 'clear',
										onclick: function(){
											uform_values('classe_filter', { seller: 'all', status: 'all' });
											uform_submit('classe_filter');
										}
									}
								},
								onsubmit: function(_nid, _values){
									// no servidor, -1 = qualquer
									jtable_reload('classe_list', { edata: {
										seller: (_values.seller=='all' ? -1 : _values.seller),
										status: (_values.status=='all' ? -1 : _values.status)
									}});
									return false;
								}
							});

							jtable('classe_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'students' },
								interval: 10, selmode: 1, index: 'id', orderby: 'name',
								onselect: function(_nid, _value, _count){
									var _on = (_count && _value) ? true : false;
									ubuttons_setstatus('classe_btns', 'edit', _on);
									ubuttons_setstatus('classe_btns', 'remove', _on);
								},
								cols: {
									id: { visible: false },
									seller: { label: 'Vendedor', icon: 'user-yellow', width: 110 },
									name: { label: 'Aluno', icon: 'user' },
									chair: { label: 'Cadeira', icon: 'chair', width: 80, align: 'right' },
									status: {
										label: 'Situação', icon: 'magic-simple', width: 130,
										values: {
											0: 'Interessado', 1: 'Reservado', 2: 'Aguardando', 3: 'Parcial',
											4: 'Pago', 5: 'Concluído', 10: 'Desistente', 11: 'Cancelado'
										},
										images: {
											0: 'ball-gray', 1: 'ball-black', 2: 'ball-orange', 3: 'ball-cblue',
											4: 'ball-green', 5: 'ball-dgreen', 10: 'ball-dorange', 11: 'ball-red'
										}
									},
									created: { label: 'Matrícula', icon: 'calendar-property', width: 150, align: 'center', type: 'timestamp' }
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

<div id="classe_html">
	<div id="classe_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>
</div>

<!-- guia de alunos: barra com botoes + filtros, tabela abaixo -->
<div id="classe_tab_students">
	<div style="position:absolute;top:0px;left:0px;right:0px;height:30px;">
		<div style="float:left;padding:1px 40px 0px 2px;"><div id="classe_btns"></div></div>
		<div style="float:left;"><div id="classe_filter_seller"></div></div>
		<div style="float:left;"><div id="classe_filter_status"></div></div>
		<div style="float:left;padding:1px 0px 0px 12px;"><div id="classe_filter_apply"></div></div>
		<div style="float:left;padding:1px 0px 0px 12px;"><div id="classe_filter_clear"></div></div>
	</div>
	<div class="jtable_frame" style="top:36px;"><div id="classe_list"></div></div>
</div>

<!-- //@html-end -->
