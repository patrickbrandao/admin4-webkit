<?php
	// @title: Ficha somente leitura
	// @description: Janela branca com as informações de um arquivo em campos somente leitura, cada um com seu ícone e um deles destacado por estilo próprio (_style). A segunda guia mostra a lista de arquivos em texto corrido com rolagem.
	// @stage: 520
	// Tela de origem: admin4-backup, jrpc/backup_info.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('backup', {
		title: 'Backup: servidor-2026-12-20.zst', icon: 'box-open-blue',
		style: 'white',
		width: 760, height: 330,
		resizable: false, scroll: false,
		html: stdlib.cut_html('backup_html'),
		onload: function(){
			jstab('backup_tab', {
				style: 'win7',
				tabs: {
					info: {
						label: 'Backup', icon: 'box-open-blue', scroll: false,
						html: stdlib.cut_html('backup_tab_info'),
						onload: function(){
							uform('backup_form', {
								style: 'win7',
								values: {
									name: 'servidor-2026-12-20.zst', path: '/storage/backup/servidor-2026-12-20.zst',
									base: '2026-12-20 03:00', mode: 'Completo', size: '18.204.551', count: '214', created: '2026-12-20 03:04:11'
								},
								fields: {
									name: { readonly: true, width: 500, icon: 'box-close-black' },
									path: { readonly: true, width: 500, icon: 'folder-zipper' },
									base: { readonly: true, width: 200, icon: 'calendar-left', _style: 'background-color:#afa;border-color:#090;' },
									mode: { readonly: true, width: 200, icon: 'wand' },
									size: { readonly: true, width: 200, icon: 'box-next', align: 'right' },
									count: { readonly: true, width: 200, icon: 'box-share', align: 'right' },
									created: { readonly: true, width: 200, icon: 'calendar-insert' }
								}
							});
						}
					},
					files: { label: 'Arquivos', icon: 'clipboard-list', scroll: true, html: stdlib.cut_html('backup_tab_files') }
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="backup_html">
	<div id="backup_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>
</div>

<div id="backup_tab_info">
	<table width="100%" cellpadding="3">
		<tr><td width="24%" height="8"></td><td></td></tr>
		<tr><td align="right">Arquivo:</td><td><div id="backup_form_name"></div></td></tr>
		<tr><td align="right">Caminho:</td><td><div id="backup_form_path"></div></td></tr>
		<tr><td colspan="2" height="8"></td></tr>
		<tr><td align="right">Data de referência:</td><td><div id="backup_form_base"></div></td></tr>
		<tr><td align="right">Tipo:</td><td><div id="backup_form_mode"></div></td></tr>
		<tr><td align="right">Tamanho (bytes):</td><td><div id="backup_form_size"></div></td></tr>
		<tr><td align="right">Quantidade de arquivos:</td><td><div id="backup_form_count"></div></td></tr>
		<tr><td align="right">Criado em:</td><td><div id="backup_form_created"></div></td></tr>
	</table>
</div>

<div id="backup_tab_files">
	<pre style="margin:6px;"># /storage/backup/servidor-2026-12-20.zst
<?php
	foreach(array('network', 'dns', 'firewall', 'routing', 'users') as $_module)
		for($_i=1; $_i <= 6; $_i++) echo 'config/', $_module, '/', sprintf('%02d', $_i), "-regras.conf\n";
?></pre>
</div>

<!-- //@html-end -->
