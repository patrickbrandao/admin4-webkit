<?php
	// @title: Template remoto em cache
	// @description: Baixa o template test_001 (jinterface_template_pull) e o reutiliza do cache em duas interfaces com dados locais; execute o botão 03 primeiro.
?>
<script language="javascript">

	var btn01, btn02, btn03;

	function widget_boot(){

//@script-start

	// Apenas obter template remotamente
	btn03 = function (){
		jinterface_template_pull('test_001', {
			method: 'POST',
			datatype: 'json',
			interval: 0,
			timeout: 1,
			repeat: 40,
			url: "/web/samples/jinterface/json-jinterface.php",
			data: {
				module: 'test',
				console: "001",
				user: "jorginho"
			},
			ontimeout: function(){
				stdlib.logit("timeout atingido :-(");
			},
			onretry: function(){
				stdlib.logit("tentando novamente...");
			},
			onrepeatover: function(){
				stdlib.logit('repeat over!!!');
			},
			ondestroy: function(){
				stdlib.logit("detroy function!!");
			}
		});

		return;
	}

	// Interface com template e dados anexados
	btn01 = function (){
		jinterface({
			name: 'ps001',
			template: 'test_001',
			_template: {
				onload: false,
				onunload: false,
				ttl: 50,
				onload: function(_ps, _template, _priv_data){
					stdlib.logit("O rato roeu a roupa do rei de roma");
					stdlib.logit("ps="+_ps);
					stdlib.logit("_template="+_template);
					stdlib.logit("_priv_data="+stdlib.debugobj(_priv_data));
				}
			},
			data: {
				name: 'Patolino',
				age: 39
			},
			onload: function(_ps, _template, _priv_data){
				stdlib.logit("PROCESS ONLOAD, ps=["+_ps+"] _template=["+_template+"] _priv_data=["+stdlib.debugobj(_priv_data)+"]");
			}

		});

		return;
	}

	// Interface com referencia a template pre-carregado
	btn02 = function (){
		jinterface({
			name: 'ps002',
			template: 'test_001',
			data: {
				name: 'Jorginho',
				age: 21
			},
			onload: function(_ps, _template, _priv_data){
				stdlib.logit("PROCESS JORGINHO ONLOAD, ps=["+_ps+"] _template=["+_template+"] _priv_data=["+stdlib.debugobj(_priv_data)+"]");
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
	<button type="button" class="demo-button" id="btn03" onclick="btn03();">1. Baixar template</button>
	<button type="button" class="demo-button" id="btn01" onclick="btn01();">2. Interface com template próprio</button>
	<button type="button" class="demo-button" id="btn02" onclick="btn02();">3. Interface com template do cache</button>
</div>

<!-- //@html-end -->
