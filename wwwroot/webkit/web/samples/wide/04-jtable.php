<?php
	// @title: Janela com tabela estática
	// @description: Janela contendo um jtable alimentado por uma lista JSON estática.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Janela com tabela de json estatico
	wide('win003', {
			style: 'dmim',
			width: 400, height: 140, y: 20, x: 20,
			title: 'Janela win003',
			icon: 'twitter',
			html: '<div id="win003_table"></div>',
			onload: function(){
				jtable("win003_table", {
					style: 'win7',
					cols:{
						user: {label:"User", icon:"user-white"},
						pass: {label:"Password", icon:"key"}
					},
					list: {
						1:{user:'pato1',pass:'123'},
						2:{user:'pato2',pass:'123'},
						3:{user:'pato3',pass:'123'},
						4:{user:'pato4',pass:'123'},
						5:{user:'pato5',pass:'123'},
						6:{user:'pato6',pass:'123'},
						7:{user:'pato7',pass:'123'},
						8:{user:'pato8',pass:'123'},
						9:{user:'pato9',pass:'123'},
						10:{user:'patoa',pass:'123'},
						11:{user:'patob',pass:'123'},
						12:{user:'patoc',pass:'123'},
						13:{user:'patod',pass:'123'},
						14:{user:'patoe',pass:'123'},
						15:{user:'patof',pass:'123'},
						16:{user:'patog',pass:'123'},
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
