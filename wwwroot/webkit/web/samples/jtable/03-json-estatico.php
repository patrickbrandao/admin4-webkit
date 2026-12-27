<?php
	// @title: Tabela com dados estáticos
	// @description: Linhas passadas direto na propriedade list, com nowrap, larguras por coluna e auto-seleção de linha.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Tabela com json jixo no argumento (conteudo estatico)
	jtable('table004', {
		cols: {
			id: {label: 'Identificador', icon: 'status'},
			name: {label: 'Nome', icon:'user-white'}	
		},
		width: 400,
		list: {
			1: {id: 1, name: 'Patrick'},
			2: {id: 2, name: 'Cadeira'}
		}
	});


	// Tabela com linhas sem quebra nowrap, auto-seleciona alguma linha
	jtable('table005', {
		selmode: 1,
		autoselect: true,
		index: 'user',
		cols: {
			id: {label: 'Identificador', icon: 'key', width: 150,show_icon: false, textalign: 'right'},
			user: {label: 'Nome', icon:'user-white', width: 150, nowrap: true, textalign: 'center'},
			pass: {label: 'Senha', icon:'pass', width: 150, align: 'center'},
			comment: { label: '$comment', icon: 'comment', width: 150, nowrap: true }
		},
		list: {
			1:{id:3,user:"petter",pass:"bishop",comment:"Visitante 436"},
			2:{id:2,user:"walter",pass:"universe",comment:"Cientista maluco 198"},
			3:{id:1,user:"angelo",pass:"tulipa",comment:"Engenheiro de software 703"}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-label">Lista estática simples</p>
<div style="display: flow-root; max-width: 800px;"><div id="table004"></div></div>
<p class="demo-label" style="margin-top: 28px;">Sem quebra de linha, seleciona a primeira linha e permite desmarcar</p>
<div style="display: flow-root; max-width: 800px;"><div id="table005"></div></div>

<!-- //@html-end -->
