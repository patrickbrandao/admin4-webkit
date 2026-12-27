<?php
	// @title: Abas com tabela
	// @description: Janela com jstab; a primeira aba cria um jtable no seu próprio onload.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('win005', {
			minimize: true,
			maximize: true,
			style: 'dmim',
			width: 400, height: 200, y: 20, x: 20,
			title: 'Janela win005',
			icon: 'tick-white',
			html: '<div id="win005_tabs"></div>',
			onload: function(){
				jstab('win005_tabs',{
					style:'win7',
					tabs:{
						a1:{
							label:'Table 1',
							html:'<div id="win005_t1"></div>',
							icon: 'wand',
							onload: function(){
								jtable("win005_t1", {
									style: 'win7',
									show_selector: false,
									cols:{
										user: {label:"User", icon:"user-white"},
										pass: {label:"Password", icon:"star"}
									},
									list: {
										1:{user:'pato1',pass:'123'},
										2:{user:'pato2',pass:'123'},
										3:{user:'pato3',pass:'123'}
									}
								});
							}
						},
						a2:{
							label:'Vazio',
							html:'<div id="win005_t2"></div>'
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
