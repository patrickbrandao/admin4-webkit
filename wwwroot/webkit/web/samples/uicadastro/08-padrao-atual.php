<?php
	// @title: Diferença entre padrão e atual
	// @description: Compara a configuração de partida com a que está em uso: o rowtemplate pinta de amarelo as linhas em que os dois valores diferem e o ícone de cada célula sai do próprio valor. A tabela só atualiza pelo botão.
	// @stage: 560
	// Tela de origem: admin4-network, jrpc/ethernet_resources.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// icone de acordo com o valor do recurso
	var _state = function(_value){
		var _icons = { 'not-set': 'ball-black', 'on': 'play-green', 'on-fixed': 'play-blue', 'off': 'stop-red', 'off-fixed': 'stop-red' };
		if(!_icons[_value]) return _value;
		return '<span class="jtable_text jtable_icon '+stdlib.icon_class(_icons[_value], 'sm')+'">'+_value+'</span>';
	};

	wide('resources', {
		title: 'Recursos da placa eth0', icon: 'pci',
		width: 640, min_width: 500,
		height: 440, min_height: 200,
		html: '<div id="resources_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('resources_tab', {
				style: 'win7',
				tabs: {
					main: {
						label: 'Recursos', icon: 'wizard',
						html:
							'<div id="resources_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>'+
							'<div class="jtable_frame" style="top:26px;"><div id="resources_list"></div></div>',
						onload: function(){
							ubuttons('resources_btns', {
								style: 'win7',
								menu: {
									refresh: { label: 'Atualizar', icon: 'refresh-blue', onclick: function(){ jtable_refresh('resources_list'); } }
								}
							});
							jtable('resources_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'resources' },
								interval: 0, selmode: 1, index: 'attr', orderby: 'attr',
								cols: {
									attr: { label: 'Recurso', icon: 'pci', fix_image: 'pci' },
									startup: { label: 'Padrão', icon: 'wrench-blue', width: 120 },
									running: { label: 'Atual', icon: 'play-green', width: 120 }
								},
								rowtemplate: function(_nid, _row_id, _row){
									return (_row.running==_row.startup ? {} : { style: 'background-color:#fafac0;' });
								},
								celltemplate: {
									startup: function(_nid, _row_id, _row){ return _state(_row.startup); },
									running: function(_nid, _row_id, _row){ return _state(_row.running); }
								}
							});
						}
					}
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- a janela e o conteudo sao criados pelo javascript -->

<!-- //@html-end -->
