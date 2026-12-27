<?php
	// @title: ERP estilo TOTVS Protheus
	// @description: Menu inspirado em ERP brasileiro: cada módulo dividido em atualizações, movimentos, consultas, relatórios e miscelânea.
	// @layout: full
	// @stage: 620
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- Faturamento
		faturamento: {label: 'Faturamento', color: 'hblue'},
		faturamento_cadastros: {label: 'Cadastros', parent: 'faturamento', type: 'group'},
			faturamento_cadastros_clientes: {label: 'Clientes', icon: 'users', parent: 'faturamento_cadastros'},
			faturamento_cadastros_produtos: {label: 'Produtos', icon: 'package', parent: 'faturamento_cadastros'},
			faturamento_cadastros_vendedores: {label: 'Vendedores', icon: 'user-check', parent: 'faturamento_cadastros'},
			faturamento_cadastros_transportadoras: {label: 'Transportadoras', icon: 'truck', parent: 'faturamento_cadastros'},
			faturamento_cadastros_condicoes_de_pgto: {label: 'Condições de pgto', icon: 'credit-card', parent: 'faturamento_cadastros'},
			faturamento_cadastros_tabelas_de_preco: {label: 'Tabelas de preço', icon: 'badge-percent', parent: 'faturamento_cadastros'},
		faturamento_pedidos: {label: 'Pedidos', parent: 'faturamento', type: 'group'},
			faturamento_pedidos_pedidos_de_venda: {label: 'Pedidos de venda', icon: 'shopping-cart', parent: 'faturamento_pedidos'},
			faturamento_pedidos_liberacao: {label: 'Liberação', icon: 'lock-open', parent: 'faturamento_pedidos'},
			faturamento_pedidos_analise_de_credito: {label: 'Análise de crédito', icon: 'circle-dollar-sign', parent: 'faturamento_pedidos'},
			faturamento_pedidos_liberar_estoque: {label: 'Liberar estoque', icon: 'boxes', parent: 'faturamento_pedidos'},
			faturamento_pedidos_eliminar_residuos: {label: 'Eliminar resíduos', icon: 'package-x', parent: 'faturamento_pedidos'},
		faturamento_notas_fiscais: {label: 'Notas fiscais', parent: 'faturamento', type: 'group'},
			faturamento_notas_fiscais_documento_de_saida: {label: 'Documento de saída', icon: 'file-output', parent: 'faturamento_notas_fiscais'},
			faturamento_notas_fiscais_exclusao: {label: 'Exclusão', icon: 'file-x', parent: 'faturamento_notas_fiscais'},
			faturamento_notas_fiscais_transmitir_nf_e: {label: 'Transmitir NF-e', icon: 'send', parent: 'faturamento_notas_fiscais'},
			faturamento_notas_fiscais_carta_de_correcao: {label: 'Carta de correção', icon: 'file-pen', parent: 'faturamento_notas_fiscais'},
			faturamento_notas_fiscais_exportar_xml: {label: 'Exportar XML', icon: 'file-code', parent: 'faturamento_notas_fiscais'},
		faturamento_consultas: {label: 'Consultas', parent: 'faturamento', type: 'group'},
			faturamento_consultas_posicao_do_cliente: {label: 'Posição do cliente', icon: 'search', parent: 'faturamento_consultas'},
			faturamento_consultas_produtos: {label: 'Produtos', icon: 'package-search', parent: 'faturamento_consultas'},
			faturamento_consultas_historico: {label: 'Histórico', icon: 'history', parent: 'faturamento_consultas'},
			faturamento_consultas_metas_de_venda: {label: 'Metas de venda', icon: 'chart-line', parent: 'faturamento_consultas'},
		faturamento_relatorios: {label: 'Relatórios', parent: 'faturamento', type: 'group'},
			faturamento_relatorios_faturamento: {label: 'Faturamento', icon: 'receipt-text', parent: 'faturamento_relatorios'},
			faturamento_relatorios_comissoes: {label: 'Comissões', icon: 'hand-coins', parent: 'faturamento_relatorios'},
			faturamento_relatorios_pedidos_em_aberto: {label: 'Pedidos em aberto', icon: 'clipboard-list', parent: 'faturamento_relatorios'},
			faturamento_relatorios_por_vendedor: {label: 'Por vendedor', icon: 'chart-column', parent: 'faturamento_relatorios'},
		faturamento_miscelanea: {label: 'Miscelânea', parent: 'faturamento', type: 'group'},
			faturamento_miscelanea_recalcular: {label: 'Recalcular', icon: 'calculator', parent: 'faturamento_miscelanea'},
			faturamento_miscelanea_parametros: {label: 'Parâmetros', icon: 'settings', parent: 'faturamento_miscelanea'},
			faturamento_miscelanea_impressoras: {label: 'Impressoras', icon: 'printer', parent: 'faturamento_miscelanea'},
			faturamento_miscelanea_reprocessar: {label: 'Reprocessar', icon: 'database', parent: 'faturamento_miscelanea'},

		// ---------- Compras
		compras: {label: 'Compras', color: 'green'},
		compras_cadastros: {label: 'Cadastros', parent: 'compras', type: 'group'},
			compras_cadastros_fornecedores: {label: 'Fornecedores', icon: 'building-2', parent: 'compras_cadastros'},
			compras_cadastros_produto_x_fornec: {label: 'Produto x fornec.', icon: 'link', parent: 'compras_cadastros'},
			compras_cadastros_compradores: {label: 'Compradores', icon: 'user-check', parent: 'compras_cadastros'},
			compras_cadastros_aprovadores: {label: 'Aprovadores', icon: 'stamp', parent: 'compras_cadastros'},
			compras_cadastros_grupos_de_compra: {label: 'Grupos de compra', icon: 'users-round', parent: 'compras_cadastros'},
		compras_movimentos: {label: 'Movimentos', parent: 'compras', type: 'group'},
			compras_movimentos_solicitacoes: {label: 'Solicitações', icon: 'clipboard-plus', parent: 'compras_movimentos'},
			compras_movimentos_cotacoes: {label: 'Cotações', icon: 'file-question-mark', parent: 'compras_movimentos'},
			compras_movimentos_analise_de_cotacao: {label: 'Análise de cotação', icon: 'scale', parent: 'compras_movimentos'},
			compras_movimentos_pedidos_de_compra: {label: 'Pedidos de compra', icon: 'shopping-bag', parent: 'compras_movimentos'},
			compras_movimentos_liberar_documentos: {label: 'Liberar documentos', icon: 'stamp', parent: 'compras_movimentos'},
		compras_recebimento: {label: 'Recebimento', parent: 'compras', type: 'group'},
			compras_recebimento_documento_entrada: {label: 'Documento entrada', icon: 'file-input', parent: 'compras_recebimento'},
			compras_recebimento_pre_nota: {label: 'Pré-nota', icon: 'clipboard-check', parent: 'compras_recebimento'},
			compras_recebimento_conhecimento_frete: {label: 'Conhecimento frete', icon: 'truck', parent: 'compras_recebimento'},
			compras_recebimento_devolucoes: {label: 'Devoluções', icon: 'undo-2', parent: 'compras_recebimento'},
			compras_recebimento_importar_xml: {label: 'Importar XML', icon: 'file-code', parent: 'compras_recebimento'},
		compras_consultas: {label: 'Consultas', parent: 'compras', type: 'group'},
			compras_consultas_ultimas_compras: {label: 'Últimas compras', icon: 'search', parent: 'compras_consultas'},
			compras_consultas_produtos: {label: 'Produtos', icon: 'package-search', parent: 'compras_consultas'},
			compras_consultas_avaliacao: {label: 'Avaliação', icon: 'star', parent: 'compras_consultas'},
			compras_consultas_entregas_previstas: {label: 'Entregas previstas', icon: 'calendar-clock', parent: 'compras_consultas'},
		compras_relatorios: {label: 'Relatórios', parent: 'compras', type: 'group'},
			compras_relatorios_pedidos_em_aberto: {label: 'Pedidos em aberto', icon: 'clipboard-list', parent: 'compras_relatorios'},
			compras_relatorios_por_fornecedor: {label: 'Por fornecedor', icon: 'chart-column', parent: 'compras_relatorios'},
			compras_relatorios_mapa_de_cotacao: {label: 'Mapa de cotação', icon: 'file-spreadsheet', parent: 'compras_relatorios'},
			compras_relatorios_atrasos: {label: 'Atrasos', icon: 'timer', parent: 'compras_relatorios'},
		compras_miscelanea: {label: 'Miscelânea', parent: 'compras', type: 'group'},
			compras_miscelanea_enviar_cotacao: {label: 'Enviar cotação', icon: 'mail', parent: 'compras_miscelanea'},
			compras_miscelanea_parametros: {label: 'Parâmetros', icon: 'settings', parent: 'compras_miscelanea'},
			compras_miscelanea_ponto_de_pedido: {label: 'Ponto de pedido', icon: 'calculator', parent: 'compras_miscelanea'},
			compras_miscelanea_encerrar_residuos: {label: 'Encerrar resíduos', icon: 'eraser', parent: 'compras_miscelanea'},

		// ---------- Estoque
		estoque: {label: 'Estoque', color: 'orange'},
		estoque_cadastros: {label: 'Cadastros', parent: 'estoque', type: 'group'},
			estoque_cadastros_produtos: {label: 'Produtos', icon: 'package', parent: 'estoque_cadastros'},
			estoque_cadastros_armazens: {label: 'Armazéns', icon: 'warehouse', parent: 'estoque_cadastros'},
			estoque_cadastros_enderecos: {label: 'Endereços', icon: 'map-pin', parent: 'estoque_cadastros'},
			estoque_cadastros_unidades: {label: 'Unidades', icon: 'ruler', parent: 'estoque_cadastros'},
			estoque_cadastros_grupos: {label: 'Grupos', icon: 'layers', parent: 'estoque_cadastros'},
		estoque_movimentos: {label: 'Movimentos', parent: 'estoque', type: 'group'},
			estoque_movimentos_entradas_internas: {label: 'Entradas internas', icon: 'arrow-down-to-line', parent: 'estoque_movimentos'},
			estoque_movimentos_requisicoes: {label: 'Requisições', icon: 'arrow-up-from-line', parent: 'estoque_movimentos'},
			estoque_movimentos_transferencias: {label: 'Transferências', icon: 'arrow-left-right', parent: 'estoque_movimentos'},
			estoque_movimentos_enderecamento: {label: 'Endereçamento', icon: 'move', parent: 'estoque_movimentos'},
			estoque_movimentos_bloqueio_de_lotes: {label: 'Bloqueio de lotes', icon: 'lock', parent: 'estoque_movimentos'},
		estoque_inventario: {label: 'Inventário', parent: 'estoque', type: 'group'},
			estoque_inventario_digitacao: {label: 'Digitação', icon: 'clipboard-pen', parent: 'estoque_inventario'},
			estoque_inventario_coletor: {label: 'Coletor', icon: 'scan-barcode', parent: 'estoque_inventario'},
			estoque_inventario_acerto: {label: 'Acerto', icon: 'circle-check', parent: 'estoque_inventario'},
			estoque_inventario_conferencia: {label: 'Conferência', icon: 'list-checks', parent: 'estoque_inventario'},
		estoque_consultas: {label: 'Consultas', parent: 'estoque', type: 'group'},
			estoque_consultas_saldos: {label: 'Saldos', icon: 'boxes', parent: 'estoque_consultas'},
			estoque_consultas_kardex: {label: 'Kardex', icon: 'history', parent: 'estoque_consultas'},
			estoque_consultas_lotes_a_vencer: {label: 'Lotes a vencer', icon: 'calendar-x', parent: 'estoque_consultas'},
			estoque_consultas_rastrear_lote: {label: 'Rastrear lote', icon: 'search', parent: 'estoque_consultas'},
		estoque_relatorios: {label: 'Relatórios', parent: 'estoque', type: 'group'},
			estoque_relatorios_curva_abc: {label: 'Curva ABC', icon: 'chart-area', parent: 'estoque_relatorios'},
			estoque_relatorios_posicao: {label: 'Posição', icon: 'file-spreadsheet', parent: 'estoque_relatorios'},
			estoque_relatorios_abaixo_do_minimo: {label: 'Abaixo do mínimo', icon: 'triangle-alert', parent: 'estoque_relatorios'},
			estoque_relatorios_por_armazem: {label: 'Por armazém', icon: 'chart-pie', parent: 'estoque_relatorios'},
		estoque_miscelanea: {label: 'Miscelânea', parent: 'estoque', type: 'group'},
			estoque_miscelanea_custo_medio: {label: 'Custo médio', icon: 'calculator', parent: 'estoque_miscelanea'},
			estoque_miscelanea_virada_de_saldos: {label: 'Virada de saldos', icon: 'calendar-check', parent: 'estoque_miscelanea'},
			estoque_miscelanea_refazer_saldos: {label: 'Refazer saldos', icon: 'refresh-cw', parent: 'estoque_miscelanea'},
			estoque_miscelanea_parametros: {label: 'Parâmetros', icon: 'settings', parent: 'estoque_miscelanea'},

		// ---------- Financeiro
		financeiro: {label: 'Financeiro', color: 'red'},
		financeiro_receber: {label: 'Receber', parent: 'financeiro', type: 'group'},
			financeiro_receber_contas_a_receber: {label: 'Contas a receber', icon: 'hand-coins', parent: 'financeiro_receber'},
			financeiro_receber_baixas: {label: 'Baixas', icon: 'circle-check', parent: 'financeiro_receber'},
			financeiro_receber_borderos: {label: 'Borderôs', icon: 'barcode', parent: 'financeiro_receber'},
			financeiro_receber_cancelar_baixa: {label: 'Cancelar baixa', icon: 'undo-2', parent: 'financeiro_receber'},
			financeiro_receber_renegociacao: {label: 'Renegociação', icon: 'handshake', parent: 'financeiro_receber'},
		financeiro_pagar: {label: 'Pagar', parent: 'financeiro', type: 'group'},
			financeiro_pagar_contas_a_pagar: {label: 'Contas a pagar', icon: 'banknote', parent: 'financeiro_pagar'},
			financeiro_pagar_baixas: {label: 'Baixas', icon: 'circle-check', parent: 'financeiro_pagar'},
			financeiro_pagar_borderos: {label: 'Borderôs', icon: 'files', parent: 'financeiro_pagar'},
			financeiro_pagar_liberacao: {label: 'Liberação', icon: 'stamp', parent: 'financeiro_pagar'},
			financeiro_pagar_adiantamentos: {label: 'Adiantamentos', icon: 'wallet', parent: 'financeiro_pagar'},
		financeiro_bancos: {label: 'Bancos', parent: 'financeiro', type: 'group'},
			financeiro_bancos_bancos: {label: 'Bancos', icon: 'landmark', parent: 'financeiro_bancos'},
			financeiro_bancos_movimentos: {label: 'Movimentos', icon: 'arrow-right-left', parent: 'financeiro_bancos'},
			financeiro_bancos_gerar_cnab: {label: 'Gerar CNAB', icon: 'file-output', parent: 'financeiro_bancos'},
			financeiro_bancos_retorno_cnab: {label: 'Retorno CNAB', icon: 'file-input', parent: 'financeiro_bancos'},
			financeiro_bancos_conciliacao: {label: 'Conciliação', icon: 'scale', parent: 'financeiro_bancos'},
		financeiro_consultas: {label: 'Consultas', parent: 'financeiro', type: 'group'},
			financeiro_consultas_fluxo_de_caixa: {label: 'Fluxo de caixa', icon: 'chart-line', parent: 'financeiro_consultas'},
			financeiro_consultas_titulos: {label: 'Títulos', icon: 'search', parent: 'financeiro_consultas'},
			financeiro_consultas_inadimplencia: {label: 'Inadimplência', icon: 'user-x', parent: 'financeiro_consultas'},
			financeiro_consultas_moedas: {label: 'Moedas', icon: 'coins', parent: 'financeiro_consultas'},
		financeiro_relatorios: {label: 'Relatórios', parent: 'financeiro', type: 'group'},
			financeiro_relatorios_extrato_bancario: {label: 'Extrato bancário', icon: 'file-text', parent: 'financeiro_relatorios'},
			financeiro_relatorios_titulos_a_vencer: {label: 'Títulos a vencer', icon: 'calendar-clock', parent: 'financeiro_relatorios'},
			financeiro_relatorios_titulos_vencidos: {label: 'Títulos vencidos', icon: 'calendar-x', parent: 'financeiro_relatorios'},
			financeiro_relatorios_realizado: {label: 'Realizado', icon: 'chart-column', parent: 'financeiro_relatorios'},
		financeiro_miscelanea: {label: 'Miscelânea', parent: 'financeiro', type: 'group'},
			financeiro_miscelanea_emitir_cheques: {label: 'Emitir cheques', icon: 'receipt', parent: 'financeiro_miscelanea'},
			financeiro_miscelanea_recalcular_saldos: {label: 'Recalcular saldos', icon: 'calculator', parent: 'financeiro_miscelanea'},
			financeiro_miscelanea_impostos: {label: 'Impostos', icon: 'percent', parent: 'financeiro_miscelanea'},
			financeiro_miscelanea_parametros: {label: 'Parâmetros', icon: 'settings', parent: 'financeiro_miscelanea'},

		// ---------- Fiscal e contábil
		fiscal_e_contabil: {label: 'Fiscal e contábil', color: 'purple'},
		fiscal_e_contabil_contabil: {label: 'Contábil', parent: 'fiscal_e_contabil', type: 'group'},
			fiscal_e_contabil_contabil_lancamentos: {label: 'Lançamentos', icon: 'notebook-text', parent: 'fiscal_e_contabil_contabil'},
			fiscal_e_contabil_contabil_plano_de_contas: {label: 'Plano de contas', icon: 'list-tree', parent: 'fiscal_e_contabil_contabil'},
			fiscal_e_contabil_contabil_centros_de_custo: {label: 'Centros de custo', icon: 'chart-pie', parent: 'fiscal_e_contabil_contabil'},
			fiscal_e_contabil_contabil_contabilizar_lote: {label: 'Contabilizar lote', icon: 'file-check', parent: 'fiscal_e_contabil_contabil'},
			fiscal_e_contabil_contabil_encerramento: {label: 'Encerramento', icon: 'book-lock', parent: 'fiscal_e_contabil_contabil'},
		fiscal_e_contabil_fiscal: {label: 'Fiscal', parent: 'fiscal_e_contabil', type: 'group'},
			fiscal_e_contabil_fiscal_livros_fiscais: {label: 'Livros fiscais', icon: 'book-open', parent: 'fiscal_e_contabil_fiscal'},
			fiscal_e_contabil_fiscal_apuracao_de_icms: {label: 'Apuração de ICMS', icon: 'percent', parent: 'fiscal_e_contabil_fiscal'},
			fiscal_e_contabil_fiscal_apuracao_de_ipi: {label: 'Apuração de IPI', icon: 'percent', parent: 'fiscal_e_contabil_fiscal'},
			fiscal_e_contabil_fiscal_tipos_de_saida: {label: 'Tipos de saída', icon: 'receipt-text', parent: 'fiscal_e_contabil_fiscal'},
			fiscal_e_contabil_fiscal_acertos_fiscais: {label: 'Acertos fiscais', icon: 'file-pen', parent: 'fiscal_e_contabil_fiscal'},
		fiscal_e_contabil_obrigacoes: {label: 'Obrigações', parent: 'fiscal_e_contabil', type: 'group'},
			fiscal_e_contabil_obrigacoes_sped_fiscal: {label: 'SPED Fiscal', icon: 'file-up', parent: 'fiscal_e_contabil_obrigacoes'},
			fiscal_e_contabil_obrigacoes_sped_contribuicoes: {label: 'SPED Contribuições', icon: 'file-up', parent: 'fiscal_e_contabil_obrigacoes'},
			fiscal_e_contabil_obrigacoes_ecd: {label: 'ECD', icon: 'file-up', parent: 'fiscal_e_contabil_obrigacoes'},
			fiscal_e_contabil_obrigacoes_ecf: {label: 'ECF', icon: 'file-up', parent: 'fiscal_e_contabil_obrigacoes'},
		fiscal_e_contabil_ativo_fixo: {label: 'Ativo fixo', parent: 'fiscal_e_contabil', type: 'group'},
			fiscal_e_contabil_ativo_fixo_bens: {label: 'Bens', icon: 'building', parent: 'fiscal_e_contabil_ativo_fixo'},
			fiscal_e_contabil_ativo_fixo_depreciacao: {label: 'Depreciação', icon: 'trending-down', parent: 'fiscal_e_contabil_ativo_fixo'},
			fiscal_e_contabil_ativo_fixo_transferencias: {label: 'Transferências', icon: 'arrow-left-right', parent: 'fiscal_e_contabil_ativo_fixo'},
			fiscal_e_contabil_ativo_fixo_baixas: {label: 'Baixas', icon: 'trash-2', parent: 'fiscal_e_contabil_ativo_fixo'},
		fiscal_e_contabil_relatorios: {label: 'Relatórios', parent: 'fiscal_e_contabil', type: 'group'},
			fiscal_e_contabil_relatorios_balancete: {label: 'Balancete', icon: 'chart-column', parent: 'fiscal_e_contabil_relatorios'},
			fiscal_e_contabil_relatorios_balanco: {label: 'Balanço', icon: 'scale', parent: 'fiscal_e_contabil_relatorios'},
			fiscal_e_contabil_relatorios_razao: {label: 'Razão', icon: 'file-spreadsheet', parent: 'fiscal_e_contabil_relatorios'},
			fiscal_e_contabil_relatorios_diario: {label: 'Diário', icon: 'notebook-pen', parent: 'fiscal_e_contabil_relatorios'},
			fiscal_e_contabil_relatorios_dre: {label: 'DRE', icon: 'chart-line', parent: 'fiscal_e_contabil_relatorios'},
		fiscal_e_contabil_pessoal: {label: 'Pessoal', parent: 'fiscal_e_contabil', type: 'group'},
			fiscal_e_contabil_pessoal_funcionarios: {label: 'Funcionários', icon: 'id-card', parent: 'fiscal_e_contabil_pessoal'},
			fiscal_e_contabil_pessoal_folha: {label: 'Folha', icon: 'banknote', parent: 'fiscal_e_contabil_pessoal'},
			fiscal_e_contabil_pessoal_ferias: {label: 'Férias', icon: 'plane', parent: 'fiscal_e_contabil_pessoal'},
			fiscal_e_contabil_pessoal_ponto: {label: 'Ponto', icon: 'clock', parent: 'fiscal_e_contabil_pessoal'},
			fiscal_e_contabil_pessoal_esocial: {label: 'eSocial', icon: 'file-up', parent: 'fiscal_e_contabil_pessoal'}
	};

	jmainmenu('jmm_menu', {
		style: 'like',
		loadmethod: 'static',
		icon_prefix: 'lu',	// icones sem prefixo sao Lucide
		menu: _menu,
		onclick: function(_nid, _menu_id, _item){
			// mostrar o caminho da opcao; em producao, use .action/.url em cada item
			var _group = jmainmenu_list[_nid].menu[_item.parent];
			stdlib.set_html('jmm_log', _group.label+' &rsaquo; '+_item.label);
			return false; // nao executar a acao padrao (jrpc)
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	#jmm_app {padding: 10px 16px; background-color: #00536f; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #00739b; border-color: #2fa3c9 #00536f #00536f #2fa3c9;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>ERP Gestão Empresarial - Matriz 01</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
