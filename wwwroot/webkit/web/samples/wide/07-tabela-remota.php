<?php
	// @title: Tabela remota com botões
	// @description: Janela no canto inferior direito com ubuttons e um jtable atualizado via JSON a cada 4s.
	// @debug: 0
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Tela com botoes e tabelas direto na janela, posicao br = bottom-right
	wide("win007",{
		title: "Tabela win007 - jtable atualizável e selecionável",
		position: "br",
		width: 700, height: 350,
		loadmethod: 'html',
		html: '<div id="win007_btns"></div><div class="jtable_frame" style="top: 30px;"><div id="win007_table"></div></div>',
		onload: function(){
			// botoes
			ubuttons('win007_btns', {
				style: 'win7',
				menu: {
					'refresh': {label:'atualizar', icon: 'refresh', onclick: function(){jtable_refresh('win007_table'); } },
					'reload': {label:'reload', icon: 'refresh', onclick: function(){jtable_reload('win007_table'); } },
				}
			});
			// tabela
			jtable('win007_table', {
				cols: {
					id: {label: 'Identificador', icon: 'key',show_icon: false, textalign: 'right', visible: false},
					user: {label: 'Nome', icon:'user-white', width: 150, nowrap: true, textalign: 'center'},
					pass: {label: 'Senha', icon:'pass', align: 'center'},
					comment: { label: '$comment', icon: 'comment', nowrap: true }
				},
				selmode: 1,
				autoselect: true,
				index: 'id',
				unselect: false,

				url: '/web/samples/_shared/json-table-001.php',
				interval: 4,
				data: { console: 'users' },
				onselect: function(_nid, _selected, _count, _row_id, _row_obj){
					//_nid, jtable_list[_nid].selected, jtable_list[_nid].selcount, _row_idx, _row_obj
					stdlib.logit("ONSELECT nid="+_nid+" selected=("+_selected+") count=("+_count+") rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
				}
			});				
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- //@html-end -->
