<?php
	// @title: GET com retentativas
	// @description: Requisição GET única (interval 0) com timeout de 2s, até 4 retentativas e espera inicial.
?>
<script language="javascript">

	var eng2;
	var _nid2 = 0;

	function widget_boot(){

//@script-start

	eng2 = function (){
		return uajax("um2", {
			method: 'GET',
			datatype: 'html',
			domid: "m2",
			interval: 0,
			timeout: 2,
			retries: 4,
			wait: 0.9,
			url: "/web/samples/uajax/uajax-content.php?tst=2",
			data: {console: "json"}
		});
	}

	// m2
	_nid2 = eng2();
	stdlib.logit("ENG 2 NID="+_nid2);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 640px;">
	<p class="demo-label">Resposta do servidor</p>
	<div class="demo-output" id="m2" style="margin: 0; min-height: 60px;">Aguardando...</div>
</div>

<!-- //@html-end -->
