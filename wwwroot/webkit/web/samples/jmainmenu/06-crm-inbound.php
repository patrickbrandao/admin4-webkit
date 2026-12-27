<?php
	// @title: CRM estilo HubSpot
	// @description: Menu inspirado em plataforma de inbound: relacionamento, marketing, conteúdo, vendas e automações.
	// @layout: full
	// @stage: 620
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- CRM
		crm: {label: 'CRM', color: 'orange'},
		crm_registros: {label: 'Registros', parent: 'crm', type: 'group'},
			crm_registros_contatos: {label: 'Contatos', icon: 'contact', parent: 'crm_registros'},
			crm_registros_empresas: {label: 'Empresas', icon: 'building-2', parent: 'crm_registros'},
			crm_registros_negocios: {label: 'Negócios', icon: 'handshake', parent: 'crm_registros'},
			crm_registros_tickets: {label: 'Tickets', icon: 'ticket', parent: 'crm_registros'},
			crm_registros_pedidos: {label: 'Pedidos', icon: 'shopping-bag', parent: 'crm_registros'},
		crm_segmentacao: {label: 'Segmentação', parent: 'crm', type: 'group'},
			crm_segmentacao_listas: {label: 'Listas', icon: 'list-filter', parent: 'crm_segmentacao'},
			crm_segmentacao_segmentos: {label: 'Segmentos', icon: 'users-round', parent: 'crm_segmentacao'},
			crm_segmentacao_etiquetas: {label: 'Etiquetas', icon: 'tags', parent: 'crm_segmentacao'},
			crm_segmentacao_filtros_salvos: {label: 'Filtros salvos', icon: 'funnel', parent: 'crm_segmentacao'},
			crm_segmentacao_pontuacao: {label: 'Pontuação', icon: 'sparkles', parent: 'crm_segmentacao'},
		crm_comunicacao: {label: 'Comunicação', parent: 'crm', type: 'group'},
			crm_comunicacao_caixa_de_entrada: {label: 'Caixa de entrada', icon: 'inbox', parent: 'crm_comunicacao'},
			crm_comunicacao_ligacoes: {label: 'Ligações', icon: 'phone-call', parent: 'crm_comunicacao'},
			crm_comunicacao_tarefas: {label: 'Tarefas', icon: 'square-check', parent: 'crm_comunicacao'},
			crm_comunicacao_reunioes: {label: 'Reuniões', icon: 'calendar-days', parent: 'crm_comunicacao'},
			crm_comunicacao_modelos_rapidos: {label: 'Modelos rápidos', icon: 'message-square-text', parent: 'crm_comunicacao'},
		crm_qualidade: {label: 'Qualidade', parent: 'crm', type: 'group'},
			crm_qualidade_duplicados: {label: 'Duplicados', icon: 'copy-x', parent: 'crm_qualidade'},
			crm_qualidade_formatacao: {label: 'Formatação', icon: 'spell-check', parent: 'crm_qualidade'},
			crm_qualidade_sem_responsavel: {label: 'Sem responsável', icon: 'user-x', parent: 'crm_qualidade'},
			crm_qualidade_emails_invalidos: {label: 'Emails inválidos', icon: 'mail-x', parent: 'crm_qualidade'},
			crm_qualidade_correcoes: {label: 'Correções', icon: 'wand-sparkles', parent: 'crm_qualidade'},
		crm_dados: {label: 'Dados', parent: 'crm', type: 'group'},
			crm_dados_importar: {label: 'Importar', icon: 'file-up', parent: 'crm_dados'},
			crm_dados_exportar: {label: 'Exportar', icon: 'file-down', parent: 'crm_dados'},
			crm_dados_propriedades: {label: 'Propriedades', icon: 'table-properties', parent: 'crm_dados'},
			crm_dados_associacoes: {label: 'Associações', icon: 'link', parent: 'crm_dados'},
			crm_dados_restaurar_excluidos: {label: 'Restaurar excluídos', icon: 'trash-2', parent: 'crm_dados'},
		crm_contas_alvo: {label: 'Contas-alvo', parent: 'crm', type: 'group'},
			crm_contas_alvo_contas_alvo: {label: 'Contas-alvo', icon: 'target', parent: 'crm_contas_alvo'},
			crm_contas_alvo_prioritarias: {label: 'Prioritárias', icon: 'star', parent: 'crm_contas_alvo'},
			crm_contas_alvo_organograma: {label: 'Organograma', icon: 'network', parent: 'crm_contas_alvo'},
			crm_contas_alvo_visitas_ao_site: {label: 'Visitas ao site', icon: 'eye', parent: 'crm_contas_alvo'},
			crm_contas_alvo_sinais_de_compra: {label: 'Sinais de compra', icon: 'radar', parent: 'crm_contas_alvo'},

		// ---------- Marketing
		marketing: {label: 'Marketing', color: 'red'},
		marketing_campanhas: {label: 'Campanhas', parent: 'marketing', type: 'group'},
			marketing_campanhas_campanhas: {label: 'Campanhas', icon: 'megaphone', parent: 'marketing_campanhas'},
			marketing_campanhas_calendario: {label: 'Calendário', icon: 'calendar-days', parent: 'marketing_campanhas'},
			marketing_campanhas_orcamentos: {label: 'Orçamentos', icon: 'wallet', parent: 'marketing_campanhas'},
			marketing_campanhas_tarefas: {label: 'Tarefas', icon: 'list-checks', parent: 'marketing_campanhas'},
			marketing_campanhas_clonar_campanha: {label: 'Clonar campanha', icon: 'copy', parent: 'marketing_campanhas'},
		marketing_email: {label: 'Email', parent: 'marketing', type: 'group'},
			marketing_email_emails: {label: 'Emails', icon: 'mail', parent: 'marketing_email'},
			marketing_email_criar_email: {label: 'Criar email', icon: 'mail-plus', parent: 'marketing_email'},
			marketing_email_modelos: {label: 'Modelos', icon: 'layout-template', parent: 'marketing_email'},
			marketing_email_testes_a_b: {label: 'Testes A/B', icon: 'flask-conical', parent: 'marketing_email'},
			marketing_email_saude_do_envio: {label: 'Saúde do envio', icon: 'heart-pulse', parent: 'marketing_email'},
		marketing_captacao: {label: 'Captação', parent: 'marketing', type: 'group'},
			marketing_captacao_formularios: {label: 'Formulários', icon: 'form', parent: 'marketing_captacao'},
			marketing_captacao_pop_ups: {label: 'Pop-ups', icon: 'panel-top', parent: 'marketing_captacao'},
			marketing_captacao_chamadas_cta: {label: 'Chamadas (CTA)', icon: 'mouse-pointer-click', parent: 'marketing_captacao'},
			marketing_captacao_materiais_ricos: {label: 'Materiais ricos', icon: 'gift', parent: 'marketing_captacao'},
			marketing_captacao_iscas_digitais: {label: 'Iscas digitais', icon: 'magnet', parent: 'marketing_captacao'},
		marketing_social: {label: 'Social', parent: 'marketing', type: 'group'},
			marketing_social_publicacoes: {label: 'Publicações', icon: 'share-2', parent: 'marketing_social'},
			marketing_social_agendamentos: {label: 'Agendamentos', icon: 'calendar-clock', parent: 'marketing_social'},
			marketing_social_monitoramento: {label: 'Monitoramento', icon: 'ear', parent: 'marketing_social'},
			marketing_social_interacoes: {label: 'Interações', icon: 'message-circle', parent: 'marketing_social'},
			marketing_social_resultados: {label: 'Resultados', icon: 'chart-column', parent: 'marketing_social'},
		marketing_anuncios: {label: 'Anúncios', parent: 'marketing', type: 'group'},
			marketing_anuncios_campanhas_pagas: {label: 'Campanhas pagas', icon: 'badge-dollar-sign', parent: 'marketing_anuncios'},
			marketing_anuncios_publicos: {label: 'Públicos', icon: 'users', parent: 'marketing_anuncios'},
			marketing_anuncios_conversoes: {label: 'Conversões', icon: 'crosshair', parent: 'marketing_anuncios'},
			marketing_anuncios_gastos: {label: 'Gastos', icon: 'receipt', parent: 'marketing_anuncios'},
			marketing_anuncios_contas_conectadas: {label: 'Contas conectadas', icon: 'plug', parent: 'marketing_anuncios'},
		marketing_eventos: {label: 'Eventos', parent: 'marketing', type: 'group'},
			marketing_eventos_inscricoes: {label: 'Inscrições', icon: 'ticket', parent: 'marketing_eventos'},
			marketing_eventos_webinars: {label: 'Webinars', icon: 'video', parent: 'marketing_eventos'},
			marketing_eventos_presenciais: {label: 'Presenciais', icon: 'map-pin', parent: 'marketing_eventos'},
			marketing_eventos_credenciamento: {label: 'Credenciamento', icon: 'qr-code', parent: 'marketing_eventos'},
			marketing_eventos_pesquisas: {label: 'Pesquisas', icon: 'star', parent: 'marketing_eventos'},

		// ---------- Conteúdo
		conteudo: {label: 'Conteúdo', color: 'purple'},
		conteudo_site: {label: 'Site', parent: 'conteudo', type: 'group'},
			conteudo_site_paginas: {label: 'Páginas', icon: 'panels-top-left', parent: 'conteudo_site'},
			conteudo_site_landing_pages: {label: 'Landing pages', icon: 'panel-top', parent: 'conteudo_site'},
			conteudo_site_navegacao: {label: 'Navegação', icon: 'menu', parent: 'conteudo_site'},
			conteudo_site_temas: {label: 'Temas', icon: 'palette', parent: 'conteudo_site'},
			conteudo_site_dominios: {label: 'Domínios', icon: 'globe', parent: 'conteudo_site'},
		conteudo_blog: {label: 'Blog', parent: 'conteudo', type: 'group'},
			conteudo_blog_artigos: {label: 'Artigos', icon: 'newspaper', parent: 'conteudo_blog'},
			conteudo_blog_rascunhos: {label: 'Rascunhos', icon: 'file-pen', parent: 'conteudo_blog'},
			conteudo_blog_autores: {label: 'Autores', icon: 'user-pen', parent: 'conteudo_blog'},
			conteudo_blog_comentarios: {label: 'Comentários', icon: 'message-square', parent: 'conteudo_blog'},
			conteudo_blog_assinantes: {label: 'Assinantes', icon: 'rss', parent: 'conteudo_blog'},
		conteudo_midia: {label: 'Mídia', parent: 'conteudo', type: 'group'},
			conteudo_midia_imagens: {label: 'Imagens', icon: 'image', parent: 'conteudo_midia'},
			conteudo_midia_videos: {label: 'Vídeos', icon: 'video', parent: 'conteudo_midia'},
			conteudo_midia_podcasts: {label: 'Podcasts', icon: 'podcast', parent: 'conteudo_midia'},
			conteudo_midia_documentos: {label: 'Documentos', icon: 'file-text', parent: 'conteudo_midia'},
			conteudo_midia_arquivos: {label: 'Arquivos', icon: 'folder-open', parent: 'conteudo_midia'},
		conteudo_otimizacao: {label: 'Otimização', parent: 'conteudo', type: 'group'},
			conteudo_otimizacao_seo: {label: 'SEO', icon: 'search', parent: 'conteudo_otimizacao'},
			conteudo_otimizacao_palavras_chave: {label: 'Palavras-chave', icon: 'key-round', parent: 'conteudo_otimizacao'},
			conteudo_otimizacao_links_externos: {label: 'Links externos', icon: 'link-2', parent: 'conteudo_otimizacao'},
			conteudo_otimizacao_velocidade: {label: 'Velocidade', icon: 'gauge', parent: 'conteudo_otimizacao'},
			conteudo_otimizacao_mapa_do_site: {label: 'Mapa do site', icon: 'map', parent: 'conteudo_otimizacao'},
		conteudo_personalizacao: {label: 'Personalização', parent: 'conteudo', type: 'group'},
			conteudo_personalizacao_idiomas: {label: 'Idiomas', icon: 'languages', parent: 'conteudo_personalizacao'},
			conteudo_personalizacao_conteudo_dinamico: {label: 'Conteúdo dinâmico', icon: 'user-check', parent: 'conteudo_personalizacao'},
			conteudo_personalizacao_area_restrita: {label: 'Área restrita', icon: 'lock', parent: 'conteudo_personalizacao'},
			conteudo_personalizacao_marca: {label: 'Marca', icon: 'brush', parent: 'conteudo_personalizacao'},
			conteudo_personalizacao_fontes: {label: 'Fontes', icon: 'type', parent: 'conteudo_personalizacao'},
		conteudo_assistente: {label: 'Assistente', parent: 'conteudo', type: 'group'},
			conteudo_assistente_gerar_texto: {label: 'Gerar texto', icon: 'sparkles', parent: 'conteudo_assistente'},
			conteudo_assistente_gerar_imagem: {label: 'Gerar imagem', icon: 'image-plus', parent: 'conteudo_assistente'},
			conteudo_assistente_reaproveitar: {label: 'Reaproveitar', icon: 'repeat-2', parent: 'conteudo_assistente'},
			conteudo_assistente_narracao: {label: 'Narração', icon: 'mic', parent: 'conteudo_assistente'},
			conteudo_assistente_ideias: {label: 'Ideias', icon: 'lightbulb', parent: 'conteudo_assistente'},

		// ---------- Vendas
		vendas: {label: 'Vendas', color: 'green'},
		vendas_trabalho: {label: 'Trabalho', parent: 'vendas', type: 'group'},
			vendas_trabalho_area_de_vendas: {label: 'Área de vendas', icon: 'layout-dashboard', parent: 'vendas_trabalho'},
			vendas_trabalho_quadro_de_negocios: {label: 'Quadro de negócios', icon: 'kanban', parent: 'vendas_trabalho'},
			vendas_trabalho_fila_de_tarefas: {label: 'Fila de tarefas', icon: 'square-check', parent: 'vendas_trabalho'},
			vendas_trabalho_agendador: {label: 'Agendador', icon: 'calendar-check', parent: 'vendas_trabalho'},
			vendas_trabalho_anotacoes: {label: 'Anotações', icon: 'notebook-pen', parent: 'vendas_trabalho'},
		vendas_prospeccao: {label: 'Prospecção', parent: 'vendas', type: 'group'},
			vendas_prospeccao_sequencias: {label: 'Sequências', icon: 'route', parent: 'vendas_prospeccao'},
			vendas_prospeccao_prospectos: {label: 'Prospectos', icon: 'user-search', parent: 'vendas_prospeccao'},
			vendas_prospeccao_modelos_de_email: {label: 'Modelos de email', icon: 'mail', parent: 'vendas_prospeccao'},
			vendas_prospeccao_mensagens: {label: 'Mensagens', icon: 'message-circle', parent: 'vendas_prospeccao'},
			vendas_prospeccao_roteiros: {label: 'Roteiros', icon: 'audio-lines', parent: 'vendas_prospeccao'},
		vendas_propostas: {label: 'Propostas', parent: 'vendas', type: 'group'},
			vendas_propostas_cotacoes: {label: 'Cotações', icon: 'file-text', parent: 'vendas_propostas'},
			vendas_propostas_assinaturas: {label: 'Assinaturas', icon: 'signature', parent: 'vendas_propostas'},
			vendas_propostas_produtos: {label: 'Produtos', icon: 'package', parent: 'vendas_propostas'},
			vendas_propostas_pagamentos: {label: 'Pagamentos', icon: 'credit-card', parent: 'vendas_propostas'},
			vendas_propostas_faturas: {label: 'Faturas', icon: 'receipt-text', parent: 'vendas_propostas'},
		vendas_material: {label: 'Material', parent: 'vendas', type: 'group'},
			vendas_material_manuais: {label: 'Manuais', icon: 'book-open', parent: 'vendas_material'},
			vendas_material_documentos: {label: 'Documentos', icon: 'folder-open', parent: 'vendas_material'},
			vendas_material_comparativos: {label: 'Comparativos', icon: 'swords', parent: 'vendas_material'},
			vendas_material_videos: {label: 'Vídeos', icon: 'circle-play', parent: 'vendas_material'},
			vendas_material_treinamentos: {label: 'Treinamentos', icon: 'graduation-cap', parent: 'vendas_material'},
		vendas_gestao: {label: 'Gestão', parent: 'vendas', type: 'group'},
			vendas_gestao_metas: {label: 'Metas', icon: 'target', parent: 'vendas_gestao'},
			vendas_gestao_previsao: {label: 'Previsão', icon: 'trending-up', parent: 'vendas_gestao'},
			vendas_gestao_ranking: {label: 'Ranking', icon: 'trophy', parent: 'vendas_gestao'},
			vendas_gestao_escuta_de_ligacoes: {label: 'Escuta de ligações', icon: 'headphones', parent: 'vendas_gestao'},
			vendas_gestao_equipes: {label: 'Equipes', icon: 'users', parent: 'vendas_gestao'},
		vendas_analise: {label: 'Análise', parent: 'vendas', type: 'group'},
			vendas_analise_funil: {label: 'Funil', icon: 'funnel', parent: 'vendas_analise'},
			vendas_analise_velocidade: {label: 'Velocidade', icon: 'timer', parent: 'vendas_analise'},
			vendas_analise_perdas: {label: 'Perdas', icon: 'circle-x', parent: 'vendas_analise'},
			vendas_analise_receita: {label: 'Receita', icon: 'chart-line', parent: 'vendas_analise'},
			vendas_analise_atividades: {label: 'Atividades', icon: 'activity', parent: 'vendas_analise'},

		// ---------- Automações
		automacoes: {label: 'Automações', color: 'hblue'},
		automacoes_fluxos: {label: 'Fluxos', parent: 'automacoes', type: 'group'},
			automacoes_fluxos_fluxos: {label: 'Fluxos', icon: 'workflow', parent: 'automacoes_fluxos'},
			automacoes_fluxos_novo_fluxo: {label: 'Novo fluxo', icon: 'circle-plus', parent: 'automacoes_fluxos'},
			automacoes_fluxos_modelos: {label: 'Modelos', icon: 'layout-template', parent: 'automacoes_fluxos'},
			automacoes_fluxos_execucoes: {label: 'Execuções', icon: 'history', parent: 'automacoes_fluxos'},
			automacoes_fluxos_erros: {label: 'Erros', icon: 'bug', parent: 'automacoes_fluxos'},
		automacoes_conversas: {label: 'Conversas', parent: 'automacoes', type: 'group'},
			automacoes_conversas_robos_de_chat: {label: 'Robôs de chat', icon: 'bot', parent: 'automacoes_conversas'},
			automacoes_conversas_respostas_rapidas: {label: 'Respostas rápidas', icon: 'messages-square', parent: 'automacoes_conversas'},
			automacoes_conversas_distribuicao: {label: 'Distribuição', icon: 'split', parent: 'automacoes_conversas'},
			automacoes_conversas_horarios: {label: 'Horários', icon: 'clock', parent: 'automacoes_conversas'},
			automacoes_conversas_satisfacao: {label: 'Satisfação', icon: 'smile', parent: 'automacoes_conversas'},
		automacoes_relatorios: {label: 'Relatórios', parent: 'automacoes', type: 'group'},
			automacoes_relatorios_relatorios: {label: 'Relatórios', icon: 'chart-column', parent: 'automacoes_relatorios'},
			automacoes_relatorios_paineis: {label: 'Painéis', icon: 'layout-dashboard', parent: 'automacoes_relatorios'},
			automacoes_relatorios_atribuicao: {label: 'Atribuição', icon: 'chart-pie', parent: 'automacoes_relatorios'},
			automacoes_relatorios_envio_por_email: {label: 'Envio por email', icon: 'mail-check', parent: 'automacoes_relatorios'},
			automacoes_relatorios_metas: {label: 'Metas', icon: 'gauge', parent: 'automacoes_relatorios'},
		automacoes_integracoes: {label: 'Integrações', parent: 'automacoes', type: 'group'},
			automacoes_integracoes_aplicativos: {label: 'Aplicativos', icon: 'plug', parent: 'automacoes_integracoes'},
			automacoes_integracoes_webhooks: {label: 'Webhooks', icon: 'webhook', parent: 'automacoes_integracoes'},
			automacoes_integracoes_chaves_de_api: {label: 'Chaves de API', icon: 'key', parent: 'automacoes_integracoes'},
			automacoes_integracoes_codigo_proprio: {label: 'Código próprio', icon: 'code', parent: 'automacoes_integracoes'},
			automacoes_integracoes_sincronizacao: {label: 'Sincronização', icon: 'refresh-cw', parent: 'automacoes_integracoes'},
		automacoes_conta: {label: 'Conta', parent: 'automacoes', type: 'group'},
			automacoes_conta_preferencias: {label: 'Preferências', icon: 'settings', parent: 'automacoes_conta'},
			automacoes_conta_usuarios: {label: 'Usuários', icon: 'users', parent: 'automacoes_conta'},
			automacoes_conta_plano: {label: 'Plano', icon: 'credit-card', parent: 'automacoes_conta'},
			automacoes_conta_notificacoes: {label: 'Notificações', icon: 'bell', parent: 'automacoes_conta'},
			automacoes_conta_seguranca: {label: 'Segurança', icon: 'shield-check', parent: 'automacoes_conta'},
		automacoes_privacidade: {label: 'Privacidade', parent: 'automacoes', type: 'group'},
			automacoes_privacidade_cookies: {label: 'Cookies', icon: 'cookie', parent: 'automacoes_privacidade'},
			automacoes_privacidade_lgpd: {label: 'LGPD', icon: 'scale', parent: 'automacoes_privacidade'},
			automacoes_privacidade_consentimentos: {label: 'Consentimentos', icon: 'file-check', parent: 'automacoes_privacidade'},
			automacoes_privacidade_exclusoes: {label: 'Exclusões', icon: 'eraser', parent: 'automacoes_privacidade'},
			automacoes_privacidade_auditoria: {label: 'Auditoria', icon: 'scroll-text', parent: 'automacoes_privacidade'}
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
	#jmm_app {padding: 10px 16px; background-color: #1f2d3a; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #2e3f50; border-color: #516f90 #1f2d3a #1f2d3a #516f90;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>Plataforma de relacionamento</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
