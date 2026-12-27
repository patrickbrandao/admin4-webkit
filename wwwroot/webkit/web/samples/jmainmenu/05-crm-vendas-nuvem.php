<?php
	// @title: CRM estilo Salesforce
	// @description: Menu inspirado em CRM de vendas em nuvem: vendas, atendimento, marketing, análises e configuração.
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
		vendas: {label: 'Vendas', color: 'dblue'},
		vendas_pipeline: {label: 'Pipeline', parent: 'vendas', type: 'group'},
			vendas_pipeline_leads: {label: 'Leads', icon: 'user-plus', parent: 'vendas_pipeline'},
			vendas_pipeline_oportunidades: {label: 'Oportunidades', icon: 'crown', parent: 'vendas_pipeline'},
			vendas_pipeline_quadro_de_etapas: {label: 'Quadro de etapas', icon: 'kanban', parent: 'vendas_pipeline'},
			vendas_pipeline_previsao_de_vendas: {label: 'Previsão de vendas', icon: 'trending-up', parent: 'vendas_pipeline'},
			vendas_pipeline_concorrentes: {label: 'Concorrentes', icon: 'swords', parent: 'vendas_pipeline'},
		vendas_contas: {label: 'Contas', parent: 'vendas', type: 'group'},
			vendas_contas_contas: {label: 'Contas', icon: 'building-2', parent: 'vendas_contas'},
			vendas_contas_contatos: {label: 'Contatos', icon: 'contact', parent: 'vendas_contas'},
			vendas_contas_hierarquia: {label: 'Hierarquia', icon: 'network', parent: 'vendas_contas'},
			vendas_contas_parceiros: {label: 'Parceiros', icon: 'handshake', parent: 'vendas_contas'},
			vendas_contas_territorios: {label: 'Territórios', icon: 'map', parent: 'vendas_contas'},
		vendas_propostas: {label: 'Propostas', parent: 'vendas', type: 'group'},
			vendas_propostas_cotacoes: {label: 'Cotações', icon: 'file-text', parent: 'vendas_propostas'},
			vendas_propostas_contratos: {label: 'Contratos', icon: 'file-signature', parent: 'vendas_propostas'},
			vendas_propostas_pedidos: {label: 'Pedidos', icon: 'shopping-bag', parent: 'vendas_propostas'},
			vendas_propostas_descontos: {label: 'Descontos', icon: 'badge-percent', parent: 'vendas_propostas'},
			vendas_propostas_aprovacoes: {label: 'Aprovações', icon: 'stamp', parent: 'vendas_propostas'},
		vendas_catalogo: {label: 'Catálogo', parent: 'vendas', type: 'group'},
			vendas_catalogo_produtos: {label: 'Produtos', icon: 'package', parent: 'vendas_catalogo'},
			vendas_catalogo_catalogos_de_preco: {label: 'Catálogos de preço', icon: 'book-open', parent: 'vendas_catalogo'},
			vendas_catalogo_pacotes: {label: 'Pacotes', icon: 'boxes', parent: 'vendas_catalogo'},
			vendas_catalogo_assinaturas: {label: 'Assinaturas', icon: 'repeat', parent: 'vendas_catalogo'},
			vendas_catalogo_familias: {label: 'Famílias', icon: 'layers', parent: 'vendas_catalogo'},
		vendas_atividades: {label: 'Atividades', parent: 'vendas', type: 'group'},
			vendas_atividades_tarefas: {label: 'Tarefas', icon: 'square-check', parent: 'vendas_atividades'},
			vendas_atividades_eventos: {label: 'Eventos', icon: 'calendar-days', parent: 'vendas_atividades'},
			vendas_atividades_registrar_ligacao: {label: 'Registrar ligação', icon: 'phone-call', parent: 'vendas_atividades'},
			vendas_atividades_enviar_email: {label: 'Enviar email', icon: 'mail', parent: 'vendas_atividades'},
			vendas_atividades_anotacoes: {label: 'Anotações', icon: 'notebook-pen', parent: 'vendas_atividades'},
		vendas_desempenho: {label: 'Desempenho', parent: 'vendas', type: 'group'},
			vendas_desempenho_metas: {label: 'Metas', icon: 'target', parent: 'vendas_desempenho'},
			vendas_desempenho_placar: {label: 'Placar', icon: 'trophy', parent: 'vendas_desempenho'},
			vendas_desempenho_comissoes: {label: 'Comissões', icon: 'hand-coins', parent: 'vendas_desempenho'},
			vendas_desempenho_cadencias: {label: 'Cadências', icon: 'route', parent: 'vendas_desempenho'},
			vendas_desempenho_pontuacao_de_leads: {label: 'Pontuação de leads', icon: 'sparkles', parent: 'vendas_desempenho'},

		// ---------- Atendimento
		atendimento: {label: 'Atendimento', color: 'purple'},
		atendimento_casos: {label: 'Casos', parent: 'atendimento', type: 'group'},
			atendimento_casos_todos_os_casos: {label: 'Todos os casos', icon: 'briefcase', parent: 'atendimento_casos'},
			atendimento_casos_novo_caso: {label: 'Novo caso', icon: 'folder-plus', parent: 'atendimento_casos'},
			atendimento_casos_escalados: {label: 'Escalados', icon: 'flame', parent: 'atendimento_casos'},
			atendimento_casos_filas: {label: 'Filas', icon: 'list-ordered', parent: 'atendimento_casos'},
			atendimento_casos_unificar_casos: {label: 'Unificar casos', icon: 'git-merge', parent: 'atendimento_casos'},
		atendimento_canais: {label: 'Canais', parent: 'atendimento', type: 'group'},
			atendimento_canais_chat_ao_vivo: {label: 'Chat ao vivo', icon: 'message-circle', parent: 'atendimento_canais'},
			atendimento_canais_telefonia: {label: 'Telefonia', icon: 'phone', parent: 'atendimento_canais'},
			atendimento_canais_email_para_caso: {label: 'Email para caso', icon: 'mail', parent: 'atendimento_canais'},
			atendimento_canais_redes_sociais: {label: 'Redes sociais', icon: 'share-2', parent: 'atendimento_canais'},
			atendimento_canais_mensagens: {label: 'Mensagens', icon: 'smartphone', parent: 'atendimento_canais'},
		atendimento_conhecimento: {label: 'Conhecimento', parent: 'atendimento', type: 'group'},
			atendimento_conhecimento_artigos: {label: 'Artigos', icon: 'book-open', parent: 'atendimento_conhecimento'},
			atendimento_conhecimento_rascunhos: {label: 'Rascunhos', icon: 'file-pen', parent: 'atendimento_conhecimento'},
			atendimento_conhecimento_perguntas: {label: 'Perguntas', icon: 'circle-question-mark', parent: 'atendimento_conhecimento'},
			atendimento_conhecimento_categorias: {label: 'Categorias', icon: 'tags', parent: 'atendimento_conhecimento'},
			atendimento_conhecimento_avaliacoes: {label: 'Avaliações', icon: 'thumbs-up', parent: 'atendimento_conhecimento'},
		atendimento_campo: {label: 'Campo', parent: 'atendimento', type: 'group'},
			atendimento_campo_visitas_tecnicas: {label: 'Visitas técnicas', icon: 'truck', parent: 'atendimento_campo'},
			atendimento_campo_agenda: {label: 'Agenda', icon: 'calendar-clock', parent: 'atendimento_campo'},
			atendimento_campo_tecnicos: {label: 'Técnicos', icon: 'hard-hat', parent: 'atendimento_campo'},
			atendimento_campo_mapa: {label: 'Mapa', icon: 'map-pinned', parent: 'atendimento_campo'},
			atendimento_campo_ordens_de_trabalho: {label: 'Ordens de trabalho', icon: 'wrench', parent: 'atendimento_campo'},
		atendimento_direitos: {label: 'Direitos', parent: 'atendimento', type: 'group'},
			atendimento_direitos_garantias: {label: 'Garantias', icon: 'file-badge', parent: 'atendimento_direitos'},
			atendimento_direitos_marcos_de_sla: {label: 'Marcos de SLA', icon: 'timer', parent: 'atendimento_direitos'},
			atendimento_direitos_coberturas: {label: 'Coberturas', icon: 'shield-check', parent: 'atendimento_direitos'},
			atendimento_direitos_vencimentos: {label: 'Vencimentos', icon: 'calendar-x', parent: 'atendimento_direitos'},
			atendimento_direitos_ativos: {label: 'Ativos', icon: 'package-check', parent: 'atendimento_direitos'},
		atendimento_portal: {label: 'Portal', parent: 'atendimento', type: 'group'},
			atendimento_portal_comunidade: {label: 'Comunidade', icon: 'globe', parent: 'atendimento_portal'},
			atendimento_portal_membros: {label: 'Membros', icon: 'users', parent: 'atendimento_portal'},
			atendimento_portal_discussoes: {label: 'Discussões', icon: 'messages-square', parent: 'atendimento_portal'},
			atendimento_portal_comunicados: {label: 'Comunicados', icon: 'megaphone', parent: 'atendimento_portal'},
			atendimento_portal_aparencia: {label: 'Aparência', icon: 'palette', parent: 'atendimento_portal'},

		// ---------- Marketing
		marketing: {label: 'Marketing', color: 'orange'},
		marketing_campanhas: {label: 'Campanhas', parent: 'marketing', type: 'group'},
			marketing_campanhas_campanhas: {label: 'Campanhas', icon: 'megaphone', parent: 'marketing_campanhas'},
			marketing_campanhas_nova_campanha: {label: 'Nova campanha', icon: 'circle-plus', parent: 'marketing_campanhas'},
			marketing_campanhas_membros: {label: 'Membros', icon: 'users', parent: 'marketing_campanhas'},
			marketing_campanhas_hierarquia: {label: 'Hierarquia', icon: 'git-branch', parent: 'marketing_campanhas'},
			marketing_campanhas_orcamento: {label: 'Orçamento', icon: 'wallet', parent: 'marketing_campanhas'},
		marketing_email: {label: 'Email', parent: 'marketing', type: 'group'},
			marketing_email_disparos: {label: 'Disparos', icon: 'mail', parent: 'marketing_email'},
			marketing_email_modelos: {label: 'Modelos', icon: 'layout-template', parent: 'marketing_email'},
			marketing_email_testes_a_b: {label: 'Testes A/B', icon: 'flask-conical', parent: 'marketing_email'},
			marketing_email_aberturas: {label: 'Aberturas', icon: 'mail-open', parent: 'marketing_email'},
			marketing_email_descadastros: {label: 'Descadastros', icon: 'mail-x', parent: 'marketing_email'},
		marketing_jornadas: {label: 'Jornadas', parent: 'marketing', type: 'group'},
			marketing_jornadas_construtor: {label: 'Construtor', icon: 'route', parent: 'marketing_jornadas'},
			marketing_jornadas_gatilhos: {label: 'Gatilhos', icon: 'zap', parent: 'marketing_jornadas'},
			marketing_jornadas_condicoes: {label: 'Condições', icon: 'split', parent: 'marketing_jornadas'},
			marketing_jornadas_em_andamento: {label: 'Em andamento', icon: 'circle-play', parent: 'marketing_jornadas'},
			marketing_jornadas_historico: {label: 'Histórico', icon: 'history', parent: 'marketing_jornadas'},
		marketing_publicos: {label: 'Públicos', parent: 'marketing', type: 'group'},
			marketing_publicos_segmentos: {label: 'Segmentos', icon: 'users-round', parent: 'marketing_publicos'},
			marketing_publicos_listas: {label: 'Listas', icon: 'list-filter', parent: 'marketing_publicos'},
			marketing_publicos_extensoes_de_dados: {label: 'Extensões de dados', icon: 'database', parent: 'marketing_publicos'},
			marketing_publicos_duplicados: {label: 'Duplicados', icon: 'copy-x', parent: 'marketing_publicos'},
			marketing_publicos_consentimentos: {label: 'Consentimentos', icon: 'shield-check', parent: 'marketing_publicos'},
		marketing_paginas: {label: 'Páginas', parent: 'marketing', type: 'group'},
			marketing_paginas_landing_pages: {label: 'Landing pages', icon: 'panel-top', parent: 'marketing_paginas'},
			marketing_paginas_formularios: {label: 'Formulários', icon: 'form', parent: 'marketing_paginas'},
			marketing_paginas_botoes: {label: 'Botões', icon: 'mouse-pointer-click', parent: 'marketing_paginas'},
			marketing_paginas_links_curtos: {label: 'Links curtos', icon: 'link', parent: 'marketing_paginas'},
			marketing_paginas_qr_codes: {label: 'QR codes', icon: 'qr-code', parent: 'marketing_paginas'},
		marketing_midia: {label: 'Mídia', parent: 'marketing', type: 'group'},
			marketing_midia_imagens: {label: 'Imagens', icon: 'image', parent: 'marketing_midia'},
			marketing_midia_videos: {label: 'Vídeos', icon: 'video', parent: 'marketing_midia'},
			marketing_midia_biblioteca: {label: 'Biblioteca', icon: 'folder-open', parent: 'marketing_midia'},
			marketing_midia_publicacoes: {label: 'Publicações', icon: 'share-2', parent: 'marketing_midia'},
			marketing_midia_anuncios: {label: 'Anúncios', icon: 'badge-dollar-sign', parent: 'marketing_midia'},

		// ---------- Análises
		analises: {label: 'Análises', color: 'green'},
		analises_relatorios: {label: 'Relatórios', parent: 'analises', type: 'group'},
			analises_relatorios_todos: {label: 'Todos', icon: 'file-chart-column', parent: 'analises_relatorios'},
			analises_relatorios_novo_relatorio: {label: 'Novo relatório', icon: 'circle-plus', parent: 'analises_relatorios'},
			analises_relatorios_favoritos: {label: 'Favoritos', icon: 'star', parent: 'analises_relatorios'},
			analises_relatorios_pastas: {label: 'Pastas', icon: 'folder-open', parent: 'analises_relatorios'},
			analises_relatorios_assinados: {label: 'Assinados', icon: 'calendar-clock', parent: 'analises_relatorios'},
		analises_paineis: {label: 'Painéis', parent: 'analises', type: 'group'},
			analises_paineis_executivo: {label: 'Executivo', icon: 'layout-dashboard', parent: 'analises_paineis'},
			analises_paineis_vendas: {label: 'Vendas', icon: 'gauge', parent: 'analises_paineis'},
			analises_paineis_atendimento: {label: 'Atendimento', icon: 'headset', parent: 'analises_paineis'},
			analises_paineis_marketing: {label: 'Marketing', icon: 'megaphone', parent: 'analises_paineis'},
			analises_paineis_novo_painel: {label: 'Novo painel', icon: 'plus', parent: 'analises_paineis'},
		analises_funil: {label: 'Funil', parent: 'analises', type: 'group'},
			analises_funil_conversao: {label: 'Conversão', icon: 'funnel', parent: 'analises_funil'},
			analises_funil_ciclo_de_vendas: {label: 'Ciclo de vendas', icon: 'timer', parent: 'analises_funil'},
			analises_funil_motivos_de_perda: {label: 'Motivos de perda', icon: 'circle-x', parent: 'analises_funil'},
			analises_funil_por_etapa: {label: 'Por etapa', icon: 'chart-column', parent: 'analises_funil'},
			analises_funil_por_vendedor: {label: 'Por vendedor', icon: 'user-check', parent: 'analises_funil'},
		analises_receita: {label: 'Receita', parent: 'analises', type: 'group'},
			analises_receita_mensal: {label: 'Mensal', icon: 'chart-line', parent: 'analises_receita'},
			analises_receita_recorrente: {label: 'Recorrente', icon: 'repeat', parent: 'analises_receita'},
			analises_receita_cancelamentos: {label: 'Cancelamentos', icon: 'trending-down', parent: 'analises_receita'},
			analises_receita_por_produto: {label: 'Por produto', icon: 'chart-pie', parent: 'analises_receita'},
			analises_receita_por_regiao: {label: 'Por região', icon: 'earth', parent: 'analises_receita'},
		analises_inteligencia: {label: 'Inteligência', parent: 'analises', type: 'group'},
			analises_inteligencia_previsoes: {label: 'Previsões', icon: 'sparkles', parent: 'analises_inteligencia'},
			analises_inteligencia_recomendacoes: {label: 'Recomendações', icon: 'lightbulb', parent: 'analises_inteligencia'},
			analises_inteligencia_modelos: {label: 'Modelos', icon: 'brain', parent: 'analises_inteligencia'},
			analises_inteligencia_anomalias: {label: 'Anomalias', icon: 'scan-search', parent: 'analises_inteligencia'},
			analises_inteligencia_pergunte_aos_dados: {label: 'Pergunte aos dados', icon: 'message-square-text', parent: 'analises_inteligencia'},
		analises_dados: {label: 'Dados', parent: 'analises', type: 'group'},
			analises_dados_exportar: {label: 'Exportar', icon: 'file-down', parent: 'analises_dados'},
			analises_dados_importar: {label: 'Importar', icon: 'file-up', parent: 'analises_dados'},
			analises_dados_sincronizar: {label: 'Sincronizar', icon: 'refresh-cw', parent: 'analises_dados'},
			analises_dados_conjuntos: {label: 'Conjuntos', icon: 'database', parent: 'analises_dados'},
			analises_dados_receitas: {label: 'Receitas', icon: 'workflow', parent: 'analises_dados'},

		// ---------- Configuração
		configuracao: {label: 'Configuração', color: 'gray'},
		configuracao_usuarios: {label: 'Usuários', parent: 'configuracao', type: 'group'},
			configuracao_usuarios_usuarios: {label: 'Usuários', icon: 'user-cog', parent: 'configuracao_usuarios'},
			configuracao_usuarios_perfis: {label: 'Perfis', icon: 'id-card', parent: 'configuracao_usuarios'},
			configuracao_usuarios_papeis: {label: 'Papéis', icon: 'network', parent: 'configuracao_usuarios'},
			configuracao_usuarios_permissoes: {label: 'Permissões', icon: 'key-round', parent: 'configuracao_usuarios'},
			configuracao_usuarios_acessos: {label: 'Acessos', icon: 'log-in', parent: 'configuracao_usuarios'},
		configuracao_objetos: {label: 'Objetos', parent: 'configuracao', type: 'group'},
			configuracao_objetos_gerenciador: {label: 'Gerenciador', icon: 'box', parent: 'configuracao_objetos'},
			configuracao_objetos_campos: {label: 'Campos', icon: 'table-properties', parent: 'configuracao_objetos'},
			configuracao_objetos_layouts: {label: 'Layouts', icon: 'layout-panel-left', parent: 'configuracao_objetos'},
			configuracao_objetos_validacoes: {label: 'Validações', icon: 'list-checks', parent: 'configuracao_objetos'},
			configuracao_objetos_relacionamentos: {label: 'Relacionamentos', icon: 'link', parent: 'configuracao_objetos'},
		configuracao_automacao: {label: 'Automação', parent: 'configuracao', type: 'group'},
			configuracao_automacao_fluxos: {label: 'Fluxos', icon: 'workflow', parent: 'configuracao_automacao'},
			configuracao_automacao_aprovacoes: {label: 'Aprovações', icon: 'stamp', parent: 'configuracao_automacao'},
			configuracao_automacao_alertas: {label: 'Alertas', icon: 'bell', parent: 'configuracao_automacao'},
			configuracao_automacao_agendados: {label: 'Agendados', icon: 'clock', parent: 'configuracao_automacao'},
			configuracao_automacao_formulas: {label: 'Fórmulas', icon: 'square-function', parent: 'configuracao_automacao'},
		configuracao_integracao: {label: 'Integração', parent: 'configuracao', type: 'group'},
			configuracao_integracao_aplicativos: {label: 'Aplicativos', icon: 'plug', parent: 'configuracao_integracao'},
			configuracao_integracao_webhooks: {label: 'Webhooks', icon: 'webhook', parent: 'configuracao_integracao'},
			configuracao_integracao_api: {label: 'API', icon: 'key', parent: 'configuracao_integracao'},
			configuracao_integracao_nuvens_externas: {label: 'Nuvens externas', icon: 'cloud-cog', parent: 'configuracao_integracao'},
			configuracao_integracao_codigo: {label: 'Código', icon: 'code', parent: 'configuracao_integracao'},
		configuracao_seguranca: {label: 'Segurança', parent: 'configuracao', type: 'group'},
			configuracao_seguranca_diagnostico: {label: 'Diagnóstico', icon: 'shield', parent: 'configuracao_seguranca'},
			configuracao_seguranca_senhas: {label: 'Senhas', icon: 'lock', parent: 'configuracao_seguranca'},
			configuracao_seguranca_rede_confiavel: {label: 'Rede confiável', icon: 'globe-lock', parent: 'configuracao_seguranca'},
			configuracao_seguranca_trilha: {label: 'Trilha', icon: 'scroll-text', parent: 'configuracao_seguranca'},
			configuracao_seguranca_campos_sensiveis: {label: 'Campos sensíveis', icon: 'eye', parent: 'configuracao_seguranca'},
		configuracao_empresa: {label: 'Empresa', parent: 'configuracao', type: 'group'},
			configuracao_empresa_dados_da_empresa: {label: 'Dados da empresa', icon: 'building-2', parent: 'configuracao_empresa'},
			configuracao_empresa_ano_fiscal: {label: 'Ano fiscal', icon: 'calendar', parent: 'configuracao_empresa'},
			configuracao_empresa_moedas: {label: 'Moedas', icon: 'coins', parent: 'configuracao_empresa'},
			configuracao_empresa_traducoes: {label: 'Traduções', icon: 'languages', parent: 'configuracao_empresa'},
			configuracao_empresa_armazenamento: {label: 'Armazenamento', icon: 'hard-drive', parent: 'configuracao_empresa'}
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
	#jmm_app {padding: 10px 16px; background-color: #014486; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #0176d3; border-color: #3a9be8 #014486 #014486 #3a9be8;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>CRM Nuvem de Vendas</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
