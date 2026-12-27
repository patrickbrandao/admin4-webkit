<?php
	// @title: ERP estilo Odoo
	// @description: Menu inspirado em ERP modular de aplicativos: vendas, estoque, financeiro, pessoas e site.
	// @layout: full
	// @stage: 620
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- Vendas
		vendas: {label: 'Vendas', color: 'purple'},
		vendas_crm: {label: 'CRM', parent: 'vendas', type: 'group'},
			vendas_crm_funil: {label: 'Funil', icon: 'kanban', parent: 'vendas_crm'},
			vendas_crm_leads: {label: 'Leads', icon: 'user-plus', parent: 'vendas_crm'},
			vendas_crm_atividades: {label: 'Atividades', icon: 'calendar-days', parent: 'vendas_crm'},
			vendas_crm_equipes: {label: 'Equipes', icon: 'users-round', parent: 'vendas_crm'},
			vendas_crm_motivos_de_perda: {label: 'Motivos de perda', icon: 'circle-x', parent: 'vendas_crm'},
		vendas_pedidos: {label: 'Pedidos', parent: 'vendas', type: 'group'},
			vendas_pedidos_cotacoes: {label: 'Cotações', icon: 'file-text', parent: 'vendas_pedidos'},
			vendas_pedidos_pedidos: {label: 'Pedidos', icon: 'shopping-bag', parent: 'vendas_pedidos'},
			vendas_pedidos_clientes: {label: 'Clientes', icon: 'users', parent: 'vendas_pedidos'},
			vendas_pedidos_modelos: {label: 'Modelos', icon: 'layout-template', parent: 'vendas_pedidos'},
			vendas_pedidos_a_faturar: {label: 'A faturar', icon: 'receipt-text', parent: 'vendas_pedidos'},
		vendas_ponto_de_venda: {label: 'Ponto de venda', parent: 'vendas', type: 'group'},
			vendas_ponto_de_venda_abrir_caixa: {label: 'Abrir caixa', icon: 'store', parent: 'vendas_ponto_de_venda'},
			vendas_ponto_de_venda_terminais: {label: 'Terminais', icon: 'monitor-smartphone', parent: 'vendas_ponto_de_venda'},
			vendas_ponto_de_venda_vendas_do_dia: {label: 'Vendas do dia', icon: 'receipt', parent: 'vendas_ponto_de_venda'},
			vendas_ponto_de_venda_formas_de_pgto: {label: 'Formas de pgto', icon: 'credit-card', parent: 'vendas_ponto_de_venda'},
			vendas_ponto_de_venda_restaurante: {label: 'Restaurante', icon: 'utensils', parent: 'vendas_ponto_de_venda'},
		vendas_assinaturas: {label: 'Assinaturas', parent: 'vendas', type: 'group'},
			vendas_assinaturas_assinaturas: {label: 'Assinaturas', icon: 'repeat', parent: 'vendas_assinaturas'},
			vendas_assinaturas_renovacoes: {label: 'Renovações', icon: 'calendar-sync', parent: 'vendas_assinaturas'},
			vendas_assinaturas_cancelamentos: {label: 'Cancelamentos', icon: 'trending-down', parent: 'vendas_assinaturas'},
			vendas_assinaturas_planos: {label: 'Planos', icon: 'badge-percent', parent: 'vendas_assinaturas'},
		vendas_aluguel: {label: 'Aluguel', parent: 'vendas', type: 'group'},
			vendas_aluguel_locacoes: {label: 'Locações', icon: 'key-round', parent: 'vendas_aluguel'},
			vendas_aluguel_agenda: {label: 'Agenda', icon: 'calendar-range', parent: 'vendas_aluguel'},
			vendas_aluguel_retiradas: {label: 'Retiradas', icon: 'package-check', parent: 'vendas_aluguel'},
			vendas_aluguel_devolucoes: {label: 'Devoluções', icon: 'undo-2', parent: 'vendas_aluguel'},
		vendas_produtos: {label: 'Produtos', parent: 'vendas', type: 'group'},
			vendas_produtos_produtos: {label: 'Produtos', icon: 'package', parent: 'vendas_produtos'},
			vendas_produtos_variantes: {label: 'Variantes', icon: 'swatch-book', parent: 'vendas_produtos'},
			vendas_produtos_listas_de_preco: {label: 'Listas de preço', icon: 'tags', parent: 'vendas_produtos'},
			vendas_produtos_cupons: {label: 'Cupons', icon: 'ticket-percent', parent: 'vendas_produtos'},
			vendas_produtos_fidelidade: {label: 'Fidelidade', icon: 'gift', parent: 'vendas_produtos'},

		// ---------- Operações
		operacoes: {label: 'Operações', color: 'green'},
		operacoes_inventario: {label: 'Inventário', parent: 'operacoes', type: 'group'},
			operacoes_inventario_visao_geral: {label: 'Visão geral', icon: 'layout-dashboard', parent: 'operacoes_inventario'},
			operacoes_inventario_recebimentos: {label: 'Recebimentos', icon: 'arrow-down-to-line', parent: 'operacoes_inventario'},
			operacoes_inventario_entregas: {label: 'Entregas', icon: 'arrow-up-from-line', parent: 'operacoes_inventario'},
			operacoes_inventario_transferencias: {label: 'Transferências', icon: 'arrow-left-right', parent: 'operacoes_inventario'},
			operacoes_inventario_sucata: {label: 'Sucata', icon: 'trash-2', parent: 'operacoes_inventario'},
		operacoes_compras: {label: 'Compras', parent: 'operacoes', type: 'group'},
			operacoes_compras_solicitar_cotacao: {label: 'Solicitar cotação', icon: 'file-question-mark', parent: 'operacoes_compras'},
			operacoes_compras_pedidos: {label: 'Pedidos', icon: 'shopping-cart', parent: 'operacoes_compras'},
			operacoes_compras_fornecedores: {label: 'Fornecedores', icon: 'building-2', parent: 'operacoes_compras'},
			operacoes_compras_acordos: {label: 'Acordos', icon: 'file-signature', parent: 'operacoes_compras'},
			operacoes_compras_reposicao: {label: 'Reposição', icon: 'refresh-cw', parent: 'operacoes_compras'},
		operacoes_fabricacao: {label: 'Fabricação', parent: 'operacoes', type: 'group'},
			operacoes_fabricacao_ordens: {label: 'Ordens', icon: 'factory', parent: 'operacoes_fabricacao'},
			operacoes_fabricacao_listas_de_materiais: {label: 'Listas de materiais', icon: 'list-tree', parent: 'operacoes_fabricacao'},
			operacoes_fabricacao_centros_de_trabalho: {label: 'Centros de trabalho', icon: 'cog', parent: 'operacoes_fabricacao'},
			operacoes_fabricacao_operacoes: {label: 'Operações', icon: 'route', parent: 'operacoes_fabricacao'},
			operacoes_fabricacao_planejamento: {label: 'Planejamento', icon: 'calendar-range', parent: 'operacoes_fabricacao'},
		operacoes_qualidade: {label: 'Qualidade', parent: 'operacoes', type: 'group'},
			operacoes_qualidade_verificacoes: {label: 'Verificações', icon: 'badge-check', parent: 'operacoes_qualidade'},
			operacoes_qualidade_alertas: {label: 'Alertas', icon: 'triangle-alert', parent: 'operacoes_qualidade'},
			operacoes_qualidade_pontos_de_controle: {label: 'Pontos de controle', icon: 'crosshair', parent: 'operacoes_qualidade'},
			operacoes_qualidade_equipes: {label: 'Equipes', icon: 'users-round', parent: 'operacoes_qualidade'},
		operacoes_manutencao: {label: 'Manutenção', parent: 'operacoes', type: 'group'},
			operacoes_manutencao_solicitacoes: {label: 'Solicitações', icon: 'wrench', parent: 'operacoes_manutencao'},
			operacoes_manutencao_preventivas: {label: 'Preventivas', icon: 'calendar-clock', parent: 'operacoes_manutencao'},
			operacoes_manutencao_equipamentos: {label: 'Equipamentos', icon: 'drill', parent: 'operacoes_manutencao'},
			operacoes_manutencao_indicadores: {label: 'Indicadores', icon: 'chart-column', parent: 'operacoes_manutencao'},
		operacoes_rastreio: {label: 'Rastreio', parent: 'operacoes', type: 'group'},
			operacoes_rastreio_lotes_e_series: {label: 'Lotes e séries', icon: 'barcode', parent: 'operacoes_rastreio'},
			operacoes_rastreio_codigo_de_barras: {label: 'Código de barras', icon: 'scan-barcode', parent: 'operacoes_rastreio'},
			operacoes_rastreio_locais: {label: 'Locais', icon: 'map-pin', parent: 'operacoes_rastreio'},
			operacoes_rastreio_transportadoras: {label: 'Transportadoras', icon: 'truck', parent: 'operacoes_rastreio'},

		// ---------- Finanças
		financas: {label: 'Finanças', color: 'orange'},
		financas_clientes: {label: 'Clientes', parent: 'financas', type: 'group'},
			financas_clientes_faturas: {label: 'Faturas', icon: 'receipt-text', parent: 'financas_clientes'},
			financas_clientes_notas_de_credito: {label: 'Notas de crédito', icon: 'receipt-cent', parent: 'financas_clientes'},
			financas_clientes_recebimentos: {label: 'Recebimentos', icon: 'hand-coins', parent: 'financas_clientes'},
			financas_clientes_cobrancas: {label: 'Cobranças', icon: 'mail-warning', parent: 'financas_clientes'},
		financas_fornecedores: {label: 'Fornecedores', parent: 'financas', type: 'group'},
			financas_fornecedores_contas: {label: 'Contas', icon: 'file-input', parent: 'financas_fornecedores'},
			financas_fornecedores_reembolsos: {label: 'Reembolsos', icon: 'undo-2', parent: 'financas_fornecedores'},
			financas_fornecedores_pagamentos: {label: 'Pagamentos', icon: 'banknote', parent: 'financas_fornecedores'},
			financas_fornecedores_vencimentos: {label: 'Vencimentos', icon: 'calendar-clock', parent: 'financas_fornecedores'},
		financas_contabilidade: {label: 'Contabilidade', parent: 'financas', type: 'group'},
			financas_contabilidade_lancamentos: {label: 'Lançamentos', icon: 'notebook-text', parent: 'financas_contabilidade'},
			financas_contabilidade_diarios: {label: 'Diários', icon: 'book-open', parent: 'financas_contabilidade'},
			financas_contabilidade_plano_de_contas: {label: 'Plano de contas', icon: 'list-tree', parent: 'financas_contabilidade'},
			financas_contabilidade_reconciliacao: {label: 'Reconciliação', icon: 'scale', parent: 'financas_contabilidade'},
			financas_contabilidade_bloquear_periodo: {label: 'Bloquear período', icon: 'lock', parent: 'financas_contabilidade'},
		financas_despesas: {label: 'Despesas', parent: 'financas', type: 'group'},
			financas_despesas_minhas_despesas: {label: 'Minhas despesas', icon: 'receipt', parent: 'financas_despesas'},
			financas_despesas_aprovar: {label: 'Aprovar', icon: 'stamp', parent: 'financas_despesas'},
			financas_despesas_viagens: {label: 'Viagens', icon: 'plane', parent: 'financas_despesas'},
			financas_despesas_frota: {label: 'Frota', icon: 'car', parent: 'financas_despesas'},
		financas_documentos: {label: 'Documentos', parent: 'financas', type: 'group'},
			financas_documentos_pastas: {label: 'Pastas', icon: 'folder-open', parent: 'financas_documentos'},
			financas_documentos_assinar: {label: 'Assinar', icon: 'signature', parent: 'financas_documentos'},
			financas_documentos_digitalizar: {label: 'Digitalizar', icon: 'scan-text', parent: 'financas_documentos'},
			financas_documentos_compartilhar: {label: 'Compartilhar', icon: 'share-2', parent: 'financas_documentos'},
		financas_relatorios: {label: 'Relatórios', parent: 'financas', type: 'group'},
			financas_relatorios_lucros_e_perdas: {label: 'Lucros e perdas', icon: 'chart-line', parent: 'financas_relatorios'},
			financas_relatorios_balanco: {label: 'Balanço', icon: 'scale', parent: 'financas_relatorios'},
			financas_relatorios_fluxo_de_caixa: {label: 'Fluxo de caixa', icon: 'wallet', parent: 'financas_relatorios'},
			financas_relatorios_impostos: {label: 'Impostos', icon: 'percent', parent: 'financas_relatorios'},
			financas_relatorios_planilhas: {label: 'Planilhas', icon: 'file-spreadsheet', parent: 'financas_relatorios'},

		// ---------- Pessoas
		pessoas: {label: 'Pessoas', color: 'pool'},
		pessoas_funcionarios: {label: 'Funcionários', parent: 'pessoas', type: 'group'},
			pessoas_funcionarios_funcionarios: {label: 'Funcionários', icon: 'id-card', parent: 'pessoas_funcionarios'},
			pessoas_funcionarios_organograma: {label: 'Organograma', icon: 'network', parent: 'pessoas_funcionarios'},
			pessoas_funcionarios_departamentos: {label: 'Departamentos', icon: 'building-2', parent: 'pessoas_funcionarios'},
			pessoas_funcionarios_competencias: {label: 'Competências', icon: 'award', parent: 'pessoas_funcionarios'},
		pessoas_recrutamento: {label: 'Recrutamento', parent: 'pessoas', type: 'group'},
			pessoas_recrutamento_vagas: {label: 'Vagas', icon: 'briefcase', parent: 'pessoas_recrutamento'},
			pessoas_recrutamento_candidaturas: {label: 'Candidaturas', icon: 'user-search', parent: 'pessoas_recrutamento'},
			pessoas_recrutamento_entrevistas: {label: 'Entrevistas', icon: 'video', parent: 'pessoas_recrutamento'},
			pessoas_recrutamento_indicacoes: {label: 'Indicações', icon: 'handshake', parent: 'pessoas_recrutamento'},
		pessoas_tempo: {label: 'Tempo', parent: 'pessoas', type: 'group'},
			pessoas_tempo_presencas: {label: 'Presenças', icon: 'clock', parent: 'pessoas_tempo'},
			pessoas_tempo_folgas: {label: 'Folgas', icon: 'palmtree', parent: 'pessoas_tempo'},
			pessoas_tempo_escalas: {label: 'Escalas', icon: 'calendar-days', parent: 'pessoas_tempo'},
			pessoas_tempo_planilha_de_horas: {label: 'Planilha de horas', icon: 'timer', parent: 'pessoas_tempo'},
		pessoas_avaliacao: {label: 'Avaliação', parent: 'pessoas', type: 'group'},
			pessoas_avaliacao_avaliacoes: {label: 'Avaliações', icon: 'star', parent: 'pessoas_avaliacao'},
			pessoas_avaliacao_objetivos: {label: 'Objetivos', icon: 'target', parent: 'pessoas_avaliacao'},
			pessoas_avaliacao_feedback: {label: 'Feedback', icon: 'message-square', parent: 'pessoas_avaliacao'},
			pessoas_avaliacao_pesquisas: {label: 'Pesquisas', icon: 'clipboard-list', parent: 'pessoas_avaliacao'},
		pessoas_folha: {label: 'Folha', parent: 'pessoas', type: 'group'},
			pessoas_folha_holerites: {label: 'Holerites', icon: 'banknote', parent: 'pessoas_folha'},
			pessoas_folha_lotes: {label: 'Lotes', icon: 'files', parent: 'pessoas_folha'},
			pessoas_folha_contratos: {label: 'Contratos', icon: 'file-signature', parent: 'pessoas_folha'},
			pessoas_folha_beneficios: {label: 'Benefícios', icon: 'heart-pulse', parent: 'pessoas_folha'},
		pessoas_projetos: {label: 'Projetos', parent: 'pessoas', type: 'group'},
			pessoas_projetos_projetos: {label: 'Projetos', icon: 'folder-kanban', parent: 'pessoas_projetos'},
			pessoas_projetos_tarefas: {label: 'Tarefas', icon: 'square-check', parent: 'pessoas_projetos'},
			pessoas_projetos_marcos: {label: 'Marcos', icon: 'flag', parent: 'pessoas_projetos'},
			pessoas_projetos_central_de_ajuda: {label: 'Central de ajuda', icon: 'headset', parent: 'pessoas_projetos'},
			pessoas_projetos_servico_de_campo: {label: 'Serviço de campo', icon: 'hard-hat', parent: 'pessoas_projetos'},

		// ---------- Site
		site: {label: 'Site', color: 'mblue'},
		site_paginas: {label: 'Páginas', parent: 'site', type: 'group'},
			site_paginas_ir_para_o_site: {label: 'Ir para o site', icon: 'globe', parent: 'site_paginas'},
			site_paginas_paginas: {label: 'Páginas', icon: 'panels-top-left', parent: 'site_paginas'},
			site_paginas_menus: {label: 'Menus', icon: 'menu', parent: 'site_paginas'},
			site_paginas_temas: {label: 'Temas', icon: 'palette', parent: 'site_paginas'},
			site_paginas_seo: {label: 'SEO', icon: 'search', parent: 'site_paginas'},
		site_loja_virtual: {label: 'Loja virtual', parent: 'site', type: 'group'},
			site_loja_virtual_loja: {label: 'Loja', icon: 'store', parent: 'site_loja_virtual'},
			site_loja_virtual_carrinhos: {label: 'Carrinhos', icon: 'shopping-cart', parent: 'site_loja_virtual'},
			site_loja_virtual_produtos: {label: 'Produtos', icon: 'package', parent: 'site_loja_virtual'},
			site_loja_virtual_metodos_de_envio: {label: 'Métodos de envio', icon: 'truck', parent: 'site_loja_virtual'},
			site_loja_virtual_pagamentos: {label: 'Pagamentos', icon: 'credit-card', parent: 'site_loja_virtual'},
		site_conteudo: {label: 'Conteúdo', parent: 'site', type: 'group'},
			site_conteudo_blog: {label: 'Blog', icon: 'newspaper', parent: 'site_conteudo'},
			site_conteudo_forum: {label: 'Fórum', icon: 'messages-square', parent: 'site_conteudo'},
			site_conteudo_cursos: {label: 'Cursos', icon: 'graduation-cap', parent: 'site_conteudo'},
			site_conteudo_eventos: {label: 'Eventos', icon: 'calendar-days', parent: 'site_conteudo'},
		site_marketing: {label: 'Marketing', parent: 'site', type: 'group'},
			site_marketing_email_marketing: {label: 'Email marketing', icon: 'mail', parent: 'site_marketing'},
			site_marketing_marketing_sms: {label: 'Marketing SMS', icon: 'smartphone', parent: 'site_marketing'},
			site_marketing_redes_sociais: {label: 'Redes sociais', icon: 'share-2', parent: 'site_marketing'},
			site_marketing_automacao: {label: 'Automação', icon: 'workflow', parent: 'site_marketing'},
		site_conversas: {label: 'Conversas', parent: 'site', type: 'group'},
			site_conversas_chat_ao_vivo: {label: 'Chat ao vivo', icon: 'message-circle', parent: 'site_conversas'},
			site_conversas_robo: {label: 'Robô', icon: 'bot', parent: 'site_conversas'},
			site_conversas_telefone: {label: 'Telefone', icon: 'phone', parent: 'site_conversas'},
			site_conversas_canais: {label: 'Canais', icon: 'hash', parent: 'site_conversas'},
		site_ajustes: {label: 'Ajustes', parent: 'site', type: 'group'},
			site_ajustes_aplicativos: {label: 'Aplicativos', icon: 'layout-grid', parent: 'site_ajustes'},
			site_ajustes_definicoes: {label: 'Definições', icon: 'settings', parent: 'site_ajustes'},
			site_ajustes_usuarios: {label: 'Usuários', icon: 'users', parent: 'site_ajustes'},
			site_ajustes_traducoes: {label: 'Traduções', icon: 'languages', parent: 'site_ajustes'},
			site_ajustes_modo_programador: {label: 'Modo programador', icon: 'code', parent: 'site_ajustes'}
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
	#jmm_app {padding: 10px 16px; background-color: #55374d; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #714b67; border-color: #96708c #55374d #55374d #96708c;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>Suíte de aplicativos</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
