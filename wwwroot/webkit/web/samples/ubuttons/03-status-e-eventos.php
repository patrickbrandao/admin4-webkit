<?php
	// @title: Status e eventos por botão
	// @description: Botões com status (default, disabled, cancel), descrição, estilo, visibilidade e onclick próprio, nos estilos win7, simple e yoo.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons("sample03", {
		style: 'win7',
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click universal nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		},
		menu: {
			'ok': {
				label: "OK",
				icon: 'rightblue',
				status: 'default',
				style: 'color: red',
				description: "Concluir tarefa",
				onclick: function(nid, btn_id, btn_obj){
					stdlib.debug("Click BTN nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
					return(false);
				}
			},
			'cancel': {
				label: 'Cancelar',
				description: 'Cancelar tarefa'
			},
			'apply': {
				label: 'Aplicar',
				icon: 'user-thief',
				status: 'disabled',
				description: 'Aplicar alterações imediatamente'
			},
			'normal': {
				label: 'Nada',
				icon: 'user',
				description: 'Aplicar alterações imediatamente'
			},
			'df': {
				label: 'Padrão',
				icon: 'user',
				status: 'default',
				description: 'Aplicar alterações imediatamente',
				visible: false
			}
		}
	});


	ubuttons("sample05", {
		style: 'simple',
		title: "Sample 05",
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click universal nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		},
		menu: {
			'ok': {
					label: "OK",
					icon: 'rightblue',
					status: 'default',
					style: 'color: red',
					description: "Concluir tarefa",
					onclick: function(nid, btn_id, btn_obj){
						stdlib.debug("Click BTN nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
						return(false);
					}
				},
			'cancel': {
					label: 'Cancelar',
					description: 'Cancelar tarefa'
				},
			'apply': {
					label: 'Aplicar',
					icon: 'user-thief',
					status: 'disabled',
					description: 'Aplicar alterações imediatamente'
					},
			'normal': {
					label: 'Nada',
					icon: 'user',
					description: 'Aplicar alterações imediatamente'
					}


			}
	});


	ubuttons("sample06", {
		style: 'yoo',
		title: "Escolha o setor desejado",
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click universal nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		},
		menu: {
			'open': {
					label: "Abrir pacotes",
					icon: 'boxpaper-open-blue',
					status: 'default',
					style: 'color: red'
				},
			'webfind': {
					label: 'Procurar',
					description: 'Procurar na internet',
					icon: 'web'
				},
			'comprar': {
					label: 'Comprar',
					icon: 'bag-blue',
					status: 'disabled',
					description: 'Comprar tudo'
					},
			'normal': {
					label: 'Nada',
					icon: 'user',
					description: 'Aplicar alterações imediatamente'
					}

			}
	});

	ubuttons("sample07", {
		style: 'simple',
		title: "Escolha o setor desejado",
		onclick: function(nid, btn_id, btn_obj){
			stdlib.debug("Click universal nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
		},
		menu: {
			'ok': {
					label: "OK",
					icon: 'robot',
					status: 'default',
					style: '',
					description: "Concluir tarefa",
					onclick: function(nid, btn_id, btn_obj){
						stdlib.debug("Click BTN nid="+nid+" btn_id="+btn_id+" btn_obj="+stdlib.debugobj(btn_obj), true);
						return(false);
					}
				},
			'cancel': {
					icon: 'cents',
					status: 'cancel',
					label: 'Cancelar',
					description: 'Cancelar tarefa'
				},
			'apply': {
					label: 'Aplicar',
					icon: 'user-thief',
					status: 'disabled',
					description: 'Aplicar alterações imediatamente'
					},
			'normal': {
					label: 'Nada',
					icon: 'user',
					description: 'Aplicar alterações imediatamente'
					}

			}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div class="demo-card demo-scroll" style="min-height: 70px; text-align: right;"><span id="sample03"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 70px; text-align: right;"><span id="sample05"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 160px; text-align: right;"><span id="sample06"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 70px; text-align: right;"><span id="sample07"></span></div>
</div>

<!-- //@html-end -->
