<?php
	// @title: Formulário e lista na mesma janela
	// @description: Guias de formulário (radio com descrição, sliders no estilo redset, campos em duas colunas) ao lado de uma guia com tabela de permissões em sim e não. No rodapé, Restaurar e Reiniciar à esquerda, com confirmação, e Salvar à direita.
	// @stage: 640
	// Tela de origem: admin4-dns, jrpc/server.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// celula com um unico icone centralizado
	var _tick = function(_value){
		return '<span class="sm-only-icon '+stdlib.icon_class(stdlib.toint(_value) ? 'tick' : 'minus', 'sm')+'" style="display:block;width:16px;margin:0 auto;"></span>';
	};

	wide('dnscfg', {
		title: 'Servidor de DNS', icon: 'tree-simple',
		width: 960, height: 460, resizable: false,
		html: stdlib.cut_html('dnscfg_html'),
		onload: function(){

			jstab('dnscfg_tab', {
				style: 'win7',
				tabs: {
					main: { label: 'Serviço', icon: 'robot', html: stdlib.cut_html('dnscfg_tab_main') },
					adv: { label: 'Avançado', icon: 'exec', html: stdlib.cut_html('dnscfg_tab_adv') },
					acl: {
						label: 'Permissões', icon: 'layer-ellipse',
						html: stdlib.cut_html('dnscfg_tab_acl'),
						onload: function(){
							ubuttons('dnscfg_acl_btns', {
								style: 'win7',
								menu: {
									add: { label: 'Adicionar rede', icon: 'add' },
									edit: { label: 'Editar', icon: 'edit', status: 'disabled' },
									del: { label: 'Remover', icon: 'remove', status: 'disabled', align: 'right' }
								}
							});
							jtable('dnscfg_acl_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uiconfig/json-uiconfig.php', data: { console: 'acl' },
								interval: 5, selmode: 1, index: 'id',
								onselect: function(_nid, _value, _count){
									var _on = (_count && _value) ? true : false;
									ubuttons_setstatus('dnscfg_acl_btns', 'edit', _on);
									ubuttons_setstatus('dnscfg_acl_btns', 'del', _on);
								},
								cols: {
									id: { visible: false },
									prefix: { label: 'Rede', icon: 'network-ip', fix_image: 'good', width: 220 },
									recursive: { label: 'Recursivo', icon: 'tree-red', width: 100, align: 'center' },
									query: { label: 'Consulta', icon: 'leaf-plant', width: 100, align: 'center' },
									qcache: { label: 'Cache', icon: 'db-share', width: 100, align: 'center' },
									update: { label: 'Atualização', icon: 'pp-next', width: 110, align: 'center' },
									comment: { label: 'Comentário', icon: 'note-simple' }
								},
								celltemplate: {
									recursive: function(_nid, _row_id, _row){ return _tick(_row.recursive); },
									query: function(_nid, _row_id, _row){ return _tick(_row.query); },
									qcache: function(_nid, _row_id, _row){ return _tick(_row.qcache); },
									update: function(_nid, _row_id, _row){ return _tick(_row.update); }
								}
							});
						}
					}
				}
			});

			uform('dnscfg_form', {
				style: 'win7',
				values: {
					engine: 1, servermode: 0, localnets: 1, dnssec: 1, threads: 8, cachesize: 512,
					cachettl: 86400, negativettl: 600, perquery: 100, recursive: 10000, reset: 'n'
				},
				fields: {
					engine: {
						type: 'radio', layout: 'vertical',
						menu: {
							a: { label: 'Manual', icon: 'geek', value: 0, description: 'Os arquivos são editados por um operador.' },
							b: { label: 'Automático', icon: 'robot', value: 1, description: 'O sistema gera a configuração a cada alteração.' }
						}
					},
					servermode: {
						type: 'radio',
						menu: {
							a: { label: 'Completo', icon: 'tree-red', value: 0 },
							b: { label: 'Encaminhar primeiro', icon: 'tree-next', value: 1 },
							c: { label: 'Somente encaminhar', icon: 'tree-blue', value: 2 },
							d: { label: 'Somente zonas locais', icon: 'tree-simple', value: 3 }
						}
					},
					localnets: { type: 'checkbox', label: 'Responder às redes locais' },
					dnssec: { type: 'checkbox', label: 'Validar assinaturas (DNSSEC)' },

					threads: { type: 'slider', style: 'redset', min: 0, max: 64, width: 490 },
					cachesize: { type: 'slider', style: 'redset', min: 2, max: 2048, width: 490 },
					cachettl: { type: 'number', icon: 'clock-network', width: 110, validation: { min: 600, max: 604800 } },
					negativettl: { type: 'number', icon: 'clock-del', width: 110, validation: { min: 60, max: 3600 } },
					perquery: { type: 'number', icon: 'webclick', width: 110, validation: { min: 10, max: 10000 } },
					recursive: { type: 'number', icon: 'webshare', width: 110, validation: { min: 100, max: 102400 } },

					// campo oculto: vira 'y' quando o usuario pede para restaurar
					reset: { type: 'hidden', value: 'n' },

					_save: { domid: 'dnscfg_save', type: 'submit', style: 'win7', label: 'Salvar', icon: 'save' },
					_reset: {
						domid: 'dnscfg_reset', type: 'button', style: 'win7', label: 'Restaurar padrão', icon: 'bandaid',
						onclick: function(){
							udialog({
								type: 'confirm', title: 'Restaurar padrão',
								text: 'Descartar a configuração atual e voltar ao padrão?',
								onconfirm: function(){
									uform_set('dnscfg_form', 'reset', 'y');
									uform_submit('dnscfg_form');
								}
							});
						}
					},
					_restart: {
						domid: 'dnscfg_restart', type: 'button', style: 'win7', label: 'Reiniciar serviço', icon: 'refresh-blue',
						onclick: function(){
							udialog({ type: 'confirm', title: 'Reiniciar serviço', text: 'As consultas em andamento serão perdidas. Reiniciar agora?' });
						}
					}
				},
				dataset: { url: '/web/samples/uiconfig/json-uiconfig.php', data: { console: 'save' } },
				onsetreply: function(_nid, _json){
					if(_json.success) wide_close('dnscfg');
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="dnscfg_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:28px;"><div id="dnscfg_tab"></div></div>
	<div style="position:absolute;bottom:0px;height:24px;left:0px;right:0px;">
		<div id="dnscfg_reset" style="float:left;"></div>
		<div id="dnscfg_restart" style="float:left;"></div>
		<div id="dnscfg_save" style="float:right;"></div>
	</div>

	<div id="dnscfg_tab_main">
		<table width="100%" cellpadding="6">
			<tr><td width="30%" height="6"></td><td></td></tr>
			<tr><td align="right" valign="top">Gerência:</td><td><div id="dnscfg_form_engine"></div></td></tr>
			<tr><td align="right" valign="top">Modo de operação:</td><td><div id="dnscfg_form_servermode"></div></td></tr>
			<tr><td></td><td><div id="dnscfg_form_localnets"></div></td></tr>
			<tr><td></td><td><div id="dnscfg_form_dnssec"></div></td></tr>
		</table>
	</div>

	<div id="dnscfg_tab_adv">
		<table width="100%" cellpadding="6">
			<tr><td width="26%" height="10"></td><td width="20%"></td><td width="26%"></td><td></td></tr>
			<tr height="36"><td align="right">Processos:</td><td colspan="3"><div id="dnscfg_form_threads"></div></td></tr>
			<tr>
				<td align="right" valign="top">Memória do cache:</td>
				<td colspan="3">
					<div id="dnscfg_form_cachesize"></div>
					<div style="clear:both;width:505px;padding:4px 0px 0px 8px;font-size:9px;"><span style="float:left;">2 MB</span><span style="float:right;">2048 MB</span></div>
				</td>
			</tr>
			<tr><td colspan="4" height="10"></td></tr>
			<tr>
				<td align="right">Validade do cache (s):</td><td><div id="dnscfg_form_cachettl"></div></td>
				<td align="right">Clientes por consulta:</td><td><div id="dnscfg_form_perquery"></div></td>
			</tr>
			<tr>
				<td align="right">Validade negativa (s):</td><td><div id="dnscfg_form_negativettl"></div></td>
				<td align="right">Clientes recursivos:</td><td><div id="dnscfg_form_recursive"></div></td>
			</tr>
		</table>
	</div>

	<div id="dnscfg_tab_acl">
		<div id="dnscfg_acl_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>
		<div class="jtable_frame" style="top:26px;"><div id="dnscfg_acl_list"></div></div>
	</div>
</div>

<!-- //@html-end -->
