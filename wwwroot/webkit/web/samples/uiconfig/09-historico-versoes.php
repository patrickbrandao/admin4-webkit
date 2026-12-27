<?php
	// @title: Histórico de versões
	// @description: Duas tabelas com lista fixa, uma por guia: o que já foi publicado e o que está previsto. O tipo de cada mudança usa valores e imagens definidos uma única vez para as duas.
	// @stage: 520
	// Tela de origem: admin4-help, jrpc/changelog.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// colunas iguais nas duas tabelas, muda so o titulo da data
	var _cols = function(_date_label){
		return {
			id: { visible: false },
			evdate: { label: _date_label, icon: 'calendar', width: 110, align: 'center' },
			evtype: {
				label: 'Tipo', icon: 'calendar-property', width: 130,
				values: { 1: 'Correção', 2: 'Remoção', 3: 'Novidade', 4: 'Melhoria', 11: 'Certo', 12: 'Provável', 13: 'Em dúvida' },
				images: { 1: 'tick', 2: 'ghost', 3: 'add', 4: 'wizard', 11: 'ball-green', 12: 'ball-yellow', 13: 'ball-red' }
			},
			evdesc: { label: 'Descrição', icon: 'blueprint' }
		};
	};
	var _history = {
		1: { id: 1, evdate: '2026-12-10', evtype: 3, evdesc: 'Painel de temperatura dos equipamentos' },
		2: { id: 2, evdate: '2026-11-28', evtype: 1, evdesc: 'Ordenação por endereço nas listas de interface' },
		3: { id: 3, evdate: '2026-11-15', evtype: 4, evdesc: 'Gráficos de tráfego com metade do consumo de memória' },
		4: { id: 4, evdate: '2026-10-30', evtype: 2, evdesc: 'Tela antiga de relatórios' },
		5: { id: 5, evdate: '2026-10-12', evtype: 3, evdesc: 'Exportação de listas em CSV' }
	};
	var _coming = {
		1: { id: 1, evdate: '2027-01', evtype: 11, evdesc: 'Regras com horário de funcionamento' },
		2: { id: 2, evdate: '2027-02', evtype: 12, evdesc: 'Aplicativo para celular' },
		3: { id: 3, evdate: '2027-04', evtype: 13, evdesc: 'Assistente de instalação' }
	};
	var _table = function(_sid, _list, _date_label){
		jtable(_sid, { style: 'win7', show_selector: false, loadmethod: 'list', list: _list, selmode: 1, index: 'id', orderby: 'id', cols: _cols(_date_label) });
	};

	wide('changelog', {
		title: 'Histórico de versões', icon: 'wizard',
		width: 700, min_width: 500,
		height: 340, min_height: 240,
		html: '<div id="changelog_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('changelog_tab', {
				style: 'win7',
				tabs: {
					history: {
						label: 'Publicado', icon: 'list-check',
						html: '<div class="jtable_frame" style="top:0px;"><div id="changelog_history"></div></div>',
						onload: function(){ _table('changelog_history', _history, 'Data'); }
					},
					coming: {
						label: 'Previsto', icon: 'magic',
						html: '<div class="jtable_frame" style="top:0px;"><div id="changelog_coming"></div></div>',
						onload: function(){ _table('changelog_coming', _coming, 'Previsão'); }
					}
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- a janela e o conteudo sao criados pelo javascript -->

<!-- //@html-end -->
