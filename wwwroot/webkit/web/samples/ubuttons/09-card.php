<?php
	// @title: Cartões de download
	// @description: Estilo card (claro) e card-dark: cartão vertical com ícone, label, subtitle e rodapé de ação (footer), inspirado no bloco Download do Cult UI.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 1. tema claro: icones de sistema operacional (familia "os:")
	ubuttons('ub_card_light', {
		style: 'card',
		align: 'center',
		menu: {
			macos:   { label: 'macOS',   subtitle: 'Apple Silicon &amp; Intel', icon: 'os:macos',   footer: 'Download' },
			windows: { label: 'Windows', subtitle: 'Windows 10+',               icon: 'os:windows', footer: 'Download' },
			linux:   { label: 'Linux',   subtitle: '.deb &amp; .AppImage',      icon: 'os:linux',   footer: 'Download' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_card_log', 'click: ' + _bid + ' (' + _obj.label + ')');
		}
	});

	// 2. tema escuro
	ubuttons('ub_card_dark', {
		style: 'card-dark',
		align: 'center',
		menu: {
			macos:   { label: 'macOS',   subtitle: 'Apple Silicon &amp; Intel', icon: 'os:macos',   footer: 'Download' },
			windows: { label: 'Windows', subtitle: 'Windows 10+',               icon: 'os:windows', footer: 'Download' },
			linux:   { label: 'Linux',   subtitle: '.deb &amp; .AppImage',      icon: 'os:linux',   footer: 'Download' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_card_log', 'click (escuro): ' + _bid + ' (' + _obj.label + ')');
		}
	});

	// 3. outros usos: icones Lucide (familia padrao), icone do rodape, sem icone no rodape e desativado
	ubuttons('ub_card_misc', {
		style: 'card',
		align: 'center',
		menu: {
			docs:   { label: 'Documentação', subtitle: 'Guia de instalação', icon: 'book-open', footer: 'Abrir', footer_icon: 'external-link' },
			docker: { label: 'Container',    subtitle: 'Imagem oficial',     icon: 'container', footer: 'Copiar comando', footer_icon: false },
			mobile: { label: 'Celular',      subtitle: 'Em breve',           icon: 'smartphone', footer: 'Download', status: 'disabled' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_card_log', 'click: ' + _bid + ' (' + _obj.label + ')');
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="background:#ffffff; padding:24px;"><div id="ub_card_light"></div></div>
<div style="background:#0a0a0a; padding:24px;"><div id="ub_card_dark"></div></div>
<div style="background:#ffffff; padding:24px;"><div id="ub_card_misc"></div></div>

<div id="ub_card_log" style="margin:0 16px 16px 16px; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
