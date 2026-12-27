<?php
	// @title: Janela com abas
	// @description: Janelas (redimensionável ou não) contendo um componente jstab criado no onload.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Janela com jstab
	wide('win002', {
			minimize: true,
			maximize: true,
			closeable: false,
			resizable: false,
			style: 'emim',
			width: 400, height: 140, y: 20, x: 20,
			title: 'Janela win002',
			icon: 'universal',
			html: '<div id="tab002"></div>',
			onload: function(){
				jstab('tab002',{
					style:'win7',
					tabs:{
						a1:{ label:'Config', html:'<div id="a1h">Guia 1, janela não redimensionável</div>' },
						a2:{ label:'Options', html:'<div id="a2h">Aba 2</div>' }
					}
				});
			}
		}
	);

	wide('win006', {
			minimize: true,
			maximize: true,
			style: 'emim',
			width: 400, height: 200, y: 20, x: 460,
			title: 'Janela win006',
			icon: 'panic',
			html: '<div id="x5h"></div>',
			onload: function(){

				jstab('x5h',{
					style:'win7',
					tabs:{
						a1:{
							label:'Config',
							html:'<div id="a1h"></div>'
						},
						a2:{
							label:'Options',
							html:'<div id="a2h"></div>'
						}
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
