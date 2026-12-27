<?php
	// @title: Prefixo padrão por componente
	// @description: Cada componente tem sua família padrão (icon_prefix). Com icon_prefix 'lu', icon:'save' vira Lucide; "sm:x" continua forçando smallicons.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// botoes com familia padrao Lucide (o nome vai sem "lu:")
	ubuttons('icons_btn_lu', {
		style: 'win7',
		icon_prefix: 'lu',
		menu: {
			s: {label: 'Salvar', icon: 'save'},
			r: {label: 'Atualizar', icon: 'refresh-cw'},
			d: {label: 'Excluir', icon: 'trash-2'},
			x: {label: 'Smallicons', icon: 'sm:add'}	// prefixo explicito vence o padrao
		}
	});

	// mesmos nomes com o padrao do estilo (smallicons)
	ubuttons('icons_btn_sm', {
		style: 'win7',
		menu: {
			s: {label: 'Salvar', icon: 'save'},
			r: {label: 'Atualizar', icon: 'refresh'},
			d: {label: 'Excluir', icon: 'delete'},
			x: {label: 'Lucide', icon: 'lu:plus'}
		}
	});

	// janela: o estilo define a familia padrao (wide_global.icon_prefix[estilo])
	// ou icon_prefix na propria janela
	wide('icons_wide_lu', {
		style: 'white',
		icon_prefix: 'lu',
		icon: 'settings',
		width: 300, height: 60,
		x: 20, y: 140,
		title: 'Janela com ícone Lucide',
		html: 'icon: "settings", icon_prefix: "lu"'
	});
	wide('icons_wide_sm', {
		style: 'white',
		icon: 'wrench',
		width: 300, height: 60,
		x: 360, y: 140,
		title: 'Janela com ícone smallicons',
		html: 'icon: "wrench" (padrão do estilo)'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-flow">
	<div class="demo-card">
		<p class="demo-label">icon_prefix: 'lu'</p>
		<div id="icons_btn_lu"></div>
	</div>
	<div class="demo-card">
		<p class="demo-label">icon_prefix: 'sm' (padrão)</p>
		<div id="icons_btn_sm"></div>
	</div>
</div>

<!-- //@html-end -->
