<?php
	// @title: Checkbox e Checklist
	// @description: Uso isolado de uform_check (estilos me, vista e readonly) e uform_checklist para seleção múltipla com eventos onchange.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 1. checkbox simples (style: me)
	uform_check('chk_ativo', {
		style: 'me',
		label: 'Conta habilitada',
		value: 1,
		onchange: function(_nid, _status, _val){
			stdlib.set_html('chk_log', 'chk_ativo -> status=' + _status + ' value=' + _val);
		}
	});

	// 2. checkbox com icone (style: vista)
	uform_check('chk_ssl', {
		style: 'vista',
		label: 'Exigir conexão TLS/SSL',
		icon: 'lock',
		value: 0,
		onchange: function(_nid, _status, _val){
			stdlib.set_html('chk_log', 'chk_ssl -> status=' + _status + ' value=' + _val);
		}
	});

	// 3. checkbox somente leitura
	uform_check('chk_ro', {
		style: 'me',
		label: 'Política fixa (readonly)',
		value: 1,
		readonly: true
	});

	// 4. checklist com multiplos itens
	uform_checklist('chk_permissoes', {
		style: 'me',
		menu: {
			leitura: { label: 'Ler registros',     icon: 'zone' },
			escrita: { label: 'Gravar alterações', icon: 'zone-plus' },
			remocao: { label: 'Remover registros', icon: 'zone-minus' }
		},
		value: { leitura: 1, escrita: 1, remocao: 0 },
		onchange: function(_nid, _values){
			stdlib.set_html('chk_log', 'chk_permissoes -> ' + stdlib.debugobj(_values));
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; gap:28px; flex-wrap:wrap; align-items:flex-start;">
	<div style="display:flex; flex-direction:column; gap:10px;">
		<div style="font-size:11px; color:#666;">Checkboxes individuais</div>
		<div id="chk_ativo"></div>
		<div id="chk_ssl"></div>
		<div id="chk_ro"></div>
	</div>

	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">Checklist (uform_checklist)</div>
		<div id="chk_permissoes"></div>
	</div>
</div>

<div id="chk_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
