<?php
	// @title: Tabela com JSON remoto
	// @description: Tabela carregada de um endpoint JSON a cada 4s, coluna id oculta, ícone fixo e seleção obrigatória.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// tabela com json remoto, coluna 'id' ocultada
	jtable('table001', {
		cols: {
			id: {visible: false},
			user: {label: 'Nome', icon:'user-white', fix_image: 'star', width: 150, nowrap: true, textalign: 'left'},
			pass: {label: 'Senha', icon:'pass', align: 'center'},
			comment: { label: '$comment', icon: 'comment', nowrap: true }
		},

		selmode: 1,
		autoselect: true,
		index: 'id',
		unselect: false,

		loadmethod: 'json',
		url: '/web/samples/_shared/json-table-001.php',
		interval: 4,
		data: { console: 'users' },
		onselect: function(_nid, _selected, _count, _row_id, _row_obj){
			stdlib.logit("ONSELECT nid="+_nid+" selected=("+_selected+") count=("+_count+") rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-label">Ícone fixo nos valores, coluna id oculta e seleção obrigatória</p>
<div style="max-width: 800px;"><div id="table001"></div></div>

<!-- //@html-end -->
