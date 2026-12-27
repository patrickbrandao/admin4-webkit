<?php
	// @title: POST em intervalo contínuo
	// @description: Requisição POST repetida a cada 1s sem limite, com espera inicial de 0,5s.
?>
<script language="javascript">

	var eng3;
	var _nid3 = 0;

	function widget_boot(){

//@script-start

	eng3 = function (){
		return uajax("um3", {
			method: 'POST',
			datatype: 'html',
			domid: "m3",
			interval: 1,
			wait: 0.5,
			url: "/web/samples/uajax/uajax-content.php?tst=3",
			data: {console: "html"}
		});
	}

	// m3
	_nid3 = eng3();
	stdlib.logit("ENG 3 NID="+_nid3);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 640px;">
	<p class="demo-label">Resposta do servidor</p>
	<div class="demo-output" id="m3" style="margin: 0; min-height: 60px;">Aguardando...</div>
</div>

<!-- //@html-end -->
