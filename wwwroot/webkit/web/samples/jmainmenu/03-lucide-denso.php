<?php
	// @title: Lucide denso
	// @description: Menu estático com ícones Lucide (icon_prefix lu) e seis seções por opção principal, organizadas em grade de três colunas.
	// @layout: full
	// @stage: 620
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- Cadastros
		cadastros: {label: 'Cadastros', color: 'hblue'},
		cadastros_pessoas: {label: 'Pessoas', parent: 'cadastros', type: 'group'},
			cadastros_pessoas_clientes: {label: 'Clientes', icon: 'users', parent: 'cadastros_pessoas'},
			cadastros_pessoas_fornecedores: {label: 'Fornecedores', icon: 'truck', parent: 'cadastros_pessoas'},
			cadastros_pessoas_parceiros: {label: 'Parceiros', icon: 'handshake', parent: 'cadastros_pessoas'},
			cadastros_pessoas_funcionarios: {label: 'Funcionários', icon: 'id-card', parent: 'cadastros_pessoas'},
			cadastros_pessoas_contatos: {label: 'Contatos', icon: 'contact', parent: 'cadastros_pessoas'},
			cadastros_pessoas_inativos: {label: 'Inativos', icon: 'user-x', parent: 'cadastros_pessoas'},
		cadastros_produtos: {label: 'Produtos', parent: 'cadastros', type: 'group'},
			cadastros_produtos_produtos: {label: 'Produtos', icon: 'package', parent: 'cadastros_produtos'},
			cadastros_produtos_categorias: {label: 'Categorias', icon: 'tags', parent: 'cadastros_produtos'},
			cadastros_produtos_codigos_de_barras: {label: 'Códigos de barras', icon: 'barcode', parent: 'cadastros_produtos'},
			cadastros_produtos_unidades: {label: 'Unidades', icon: 'ruler', parent: 'cadastros_produtos'},
			cadastros_produtos_tabelas_de_preco: {label: 'Tabelas de preço', icon: 'badge-percent', parent: 'cadastros_produtos'},
			cadastros_produtos_kits_e_composicoes: {label: 'Kits e composições', icon: 'boxes', parent: 'cadastros_produtos'},
		cadastros_servicos: {label: 'Serviços', parent: 'cadastros', type: 'group'},
			cadastros_servicos_servicos: {label: 'Serviços', icon: 'wrench', parent: 'cadastros_servicos'},
			cadastros_servicos_ordens_de_servico: {label: 'Ordens de serviço', icon: 'clipboard-list', parent: 'cadastros_servicos'},
			cadastros_servicos_agendamentos: {label: 'Agendamentos', icon: 'calendar-clock', parent: 'cadastros_servicos'},
			cadastros_servicos_garantias: {label: 'Garantias', icon: 'file-badge', parent: 'cadastros_servicos'},
			cadastros_servicos_prazos_de_execucao: {label: 'Prazos de execução', icon: 'timer', parent: 'cadastros_servicos'},
			cadastros_servicos_avaliacoes: {label: 'Avaliações', icon: 'star', parent: 'cadastros_servicos'},
		cadastros_localizacao: {label: 'Localização', parent: 'cadastros', type: 'group'},
			cadastros_localizacao_enderecos: {label: 'Endereços', icon: 'map-pin', parent: 'cadastros_localizacao'},
			cadastros_localizacao_regioes: {label: 'Regiões', icon: 'map', parent: 'cadastros_localizacao'},
			cadastros_localizacao_filiais: {label: 'Filiais', icon: 'building-2', parent: 'cadastros_localizacao'},
			cadastros_localizacao_depositos: {label: 'Depósitos', icon: 'warehouse', parent: 'cadastros_localizacao'},
			cadastros_localizacao_rotas: {label: 'Rotas', icon: 'route', parent: 'cadastros_localizacao'},
			cadastros_localizacao_paises_e_estados: {label: 'Países e estados', icon: 'globe', parent: 'cadastros_localizacao'},
		cadastros_documentos: {label: 'Documentos', parent: 'cadastros', type: 'group'},
			cadastros_documentos_contratos: {label: 'Contratos', icon: 'file-text', parent: 'cadastros_documentos'},
			cadastros_documentos_assinaturas: {label: 'Assinaturas', icon: 'file-signature', parent: 'cadastros_documentos'},
			cadastros_documentos_modelos: {label: 'Modelos', icon: 'files', parent: 'cadastros_documentos'},
			cadastros_documentos_pastas: {label: 'Pastas', icon: 'folder-open', parent: 'cadastros_documentos'},
			cadastros_documentos_anexos: {label: 'Anexos', icon: 'paperclip', parent: 'cadastros_documentos'},
			cadastros_documentos_arquivo_morto: {label: 'Arquivo morto', icon: 'archive', parent: 'cadastros_documentos'},
		cadastros_importacao: {label: 'Importação', parent: 'cadastros', type: 'group'},
			cadastros_importacao_importar_planilha: {label: 'Importar planilha', icon: 'file-up', parent: 'cadastros_importacao'},
			cadastros_importacao_exportar_planilha: {label: 'Exportar planilha', icon: 'file-down', parent: 'cadastros_importacao'},
			cadastros_importacao_importar_json: {label: 'Importar JSON', icon: 'file-json', parent: 'cadastros_importacao'},
			cadastros_importacao_unificar_duplicados: {label: 'Unificar duplicados', icon: 'copy', parent: 'cadastros_importacao'},
			cadastros_importacao_validar_cadastros: {label: 'Validar cadastros', icon: 'list-checks', parent: 'cadastros_importacao'},
			cadastros_importacao_historico: {label: 'Histórico', icon: 'history', parent: 'cadastros_importacao'},

		// ---------- Operação
		operacao: {label: 'Operação', color: 'green'},
		operacao_pedidos: {label: 'Pedidos', parent: 'operacao', type: 'group'},
			operacao_pedidos_novo_pedido: {label: 'Novo pedido', icon: 'shopping-cart', parent: 'operacao_pedidos'},
			operacao_pedidos_aprovar_pedidos: {label: 'Aprovar pedidos', icon: 'clipboard-check', parent: 'operacao_pedidos'},
			operacao_pedidos_separacao: {label: 'Separação', icon: 'package-check', parent: 'operacao_pedidos'},
			operacao_pedidos_cancelados: {label: 'Cancelados', icon: 'package-x', parent: 'operacao_pedidos'},
			operacao_pedidos_devolucoes: {label: 'Devoluções', icon: 'undo-2', parent: 'operacao_pedidos'},
			operacao_pedidos_orcamentos: {label: 'Orçamentos', icon: 'receipt-text', parent: 'operacao_pedidos'},
		operacao_estoque: {label: 'Estoque', parent: 'operacao', type: 'group'},
			operacao_estoque_saldo_atual: {label: 'Saldo atual', icon: 'boxes', parent: 'operacao_estoque'},
			operacao_estoque_entradas: {label: 'Entradas', icon: 'arrow-down-to-line', parent: 'operacao_estoque'},
			operacao_estoque_saidas: {label: 'Saídas', icon: 'arrow-up-from-line', parent: 'operacao_estoque'},
			operacao_estoque_transferencias: {label: 'Transferências', icon: 'arrow-left-right', parent: 'operacao_estoque'},
			operacao_estoque_inventario: {label: 'Inventário', icon: 'clipboard-pen', parent: 'operacao_estoque'},
			operacao_estoque_estoque_minimo: {label: 'Estoque mínimo', icon: 'triangle-alert', parent: 'operacao_estoque'},
		operacao_expedicao: {label: 'Expedição', parent: 'operacao', type: 'group'},
			operacao_expedicao_romaneios: {label: 'Romaneios', icon: 'truck', parent: 'operacao_expedicao'},
			operacao_expedicao_cargas: {label: 'Cargas', icon: 'container', parent: 'operacao_expedicao'},
			operacao_expedicao_conferencia: {label: 'Conferência', icon: 'scan-barcode', parent: 'operacao_expedicao'},
			operacao_expedicao_rastreamento: {label: 'Rastreamento', icon: 'map-pinned', parent: 'operacao_expedicao'},
			operacao_expedicao_etiquetas: {label: 'Etiquetas', icon: 'printer', parent: 'operacao_expedicao'},
			operacao_expedicao_abastecimento: {label: 'Abastecimento', icon: 'fuel', parent: 'operacao_expedicao'},
		operacao_producao: {label: 'Produção', parent: 'operacao', type: 'group'},
			operacao_producao_ordens_de_producao: {label: 'Ordens de produção', icon: 'factory', parent: 'operacao_producao'},
			operacao_producao_maquinas: {label: 'Máquinas', icon: 'cog', parent: 'operacao_producao'},
			operacao_producao_estruturas: {label: 'Estruturas', icon: 'layers', parent: 'operacao_producao'},
			operacao_producao_apontamentos: {label: 'Apontamentos', icon: 'gauge', parent: 'operacao_producao'},
			operacao_producao_qualidade: {label: 'Qualidade', icon: 'flask-conical', parent: 'operacao_producao'},
			operacao_producao_refugo: {label: 'Refugo', icon: 'recycle', parent: 'operacao_producao'},
		operacao_agenda: {label: 'Agenda', parent: 'operacao', type: 'group'},
			operacao_agenda_calendario: {label: 'Calendário', icon: 'calendar-days', parent: 'operacao_agenda'},
			operacao_agenda_novo_evento: {label: 'Novo evento', icon: 'calendar-plus', parent: 'operacao_agenda'},
			operacao_agenda_lembretes: {label: 'Lembretes', icon: 'alarm-clock', parent: 'operacao_agenda'},
			operacao_agenda_equipes: {label: 'Equipes', icon: 'users-round', parent: 'operacao_agenda'},
			operacao_agenda_reunioes: {label: 'Reuniões', icon: 'video', parent: 'operacao_agenda'},
			operacao_agenda_feriados: {label: 'Feriados', icon: 'calendar-x', parent: 'operacao_agenda'},
		operacao_atendimento: {label: 'Atendimento', parent: 'operacao', type: 'group'},
			operacao_atendimento_chamados: {label: 'Chamados', icon: 'headset', parent: 'operacao_atendimento'},
			operacao_atendimento_conversas: {label: 'Conversas', icon: 'message-circle', parent: 'operacao_atendimento'},
			operacao_atendimento_ligacoes: {label: 'Ligações', icon: 'phone-call', parent: 'operacao_atendimento'},
			operacao_atendimento_emails: {label: 'Emails', icon: 'mail', parent: 'operacao_atendimento'},
			operacao_atendimento_base_de_ajuda: {label: 'Base de ajuda', icon: 'life-buoy', parent: 'operacao_atendimento'},
			operacao_atendimento_satisfacao: {label: 'Satisfação', icon: 'smile', parent: 'operacao_atendimento'},

		// ---------- Financeiro
		financeiro: {label: 'Financeiro', color: 'orange'},
		financeiro_receber: {label: 'Receber', parent: 'financeiro', type: 'group'},
			financeiro_receber_titulos_a_receber: {label: 'Títulos a receber', icon: 'hand-coins', parent: 'financeiro_receber'},
			financeiro_receber_baixas: {label: 'Baixas', icon: 'circle-dollar-sign', parent: 'financeiro_receber'},
			financeiro_receber_boletos: {label: 'Boletos', icon: 'barcode', parent: 'financeiro_receber'},
			financeiro_receber_cobrancas_pix: {label: 'Cobranças Pix', icon: 'qr-code', parent: 'financeiro_receber'},
			financeiro_receber_cartoes: {label: 'Cartões', icon: 'credit-card', parent: 'financeiro_receber'},
			financeiro_receber_inadimplentes: {label: 'Inadimplentes', icon: 'user-minus', parent: 'financeiro_receber'},
		financeiro_pagar: {label: 'Pagar', parent: 'financeiro', type: 'group'},
			financeiro_pagar_titulos_a_pagar: {label: 'Títulos a pagar', icon: 'banknote-arrow-down', parent: 'financeiro_pagar'},
			financeiro_pagar_programacao: {label: 'Programação', icon: 'calendar-check', parent: 'financeiro_pagar'},
			financeiro_pagar_aprovacoes: {label: 'Aprovações', icon: 'stamp', parent: 'financeiro_pagar'},
			financeiro_pagar_recorrentes: {label: 'Recorrentes', icon: 'repeat', parent: 'financeiro_pagar'},
			financeiro_pagar_adiantamentos: {label: 'Adiantamentos', icon: 'wallet', parent: 'financeiro_pagar'},
			financeiro_pagar_reembolsos: {label: 'Reembolsos', icon: 'receipt', parent: 'financeiro_pagar'},
		financeiro_bancos: {label: 'Bancos', parent: 'financeiro', type: 'group'},
			financeiro_bancos_contas_bancarias: {label: 'Contas bancárias', icon: 'landmark', parent: 'financeiro_bancos'},
			financeiro_bancos_retorno_bancario: {label: 'Retorno bancário', icon: 'file-input', parent: 'financeiro_bancos'},
			financeiro_bancos_remessa_bancaria: {label: 'Remessa bancária', icon: 'file-output', parent: 'financeiro_bancos'},
			financeiro_bancos_conciliacao: {label: 'Conciliação', icon: 'scale', parent: 'financeiro_bancos'},
			financeiro_bancos_transferencias: {label: 'Transferências', icon: 'arrow-right-left', parent: 'financeiro_bancos'},
			financeiro_bancos_tarifas: {label: 'Tarifas', icon: 'coins', parent: 'financeiro_bancos'},
		financeiro_fiscal: {label: 'Fiscal', parent: 'financeiro', type: 'group'},
			financeiro_fiscal_notas_emitidas: {label: 'Notas emitidas', icon: 'file-check', parent: 'financeiro_fiscal'},
			financeiro_fiscal_emitir_nota: {label: 'Emitir nota', icon: 'file-plus', parent: 'financeiro_fiscal'},
			financeiro_fiscal_notas_canceladas: {label: 'Notas canceladas', icon: 'file-x', parent: 'financeiro_fiscal'},
			financeiro_fiscal_arquivos_xml: {label: 'Arquivos XML', icon: 'file-code', parent: 'financeiro_fiscal'},
			financeiro_fiscal_impostos: {label: 'Impostos', icon: 'percent', parent: 'financeiro_fiscal'},
			financeiro_fiscal_livros_fiscais: {label: 'Livros fiscais', icon: 'book-open', parent: 'financeiro_fiscal'},
		financeiro_contabil: {label: 'Contábil', parent: 'financeiro', type: 'group'},
			financeiro_contabil_lancamentos: {label: 'Lançamentos', icon: 'notebook-text', parent: 'financeiro_contabil'},
			financeiro_contabil_plano_de_contas: {label: 'Plano de contas', icon: 'list-tree', parent: 'financeiro_contabil'},
			financeiro_contabil_centros_de_custo: {label: 'Centros de custo', icon: 'chart-pie', parent: 'financeiro_contabil'},
			financeiro_contabil_fechamento: {label: 'Fechamento', icon: 'book-lock', parent: 'financeiro_contabil'},
			financeiro_contabil_balancete: {label: 'Balancete', icon: 'chart-column', parent: 'financeiro_contabil'},
			financeiro_contabil_razao: {label: 'Razão', icon: 'file-spreadsheet', parent: 'financeiro_contabil'},
		financeiro_analise: {label: 'Análise', parent: 'financeiro', type: 'group'},
			financeiro_analise_fluxo_de_caixa: {label: 'Fluxo de caixa', icon: 'chart-line', parent: 'financeiro_analise'},
			financeiro_analise_receitas: {label: 'Receitas', icon: 'trending-up', parent: 'financeiro_analise'},
			financeiro_analise_despesas: {label: 'Despesas', icon: 'trending-down', parent: 'financeiro_analise'},
			financeiro_analise_metas: {label: 'Metas', icon: 'target', parent: 'financeiro_analise'},
			financeiro_analise_simulador: {label: 'Simulador', icon: 'calculator', parent: 'financeiro_analise'},
			financeiro_analise_reservas: {label: 'Reservas', icon: 'piggy-bank', parent: 'financeiro_analise'},

		// ---------- Relatórios
		relatorios: {label: 'Relatórios', color: 'purple'},
		relatorios_vendas: {label: 'Vendas', parent: 'relatorios', type: 'group'},
			relatorios_vendas_por_periodo: {label: 'Por período', icon: 'chart-column', parent: 'relatorios_vendas'},
			relatorios_vendas_por_vendedor: {label: 'Por vendedor', icon: 'user-check', parent: 'relatorios_vendas'},
			relatorios_vendas_por_produto: {label: 'Por produto', icon: 'package-search', parent: 'relatorios_vendas'},
			relatorios_vendas_por_regiao: {label: 'Por região', icon: 'map', parent: 'relatorios_vendas'},
			relatorios_vendas_ranking: {label: 'Ranking', icon: 'trophy', parent: 'relatorios_vendas'},
			relatorios_vendas_conversao: {label: 'Conversão', icon: 'funnel', parent: 'relatorios_vendas'},
		relatorios_clientes: {label: 'Clientes', parent: 'relatorios', type: 'group'},
			relatorios_clientes_carteira_ativa: {label: 'Carteira ativa', icon: 'users', parent: 'relatorios_clientes'},
			relatorios_clientes_novos_clientes: {label: 'Novos clientes', icon: 'user-plus', parent: 'relatorios_clientes'},
			relatorios_clientes_aniversariantes: {label: 'Aniversariantes', icon: 'cake', parent: 'relatorios_clientes'},
			relatorios_clientes_fidelidade: {label: 'Fidelidade', icon: 'heart-handshake', parent: 'relatorios_clientes'},
			relatorios_clientes_sem_compras: {label: 'Sem compras', icon: 'clock', parent: 'relatorios_clientes'},
			relatorios_clientes_melhores_clientes: {label: 'Melhores clientes', icon: 'star', parent: 'relatorios_clientes'},
		relatorios_estoque: {label: 'Estoque', parent: 'relatorios', type: 'group'},
			relatorios_estoque_giro: {label: 'Giro', icon: 'chart-area', parent: 'relatorios_estoque'},
			relatorios_estoque_curva_abc: {label: 'Curva ABC', icon: 'layers', parent: 'relatorios_estoque'},
			relatorios_estoque_validade: {label: 'Validade', icon: 'calendar-x-2', parent: 'relatorios_estoque'},
			relatorios_estoque_posicao: {label: 'Posição', icon: 'clipboard-list', parent: 'relatorios_estoque'},
			relatorios_estoque_movimentacao: {label: 'Movimentação', icon: 'history', parent: 'relatorios_estoque'},
			relatorios_estoque_divergencias: {label: 'Divergências', icon: 'circle-alert', parent: 'relatorios_estoque'},
		relatorios_financeiro: {label: 'Financeiro', parent: 'relatorios', type: 'group'},
			relatorios_financeiro_resultado_dre: {label: 'Resultado (DRE)', icon: 'chart-line', parent: 'relatorios_financeiro'},
			relatorios_financeiro_comparativo: {label: 'Comparativo', icon: 'chart-no-axes-combined', parent: 'relatorios_financeiro'},
			relatorios_financeiro_por_categoria: {label: 'Por categoria', icon: 'chart-pie', parent: 'relatorios_financeiro'},
			relatorios_financeiro_comissoes: {label: 'Comissões', icon: 'hand-coins', parent: 'relatorios_financeiro'},
			relatorios_financeiro_faturamento: {label: 'Faturamento', icon: 'receipt-text', parent: 'relatorios_financeiro'},
			relatorios_financeiro_saldos: {label: 'Saldos', icon: 'wallet', parent: 'relatorios_financeiro'},
		relatorios_operacao: {label: 'Operação', parent: 'relatorios', type: 'group'},
			relatorios_operacao_produtividade: {label: 'Produtividade', icon: 'gauge', parent: 'relatorios_operacao'},
			relatorios_operacao_tempo_medio: {label: 'Tempo médio', icon: 'timer', parent: 'relatorios_operacao'},
			relatorios_operacao_entregas: {label: 'Entregas', icon: 'truck', parent: 'relatorios_operacao'},
			relatorios_operacao_atendimentos: {label: 'Atendimentos', icon: 'headset', parent: 'relatorios_operacao'},
			relatorios_operacao_manutencoes: {label: 'Manutenções', icon: 'wrench', parent: 'relatorios_operacao'},
			relatorios_operacao_combustivel: {label: 'Combustível', icon: 'fuel', parent: 'relatorios_operacao'},
		relatorios_ferramentas: {label: 'Ferramentas', parent: 'relatorios', type: 'group'},
			relatorios_ferramentas_novo_relatorio: {label: 'Novo relatório', icon: 'file-chart-column', parent: 'relatorios_ferramentas'},
			relatorios_ferramentas_agendar_envio: {label: 'Agendar envio', icon: 'calendar-clock', parent: 'relatorios_ferramentas'},
			relatorios_ferramentas_compartilhados: {label: 'Compartilhados', icon: 'share-2', parent: 'relatorios_ferramentas'},
			relatorios_ferramentas_favoritos: {label: 'Favoritos', icon: 'bookmark', parent: 'relatorios_ferramentas'},
			relatorios_ferramentas_exportacoes: {label: 'Exportações', icon: 'download', parent: 'relatorios_ferramentas'},
			relatorios_ferramentas_fila_de_impressao: {label: 'Fila de impressão', icon: 'printer', parent: 'relatorios_ferramentas'},

		// ---------- Sistema
		sistema: {label: 'Sistema', color: 'red'},
		sistema_acesso: {label: 'Acesso', parent: 'sistema', type: 'group'},
			sistema_acesso_usuarios: {label: 'Usuários', icon: 'user-cog', parent: 'sistema_acesso'},
			sistema_acesso_grupos: {label: 'Grupos', icon: 'users-round', parent: 'sistema_acesso'},
			sistema_acesso_permissoes: {label: 'Permissões', icon: 'key-round', parent: 'sistema_acesso'},
			sistema_acesso_autenticacao_2fa: {label: 'Autenticação 2FA', icon: 'shield-check', parent: 'sistema_acesso'},
			sistema_acesso_sessoes_ativas: {label: 'Sessões ativas', icon: 'log-in', parent: 'sistema_acesso'},
			sistema_acesso_bloqueios: {label: 'Bloqueios', icon: 'lock', parent: 'sistema_acesso'},
		sistema_ajustes: {label: 'Ajustes', parent: 'sistema', type: 'group'},
			sistema_ajustes_gerais: {label: 'Gerais', icon: 'settings', parent: 'sistema_ajustes'},
			sistema_ajustes_aparencia: {label: 'Aparência', icon: 'palette', parent: 'sistema_ajustes'},
			sistema_ajustes_idiomas: {label: 'Idiomas', icon: 'languages', parent: 'sistema_ajustes'},
			sistema_ajustes_notificacoes: {label: 'Notificações', icon: 'bell', parent: 'sistema_ajustes'},
			sistema_ajustes_servidor_de_email: {label: 'Servidor de email', icon: 'mail-check', parent: 'sistema_ajustes'},
			sistema_ajustes_fuso_horario: {label: 'Fuso horário', icon: 'clock', parent: 'sistema_ajustes'},
		sistema_integracoes: {label: 'Integrações', parent: 'sistema', type: 'group'},
			sistema_integracoes_conectores: {label: 'Conectores', icon: 'plug', parent: 'sistema_integracoes'},
			sistema_integracoes_webhooks: {label: 'Webhooks', icon: 'webhook', parent: 'sistema_integracoes'},
			sistema_integracoes_chaves_de_api: {label: 'Chaves de API', icon: 'key', parent: 'sistema_integracoes'},
			sistema_integracoes_nuvem: {label: 'Nuvem', icon: 'cloud', parent: 'sistema_integracoes'},
			sistema_integracoes_mensageria: {label: 'Mensageria', icon: 'message-square', parent: 'sistema_integracoes'},
			sistema_integracoes_pagamentos: {label: 'Pagamentos', icon: 'credit-card', parent: 'sistema_integracoes'},
		sistema_dados: {label: 'Dados', parent: 'sistema', type: 'group'},
			sistema_dados_banco_de_dados: {label: 'Banco de dados', icon: 'database', parent: 'sistema_dados'},
			sistema_dados_backups: {label: 'Backups', icon: 'database-backup', parent: 'sistema_dados'},
			sistema_dados_restaurar: {label: 'Restaurar', icon: 'upload', parent: 'sistema_dados'},
			sistema_dados_lixeira: {label: 'Lixeira', icon: 'trash-2', parent: 'sistema_dados'},
			sistema_dados_armazenamento: {label: 'Armazenamento', icon: 'hard-drive', parent: 'sistema_dados'},
			sistema_dados_limpeza: {label: 'Limpeza', icon: 'eraser', parent: 'sistema_dados'},
		sistema_auditoria: {label: 'Auditoria', parent: 'sistema', type: 'group'},
			sistema_auditoria_registros: {label: 'Registros', icon: 'scroll-text', parent: 'sistema_auditoria'},
			sistema_auditoria_acessos: {label: 'Acessos', icon: 'eye', parent: 'sistema_auditoria'},
			sistema_auditoria_alteracoes: {label: 'Alterações', icon: 'file-diff', parent: 'sistema_auditoria'},
			sistema_auditoria_erros: {label: 'Erros', icon: 'bug', parent: 'sistema_auditoria'},
			sistema_auditoria_desempenho: {label: 'Desempenho', icon: 'activity', parent: 'sistema_auditoria'},
			sistema_auditoria_trilha_por_usuario: {label: 'Trilha por usuário', icon: 'fingerprint', parent: 'sistema_auditoria'},
		sistema_ajuda: {label: 'Ajuda', parent: 'sistema', type: 'group'},
			sistema_ajuda_manual: {label: 'Manual', icon: 'book-open', parent: 'sistema_ajuda'},
			sistema_ajuda_videos: {label: 'Vídeos', icon: 'circle-play', parent: 'sistema_ajuda'},
			sistema_ajuda_atalhos: {label: 'Atalhos', icon: 'keyboard', parent: 'sistema_ajuda'},
			sistema_ajuda_suporte: {label: 'Suporte', icon: 'message-circle-question-mark', parent: 'sistema_ajuda'},
			sistema_ajuda_novidades: {label: 'Novidades', icon: 'megaphone', parent: 'sistema_ajuda'},
			sistema_ajuda_sobre: {label: 'Sobre', icon: 'info', parent: 'sistema_ajuda'}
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
	#jmm_app {padding: 10px 16px; background-color: #2c3a43; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #3a4851; border-color: #576778 #2c3a43 #2c3a43 #576778;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>Painel administrativo</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
