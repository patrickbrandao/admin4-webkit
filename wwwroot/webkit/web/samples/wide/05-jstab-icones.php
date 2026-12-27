<?php
	// @title: Abas com ícones
	// @description: Janela com jstab cujas abas exibem ícones.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Janela com tabs com icones
	wide('win004', {
			minimize: true,
			maximize: true,
			style: 'emim',
			width: 400, height: 100, y: 20, x: 20,
			title: 'Janela win004',
			icon: 'tree-blue',
			html: '<div id="win004_tab"></div>',
			onload: function(){
				jstab('win004_tab',{
					style:'win7',
					tabs:{
						a1:{ label:'Config', html:'<div id="win004_t1"></div>', icon: 'world-blue' },
						a2:{ label:'Options', html:'<div id="win004_t2"></div>', icon: 'vm-vport' }
					}
				});

			}

		}
	);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- //@html-end -->
