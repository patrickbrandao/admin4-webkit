<?php
	// @title: ERP estilo SAP
	// @description: Menu inspirado em ERP corporativo por módulos (SD, MM, PP, FI/CO, HR), com código de transação em cada item.
	// @layout: full
	// @stage: 620
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- SD Vendas
		sd_vendas: {label: 'SD Vendas', color: 'mblue'},
		sd_vendas_ordens: {label: 'Ordens', parent: 'sd_vendas', type: 'group'},
			sd_vendas_ordens_va01_criar_ordem: {label: 'VA01 Criar ordem', icon: 'file-plus', parent: 'sd_vendas_ordens'},
			sd_vendas_ordens_va02_modificar_ordem: {label: 'VA02 Modificar ordem', icon: 'file-pen', parent: 'sd_vendas_ordens'},
			sd_vendas_ordens_va03_exibir_ordem: {label: 'VA03 Exibir ordem', icon: 'file-search', parent: 'sd_vendas_ordens'},
			sd_vendas_ordens_va05_lista_de_ordens: {label: 'VA05 Lista de ordens', icon: 'list', parent: 'sd_vendas_ordens'},
			sd_vendas_ordens_v_14_bloqueadas: {label: 'V.14 Bloqueadas', icon: 'circle-pause', parent: 'sd_vendas_ordens'},
		sd_vendas_cotacoes: {label: 'Cotações', parent: 'sd_vendas', type: 'group'},
			sd_vendas_cotacoes_va21_criar_cotacao: {label: 'VA21 Criar cotação', icon: 'file-question-mark', parent: 'sd_vendas_cotacoes'},
			sd_vendas_cotacoes_va22_modificar: {label: 'VA22 Modificar', icon: 'file-pen', parent: 'sd_vendas_cotacoes'},
			sd_vendas_cotacoes_va23_exibir: {label: 'VA23 Exibir', icon: 'file-search', parent: 'sd_vendas_cotacoes'},
			sd_vendas_cotacoes_va25_lista: {label: 'VA25 Lista', icon: 'list', parent: 'sd_vendas_cotacoes'},
		sd_vendas_contratos: {label: 'Contratos', parent: 'sd_vendas', type: 'group'},
			sd_vendas_contratos_va41_criar_contrato: {label: 'VA41 Criar contrato', icon: 'file-signature', parent: 'sd_vendas_contratos'},
			sd_vendas_contratos_va42_modificar: {label: 'VA42 Modificar', icon: 'file-pen', parent: 'sd_vendas_contratos'},
			sd_vendas_contratos_va43_exibir: {label: 'VA43 Exibir', icon: 'file-search', parent: 'sd_vendas_contratos'},
			sd_vendas_contratos_va45_lista: {label: 'VA45 Lista', icon: 'list', parent: 'sd_vendas_contratos'},
		sd_vendas_remessas: {label: 'Remessas', parent: 'sd_vendas', type: 'group'},
			sd_vendas_remessas_vl01n_criar_remessa: {label: 'VL01N Criar remessa', icon: 'truck', parent: 'sd_vendas_remessas'},
			sd_vendas_remessas_vl02n_saida: {label: 'VL02N Saída', icon: 'package-check', parent: 'sd_vendas_remessas'},
			sd_vendas_remessas_vl03n_exibir: {label: 'VL03N Exibir', icon: 'package-search', parent: 'sd_vendas_remessas'},
			sd_vendas_remessas_vl06o_monitor: {label: 'VL06O Monitor', icon: 'clipboard-list', parent: 'sd_vendas_remessas'},
		sd_vendas_faturamento: {label: 'Faturamento', parent: 'sd_vendas', type: 'group'},
			sd_vendas_faturamento_vf01_criar_fatura: {label: 'VF01 Criar fatura', icon: 'receipt-text', parent: 'sd_vendas_faturamento'},
			sd_vendas_faturamento_vf02_modificar: {label: 'VF02 Modificar', icon: 'receipt', parent: 'sd_vendas_faturamento'},
			sd_vendas_faturamento_vf04_a_faturar: {label: 'VF04 A faturar', icon: 'list-checks', parent: 'sd_vendas_faturamento'},
			sd_vendas_faturamento_vf11_estornar: {label: 'VF11 Estornar', icon: 'receipt-cent', parent: 'sd_vendas_faturamento'},
		sd_vendas_condicoes: {label: 'Condições', parent: 'sd_vendas', type: 'group'},
			sd_vendas_condicoes_vk11_criar_preco: {label: 'VK11 Criar preço', icon: 'badge-percent', parent: 'sd_vendas_condicoes'},
			sd_vendas_condicoes_vk12_modificar: {label: 'VK12 Modificar', icon: 'percent', parent: 'sd_vendas_condicoes'},
			sd_vendas_condicoes_vk13_exibir: {label: 'VK13 Exibir', icon: 'tag', parent: 'sd_vendas_condicoes'},
			sd_vendas_condicoes_mcta_analise: {label: 'MCTA Análise', icon: 'trending-up', parent: 'sd_vendas_condicoes'},

		// ---------- MM Materiais
		mm_materiais: {label: 'MM Materiais', color: 'green'},
		mm_materiais_compras: {label: 'Compras', parent: 'mm_materiais', type: 'group'},
			mm_materiais_compras_me21n_criar_pedido: {label: 'ME21N Criar pedido', icon: 'shopping-cart', parent: 'mm_materiais_compras'},
			mm_materiais_compras_me22n_modificar: {label: 'ME22N Modificar', icon: 'pencil', parent: 'mm_materiais_compras'},
			mm_materiais_compras_me23n_exibir_pedido: {label: 'ME23N Exibir pedido', icon: 'search', parent: 'mm_materiais_compras'},
			mm_materiais_compras_me29n_liberar_pedido: {label: 'ME29N Liberar pedido', icon: 'stamp', parent: 'mm_materiais_compras'},
			mm_materiais_compras_me2n_por_numero: {label: 'ME2N Por número', icon: 'list', parent: 'mm_materiais_compras'},
		mm_materiais_requisicoes: {label: 'Requisições', parent: 'mm_materiais', type: 'group'},
			mm_materiais_requisicoes_me51n_criar: {label: 'ME51N Criar', icon: 'clipboard-plus', parent: 'mm_materiais_requisicoes'},
			mm_materiais_requisicoes_me52n_modificar: {label: 'ME52N Modificar', icon: 'clipboard-pen', parent: 'mm_materiais_requisicoes'},
			mm_materiais_requisicoes_me53n_exibir: {label: 'ME53N Exibir', icon: 'clipboard-list', parent: 'mm_materiais_requisicoes'},
			mm_materiais_requisicoes_me54n_liberar: {label: 'ME54N Liberar', icon: 'clipboard-check', parent: 'mm_materiais_requisicoes'},
			mm_materiais_requisicoes_me5a_lista: {label: 'ME5A Lista', icon: 'list-filter', parent: 'mm_materiais_requisicoes'},
		mm_materiais_fornecedores: {label: 'Fornecedores', parent: 'mm_materiais', type: 'group'},
			mm_materiais_fornecedores_xk01_criar: {label: 'XK01 Criar', icon: 'building-2', parent: 'mm_materiais_fornecedores'},
			mm_materiais_fornecedores_xk02_modificar: {label: 'XK02 Modificar', icon: 'pencil', parent: 'mm_materiais_fornecedores'},
			mm_materiais_fornecedores_xk03_exibir: {label: 'XK03 Exibir', icon: 'search', parent: 'mm_materiais_fornecedores'},
			mm_materiais_fornecedores_xk05_bloquear: {label: 'XK05 Bloquear', icon: 'lock', parent: 'mm_materiais_fornecedores'},
			mm_materiais_fornecedores_me61_avaliacao: {label: 'ME61 Avaliação', icon: 'star', parent: 'mm_materiais_fornecedores'},
		mm_materiais_mestre: {label: 'Mestre', parent: 'mm_materiais', type: 'group'},
			mm_materiais_mestre_mm01_criar_material: {label: 'MM01 Criar material', icon: 'package-plus', parent: 'mm_materiais_mestre'},
			mm_materiais_mestre_mm02_modificar: {label: 'MM02 Modificar', icon: 'package-open', parent: 'mm_materiais_mestre'},
			mm_materiais_mestre_mm03_exibir: {label: 'MM03 Exibir', icon: 'package-search', parent: 'mm_materiais_mestre'},
			mm_materiais_mestre_mm60_catalogo: {label: 'MM60 Catálogo', icon: 'layers', parent: 'mm_materiais_mestre'},
		mm_materiais_estoque: {label: 'Estoque', parent: 'mm_materiais', type: 'group'},
			mm_materiais_estoque_migo_movimento: {label: 'MIGO Movimento', icon: 'arrow-left-right', parent: 'mm_materiais_estoque'},
			mm_materiais_estoque_mmbe_visao_geral: {label: 'MMBE Visão geral', icon: 'boxes', parent: 'mm_materiais_estoque'},
			mm_materiais_estoque_mb52_por_deposito: {label: 'MB52 Por depósito', icon: 'warehouse', parent: 'mm_materiais_estoque'},
			mm_materiais_estoque_mb51_documentos: {label: 'MB51 Documentos', icon: 'history', parent: 'mm_materiais_estoque'},
		mm_materiais_faturas: {label: 'Faturas', parent: 'mm_materiais', type: 'group'},
			mm_materiais_faturas_miro_registrar: {label: 'MIRO Registrar', icon: 'file-input', parent: 'mm_materiais_faturas'},
			mm_materiais_faturas_mir4_exibir: {label: 'MIR4 Exibir', icon: 'file-search', parent: 'mm_materiais_faturas'},
			mm_materiais_faturas_mr8m_estornar: {label: 'MR8M Estornar', icon: 'file-x', parent: 'mm_materiais_faturas'},
			mm_materiais_faturas_mrbr_liberar: {label: 'MRBR Liberar', icon: 'lock-open', parent: 'mm_materiais_faturas'},

		// ---------- PP Produção
		pp_producao: {label: 'PP Produção', color: 'orange'},
		pp_producao_ordens: {label: 'Ordens', parent: 'pp_producao', type: 'group'},
			pp_producao_ordens_co01_criar_ordem: {label: 'CO01 Criar ordem', icon: 'factory', parent: 'pp_producao_ordens'},
			pp_producao_ordens_co02_modificar: {label: 'CO02 Modificar', icon: 'pencil', parent: 'pp_producao_ordens'},
			pp_producao_ordens_co03_exibir: {label: 'CO03 Exibir', icon: 'search', parent: 'pp_producao_ordens'},
			pp_producao_ordens_co11n_apontar: {label: 'CO11N Apontar', icon: 'circle-check', parent: 'pp_producao_ordens'},
		pp_producao_planejamento: {label: 'Planejamento', parent: 'pp_producao', type: 'group'},
			pp_producao_planejamento_md01_executar_mrp: {label: 'MD01 Executar MRP', icon: 'calculator', parent: 'pp_producao_planejamento'},
			pp_producao_planejamento_md04_necessidades: {label: 'MD04 Necessidades', icon: 'table', parent: 'pp_producao_planejamento'},
			pp_producao_planejamento_md61_demanda: {label: 'MD61 Demanda', icon: 'calendar-range', parent: 'pp_producao_planejamento'},
			pp_producao_planejamento_md07_lista_coletiva: {label: 'MD07 Lista coletiva', icon: 'list-ordered', parent: 'pp_producao_planejamento'},
		pp_producao_estruturas: {label: 'Estruturas', parent: 'pp_producao', type: 'group'},
			pp_producao_estruturas_cs01_criar_lista: {label: 'CS01 Criar lista', icon: 'list-tree', parent: 'pp_producao_estruturas'},
			pp_producao_estruturas_cs02_modificar: {label: 'CS02 Modificar', icon: 'pencil', parent: 'pp_producao_estruturas'},
			pp_producao_estruturas_cs03_exibir: {label: 'CS03 Exibir', icon: 'search', parent: 'pp_producao_estruturas'},
			pp_producao_estruturas_cs11_explosao: {label: 'CS11 Explosão', icon: 'layers', parent: 'pp_producao_estruturas'},
		pp_producao_roteiros: {label: 'Roteiros', parent: 'pp_producao', type: 'group'},
			pp_producao_roteiros_ca01_criar_roteiro: {label: 'CA01 Criar roteiro', icon: 'route', parent: 'pp_producao_roteiros'},
			pp_producao_roteiros_ca02_modificar: {label: 'CA02 Modificar', icon: 'pencil', parent: 'pp_producao_roteiros'},
			pp_producao_roteiros_ca03_exibir: {label: 'CA03 Exibir', icon: 'search', parent: 'pp_producao_roteiros'},
		pp_producao_centros: {label: 'Centros', parent: 'pp_producao', type: 'group'},
			pp_producao_centros_cr01_criar_centro: {label: 'CR01 Criar centro', icon: 'cog', parent: 'pp_producao_centros'},
			pp_producao_centros_cr02_modificar: {label: 'CR02 Modificar', icon: 'wrench', parent: 'pp_producao_centros'},
			pp_producao_centros_cm01_capacidade: {label: 'CM01 Capacidade', icon: 'gauge', parent: 'pp_producao_centros'},
		pp_producao_qualidade: {label: 'Qualidade', parent: 'pp_producao', type: 'group'},
			pp_producao_qualidade_qa01_criar_lote: {label: 'QA01 Criar lote', icon: 'flask-conical', parent: 'pp_producao_qualidade'},
			pp_producao_qualidade_qe01_resultados: {label: 'QE01 Resultados', icon: 'microscope', parent: 'pp_producao_qualidade'},
			pp_producao_qualidade_qa11_decisao_de_uso: {label: 'QA11 Decisão de uso', icon: 'badge-check', parent: 'pp_producao_qualidade'},
			pp_producao_qualidade_qm01_nota: {label: 'QM01 Nota', icon: 'triangle-alert', parent: 'pp_producao_qualidade'},

		// ---------- FI/CO Finanças
		fi_co_financas: {label: 'FI/CO Finanças', color: 'purple'},
		fi_co_financas_razao: {label: 'Razão', parent: 'fi_co_financas', type: 'group'},
			fi_co_financas_razao_fb50_lancamento: {label: 'FB50 Lançamento', icon: 'notebook-pen', parent: 'fi_co_financas_razao'},
			fi_co_financas_razao_fb03_exibir_documento: {label: 'FB03 Exibir documento', icon: 'search', parent: 'fi_co_financas_razao'},
			fi_co_financas_razao_fb08_estornar: {label: 'FB08 Estornar', icon: 'undo-2', parent: 'fi_co_financas_razao'},
			fi_co_financas_razao_fs10n_saldos: {label: 'FS10N Saldos', icon: 'chart-column', parent: 'fi_co_financas_razao'},
			fi_co_financas_razao_fs00_conta_contabil: {label: 'FS00 Conta contábil', icon: 'list-tree', parent: 'fi_co_financas_razao'},
		fi_co_financas_pagar: {label: 'Pagar', parent: 'fi_co_financas', type: 'group'},
			fi_co_financas_pagar_fb60_fatura: {label: 'FB60 Fatura', icon: 'file-input', parent: 'fi_co_financas_pagar'},
			fi_co_financas_pagar_f110_pagamentos: {label: 'F110 Pagamentos', icon: 'banknote', parent: 'fi_co_financas_pagar'},
			fi_co_financas_pagar_fbl1n_partidas: {label: 'FBL1N Partidas', icon: 'list', parent: 'fi_co_financas_pagar'},
			fi_co_financas_pagar_f_44_compensar: {label: 'F-44 Compensar', icon: 'circle-check', parent: 'fi_co_financas_pagar'},
		fi_co_financas_receber: {label: 'Receber', parent: 'fi_co_financas', type: 'group'},
			fi_co_financas_receber_fb70_fatura: {label: 'FB70 Fatura', icon: 'file-output', parent: 'fi_co_financas_receber'},
			fi_co_financas_receber_f_28_recebimento: {label: 'F-28 Recebimento', icon: 'hand-coins', parent: 'fi_co_financas_receber'},
			fi_co_financas_receber_fbl5n_partidas: {label: 'FBL5N Partidas', icon: 'list', parent: 'fi_co_financas_receber'},
			fi_co_financas_receber_f150_cobranca: {label: 'F150 Cobrança', icon: 'mail-warning', parent: 'fi_co_financas_receber'},
		fi_co_financas_ativos: {label: 'Ativos', parent: 'fi_co_financas', type: 'group'},
			fi_co_financas_ativos_as01_criar_imobilizado: {label: 'AS01 Criar imobilizado', icon: 'building', parent: 'fi_co_financas_ativos'},
			fi_co_financas_ativos_as02_modificar: {label: 'AS02 Modificar', icon: 'pencil', parent: 'fi_co_financas_ativos'},
			fi_co_financas_ativos_afab_depreciacao: {label: 'AFAB Depreciação', icon: 'trending-down', parent: 'fi_co_financas_ativos'},
			fi_co_financas_ativos_aw01n_explorador: {label: 'AW01N Explorador', icon: 'chart-line', parent: 'fi_co_financas_ativos'},
		fi_co_financas_custos: {label: 'Custos', parent: 'fi_co_financas', type: 'group'},
			fi_co_financas_custos_ks01_centro_de_custo: {label: 'KS01 Centro de custo', icon: 'chart-pie', parent: 'fi_co_financas_custos'},
			fi_co_financas_custos_kp06_planejar: {label: 'KP06 Planejar', icon: 'target', parent: 'fi_co_financas_custos'},
			fi_co_financas_custos_ksb1_partidas_reais: {label: 'KSB1 Partidas reais', icon: 'file-chart-column', parent: 'fi_co_financas_custos'},
			fi_co_financas_custos_s_alr_real_x_plano: {label: 'S_ALR Real x plano', icon: 'scale', parent: 'fi_co_financas_custos'},
		fi_co_financas_fechamento: {label: 'Fechamento', parent: 'fi_co_financas', type: 'group'},
			fi_co_financas_fechamento_ob52_periodos: {label: 'OB52 Períodos', icon: 'calendar-check', parent: 'fi_co_financas_fechamento'},
			fi_co_financas_fechamento_fagl_avaliar_moeda: {label: 'FAGL Avaliar moeda', icon: 'coins', parent: 'fi_co_financas_fechamento'},
			fi_co_financas_fechamento_f_01_balanco: {label: 'F.01 Balanço', icon: 'chart-no-axes-combined', parent: 'fi_co_financas_fechamento'},
			fi_co_financas_fechamento_s_pl0_demonstrativo: {label: 'S_PL0 Demonstrativo', icon: 'file-check', parent: 'fi_co_financas_fechamento'},

		// ---------- HR Pessoas
		hr_pessoas: {label: 'HR Pessoas', color: 'pool'},
		hr_pessoas_dados: {label: 'Dados', parent: 'hr_pessoas', type: 'group'},
			hr_pessoas_dados_pa30_atualizar_dados: {label: 'PA30 Atualizar dados', icon: 'id-card', parent: 'hr_pessoas_dados'},
			hr_pessoas_dados_pa20_exibir_dados: {label: 'PA20 Exibir dados', icon: 'search', parent: 'hr_pessoas_dados'},
			hr_pessoas_dados_pa40_admissao: {label: 'PA40 Admissão', icon: 'user-plus', parent: 'hr_pessoas_dados'},
			hr_pessoas_dados_pa10_ficha_pessoal: {label: 'PA10 Ficha pessoal', icon: 'users', parent: 'hr_pessoas_dados'},
		hr_pessoas_organizacao: {label: 'Organização', parent: 'hr_pessoas', type: 'group'},
			hr_pessoas_organizacao_ppome_modificar: {label: 'PPOME Modificar', icon: 'network', parent: 'hr_pessoas_organizacao'},
			hr_pessoas_organizacao_ppose_exibir: {label: 'PPOSE Exibir', icon: 'eye', parent: 'hr_pessoas_organizacao'},
			hr_pessoas_organizacao_po13_posicoes: {label: 'PO13 Posições', icon: 'briefcase', parent: 'hr_pessoas_organizacao'},
			hr_pessoas_organizacao_po10_unidades: {label: 'PO10 Unidades', icon: 'building-2', parent: 'hr_pessoas_organizacao'},
		hr_pessoas_tempo: {label: 'Tempo', parent: 'hr_pessoas', type: 'group'},
			hr_pessoas_tempo_pa61_registrar: {label: 'PA61 Registrar', icon: 'clock', parent: 'hr_pessoas_tempo'},
			hr_pessoas_tempo_pt01_escalas: {label: 'PT01 Escalas', icon: 'calendar-days', parent: 'hr_pessoas_tempo'},
			hr_pessoas_tempo_pt60_avaliar: {label: 'PT60 Avaliar', icon: 'calendar-check', parent: 'hr_pessoas_tempo'},
			hr_pessoas_tempo_pt50_saldos: {label: 'PT50 Saldos', icon: 'timer', parent: 'hr_pessoas_tempo'},
		hr_pessoas_folha: {label: 'Folha', parent: 'hr_pessoas', type: 'group'},
			hr_pessoas_folha_pc00_calcular: {label: 'PC00 Calcular', icon: 'banknote', parent: 'hr_pessoas_folha'},
			hr_pessoas_folha_pc_pay_holerite: {label: 'PC_PAY Holerite', icon: 'file-text', parent: 'hr_pessoas_folha'},
			hr_pessoas_folha_pa03_controle: {label: 'PA03 Controle', icon: 'calendar', parent: 'hr_pessoas_folha'},
		hr_pessoas_viagens: {label: 'Viagens', parent: 'hr_pessoas', type: 'group'},
			hr_pessoas_viagens_pr05_despesas: {label: 'PR05 Despesas', icon: 'plane', parent: 'hr_pessoas_viagens'},
			hr_pessoas_viagens_prrw_contabilizar: {label: 'PRRW Contabilizar', icon: 'receipt', parent: 'hr_pessoas_viagens'},
			hr_pessoas_viagens_pr02_calendario: {label: 'PR02 Calendário', icon: 'map', parent: 'hr_pessoas_viagens'},
		hr_pessoas_sistema: {label: 'Sistema', parent: 'hr_pessoas', type: 'group'},
			hr_pessoas_sistema_su01_usuarios: {label: 'SU01 Usuários', icon: 'user-cog', parent: 'hr_pessoas_sistema'},
			hr_pessoas_sistema_pfcg_funcoes: {label: 'PFCG Funções', icon: 'key-round', parent: 'hr_pessoas_sistema'},
			hr_pessoas_sistema_sm50_processos: {label: 'SM50 Processos', icon: 'activity', parent: 'hr_pessoas_sistema'},
			hr_pessoas_sistema_st22_despejos: {label: 'ST22 Despejos', icon: 'bug', parent: 'hr_pessoas_sistema'},
			hr_pessoas_sistema_sm21_registro: {label: 'SM21 Registro', icon: 'scroll-text', parent: 'hr_pessoas_sistema'}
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
	#jmm_app {padding: 10px 16px; background-color: #223548; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #354a5f; border-color: #5b738b #223548 #223548 #5b738b;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>ERP Corporativo - Mandante 100</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
