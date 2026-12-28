<?php
	// @title: Fundo de página
	// @description: A malha de contornos fica atrás do conteúdo, mais forte no canto superior direito, com algumas células acesas e um grupo de células grandes. O fundo não recebe cliques.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('page_back', {
		style: 'honeycomb',
		type: 'pattern',
		height: '100%'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="position:relative;min-height:520px;overflow:hidden;background:#0E1114;color:#E9ECEE;">
	<div id="page_back" style="position:absolute;top:0;left:0;right:0;bottom:0;"></div>
	<div style="position:relative;max-width:620px;padding:72px 48px;">
		<div style="font-size:30px;font-weight:700;line-height:36px;letter-spacing:-.03em;">Medições da comunidade</div>
		<div style="margin-top:12px;color:#A7B0B8;font-size:15px;line-height:23px;">O conteúdo da página fica por cima da malha, em um elemento com <code>position: relative</code>.</div>
		<div style="margin-top:32px;border-top:1px solid #262E36;font:13px/44px ui-monospace,Menlo,Consolas,monospace;">
			<div style="display:flex;justify-content:space-between;border-bottom:1px solid #1C2329;"><span>Placa A, 24 GB</span><span>243,9 tok/s</span></div>
			<div style="display:flex;justify-content:space-between;border-bottom:1px solid #1C2329;"><span>Placa B, 16 GB</span><span>162,0 tok/s</span></div>
			<div style="display:flex;justify-content:space-between;border-bottom:1px solid #1C2329;"><span>Placa C, 8 GB</span><span>40,4 tok/s</span></div>
		</div>
	</div>
</div>

<!-- //@html-end -->
