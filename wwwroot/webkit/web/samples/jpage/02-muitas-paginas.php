<?php
	// @title: Muitas páginas
	// @description: Com muitas páginas, a propriedade inline limita quantos números aparecem em volta da página atual.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jpage('pag_many', {
		style: 'win7',
		total: 2000, limit: 20, pages: 100, page: 50,
		inline: 8,
		onclick: function(_nid, _to, _from){
			stdlib.set_html('pag_log', 'da página ' + _from + ' para a ' + _to);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 560px;">
	<div id="pag_many" style="display: flow-root;"></div>
	<div class="demo-output" id="pag_log">Página 50 de 100.</div>
</div>

<!-- //@html-end -->
