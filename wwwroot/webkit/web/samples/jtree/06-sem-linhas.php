<?php
	// @title: Sem linhas
	// @description: use_lines false remove as linhas pontilhadas; row_height e font_size ajustam espaçamento e texto.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jtree('jtree6', {
		title: 'Projeto',
		icon: 'package',
		icon_prefix: 'lu',
		icon_size: 18,
		row_height: 28,
		font_size: 13,
		use_lines: false,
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

<div class="demo-card demo-tree"><div id="jtree6"></div></div>

<!-- //@html-end -->
