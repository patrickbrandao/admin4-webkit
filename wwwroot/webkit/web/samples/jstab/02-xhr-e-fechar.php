<?php
	// @title: Carga XHR e guias para fechar
	// @description: Guias com tamanho relativo ao container, uma guia carregada via XHR e várias guias que podem ser fechadas, com todos os eventos listados.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Guias para fechar, altura e largura relativo ao espaco onde a tab foi colocada
	jstab("jstab003", {
		style: "winxp",
		show_tab_icons: true,
		preload: false,
		width: "90%",
		height: "100%",
		loadmethod: "static",
		onload: function(_n, _t){
			stdlib.logit("jstab003 onload: nid="+_n+" tabid="+_t);
		},
		tabs: {
			static1: {label: "O rato!", html: "HTML: Lista de usuários 1", closeable: 0, icon: 'leaf'},
			static2: {label: "XHR", closeable: 1, icon: 'leaf', renew: true, loadmethod: 'xhr', url: '/web/samples/_shared/text-001.html'},
			static3: {label: "Teste 3", html: "Teste 3", closeable: 1, icon: 'leaf'},
			static4: {label: "Teste 4", html: "Teste 4", closeable: 1, icon: 'alert'},
			static5: {label: "Teste 5", html: "Teste 5", closeable: 1, icon: 'error'},
			static6: {label: "Teste 6", html: "Teste 6", closeable: 1, icon: 'info'}
		},

		// captura de eventos do tab
		// funcao a ser executada quando uma tab receber duplo clique
		ondblclick: false,

		// funcao a ser executada quando uma tab receber duplo clique */
		onclick: false,

		// funcao a ser executada quando houver mudança de tab */
		onchange: false,

		// funcao a ser executada quando o conteudo da tab for carregada */
		onload: false,

		// funcao a ser executada quando uma tab for oficialmente selecionada */
		onselect: false,

		// funcao a ser executada quando uma tab for abandonada por causa de outra */
		onquit: false,

		// funcao a ser executada quando uma tab for fechada */
		onclose: false,

		// funcao a ser executada apos uma tab ser totalmente fechada */
		onclosed: false,
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-label">Largura de 90% da página</p>
<div style="height: 120px;"><div id="jstab003"></div></div>

<!-- //@html-end -->
