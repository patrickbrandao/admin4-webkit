<?php
	// @title: Regra de condição e ação
	// @description: Regra dividida em dois quadros: o de cima reúne as verificações e o de baixo, as definições aplicadas quando todas conferem. Os campos usam grade de quatro colunas, com ícones na legenda de cada quadro.
	// @stage: 620
	// Tela de origem: admin4-routing, jrpc/routemap_rule.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// seletor com a primeira opcao neutra
	var _select = function(_none, _icon, _items){
		var _menu = { n0: { label: _none, icon: 'slash', value: 0 } };
		for(var _i=0; _i<_items.length; _i++) _menu['n'+(_i + 1)] = { label: _items[_i], icon: _icon, value: _i + 1 };
		return { type: 'select', width: 200, autoselect: true, menu: _menu };
	};

	wide('rule', {
		title: 'Regra do filtro - entrada-matriz', icon: 'filter',
		width: 800, height: 470,
		resizable: false, scroll: false,
		html: stdlib.cut_html('rule_html'),
		onload: function(){

			jstab('rule_tab', {
				style: 'win7',
				tabs: { rule: { label: 'Regra', icon: 'filter', scroll: false, html: stdlib.cut_html('rule_tab_html') } }
			});

			uform('rule_form', {
				style: 'win7',
				values: { action: 1, status: 1, check_prefix: 1, check_path: 0, check_tag: 0, check_group: 2, set_weight: 100, set_pref: 200, set_metric: '', set_tag: 1, set_group: 0, comment: 'Preferir a matriz' },
				fields: {
					check_prefix: _select('Não verificar', 'layer-ellipse', ['redes-da-matriz', 'redes-de-clientes']),
					check_path: _select('Não verificar', 'join', ['caminho-curto', 'somente-parceiros']),
					check_tag: _select('Não verificar', 'price-tag-label', ['importada', 'estática']),
					check_group: _select('Não verificar', 'tag-hash', ['trânsito', 'troca de tráfego']),

					set_weight: { type: 'number', icon: 'ruler-crop', width: 200, align: 'left', validation: { optional: true, min: 0, max: 16777215 } },
					set_pref: { type: 'number', icon: 'globe-next', width: 200, align: 'left', validation: { optional: true, min: 0, max: 4294967295 } },
					set_metric: { type: 'number', icon: 'ruler-next', width: 200, align: 'left', validation: { optional: true, min: 0, max: 16777215 } },
					set_tag: _select('Não alterar', 'price-tag-label', ['importada', 'estática']),
					set_group: _select('Não alterar', 'tag-hash', ['trânsito', 'troca de tráfego', 'limpar']),

					action: {
						type: 'radio',
						menu: {
							on: { label: 'Aceitar', icon: 'ball-green', value: 1 },
							off: { label: 'Recusar', icon: 'ball-red', value: 0 }
						}
					},
					status: { type: 'checkbox', label: 'Regra ativa' },
					comment: { type: 'textarea', width: 460, height: 50, resize: false, validation: { optional: true } },
					_s: { domid: 'rule_submit', type: 'submit', label: 'Salvar', icon: 'save', style: 'win7' }
				},
				dataset: { url: '/web/samples/uiconfig/json-uiconfig.php', data: { console: 'save' } },
				onsetreply: function(_nid, _json){ if(_json.success) wide_close('rule'); }
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="rule_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:28px;"><div id="rule_tab"></div></div>
	<div style="position:absolute;bottom:0px;height:24px;left:0px;right:0px;"><div id="rule_submit" style="float:right;"></div></div>

	<div id="rule_tab_html">
		<fieldset style="margin:4px 10px;">
			<legend><span class="uform_legend_icon sm-eye"></span><span class="uform_legend_text">Verificações</span></legend>
			<table width="100%" cellpadding="3">
				<tr><td width="18%" height="4"></td><td width="32%"></td><td width="18%"></td><td></td></tr>
				<tr>
					<td align="right">Lista de prefixos:</td><td><div id="rule_form_check_prefix"></div></td>
					<td align="right">Grupo:</td><td><div id="rule_form_check_group"></div></td>
				</tr>
				<tr>
					<td align="right">Caminho:</td><td><div id="rule_form_check_path"></div></td>
					<td align="right">Marcador:</td><td><div id="rule_form_check_tag"></div></td>
				</tr>
			</table>
		</fieldset>
		<fieldset style="margin:12px 10px 4px 10px;">
			<legend><span class="uform_legend_icon sm-hand-point"></span><span class="uform_legend_text">Definições</span></legend>
			<table width="100%" cellpadding="3">
				<tr><td width="18%" height="4"></td><td width="32%"></td><td width="18%"></td><td></td></tr>
				<tr>
					<td align="right">Peso:</td><td><div id="rule_form_set_weight"></div></td>
					<td align="right">Grupo:</td><td><div id="rule_form_set_group"></div></td>
				</tr>
				<tr>
					<td align="right">Preferência:</td><td><div id="rule_form_set_pref"></div></td>
					<td align="right">Marcador:</td><td><div id="rule_form_set_tag"></div></td>
				</tr>
				<tr><td align="right">Métrica:</td><td><div id="rule_form_set_metric"></div></td><td></td><td></td></tr>
			</table>
		</fieldset>
		<table width="100%" cellpadding="4">
			<tr><td width="20%" align="right" valign="top">Ação:</td><td><div id="rule_form_action"></div></td></tr>
			<tr><td align="right" valign="top">Comentário:</td><td><div id="rule_form_comment"></div></td></tr>
			<tr><td></td><td><div id="rule_form_status"></div></td></tr>
		</table>
	</div>
</div>

<!-- //@html-end -->
