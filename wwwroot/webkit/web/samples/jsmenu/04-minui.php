<?php
	// @title: Tema MinUI (claro e escuro)
	// @description: Menus suspensos no estilo MinUI (minui-light e minui-dark) com ícones Lucide mascarados e separadores, ancorados a botões ubuttons.
	// @stage: 220
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _items = {
		file:   { label: 'Anexar arquivo', icon: 'lu:paperclip' },
		doc:    { label: 'Adicionar contexto', icon: 'lu:file-text' },
		image:  { label: 'Colar imagem', icon: 'lu:image' },
		folder: { label: 'Pasta do projeto', icon: 'lu:folder', separator: 'before' }
	};

	// 1. gatilho e menu no tema claro (minui-light)
	ubuttons('jsm_btn_light', {
		style: 'minui-light',
		variant: 'pill',
		menu: {
			open: {
				label: 'Abrir menu claro',
				icon: 'lu:plus',
				onclick: function(_bnid, _bid, _bobj){
					jsmenu('jsm_popup_light', {
						style: 'minui-light',
						icon_prefix: 'lu',
						position: _bobj.domid,
						align: 'left',
						valign: 'bottom',
						menu: _items,
						onclick: function(_mnid, _mid, _mobj){
							stdlib.set_html('jsm_minui_log', '[minui-light] escolhido: ' + _mid + ' (' + _mobj.label + ')');
						}
					});
				}
			}
		}
	});

	// 2. gatilho e menu no tema escuro (minui-dark)
	ubuttons('jsm_btn_dark', {
		style: 'minui-dark',
		variant: 'pill',
		menu: {
			open: {
				label: 'Abrir menu escuro',
				icon: 'lu:plus',
				onclick: function(_bnid, _bid, _bobj){
					jsmenu('jsm_popup_dark', {
						style: 'minui-dark',
						icon_prefix: 'lu',
						position: _bobj.domid,
						align: 'left',
						valign: 'bottom',
						menu: _items,
						onclick: function(_mnid, _mid, _mobj){
							stdlib.set_html('jsm_minui_log', '[minui-dark] escolhido: ' + _mid + ' (' + _mobj.label + ')');
						}
					});
				}
			}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; gap:16px; flex-wrap:wrap;">
	<div style="background:#fcfcfb; border:1px solid rgba(0,0,0,0.1); border-radius:14px; padding:18px 20px; min-width:220px;">
		<div id="jsm_btn_light"></div>
	</div>
	<div style="background:#0c0c0e; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:18px 20px; min-width:220px;">
		<div id="jsm_btn_dark"></div>
	</div>
</div>

<div id="jsm_minui_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
