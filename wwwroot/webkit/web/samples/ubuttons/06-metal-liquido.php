<?php
	// @title: Metal líquido
	// @description: Estilo metal: pílulas e círculos com borda de metal líquido animada (portado do MetalFx do MinUI), presets chromatic/silver/gold, temas escuro e claro.
	// @debug: 0
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// escuro, preset chromatic (padrao); botao sem label vira circulo
	ubuttons('metal_dark', {
		style: 'metal',
		metal_theme: 'dark',
		menu: {
			up:   {label: 'Upgrade to Pro'},
			srv:  {label: 'Servidores', icon: 'server'},
			send: {label: '', icon: 'arrow-090', description: 'Enviar'},
			off:  {label: 'Desativado', status: 'disabled'}
		},
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("metal click btn_id="+btn_id, true);
		}
	});

	// os tres presets no escuro
	ubuttons('metal_silver', { style: 'metal', metal_theme: 'dark', metal_preset: 'silver', menu: { a: {label: 'Silver'}, b: {label: '', icon: 'plus'} } });
	ubuttons('metal_gold',   { style: 'metal', metal_theme: 'dark', metal_preset: 'gold',   menu: { a: {label: 'Gold'},   b: {label: '', icon: 'plus'} } });

	// claro
	ubuttons('metal_light', {
		style: 'metal',
		metal_theme: 'light',
		title: 'Tema claro:',
		menu: {
			a: {label: 'Chromatic'},
			b: {label: 'Salvar', icon: 'disk'},
			c: {label: '', icon: 'arrow-090'}
		}
	});
	ubuttons('metal_light_gold', { style: 'metal', metal_theme: 'light', metal_preset: 'gold', metal_strength: 0.8, menu: { a: {label: 'Gold, strength 0.8'} } });

	// botao estatico
	stdlib.set_html('metal_static', ubuttons_static('metal', 'Botão estático', '', "alert('metal')"));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="background:#070707; padding:28px 24px; border-radius:12px; color-scheme:dark;">
	<div id="metal_dark"></div>
	<div style="display:flex; gap:24px; margin-top:16px;">
		<div id="metal_silver"></div>
		<div id="metal_gold"></div>
	</div>
	<div id="metal_static" style="margin-top:16px;"></div>
</div>

<div style="background:#f4f4f4; padding:28px 24px; border-radius:12px; margin-top:16px;">
	<div id="metal_light"></div>
	<div id="metal_light_gold" style="margin-top:16px;"></div>
</div>

<!-- //@html-end -->
