<?php
	// @title: Seletor de cor
	// @description: Menu do módulo color que grava a cor escolhida no campo de texto indicado em setid.
	// @stage: 320
?>
<script language="javascript">

	var color_menu;

	function widget_boot(){

//@script-start

	color_menu = function(){
		jsmenu('mc', {
			style: 'win7',
			type: 'color',
			module: 'color',
			menu: {
				a: {label: 'Primeira', icon: 'robot'},
				b: {label: 'Segunda', icon: 'alert'},
				c: {label: 'Terceira', icon: 'backup'},
				d: {label: 'Quarta', icon: 'drink'},
				e: {label: 'Delete', icon: 'edit', separator: 'before'}
			},
			position: 'xmme0',
			align: 'right',
			valign: 'bottom',
			setid: "colortxt"
		});

	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit demo-form">
	<label for="colortxt">Cor</label>
	<div id="xmme0"><input type="text" id="colortxt" name="colortxt" value="" placeholder="Clique para escolher" onclick="color_menu();" style="width: 160px;"></div>
</div>

<!-- //@html-end -->
