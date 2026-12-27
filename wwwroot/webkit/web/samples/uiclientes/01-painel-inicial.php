<?php
	// @title: Painel inicial com atalhos
	// @description: Os botões grandes do estilo yoo abrem cada tela em uma guia nova do jtab, que cria sozinho a área de trabalho na página inteira. Abrir de novo a mesma tela apenas leva à guia existente.
	// @stage: 620
	// @layout: full
	// Tela de origem: admin4-entities, jrpc/clients_home.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// o jtab reserva 56px para o topo do sistema; aqui nao ha topo
	jtabopt.top = 6;

	var _items = {
		directory: { label: 'Diretório', icon: 'directory-class' },
		recents: { label: 'Recentes', icon: 'clock' },
		notes: { label: 'Anotações', icon: 'note-info' },
		find: { label: 'Localizar', icon: 'find' },
		add: { label: 'Adicionar', icon: 'add' }
	};

	// guia fixa: hometab nao tem botao de fechar
	jtabopt.hometab = {
		label: 'Início', icon: 'home',
		html: '<div style="margin:16px;"><div id="home_panel"></div></div>',
		onload: function(){
			ubuttons('home_panel', {
				style: 'yoo',
				title: 'Gerência de clientes',
				menu: _items,
				onclick: function(_nid, _btn_id, _btn){
					jtab('home_'+_btn_id, {
						label: _btn.label, icon: 'user-white',
						html: '<div style="padding:20px;">Conteúdo da tela <b>'+_btn.label+'</b>.</div>'
					});
				}
			});
		}
	};
	jtab();

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- a area de trabalho e' criada pelo jtab, direto no corpo da pagina -->

<!-- //@html-end -->
