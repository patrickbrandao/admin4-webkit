<?php
	// @title: Botão estático
	// @description: Gera o HTML de um botão avulso com ubuttons_static() e o insere num elemento.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	stdlib.set_html('static', ubuttons_static("win7", "Teste", "user-white", "alert(1)"));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="static"></div>

<!-- //@html-end -->
