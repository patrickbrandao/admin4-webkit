<?php
	// @title: Template local, dados remotos
	// @description: Registra um template com jinterface_template_add() e aciona a interface buscando os dados no servidor (data_engine).
?>
<script language="javascript">

	var btn04;

	function widget_boot(){

//@script-start

	// Template cacheado, dados remotos
	btn04 = function (){
		var _pname = 'interface_004';
		var _tname = 'test_004';

		// Template test_004 para o cache:
		var _template = {
			onload: false,
			onunload: false,
			ttl: 5,
			onload: function(_pname, _template, _priv_data){
				stdlib.logit("btn04 - TEST 004 - TEMPLATE - ONLOAD, _pname="+_pname+" interface="+_template);
			},
			onregister: function(_pname, _template){
				stdlib.logit("btn04 - TEST 004 - TEMPLATE - ONREGISTER _pname="+_pname);
			},
			onunregister: function(_pname, _template){
				stdlib.logit("btn04 - TEST 004 - TEMPLATE - ONUNREGISTER _pname="+_pname);
			}
		};
		jinterface_template_add(_tname, _template);

		// - Acionar interface e obter dados remotos:
		jinterface({
			name: _pname,
			template: _tname,
			data: false,
			data_engine: {
				url: '/web/samples/jinterface/json-jinterface.php',
				edata: {
					module: 'test',
					console: '002'						
				}
			},
			onload: function(_pname, _tname, _priv_data){
				stdlib.logit("btn04 - INTERFACE - ONLOAD, _pname=["+_pname+"] _tname=["+_tname+"] _priv_data=["+stdlib.debugobj(_priv_data)+"]");
			},
			onerror: function(_pname, _tname, _errno){
				stdlib.logit("btn04 - INTERFACE - ONERROR, _pname=["+_pname+"] _tname=["+_tname+"] _errno=["+_errno+"]");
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
	<button type="button" class="demo-button" id="btn04" onclick="btn04();">Registrar template e buscar dados</button>
</div>

<!-- //@html-end -->
