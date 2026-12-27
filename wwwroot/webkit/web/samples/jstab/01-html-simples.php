<?php
	// @title: Guias com HTML
	// @description: Guias com HTML cortado de um elemento da página, HTML inline, HTML instalado via onload e uma guia que pode ser fechada.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Tab com HTML simples
	jstab('jstab001', {
		style: 'win7',
		height: 140,
		width: '100%',
		tabs: {
			info: {
				label: 'Dados cadastrais',
				closeable: false, scroll: false,
				icon: 'user',
				html: stdlib.cut_html('sample1_html')
			},
			debug: {
				label: 'DEBUG',
				closeable: false, scroll: false,
				icon: 'user',
				html: '<pre>inline html</pre>'
			}
		}
	});

	// Tab com HTML simples via codigo e tab que pode ser fechada (deletada)
	jstab('jstab002', {
		style: "ie9",
		height: 100,
		width: '100%',
		tabs: {
			info: {
				label: 'Dados cadastrais',
				closeable: false, scroll: false,
				icon: 'hive-colors',
				html: '<div id="jstab002_tab_info_html"></div>',
				onload: function(){
					stdlib.set_html('jstab002_tab_info_html', 'HTML instalado via código');
				}
			},
			log: {
				label: 'Guia para fechar',
				closeable: true
			}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-grid">
	<div>
		<p class="demo-label">jstab001: HTML da página e HTML inline</p>
		<div id="jstab001"></div>
	</div>
	<div>
		<p class="demo-label">jstab002: HTML via onload e guia para fechar</p>
		<div id="jstab002"></div>
	</div>
</div>
<div id="sample1_html">
	<pre>HTML cortado 01</pre>
</div>

<!-- //@html-end -->
