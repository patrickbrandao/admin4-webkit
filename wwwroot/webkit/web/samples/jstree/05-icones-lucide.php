<?php
	// @title: Ícones Lucide
	// @description: Com icon_prefix 'lu' os nomes sem prefixo são ícones Lucide (SVG); icon_open troca o ícone da pasta aberta.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree('tree7', {
		title: 'Projeto',
		icon: 'package',
		icon_prefix: 'lu',
		style: 'simple',
		expand: true,
		onclick: function(nid, item_id, item_obj){},
		menu: {
			src:    {label: 'src',          icon: 'folder', icon_open: 'folder-open'},
			js:     {label: 'js',           icon: 'folder', icon_open: 'folder-open', parent: 'src'},
			index:  {label: 'index.js',     icon: 'file-code',  parent: 'js'},
			util:   {label: 'util.js',      icon: 'file-code',  parent: 'js'},
			img:    {label: 'imagens',      icon: 'folder', icon_open: 'folder-open', parent: 'src'},
			logo:   {label: 'logo.svg',     icon: 'file-image', parent: 'img'},
			foto:   {label: 'foto.png',     icon: 'image',      parent: 'img'},
			docs:   {label: 'docs',         icon: 'folder', icon_open: 'folder-open'},
			manual: {label: 'manual.txt',   icon: 'file-text',  parent: 'docs'},
			conf:   {label: 'Configuração', icon: 'settings'},
			chave:  {label: 'Chave',        icon: 'key'}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="tree7"></div></div>

<!-- //@html-end -->
