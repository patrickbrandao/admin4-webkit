<?php
	// @title: Estilo graysetr
	// @description: Controle deslizante no estilo graysetr (cinza com o preenchimento invertido): valor gravado num campo, faixa com unidade e marcador trocado por ícone.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 1. valor gravado no campo indicado em setid
	jslider('sl_valor', {
		style: 'graysetr',
		width: 260,
		min: 0, max: 100, interval: 5, value: 40,
		setid: 'sl_campo'
	});

	// 2. faixa propria, com unidade depois do valor e nome para o minimo
	jslider('sl_faixa', {
		style: 'graysetr',
		width: 260,
		min: 0, max: 64, interval: 8, value: 16,
		postext: ' GB',
		labels: { 0: 'Sem limite' },
		onchange: function(_nid, _value){
			stdlib.set_html('sl_log', 'onchange: ' + _value + ' GB');
		}
	});

	// 3. icone no lugar do marcador
	jslider('sl_icone', {
		style: 'graysetr',
		width: 260,
		min: 0, max: 10, interval: 1, value: 7,
		icon: 'ball-black'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 520px;">
	<form class="demo-form" onsubmit="return false;">
		<label for="sl_campo">Valor (setid)</label>
		<div><input disabled type="text" id="sl_campo" name="sl_campo" value="" size="6"></div>
		<span>Porcentagem</span>
		<div id="sl_valor" style="min-height: 34px;"></div>
		<span>Memória</span>
		<div id="sl_faixa" style="min-height: 34px;"></div>
		<span>Com ícone</span>
		<div id="sl_icone" style="min-height: 34px;"></div>
	</form>
	<div class="demo-output" id="sl_log">Mova o controle de memória.</div>
</div>

<!-- //@html-end -->
