<?php
	// @title: Janela com IFRAME
	// @description: Janela sem botão fechar cujo HTML é substituído por um IFRAME no evento onload.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Janela com HTML substituido por IFRAME durante carregamento
	wide('win001', {
			minimize: true,
			maximize: true,
			closeable: false,
			style: 'emim',
			width: 400, height: 140, y: 20, x: 20,
			title: 'Janela win001 - janela com IFRAME dentro',
			icon: 'user',
			html: '<div id="tools_shell_content" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
			onload: function(){
				var _html = '';
				_html += '<iframe width="100%" height="100%" ';
				_html += 'style="margin: 0px;padding: 0px;outline: none;border: none;';
				_html += '" src="/web/samples/_shared/text-001.html?"></iframe>';
				stdlib.set_html('tools_shell_content', _html);
			}
		}
	);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- //@html-end -->
