<?php
	// @title: Evento onchange
	// @description: Sliders redsetr e redset exibindo o valor, com rótulo e registro do evento onchange no log.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _r4 = jslider("s4", {
		width:300,
		domid: 's4',
		setid: 'slider_ev',
		style: "redsetr",
		show_value: true,
		min:1,
		value:1,
		interval: 10,
		max: 100,
		
		onchange: function(_n, _v){
			stdlib.logit(_n+" -=-=-=-=-=-=-=- S4 Changed: "+_v);
		}
	}); // _r4

	var _r5 = jslider("s5", {
		width:300,
		domid: 's5',
		setid: 'slider_ev',
		style: "redset",
		show_value: true,
		min: 0,
		value: 1,
		interval: 1,
		max: 100,
		labels: {
			0: 'Padrão'
		},

		onchange: function(_n, _v){
			stdlib.logit(_n+" -=-=-=-=-=-=-=- S5 Changed: "+_v);
		}
	}); // _r5

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<form class="demo-card demo-form" id="frm1" name="frm1" style="max-width: 520px;">
	<label for="slider_ev">Valor do slider</label>
	<div><input disabled type="text" id="slider_ev" name="slider_ev" value=""></div>
	<code>redsetr</code>
	<div id="s4" style="min-height: 34px;"></div>
	<code>redset</code>
	<div id="s5" style="min-height: 34px;"></div>
</form>

<!-- //@html-end -->
