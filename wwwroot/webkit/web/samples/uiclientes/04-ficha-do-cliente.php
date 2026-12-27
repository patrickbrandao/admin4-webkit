<?php
	// @title: Ficha do cliente
	// @description: Barra superior no estilo jadm, árvore de assuntos à esquerda e guias internas à direita. Os itens da árvore abrem guias que podem ser fechadas, criadas com jstab_addtab(); os endereços de instalação e cobrança ficam lado a lado.
	// @stage: 640
	// @layout: full
	// Tela de origem: admin4-entities, jrpc/client_open.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// campo somente leitura
	var _info = function(_icon, _width){ return { type: 'text', readonly: true, icon: _icon, width: _width ? _width : 230 }; };

	// levar a guia do assunto, criando na primeira vez
	var _subject = function(_nid, _item_id, _item){
		if(_item_id=='info'){ jstab_select('card_tab', 'info'); return; }
		if(jstab_tab_exist('card_tab', _item_id)){ jstab_select('card_tab', _item_id); return; }
		jstab_addtab('card_tab', _item_id, {
			label: _item.label, icon: _item.icon_name, closeable: true,
			html: '<div style="padding:16px;">Conteúdo de <b>'+_item.label+'</b> do cliente 1001.</div>'
		}, true);
	};
	var _item = function(_label, _icon, _parent){ return { label: _label, icon: _icon, icon_name: _icon, parent: _parent ? _parent : '' }; };

	jtabopt.top = 6;
	jtab('card', {
		label: 'Cliente 1001', icon: 'user-black',
		html: stdlib.cut_html('card_html'),
		onload: function(){
			ubuttons('card_btns', {
				style: 'jadm',
				menu: {
					back: { label: 'Anterior', icon: 'previous-blue' },
					next: { label: 'Próximo', icon: 'play-blue' },
					info: { label: '1001 - Padaria Central', icon: 'user-black', onclick: function(){ jstab_select('card_tab', 'info'); } },
					alert: { label: 'Há anotação crítica', icon: 'exclamation', onclick: function(){ _subject(0, 'notes', _item('Anotações', 'note')); } },
					del: {
						label: 'Remover', icon: 'trash', align: 'right',
						onclick: function(){ udialog({ type: 'confirm', title: 'Remover cliente', text: 'Remover o cadastro de Padaria Central?' }); }
					}
				}
			});
			jtree('card_tree', {
				title: 'Cliente', icon: 'folder-stand', expand: true,
				menu: {
					record: _item('Cadastro', 'folder-stand'),
					info: _item('Informações', 'info', 'record'), users: _item('Usuários', 'user-white', 'record'), files: _item('Arquivos', 'clipboard-list', 'record'),
					money: _item('Financeiro', 'folder-stand'),
					contracts: _item('Contratos', 'license', 'money'), invoices: _item('Faturas', 'money', 'money'),
					support: _item('Atendimento', 'folder-stand'),
					notes: _item('Anotações', 'note', 'support'), calls: _item('Chamados', 'bell', 'support')
				},
				onclick: _subject
			});
			jstab('card_tab', {
				style: 'win7',
				tabs: {
					info: {
						label: 'Informações', icon: 'info',
						html: stdlib.cut_html('card_tab_info'),
						onload: function(){
							uform('card_form', {
								style: 'win7',
								values: {
									name: 'Padaria Central', contact: 'Maria Exemplo', phone: '(00) 0000-0001', mobile: '(00) 00000-0001', email: 'contato@example.com',
									address: 'Rua das Flores, 100', district: 'Centro', city: 'Ipatinga', zipcode: '00000-001', _address: 'Avenida Principal, 2000', _district: 'Jardim', _city: 'Ipatinga', _zipcode: '00000-002',
									post: 1, observation: 'Entrada de entregas pela rua lateral.'
								},
								fields: {
									name: _info('enterprises', 420), contact: _info('user-business'), phone: _info('telephone-retro'), mobile: _info('mobile'), email: _info('mail'),
									address: _info('map-pin'), district: _info('map-pin'), city: _info('map-pin'), zipcode: _info('map-pin'),
									_address: _info('map-pin'), _district: _info('map-pin'), _city: _info('map-pin'), _zipcode: _info('map-pin'),
									post: {
										type: 'radio', layout: 'horizontal', readonly: true,
										menu: { a: { label: 'Endereço de instalação', icon: 'enterprise-place', value: 0, width: 200 }, b: { label: 'Endereço de cobrança', icon: 'enterprises', value: 1, width: 200 } }
									},
									observation: { type: 'textarea', readonly: true, width: 560, height: 50, resize: false, validation: { optional: true } }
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

<?php
	// os dois quadros de endereco tem os mesmos campos; o segundo usa o prefixo _
	function ui_address($title, $prefix){
		echo '<fieldset style="float:left;width:350px;margin:4px 6px;"><legend><span class="uform_legend_icon sm-map-pin"></span><span class="uform_legend_text">',$title,'</span></legend><table cellpadding="2">';
		foreach(array('address' => 'Endereço', 'district' => 'Bairro', 'city' => 'Cidade', 'zipcode' => 'Código postal') as $field=>$label)
			echo '<tr><td align="right" width="95">',$label,':</td><td><div id="card_form_',$prefix,$field,'"></div></td></tr>';
		echo '</table></fieldset>';
	}
?>
<div id="card_html">
	<div id="card_btns" style="position:absolute;top:0px;left:0px;right:0px;height:30px;"></div>
	<div style="position:absolute;top:34px;bottom:0px;left:0px;width:200px;overflow:auto;"><div id="card_tree"></div></div>
	<div style="position:absolute;top:34px;bottom:0px;left:206px;right:0px;"><div id="card_tab"></div></div>
</div>
<div id="card_tab_info">
	<table cellpadding="2" style="margin:6px;">
		<tr><td align="right" width="105">Nome:</td><td colspan="3"><div id="card_form_name"></div></td></tr>
		<tr><td align="right">Contato:</td><td><div id="card_form_contact"></div></td><td align="right" width="90">E-mail:</td><td><div id="card_form_email"></div></td></tr>
		<tr><td align="right">Telefone:</td><td><div id="card_form_phone"></div></td><td align="right">Celular:</td><td><div id="card_form_mobile"></div></td></tr>
	</table>
	<?php ui_address('Instalação', ''); ui_address('Cobrança', '_'); ?>
	<table cellpadding="4" style="clear:both;margin:6px;">
		<tr><td align="right" width="105">Correspondência:</td><td><div id="card_form_post"></div></td></tr>
		<tr><td align="right" valign="top">Observação:</td><td><div id="card_form_observation"></div></td></tr>
	</table>
</div>

<!-- //@html-end -->
