<?php
	// @title: Estilo win7
	// @description: Guias no estilo win7 (Windows 7, estilo padrão): com ícones, guia fechável e guia especial; só com texto; e só com ícones.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// cada barra recebe a sua copia das guias
	var _tabs = function(){
		return {
			geral: { label: 'Geral', icon: 'gear-small', html: 'Conteúdo da guia Geral.' },
			rede: { label: 'Rede', icon: 'network-ethernet', html: 'Conteúdo da guia Rede.' },
			arquivo: { label: 'Arquivo', icon: 'document-code', html: 'Esta guia pode ser fechada.', closeable: 1 },
			alertas: { label: 'Alertas', icon: 'alert', html: 'Guia especial, para chamar a atenção.', special: 1 }
		};
	};

	// 1. icone e texto
	jstab('tab_full', { style: 'win7', height: 120, tabs: _tabs() });

	// 2. so' texto, com a segunda guia selecionada
	jstab('tab_text', { style: 'win7', height: 120, show_tab_icons: 0, selected: 'rede', tabs: _tabs() });

	// 3. so' icones
	jstab('tab_icons', { style: 'win7', height: 120, show_tab_icons: 2, tabs: _tabs() });

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack" style="max-width: 720px;">
	<div class="demo-card">
		<p class="demo-label">Ícone e texto</p>
		<div id="tab_full"></div>
	</div>
	<div class="demo-card">
		<p class="demo-label">Só texto (show_tab_icons: 0)</p>
		<div id="tab_text"></div>
	</div>
	<div class="demo-card">
		<p class="demo-label">Só ícones (show_tab_icons: 2)</p>
		<div id="tab_icons"></div>
	</div>
</div>

<!-- //@html-end -->
