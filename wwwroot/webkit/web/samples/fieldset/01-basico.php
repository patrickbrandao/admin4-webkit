<?php
	// @title: Fieldset básico
	// @description: O estilo de fieldset/legend é aplicado automaticamente ao HTML, sem chamar componente JS.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// fieldset nao requer componente: basta o HTML

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-note">O uso de fieldset não requer componente. Basta escrever o HTML: o estilo é aplicado automaticamente.</p>
<div class="demo-card">
	<fieldset style="width: 400px; max-width: 90%; margin: 0 0 20px 0;">
		<legend>
			<span class="uform_legend_icon sm-user"></span>
			<span class="uform_legend_text">Cliente</span>
		</legend>
		O rato roeu a roupa do rei de Roma, rainha raivosa rasgou o resto.
	</fieldset>
	<fieldset style="width: 500px; max-width: 90%; margin: 0;">
		<legend>
			<span class="uform_legend_icon sm-user"></span>
			<span class="uform_legend_text">Cliente com quadro interno</span>
		</legend>
		<div style="padding: 6px 10px; border: 1px solid #ccc; border-radius: 10px;">
			O rato roeu a roupa do rei de Roma, rainha raivosa rasgou o resto.
		</div>
	</fieldset>
</div>

<!-- //@html-end -->
