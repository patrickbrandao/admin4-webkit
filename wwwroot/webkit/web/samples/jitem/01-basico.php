<?php
	// @title: Itens arrastáveis
	// @description: Dois jitem circulares arrastáveis (um com animação e eventos onmove/onmoved) sobre uma janela wide, testando o eixo z.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

		wide('test', {
			title: 'Janela de exemplo, teste eixo z',
			position: 'tr',
			style: 'dmim',
			width: 400,
			height: 100,
			scroll: false,
			icon: 'user-white',
			html: 'teste wide'
		});


		jitem('pos1', {
			x: 100, y: 100,
			style: 'circle',
			x_wstyle: 'border: 2px solid #ddd; background-color: rgba(255,255,255,0.1);',
			wstyle: 'border: 2px dashed rgb(255, 128, 0); background-color: rgba(255,255,255,0.1); animation: jitem_spin 4s linear infinite;',
			width: 30,
			height: 30,
			scroll: false,
			onmove: function(_nid, _x, _y){
				stdlib.set_html('info', "moving "+_nid+" to "+_x+"/"+_y);
			},
			onmoved: function(_nid, _x, _y){
				stdlib.set_html('info', "moved "+_nid+" to "+_x+"/"+_y);
			},

		});

		jitem('pos2', {
			x: 400, y: 100,
			style: 'circle',
			width: 40,
			height: 40,
			scroll: false
		});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- posicao do item durante o arraste (eventos onmove/onmoved) -->
<p class="demo-note">Arraste os círculos: a posição do tracejado aparece aqui.</p>
<div class="demo-output" id="info"></div>

<!-- //@html-end -->
