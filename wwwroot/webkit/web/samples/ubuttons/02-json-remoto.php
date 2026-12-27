<?php
	// @title: Botões via JSON remoto
	// @description: Lista de botões carregada de um endpoint JSON (loadmethod json), nos estilos win7 e yoo.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons("sample02", {
		title: "Menu remoto",
		style: 'win7',
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click REMOTE nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		},
		loadmethod: 'json',
		url: '/web/samples/ubuttons/json-ubuttons.php'
	});

	ubuttons("sample04", {
		style: 'yoo',
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click universal nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		},
		loadmethod: 'json',
		url: '/web/samples/ubuttons/json-ubuttons.php'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div class="demo-card demo-scroll" style="min-height: 60px; text-align: right;"><span id="sample02"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 140px; text-align: right;"><span id="sample04"></span></div>
</div>

<!-- //@html-end -->
