<?php
	// @title: Helpdesk estilo GLPI
	// @description: Menu inspirado em software de ITSM e inventário: ativos, assistência, gerência, ferramentas e administração.
	// @layout: full
	// @stage: 620
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- Ativos
		ativos: {label: 'Ativos', color: 'mblue'},
		ativos_computacao: {label: 'Computação', parent: 'ativos', type: 'group'},
			ativos_computacao_computadores: {label: 'Computadores', icon: 'monitor', parent: 'ativos_computacao'},
			ativos_computacao_notebooks: {label: 'Notebooks', icon: 'laptop', parent: 'ativos_computacao'},
			ativos_computacao_servidores: {label: 'Servidores', icon: 'server', parent: 'ativos_computacao'},
			ativos_computacao_tablets: {label: 'Tablets', icon: 'tablet', parent: 'ativos_computacao'},
			ativos_computacao_celulares: {label: 'Celulares', icon: 'smartphone', parent: 'ativos_computacao'},
		ativos_perifericos: {label: 'Periféricos', parent: 'ativos', type: 'group'},
			ativos_perifericos_monitores: {label: 'Monitores', icon: 'monitor-speaker', parent: 'ativos_perifericos'},
			ativos_perifericos_impressoras: {label: 'Impressoras', icon: 'printer', parent: 'ativos_perifericos'},
			ativos_perifericos_teclados: {label: 'Teclados', icon: 'keyboard', parent: 'ativos_perifericos'},
			ativos_perifericos_mouses: {label: 'Mouses', icon: 'mouse', parent: 'ativos_perifericos'},
			ativos_perifericos_cameras: {label: 'Câmeras', icon: 'webcam', parent: 'ativos_perifericos'},
		ativos_rede: {label: 'Rede', parent: 'ativos', type: 'group'},
			ativos_rede_roteadores: {label: 'Roteadores', icon: 'router', parent: 'ativos_rede'},
			ativos_rede_switches: {label: 'Switches', icon: 'network', parent: 'ativos_rede'},
			ativos_rede_pontos_de_acesso: {label: 'Pontos de acesso', icon: 'wifi', parent: 'ativos_rede'},
			ativos_rede_cabos: {label: 'Cabos', icon: 'cable', parent: 'ativos_rede'},
			ativos_rede_portas: {label: 'Portas', icon: 'ethernet-port', parent: 'ativos_rede'},
		ativos_programas: {label: 'Programas', parent: 'ativos', type: 'group'},
			ativos_programas_programas: {label: 'Programas', icon: 'app-window', parent: 'ativos_programas'},
			ativos_programas_licencas: {label: 'Licenças', icon: 'file-badge', parent: 'ativos_programas'},
			ativos_programas_versoes: {label: 'Versões', icon: 'package-check', parent: 'ativos_programas'},
			ativos_programas_nao_autorizados: {label: 'Não autorizados', icon: 'ban', parent: 'ativos_programas'},
		ativos_consumiveis: {label: 'Consumíveis', parent: 'ativos', type: 'group'},
			ativos_consumiveis_cartuchos: {label: 'Cartuchos', icon: 'droplets', parent: 'ativos_consumiveis'},
			ativos_consumiveis_baterias: {label: 'Baterias', icon: 'battery', parent: 'ativos_consumiveis'},
			ativos_consumiveis_componentes: {label: 'Componentes', icon: 'memory-stick', parent: 'ativos_consumiveis'},
			ativos_consumiveis_estoque: {label: 'Estoque', icon: 'boxes', parent: 'ativos_consumiveis'},
		ativos_data_center: {label: 'Data center', parent: 'ativos', type: 'group'},
			ativos_data_center_salas: {label: 'Salas', icon: 'building-2', parent: 'ativos_data_center'},
			ativos_data_center_racks: {label: 'Racks', icon: 'panels-top-left', parent: 'ativos_data_center'},
			ativos_data_center_pdus: {label: 'PDUs', icon: 'plug-zap', parent: 'ativos_data_center'},
			ativos_data_center_climatizacao: {label: 'Climatização', icon: 'thermometer', parent: 'ativos_data_center'},
			ativos_data_center_todos_os_ativos: {label: 'Todos os ativos', icon: 'globe', parent: 'ativos_data_center'},

		// ---------- Assistência
		assistencia: {label: 'Assistência', color: 'green'},
		assistencia_chamados: {label: 'Chamados', parent: 'assistencia', type: 'group'},
			assistencia_chamados_chamados: {label: 'Chamados', icon: 'ticket', parent: 'assistencia_chamados'},
			assistencia_chamados_criar_chamado: {label: 'Criar chamado', icon: 'ticket-plus', parent: 'assistencia_chamados'},
			assistencia_chamados_meus_chamados: {label: 'Meus chamados', icon: 'user-round', parent: 'assistencia_chamados'},
			assistencia_chamados_do_meu_grupo: {label: 'Do meu grupo', icon: 'users-round', parent: 'assistencia_chamados'},
			assistencia_chamados_solucionados: {label: 'Solucionados', icon: 'circle-check', parent: 'assistencia_chamados'},
		assistencia_problemas: {label: 'Problemas', parent: 'assistencia', type: 'group'},
			assistencia_problemas_problemas: {label: 'Problemas', icon: 'bug', parent: 'assistencia_problemas'},
			assistencia_problemas_novo_problema: {label: 'Novo problema', icon: 'circle-plus', parent: 'assistencia_problemas'},
			assistencia_problemas_causa_raiz: {label: 'Causa raiz', icon: 'search-check', parent: 'assistencia_problemas'},
			assistencia_problemas_erros_conhecidos: {label: 'Erros conhecidos', icon: 'book-open', parent: 'assistencia_problemas'},
		assistencia_mudancas: {label: 'Mudanças', parent: 'assistencia', type: 'group'},
			assistencia_mudancas_mudancas: {label: 'Mudanças', icon: 'git-pull-request', parent: 'assistencia_mudancas'},
			assistencia_mudancas_nova_mudanca: {label: 'Nova mudança', icon: 'circle-plus', parent: 'assistencia_mudancas'},
			assistencia_mudancas_aprovacoes: {label: 'Aprovações', icon: 'stamp', parent: 'assistencia_mudancas'},
			assistencia_mudancas_calendario: {label: 'Calendário', icon: 'calendar-range', parent: 'assistencia_mudancas'},
			assistencia_mudancas_reversoes: {label: 'Reversões', icon: 'undo-2', parent: 'assistencia_mudancas'},
		assistencia_planejamento: {label: 'Planejamento', parent: 'assistencia', type: 'group'},
			assistencia_planejamento_agenda: {label: 'Agenda', icon: 'calendar-days', parent: 'assistencia_planejamento'},
			assistencia_planejamento_tecnicos: {label: 'Técnicos', icon: 'users', parent: 'assistencia_planejamento'},
			assistencia_planejamento_recorrentes: {label: 'Recorrentes', icon: 'repeat', parent: 'assistencia_planejamento'},
			assistencia_planejamento_plantoes: {label: 'Plantões', icon: 'clock', parent: 'assistencia_planejamento'},
		assistencia_catalogo: {label: 'Catálogo', parent: 'assistencia', type: 'group'},
			assistencia_catalogo_formularios: {label: 'Formulários', icon: 'form', parent: 'assistencia_catalogo'},
			assistencia_catalogo_servicos: {label: 'Serviços', icon: 'concierge-bell', parent: 'assistencia_catalogo'},
			assistencia_catalogo_modelos: {label: 'Modelos', icon: 'layout-template', parent: 'assistencia_catalogo'},
			assistencia_catalogo_categorias: {label: 'Categorias', icon: 'tags', parent: 'assistencia_catalogo'},
		assistencia_estatisticas: {label: 'Estatísticas', parent: 'assistencia', type: 'group'},
			assistencia_estatisticas_por_tecnico: {label: 'Por técnico', icon: 'chart-column', parent: 'assistencia_estatisticas'},
			assistencia_estatisticas_por_categoria: {label: 'Por categoria', icon: 'chart-pie', parent: 'assistencia_estatisticas'},
			assistencia_estatisticas_tempo_de_solucao: {label: 'Tempo de solução', icon: 'timer', parent: 'assistencia_estatisticas'},
			assistencia_estatisticas_satisfacao: {label: 'Satisfação', icon: 'smile', parent: 'assistencia_estatisticas'},
			assistencia_estatisticas_cumprimento_sla: {label: 'Cumprimento SLA', icon: 'gauge', parent: 'assistencia_estatisticas'},

		// ---------- Gerência
		gerencia: {label: 'Gerência', color: 'orange'},
		gerencia_contratos: {label: 'Contratos', parent: 'gerencia', type: 'group'},
			gerencia_contratos_contratos: {label: 'Contratos', icon: 'file-signature', parent: 'gerencia_contratos'},
			gerencia_contratos_vencimentos: {label: 'Vencimentos', icon: 'calendar-x', parent: 'gerencia_contratos'},
			gerencia_contratos_fornecedores: {label: 'Fornecedores', icon: 'building', parent: 'gerencia_contratos'},
			gerencia_contratos_contatos: {label: 'Contatos', icon: 'contact', parent: 'gerencia_contratos'},
		gerencia_financeiro: {label: 'Financeiro', parent: 'gerencia', type: 'group'},
			gerencia_financeiro_orcamentos: {label: 'Orçamentos', icon: 'wallet', parent: 'gerencia_financeiro'},
			gerencia_financeiro_compras: {label: 'Compras', icon: 'receipt', parent: 'gerencia_financeiro'},
			gerencia_financeiro_depreciacao: {label: 'Depreciação', icon: 'trending-down', parent: 'gerencia_financeiro'},
			gerencia_financeiro_custo_total: {label: 'Custo total', icon: 'circle-dollar-sign', parent: 'gerencia_financeiro'},
		gerencia_documentos: {label: 'Documentos', parent: 'gerencia', type: 'group'},
			gerencia_documentos_documentos: {label: 'Documentos', icon: 'file-text', parent: 'gerencia_documentos'},
			gerencia_documentos_pastas: {label: 'Pastas', icon: 'folder-open', parent: 'gerencia_documentos'},
			gerencia_documentos_enviar_arquivo: {label: 'Enviar arquivo', icon: 'upload', parent: 'gerencia_documentos'},
			gerencia_documentos_tipos: {label: 'Tipos', icon: 'files', parent: 'gerencia_documentos'},
		gerencia_conectividade: {label: 'Conectividade', parent: 'gerencia', type: 'group'},
			gerencia_conectividade_linhas: {label: 'Linhas', icon: 'phone', parent: 'gerencia_conectividade'},
			gerencia_conectividade_planos: {label: 'Planos', icon: 'smartphone', parent: 'gerencia_conectividade'},
			gerencia_conectividade_dominios: {label: 'Domínios', icon: 'globe', parent: 'gerencia_conectividade'},
			gerencia_conectividade_certificados: {label: 'Certificados', icon: 'file-key', parent: 'gerencia_conectividade'},
		gerencia_infraestrutura: {label: 'Infraestrutura', parent: 'gerencia', type: 'group'},
			gerencia_infraestrutura_clusters: {label: 'Clusters', icon: 'boxes', parent: 'gerencia_infraestrutura'},
			gerencia_infraestrutura_aplicacoes: {label: 'Aplicações', icon: 'app-window-mac', parent: 'gerencia_infraestrutura'},
			gerencia_infraestrutura_bancos_de_dados: {label: 'Bancos de dados', icon: 'database', parent: 'gerencia_infraestrutura'},
			gerencia_infraestrutura_nuvem: {label: 'Nuvem', icon: 'cloud', parent: 'gerencia_infraestrutura'},
		gerencia_niveis: {label: 'Níveis', parent: 'gerencia', type: 'group'},
			gerencia_niveis_sla: {label: 'SLA', icon: 'file-clock', parent: 'gerencia_niveis'},
			gerencia_niveis_ola: {label: 'OLA', icon: 'handshake', parent: 'gerencia_niveis'},
			gerencia_niveis_calendarios: {label: 'Calendários', icon: 'calendar', parent: 'gerencia_niveis'},
			gerencia_niveis_escalonamento: {label: 'Escalonamento', icon: 'bell', parent: 'gerencia_niveis'},

		// ---------- Ferramentas
		ferramentas: {label: 'Ferramentas', color: 'purple'},
		ferramentas_projetos: {label: 'Projetos', parent: 'ferramentas', type: 'group'},
			ferramentas_projetos_projetos: {label: 'Projetos', icon: 'folder-kanban', parent: 'ferramentas_projetos'},
			ferramentas_projetos_tarefas: {label: 'Tarefas', icon: 'square-check', parent: 'ferramentas_projetos'},
			ferramentas_projetos_quadro: {label: 'Quadro', icon: 'kanban', parent: 'ferramentas_projetos'},
			ferramentas_projetos_marcos: {label: 'Marcos', icon: 'flag', parent: 'ferramentas_projetos'},
		ferramentas_conhecimento: {label: 'Conhecimento', parent: 'ferramentas', type: 'group'},
			ferramentas_conhecimento_base: {label: 'Base', icon: 'book-open', parent: 'ferramentas_conhecimento'},
			ferramentas_conhecimento_perguntas: {label: 'Perguntas', icon: 'circle-question-mark', parent: 'ferramentas_conhecimento'},
			ferramentas_conhecimento_novo_artigo: {label: 'Novo artigo', icon: 'file-pen', parent: 'ferramentas_conhecimento'},
			ferramentas_conhecimento_mais_vistos: {label: 'Mais vistos', icon: 'star', parent: 'ferramentas_conhecimento'},
		ferramentas_comunicacao: {label: 'Comunicação', parent: 'ferramentas', type: 'group'},
			ferramentas_comunicacao_lembretes: {label: 'Lembretes', icon: 'sticky-note', parent: 'ferramentas_comunicacao'},
			ferramentas_comunicacao_feeds_rss: {label: 'Feeds RSS', icon: 'rss', parent: 'ferramentas_comunicacao'},
			ferramentas_comunicacao_avisos: {label: 'Avisos', icon: 'megaphone', parent: 'ferramentas_comunicacao'},
			ferramentas_comunicacao_discussoes: {label: 'Discussões', icon: 'messages-square', parent: 'ferramentas_comunicacao'},
		ferramentas_reservas: {label: 'Reservas', parent: 'ferramentas', type: 'group'},
			ferramentas_reservas_reservar_item: {label: 'Reservar item', icon: 'calendar-check', parent: 'ferramentas_reservas'},
			ferramentas_reservas_itens_reservaveis: {label: 'Itens reserváveis', icon: 'monitor-check', parent: 'ferramentas_reservas'},
			ferramentas_reservas_minhas_reservas: {label: 'Minhas reservas', icon: 'calendar-clock', parent: 'ferramentas_reservas'},
			ferramentas_reservas_historico: {label: 'Histórico', icon: 'history', parent: 'ferramentas_reservas'},
		ferramentas_relatorios: {label: 'Relatórios', parent: 'ferramentas', type: 'group'},
			ferramentas_relatorios_padrao: {label: 'Padrão', icon: 'file-chart-column', parent: 'ferramentas_relatorios'},
			ferramentas_relatorios_exportar: {label: 'Exportar', icon: 'file-spreadsheet', parent: 'ferramentas_relatorios'},
			ferramentas_relatorios_tendencias: {label: 'Tendências', icon: 'chart-line', parent: 'ferramentas_relatorios'},
			ferramentas_relatorios_imprimir: {label: 'Imprimir', icon: 'printer', parent: 'ferramentas_relatorios'},
		ferramentas_atalhos: {label: 'Atalhos', parent: 'ferramentas', type: 'group'},
			ferramentas_atalhos_pesquisas_salvas: {label: 'Pesquisas salvas', icon: 'bookmark', parent: 'ferramentas_atalhos'},
			ferramentas_atalhos_alertas: {label: 'Alertas', icon: 'bell-ring', parent: 'ferramentas_atalhos'},
			ferramentas_atalhos_ler_etiqueta: {label: 'Ler etiqueta', icon: 'scan-barcode', parent: 'ferramentas_atalhos'},
			ferramentas_atalhos_gerar_qr_code: {label: 'Gerar QR code', icon: 'qr-code', parent: 'ferramentas_atalhos'},

		// ---------- Administração
		administracao: {label: 'Administração', color: 'red'},
		administracao_pessoas: {label: 'Pessoas', parent: 'administracao', type: 'group'},
			administracao_pessoas_usuarios: {label: 'Usuários', icon: 'users', parent: 'administracao_pessoas'},
			administracao_pessoas_grupos: {label: 'Grupos', icon: 'users-round', parent: 'administracao_pessoas'},
			administracao_pessoas_perfis: {label: 'Perfis', icon: 'id-card', parent: 'administracao_pessoas'},
			administracao_pessoas_entidades: {label: 'Entidades', icon: 'network', parent: 'administracao_pessoas'},
		administracao_regras: {label: 'Regras', parent: 'administracao', type: 'group'},
			administracao_regras_regras: {label: 'Regras', icon: 'list-checks', parent: 'administracao_regras'},
			administracao_regras_atribuicao: {label: 'Atribuição', icon: 'split', parent: 'administracao_regras'},
			administracao_regras_dicionarios: {label: 'Dicionários', icon: 'book-a', parent: 'administracao_regras'},
			administracao_regras_automacoes: {label: 'Automações', icon: 'workflow', parent: 'administracao_regras'},
		administracao_inventario: {label: 'Inventário', parent: 'administracao', type: 'group'},
			administracao_inventario_descoberta: {label: 'Descoberta', icon: 'radar', parent: 'administracao_inventario'},
			administracao_inventario_agentes: {label: 'Agentes', icon: 'bot', parent: 'administracao_inventario'},
			administracao_inventario_varreduras: {label: 'Varreduras', icon: 'scan-search', parent: 'administracao_inventario'},
			administracao_inventario_fila_de_coleta: {label: 'Fila de coleta', icon: 'refresh-cw', parent: 'administracao_inventario'},
		administracao_configuracao: {label: 'Configuração', parent: 'administracao', type: 'group'},
			administracao_configuracao_geral: {label: 'Geral', icon: 'settings', parent: 'administracao_configuracao'},
			administracao_configuracao_listas_suspensas: {label: 'Listas suspensas', icon: 'list', parent: 'administracao_configuracao'},
			administracao_configuracao_plugins: {label: 'Plugins', icon: 'plug', parent: 'administracao_configuracao'},
			administracao_configuracao_webhooks: {label: 'Webhooks', icon: 'webhook', parent: 'administracao_configuracao'},
			administracao_configuracao_api: {label: 'API', icon: 'key', parent: 'administracao_configuracao'},
		administracao_notificacoes: {label: 'Notificações', parent: 'administracao', type: 'group'},
			administracao_notificacoes_notificacoes: {label: 'Notificações', icon: 'bell', parent: 'administracao_notificacoes'},
			administracao_notificacoes_coletores: {label: 'Coletores', icon: 'mail', parent: 'administracao_notificacoes'},
			administracao_notificacoes_modelos: {label: 'Modelos', icon: 'layout-template', parent: 'administracao_notificacoes'},
			administracao_notificacoes_fila_de_envio: {label: 'Fila de envio', icon: 'send', parent: 'administracao_notificacoes'},
		administracao_sistema: {label: 'Sistema', parent: 'administracao', type: 'group'},
			administracao_sistema_logs: {label: 'Logs', icon: 'scroll-text', parent: 'administracao_sistema'},
			administracao_sistema_acoes_automaticas: {label: 'Ações automáticas', icon: 'clock', parent: 'administracao_sistema'},
			administracao_sistema_backup: {label: 'Backup', icon: 'database-backup', parent: 'administracao_sistema'},
			administracao_sistema_autenticacao: {label: 'Autenticação', icon: 'shield-check', parent: 'administracao_sistema'},
			administracao_sistema_lixeira: {label: 'Lixeira', icon: 'trash-2', parent: 'administracao_sistema'}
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
	#jmm_app {padding: 10px 16px; background-color: #1f2b47; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #2f3f64; border-color: #5a6c97 #1f2b47 #1f2b47 #5a6c97;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>Central de serviços de TI</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
