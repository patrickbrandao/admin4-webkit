<?php
	// @title: Controle por código
	// @description: Trocar o tamanho dos ícones com a árvore pronta (jtree_set_icon_size), abrir e fechar pastas e destacar um item.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jtree('jtree4', {
		title: 'Projeto',
		icon: 'package',
		icon_prefix: 'lu',
		icon_size: 18,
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

<p class="demo-row">
	Ícones: <input type="range" min="12" max="48" value="18"
		oninput="jtree_set_icon_size('jtree4', this.value); document.getElementById('size4').innerHTML = this.value + 'px';" />
	<span id="size4">18px</span>
</p>
<p class="demo-row">
	<button type="button" class="demo-button" onclick="jtree_open_all('jtree4');">Abrir todas</button>
	<button type="button" class="demo-button" onclick="jtree_close_all('jtree4');">Fechar todas</button>
	<button type="button" class="demo-button" onclick="jtree_toggle('jtree4', 'docs');">Alternar docs</button>
	<button type="button" class="demo-button" onclick="jtree_select('jtree4', 'logo');">Destacar logo.svg</button>
	<button type="button" class="demo-button" onclick="jtree_unselect('jtree4');">Remover destaque</button>
</p>
<div class="demo-card demo-tree">
	<div id="jtree4"></div>
</div>

<!-- //@html-end -->
