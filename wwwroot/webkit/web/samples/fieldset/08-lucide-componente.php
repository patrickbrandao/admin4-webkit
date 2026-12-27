<?php
	// @title: Lucide: componente JS
	// @description: Ícones Lucide na legenda com fieldset(): prefixo "lu:" no nome ou icon_prefix "lu" para usar só o nome; "sm:x" continua valendo.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// prefixo no nome
	fieldset('fs_lu_1', {
		icon: 'lu:network', label: 'Interface de rede (lu:network)',
		style: { margin: 10 }, html: 'eth0 - 192.168.0.123/24'
	});

	// familia padrao Lucide: o nome vai sem prefixo
	fieldset('fs_lu_2', {
		icon_prefix: 'lu', icon: 'shield', label: 'Firewall (icon_prefix: lu)',
		style: { margin: 10 }, html: '12 regras ativas'
	});

	// prefixo explicito vence o padrao
	fieldset('fs_lu_3', {
		icon_prefix: 'lu', icon: 'sm:user', label: 'Smallicons no meio (sm:user)',
		style: { margin: 10 }, html: 'Ícone PNG com icon_prefix lu'
	});

	// trocar icone e legenda depois de criado, pelos ids fd_<nid>_*
	var _nid = fieldset('fs_lu_4', {
		icon: 'lu:lock', label: 'Bloqueado',
		style: { margin: 10 }, html: '<div id="fs_lu_btn"></div>'
	});
	var _open = false;
	ubuttons('fs_lu_btn', {
		style: 'win7', icon_prefix: 'lu',
		menu: { t: {label: 'Alternar', icon: 'refresh-cw'} },
		onclick: function(){
			_open = !_open;
			stdlib.getdom('fd_'+_nid+'_icon').className = 'uform_legend_icon ' + stdlib.icon_class(_open ? 'lu:lock-open' : 'lu:lock');
			stdlib.set_html('fd_'+_nid+'_label', _open ? 'Liberado' : 'Bloqueado');
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<div id="fs_lu_1"></div>
	<div id="fs_lu_2"></div>
	<div id="fs_lu_3"></div>
	<div id="fs_lu_4"></div>
</div>

<!-- //@html-end -->
