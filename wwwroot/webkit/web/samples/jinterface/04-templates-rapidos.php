<?php
	// @title: Carga rápida de templates
	// @description: Obtém vários templates de uma vez apontando jinterface_template_pull() direto para os arquivos .js.
	// @debug: 1
?>
<script language="javascript">

	var btn06;

	function widget_boot(){

//@script-start

	// Carregar templates rapidos
	btn06 = function (){

		// Solicitar interfaces
		var interface_template_fast = function(_template){
			jinterface_template_pull(
				_template,
				{
					url: '/web/samples/jinterface/json-jinterface-'+_template+'.js'
				}
			);
		}

		// * Linhas de interface
		interface_template_fast('test_004');
		// * Formas estáticas
		interface_template_fast('test_005');

	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-note">O resultado de cada chamada aparece na janela de debug.</p>
<div class="demo-row">
	<button type="button" class="demo-button" id="btn06" onclick="btn06();">Baixar todos os templates</button>
</div>

<!-- //@html-end -->
