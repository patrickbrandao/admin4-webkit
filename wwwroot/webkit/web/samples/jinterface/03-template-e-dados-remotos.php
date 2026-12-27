<?php
	// @title: Template e dados remotos
	// @description: Interface cujo template (template_engine) e dados (data_engine) são obtidos do servidor.
?>
<script language="javascript">

	var btn05;

	function widget_boot(){

//@script-start

	// Template cacheado, dados remotos
	btn05 = function (){
		var _pname = 'interface_005';
		var _tname = 'template_005';

		// - Acionar interface e obter dados remotos:
		jinterface({
			name: _pname,
			template: _tname,
			data: false,
			data_engine: {
				url: '/web/samples/jinterface/json-jinterface.php',
				edata: {
					module: 'data',
					console: '002'
				}
			},
			template_engine: {
				url: '/web/samples/jinterface/json-jinterface.php',
				edata: {
					module: 'test',
					console: '003'
				}
			},
			onload: function(_pname, _tname, _priv_data){
				stdlib.logit("btn05 - INTERFACE - ONLOAD, _pname=["+_pname+"] _tname=["+_tname+"] _priv_data=["+stdlib.debugobj(_priv_data)+"]");
			},
			onerror: function(_pname, _tname, _errno){
				stdlib.logit("btn05 - INTERFACE - ONERROR, _pname=["+_pname+"] _tname=["+_tname+"] _errno=["+_errno+"]");
			}

		});

		return;
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-note">O resultado de cada chamada aparece na janela de debug.</p>
<div class="demo-row">
	<button type="button" class="demo-button" id="btn05" onclick="btn05();">Buscar template e dados</button>
</div>

<!-- //@html-end -->
