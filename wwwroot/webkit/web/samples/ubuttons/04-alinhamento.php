<?php
	// @title: Alinhamento e separadores
	// @description: Barra de ferramentas com margem por botão, separador e botão alinhado à direita, nos estilos win7 e jadm.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Teste de alinhamento de botoes
	ubuttons('test01', {
		style: 'win7',
		menu: {
			add: { label: 'Adicionar', icon: 'user-plus' },
			edit: {
				label: 'Editar',
				icon: 'user-edit',
				status: 'disabled',
				_style: 'margin-left: 100px',
				margin_left: 60,
				margin_right: 0
			},
			history: { label: 'Histórico', icon: 'clipboard-task', status: 'disabled', },
			delete: { label: 'REMOVER', separator: 'before', icon: 'remove', align: 'right', status: 'disabled', }
		}
	});
	ubuttons('test02', {
		style: 'jadm',
		menu: {
			add: { label: 'Adicionar', icon: 'user-plus' },
			edit: { label: 'Editar', icon: 'user-edit', status: 'disabled', },
			history: { label: 'Histórico', icon: 'clipboard-task', status: 'disabled', },
			delete: { label: 'REMOVER', icon: 'remove', separator: 'before', align: 'right', status: 'disabled', }
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div class="demo-card demo-scroll" style="min-height: 70px;"><span id="test01"></span></div>
	<div class="demo-card demo-scroll" style="min-height: 70px;"><span id="test02"></span></div>
</div>

<!-- //@html-end -->
