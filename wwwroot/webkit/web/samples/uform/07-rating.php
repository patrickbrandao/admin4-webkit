<?php
	// @title: Avaliação (uform_rating)
	// @description: Controle de avaliação por estrelas uform_rating (cada estrela vale 2 pontos, com meia estrela): 5 estrelas, 10 estrelas e exibição estática (uform_rating_static).
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// cada estrela vale 2 pontos: max 10 = 5 estrelas, com meia estrela
	// 1. 5 estrelas interativo
	uform_rating('rat_5', {
		max: 10,
		value: 7,
		onchange: function(_nid, _val){
			stdlib.set_html('rat_log', 'rat_5 -> nota=' + _val + ' / 10');
		}
	});

	// 2. 10 estrelas interativo
	uform_rating('rat_10', {
		max: 20,
		value: 13,
		onchange: function(_nid, _val){
			stdlib.set_html('rat_log', 'rat_10 -> nota=' + _val + ' / 20');
		}
	});

	// 3. exibicao estatica (somente leitura)
	stdlib.set_html('rat_static', uform_rating_static({ max: 10, value: 8 }));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; flex-direction:column; gap:16px;">
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">1. 5 estrelas (max: 10)</div>
		<div id="rat_5"></div>
	</div>

	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">2. 10 estrelas (max: 20)</div>
		<div id="rat_10"></div>
	</div>

	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">3. Estático (uform_rating_static)</div>
		<div id="rat_static"></div>
	</div>
</div>

<div id="rat_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
