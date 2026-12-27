<?php
	// @title: Tabela vazia
	// @description: Tabelas sem linhas: uma sem aviso (largura fixa e ordenável) e outra com a linha padrão de tabela vazia.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// tabela vazia (sem linhas), sem linha vazia pra informar ausencia de linhas
	// tamanho personalizado para nao ocupar 100% do espaco da DIV principal
	jtable('table002', {
		cols: {
			id: { label: 'id', show_icon: false },
			user: { label: '$user', icon: 'user-white', nowrap: true, fix_image: 'user' },
			pass: { label: '$password', icon: 'key', nowrap: true },
			comment: { label: '$comment', icon: 'comment', nowrap: true }
		},

		show_selector: true,
		style: 'win7',
		show_empty_msg: false,

		width: 700,
		ordenable: true,
		orderby: 'user'				
	});

	// tabela vazia com linha pdarao de informacao de tabela vazia
	jtable('table003', {
		cols: {
			id: { label: 'id', show_icon: false },
			user: { label: '$user', icon: 'user-white', nowrap: true, fix_image: 'user' },
			pass: { label: '$password', icon: 'key', nowrap: true },
			comment: { label: '$comment', icon: 'comment', nowrap: true }
		},
		style: 'win7',
		show_selector: true,
		show_empty_msg: true,
		empty_msg: 'Nenhum resultado para exibir'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-label">Tabela vazia</p>
<div style="display: flow-root; max-width: 800px;"><div id="table002"></div></div>
<p class="demo-label" style="margin-top: 28px;">Tabela vazia com a linha padrão de aviso</p>
<div style="display: flow-root; max-width: 800px;"><div id="table003"></div></div>

<!-- //@html-end -->
