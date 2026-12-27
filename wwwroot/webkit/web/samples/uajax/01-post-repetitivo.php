<?php
	// @title: POST repetitivo com timeout
	// @description: Requisição POST repetida 40 vezes a cada 0,5s, com timeout e callbacks de timeout, retry, fim e destruição.
?>
<script language="javascript">

	var eng1;
	var _nid1 = 0;

	function widget_boot(){

//@script-start

	eng1 = function(){
		return uajax("um1", {
			method: 'POST',
			datatype: 'html',
			domid: "m1",
			interval: 0.5,
			timeout: 2,
			repeat: 40,
			url: "/web/samples/uajax/uajax-content.php?tst=1",
			data: {
				console: "time",
				user: "patolino"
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
	}

	// m1
	_nid1 = eng1();
	stdlib.logit("ENG 1 NID="+_nid1);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 640px;">
	<p class="demo-label">Resposta do servidor</p>
	<div class="demo-output" id="m1" style="margin: 0; min-height: 60px;">Aguardando...</div>
</div>

<!-- //@html-end -->
