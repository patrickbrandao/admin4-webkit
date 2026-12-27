<?php
	// @title: Ícones Lucide de 20px
	// @description: icon_size define o lado do ícone; altura da linha, recuo e texto acompanham. Com icon_prefix 'lu' as pastas sem ícone usam as do Lucide.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jtree('jtree2', {
		title: 'Projeto',
		icon: 'package',
		icon_prefix: 'lu',
		icon_size: 20,
		expand: true,
		menu: {
			src:    {label: 'src'},
			js:     {label: 'js',           parent: 'src'},
			index:  {label: 'index.js',     parent: 'js',  icon: 'file-code'},
			util:   {label: 'util.js',      parent: 'js',  icon: 'file-code'},
			img:    {label: 'imagens',      parent: 'src'},
			logo:   {label: 'logo.svg',     parent: 'img', icon: 'file-image'},
			docs:   {label: 'docs'},
			manual: {label: 'manual.txt',   parent: 'docs', icon: 'file-text'},
			outro:  {label: 'sem ícone',    parent: 'docs'},
			conf:   {label: 'Configuração', icon: 'settings'},
			chave:  {label: 'Chave',        icon: 'key'}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="jtree2"></div></div>

<!-- //@html-end -->
