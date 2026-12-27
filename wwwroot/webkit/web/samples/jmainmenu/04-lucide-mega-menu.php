<?php
	// @title: Mega menu com ícones na barra
	// @description: Central de operação de rede: ícone Lucide também na barra principal (máscara na cor do texto) e nove seções por opção.
	// @layout: full
	// @stage: 780
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// icone na barra principal: o label aceita HTML; a mascara (3o parametro)
	// deixa o SVG na cor do texto
	function bar_label(_icon, _text){
		return '<span class="jmm_bar_icon '+stdlib.icon_class(_icon, 'lu', true)+'"></span>'+_text;
	}

	// menu: itens sem parent = barra principal; type 'group' = sessao (coluna);
	// os demais sao as opcoes clicaveis da sessao indicada em parent
	var _menu = {
		// ---------- Infra
		infra: {label: bar_label('server', 'Infra'), color: 'mblue'},
		infra_servidores: {label: 'Servidores', parent: 'infra', type: 'group'},
			infra_servidores_fisicos: {label: 'Físicos', icon: 'server', parent: 'infra_servidores'},
			infra_servidores_virtuais: {label: 'Virtuais', icon: 'server-cog', parent: 'infra_servidores'},
			infra_servidores_containers: {label: 'Containers', icon: 'container', parent: 'infra_servidores'},
			infra_servidores_processadores: {label: 'Processadores', icon: 'cpu', parent: 'infra_servidores'},
			infra_servidores_memoria: {label: 'Memória', icon: 'memory-stick', parent: 'infra_servidores'},
		infra_armazenamento: {label: 'Armazenamento', parent: 'infra', type: 'group'},
			infra_armazenamento_discos: {label: 'Discos', icon: 'hard-drive', parent: 'infra_armazenamento'},
			infra_armazenamento_volumes: {label: 'Volumes', icon: 'database', parent: 'infra_armazenamento'},
			infra_armazenamento_compartilhamentos: {label: 'Compartilhamentos', icon: 'folder-tree', parent: 'infra_armazenamento'},
			infra_armazenamento_backups: {label: 'Backups', icon: 'database-backup', parent: 'infra_armazenamento'},
			infra_armazenamento_snapshots: {label: 'Snapshots', icon: 'archive', parent: 'infra_armazenamento'},
		infra_data_center: {label: 'Data center', parent: 'infra', type: 'group'},
			infra_data_center_unidades: {label: 'Unidades', icon: 'building-2', parent: 'infra_data_center'},
			infra_data_center_salas: {label: 'Salas', icon: 'layout-grid', parent: 'infra_data_center'},
			infra_data_center_racks: {label: 'Racks', icon: 'panels-top-left', parent: 'infra_data_center'},
			infra_data_center_energia: {label: 'Energia', icon: 'plug-zap', parent: 'infra_data_center'},
			infra_data_center_temperatura: {label: 'Temperatura', icon: 'thermometer', parent: 'infra_data_center'},
		infra_sistemas: {label: 'Sistemas', parent: 'infra', type: 'group'},
			infra_sistemas_terminal_ssh: {label: 'Terminal SSH', icon: 'terminal', parent: 'infra_sistemas'},
			infra_sistemas_pacotes: {label: 'Pacotes', icon: 'package', parent: 'infra_sistemas'},
			infra_sistemas_atualizacoes: {label: 'Atualizações', icon: 'refresh-cw', parent: 'infra_sistemas'},
			infra_sistemas_agendador: {label: 'Agendador', icon: 'clock', parent: 'infra_sistemas'},
			infra_sistemas_logs: {label: 'Logs', icon: 'scroll-text', parent: 'infra_sistemas'},
		infra_nuvem: {label: 'Nuvem', parent: 'infra', type: 'group'},
			infra_nuvem_regioes: {label: 'Regiões', icon: 'cloud', parent: 'infra_nuvem'},
			infra_nuvem_implantacoes: {label: 'Implantações', icon: 'cloud-upload', parent: 'infra_nuvem'},
			infra_nuvem_clusters: {label: 'Clusters', icon: 'boxes', parent: 'infra_nuvem'},
			infra_nuvem_escalonamento: {label: 'Escalonamento', icon: 'scaling', parent: 'infra_nuvem'},
			infra_nuvem_custos: {label: 'Custos', icon: 'circle-dollar-sign', parent: 'infra_nuvem'},
		infra_servicos: {label: 'Serviços', parent: 'infra', type: 'group'},
			infra_servicos_web: {label: 'Web', icon: 'globe', parent: 'infra_servicos'},
			infra_servicos_email: {label: 'Email', icon: 'mail', parent: 'infra_servicos'},
			infra_servicos_dns: {label: 'DNS', icon: 'at-sign', parent: 'infra_servicos'},
			infra_servicos_ftp: {label: 'FTP', icon: 'folder-sync', parent: 'infra_servicos'},
			infra_servicos_streaming: {label: 'Streaming', icon: 'radio', parent: 'infra_servicos'},
		infra_imagens: {label: 'Imagens', parent: 'infra', type: 'group'},
			infra_imagens_isos: {label: 'ISOs', icon: 'disc-3', parent: 'infra_imagens'},
			infra_imagens_modelos: {label: 'Modelos', icon: 'layers', parent: 'infra_imagens'},
			infra_imagens_clones: {label: 'Clones', icon: 'copy', parent: 'infra_imagens'},
			infra_imagens_registro: {label: 'Registro', icon: 'box', parent: 'infra_imagens'},
			infra_imagens_receitas: {label: 'Receitas', icon: 'file-code', parent: 'infra_imagens'},
		infra_inventario: {label: 'Inventário', parent: 'infra', type: 'group'},
			infra_inventario_equipamentos: {label: 'Equipamentos', icon: 'clipboard-list', parent: 'infra_inventario'},
			infra_inventario_patrimonio: {label: 'Patrimônio', icon: 'barcode', parent: 'infra_inventario'},
			infra_inventario_licencas: {label: 'Licenças', icon: 'file-badge', parent: 'infra_inventario'},
			infra_inventario_garantias: {label: 'Garantias', icon: 'shield-check', parent: 'infra_inventario'},
			infra_inventario_movimentacoes: {label: 'Movimentações', icon: 'truck', parent: 'infra_inventario'},
		infra_manutencao: {label: 'Manutenção', parent: 'infra', type: 'group'},
			infra_manutencao_janelas: {label: 'Janelas', icon: 'wrench', parent: 'infra_manutencao'},
			infra_manutencao_calendario: {label: 'Calendário', icon: 'calendar-days', parent: 'infra_manutencao'},
			infra_manutencao_intervencoes: {label: 'Intervenções', icon: 'hammer', parent: 'infra_manutencao'},
			infra_manutencao_checklists: {label: 'Checklists', icon: 'list-checks', parent: 'infra_manutencao'},
			infra_manutencao_historico: {label: 'Histórico', icon: 'history', parent: 'infra_manutencao'},

		// ---------- Rede
		rede: {label: bar_label('network', 'Rede'), color: 'green'},
		rede_roteamento: {label: 'Roteamento', parent: 'rede', type: 'group'},
			rede_roteamento_rotas_estaticas: {label: 'Rotas estáticas', icon: 'route', parent: 'rede_roteamento'},
			rede_roteamento_ospf: {label: 'OSPF', icon: 'waypoints', parent: 'rede_roteamento'},
			rede_roteamento_bgp: {label: 'BGP', icon: 'share-2', parent: 'rede_roteamento'},
			rede_roteamento_mpls: {label: 'MPLS', icon: 'git-fork', parent: 'rede_roteamento'},
			rede_roteamento_balanceamento: {label: 'Balanceamento', icon: 'split', parent: 'rede_roteamento'},
		rede_comutacao: {label: 'Comutação', parent: 'rede', type: 'group'},
			rede_comutacao_portas: {label: 'Portas', icon: 'ethernet-port', parent: 'rede_comutacao'},
			rede_comutacao_vlans: {label: 'VLANs', icon: 'tags', parent: 'rede_comutacao'},
			rede_comutacao_topologia: {label: 'Topologia', icon: 'network', parent: 'rede_comutacao'},
			rede_comutacao_cabeamento: {label: 'Cabeamento', icon: 'cable', parent: 'rede_comutacao'},
			rede_comutacao_agregacoes: {label: 'Agregações', icon: 'link', parent: 'rede_comutacao'},
		rede_enderecos: {label: 'Endereços', parent: 'rede', type: 'group'},
			rede_enderecos_blocos_ipv4: {label: 'Blocos IPv4', icon: 'hash', parent: 'rede_enderecos'},
			rede_enderecos_blocos_ipv6: {label: 'Blocos IPv6', icon: 'binary', parent: 'rede_enderecos'},
			rede_enderecos_dhcp: {label: 'DHCP', icon: 'list-ordered', parent: 'rede_enderecos'},
			rede_enderecos_reservas: {label: 'Reservas', icon: 'map-pin', parent: 'rede_enderecos'},
			rede_enderecos_localizar_ip: {label: 'Localizar IP', icon: 'search', parent: 'rede_enderecos'},
		rede_sem_fio: {label: 'Sem fio', parent: 'rede', type: 'group'},
			rede_sem_fio_pontos_de_acesso: {label: 'Pontos de acesso', icon: 'wifi', parent: 'rede_sem_fio'},
			rede_sem_fio_torres: {label: 'Torres', icon: 'radio-tower', parent: 'rede_sem_fio'},
			rede_sem_fio_enlaces: {label: 'Enlaces', icon: 'satellite-dish', parent: 'rede_sem_fio'},
			rede_sem_fio_cobertura: {label: 'Cobertura', icon: 'signal', parent: 'rede_sem_fio'},
			rede_sem_fio_dispositivos: {label: 'Dispositivos', icon: 'smartphone', parent: 'rede_sem_fio'},
		rede_fibra: {label: 'Fibra', parent: 'rede', type: 'group'},
			rede_fibra_cabos_opticos: {label: 'Cabos ópticos', icon: 'spline', parent: 'rede_fibra'},
			rede_fibra_caixas_de_emenda: {label: 'Caixas de emenda', icon: 'box', parent: 'rede_fibra'},
			rede_fibra_divisores: {label: 'Divisores', icon: 'split', parent: 'rede_fibra'},
			rede_fibra_potencia: {label: 'Potência', icon: 'gauge', parent: 'rede_fibra'},
			rede_fibra_mapa_da_planta: {label: 'Mapa da planta', icon: 'map', parent: 'rede_fibra'},
		rede_assinantes: {label: 'Assinantes', parent: 'rede', type: 'group'},
			rede_assinantes_conexoes_ativas: {label: 'Conexões ativas', icon: 'users', parent: 'rede_assinantes'},
			rede_assinantes_bloqueados: {label: 'Bloqueados', icon: 'user-x', parent: 'rede_assinantes'},
			rede_assinantes_autenticacao: {label: 'Autenticação', icon: 'key-round', parent: 'rede_assinantes'},
			rede_assinantes_planos_de_banda: {label: 'Planos de banda', icon: 'gauge', parent: 'rede_assinantes'},
			rede_assinantes_desconexoes: {label: 'Desconexões', icon: 'unplug', parent: 'rede_assinantes'},
		rede_interligacao: {label: 'Interligação', parent: 'rede', type: 'group'},
			rede_interligacao_transito_ip: {label: 'Trânsito IP', icon: 'globe', parent: 'rede_interligacao'},
			rede_interligacao_peering: {label: 'Peering', icon: 'handshake', parent: 'rede_interligacao'},
			rede_interligacao_ptts: {label: 'PTTs', icon: 'building', parent: 'rede_interligacao'},
			rede_interligacao_transporte: {label: 'Transporte', icon: 'cable', parent: 'rede_interligacao'},
			rede_interligacao_prefixos_anunciados: {label: 'Prefixos anunciados', icon: 'earth', parent: 'rede_interligacao'},
		rede_telefonia: {label: 'Telefonia', parent: 'rede', type: 'group'},
			rede_telefonia_ramais: {label: 'Ramais', icon: 'phone', parent: 'rede_telefonia'},
			rede_telefonia_desvios: {label: 'Desvios', icon: 'phone-forwarded', parent: 'rede_telefonia'},
			rede_telefonia_caixa_postal: {label: 'Caixa postal', icon: 'voicemail', parent: 'rede_telefonia'},
			rede_telefonia_troncos_sip: {label: 'Troncos SIP', icon: 'audio-lines', parent: 'rede_telefonia'},
			rede_telefonia_filas: {label: 'Filas', icon: 'list-music', parent: 'rede_telefonia'},
		rede_diagnostico: {label: 'Diagnóstico', parent: 'rede', type: 'group'},
			rede_diagnostico_ping: {label: 'Ping', icon: 'activity', parent: 'rede_diagnostico'},
			rede_diagnostico_traceroute: {label: 'Traceroute', icon: 'footprints', parent: 'rede_diagnostico'},
			rede_diagnostico_teste_de_banda: {label: 'Teste de banda', icon: 'zap', parent: 'rede_diagnostico'},
			rede_diagnostico_captura: {label: 'Captura', icon: 'scan-search', parent: 'rede_diagnostico'},
			rede_diagnostico_verificacoes: {label: 'Verificações', icon: 'stethoscope', parent: 'rede_diagnostico'},

		// ---------- Segurança
		seguranca: {label: bar_label('shield', 'Segurança'), color: 'red'},
		seguranca_perimetro: {label: 'Perímetro', parent: 'seguranca', type: 'group'},
			seguranca_perimetro_firewall: {label: 'Firewall', icon: 'brick-wall-fire', parent: 'seguranca_perimetro'},
			seguranca_perimetro_nat: {label: 'NAT', icon: 'arrow-left-right', parent: 'seguranca_perimetro'},
			seguranca_perimetro_listas_de_bloqueio: {label: 'Listas de bloqueio', icon: 'ban', parent: 'seguranca_perimetro'},
			seguranca_perimetro_bloqueio_por_pais: {label: 'Bloqueio por país', icon: 'map-pin-off', parent: 'seguranca_perimetro'},
			seguranca_perimetro_zonas: {label: 'Zonas', icon: 'shield-half', parent: 'seguranca_perimetro'},
		seguranca_tuneis: {label: 'Túneis', parent: 'seguranca', type: 'group'},
			seguranca_tuneis_vpn_de_acesso: {label: 'VPN de acesso', icon: 'lock', parent: 'seguranca_tuneis'},
			seguranca_tuneis_vpn_entre_sites: {label: 'VPN entre sites', icon: 'link-2', parent: 'seguranca_tuneis'},
			seguranca_tuneis_chaves: {label: 'Chaves', icon: 'key', parent: 'seguranca_tuneis'},
			seguranca_tuneis_certificados: {label: 'Certificados', icon: 'file-key', parent: 'seguranca_tuneis'},
			seguranca_tuneis_usuarios_remotos: {label: 'Usuários remotos', icon: 'users', parent: 'seguranca_tuneis'},
		seguranca_ameacas: {label: 'Ameaças', parent: 'seguranca', type: 'group'},
			seguranca_ameacas_vulnerabilidades: {label: 'Vulnerabilidades', icon: 'bug', parent: 'seguranca_ameacas'},
			seguranca_ameacas_malware: {label: 'Malware', icon: 'skull', parent: 'seguranca_ameacas'},
			seguranca_ameacas_deteccao: {label: 'Detecção', icon: 'radar', parent: 'seguranca_ameacas'},
			seguranca_ameacas_ataques_ddos: {label: 'Ataques DDoS', icon: 'shield-alert', parent: 'seguranca_ameacas'},
			seguranca_ameacas_incidentes: {label: 'Incidentes', icon: 'siren', parent: 'seguranca_ameacas'},
		seguranca_identidade: {label: 'Identidade', parent: 'seguranca', type: 'group'},
			seguranca_identidade_contas: {label: 'Contas', icon: 'user-cog', parent: 'seguranca_identidade'},
			seguranca_identidade_grupos: {label: 'Grupos', icon: 'users-round', parent: 'seguranca_identidade'},
			seguranca_identidade_biometria: {label: 'Biometria', icon: 'fingerprint', parent: 'seguranca_identidade'},
			seguranca_identidade_segundo_fator: {label: 'Segundo fator', icon: 'smartphone', parent: 'seguranca_identidade'},
			seguranca_identidade_diretorio: {label: 'Diretório', icon: 'id-card', parent: 'seguranca_identidade'},
		seguranca_politicas: {label: 'Políticas', parent: 'seguranca', type: 'group'},
			seguranca_politicas_normas: {label: 'Normas', icon: 'scroll-text', parent: 'seguranca_politicas'},
			seguranca_politicas_conformidade: {label: 'Conformidade', icon: 'file-check', parent: 'seguranca_politicas'},
			seguranca_politicas_auditorias: {label: 'Auditorias', icon: 'clipboard-check', parent: 'seguranca_politicas'},
			seguranca_politicas_lgpd: {label: 'LGPD', icon: 'scale', parent: 'seguranca_politicas'},
			seguranca_politicas_termos: {label: 'Termos', icon: 'signature', parent: 'seguranca_politicas'},
		seguranca_segredos: {label: 'Segredos', parent: 'seguranca', type: 'group'},
			seguranca_segredos_cofre: {label: 'Cofre', icon: 'vault', parent: 'seguranca_segredos'},
			seguranca_segredos_senhas: {label: 'Senhas', icon: 'key-round', parent: 'seguranca_segredos'},
			seguranca_segredos_rotacao: {label: 'Rotação', icon: 'rotate-ccw-key', parent: 'seguranca_segredos'},
			seguranca_segredos_acessos: {label: 'Acessos', icon: 'history', parent: 'seguranca_segredos'},
			seguranca_segredos_mascaramento: {label: 'Mascaramento', icon: 'eye-off', parent: 'seguranca_segredos'},
		seguranca_email: {label: 'Email', parent: 'seguranca', type: 'group'},
			seguranca_email_quarentena: {label: 'Quarentena', icon: 'mail-warning', parent: 'seguranca_email'},
			seguranca_email_spam: {label: 'Spam', icon: 'mail-x', parent: 'seguranca_email'},
			seguranca_email_remetentes: {label: 'Remetentes', icon: 'mail-check', parent: 'seguranca_email'},
			seguranca_email_dominios: {label: 'Domínios', icon: 'at-sign', parent: 'seguranca_email'},
			seguranca_email_anexos: {label: 'Anexos', icon: 'paperclip', parent: 'seguranca_email'},
		seguranca_navegacao: {label: 'Navegação', parent: 'seguranca', type: 'group'},
			seguranca_navegacao_proxy: {label: 'Proxy', icon: 'globe-lock', parent: 'seguranca_navegacao'},
			seguranca_navegacao_filtro_de_conteudo: {label: 'Filtro de conteúdo', icon: 'funnel', parent: 'seguranca_navegacao'},
			seguranca_navegacao_horarios: {label: 'Horários', icon: 'clock', parent: 'seguranca_navegacao'},
			seguranca_navegacao_categorias: {label: 'Categorias', icon: 'list-x', parent: 'seguranca_navegacao'},
			seguranca_navegacao_monitorados: {label: 'Monitorados', icon: 'eye', parent: 'seguranca_navegacao'},
		seguranca_resposta: {label: 'Resposta', parent: 'seguranca', type: 'group'},
			seguranca_resposta_contencao: {label: 'Contenção', icon: 'flame', parent: 'seguranca_resposta'},
			seguranca_resposta_investigacao: {label: 'Investigação', icon: 'search-code', parent: 'seguranca_resposta'},
			seguranca_resposta_evidencias: {label: 'Evidências', icon: 'file-text', parent: 'seguranca_resposta'},
			seguranca_resposta_acionamentos: {label: 'Acionamentos', icon: 'phone-call', parent: 'seguranca_resposta'},
			seguranca_resposta_procedimentos: {label: 'Procedimentos', icon: 'book-open', parent: 'seguranca_resposta'},

		// ---------- Monitoria
		monitoria: {label: bar_label('activity', 'Monitoria'), color: 'orange'},
		monitoria_paineis: {label: 'Painéis', parent: 'monitoria', type: 'group'},
			monitoria_paineis_visao_geral: {label: 'Visão geral', icon: 'layout-dashboard', parent: 'monitoria_paineis'},
			monitoria_paineis_telao: {label: 'Telão', icon: 'monitor', parent: 'monitoria_paineis'},
			monitoria_paineis_mapa_de_status: {label: 'Mapa de status', icon: 'map', parent: 'monitoria_paineis'},
			monitoria_paineis_favoritos: {label: 'Favoritos', icon: 'star', parent: 'monitoria_paineis'},
			monitoria_paineis_novo_painel: {label: 'Novo painel', icon: 'plus', parent: 'monitoria_paineis'},
		monitoria_alertas: {label: 'Alertas', parent: 'monitoria', type: 'group'},
			monitoria_alertas_ativos: {label: 'Ativos', icon: 'bell', parent: 'monitoria_alertas'},
			monitoria_alertas_silenciados: {label: 'Silenciados', icon: 'bell-off', parent: 'monitoria_alertas'},
			monitoria_alertas_nova_regra: {label: 'Nova regra', icon: 'bell-plus', parent: 'monitoria_alertas'},
			monitoria_alertas_criticos: {label: 'Críticos', icon: 'siren', parent: 'monitoria_alertas'},
			monitoria_alertas_historico: {label: 'Histórico', icon: 'history', parent: 'monitoria_alertas'},
		monitoria_metricas: {label: 'Métricas', parent: 'monitoria', type: 'group'},
			monitoria_metricas_processamento: {label: 'Processamento', icon: 'cpu', parent: 'monitoria_metricas'},
			monitoria_metricas_memoria: {label: 'Memória', icon: 'memory-stick', parent: 'monitoria_metricas'},
			monitoria_metricas_disco: {label: 'Disco', icon: 'hard-drive', parent: 'monitoria_metricas'},
			monitoria_metricas_trafego: {label: 'Tráfego', icon: 'network', parent: 'monitoria_metricas'},
			monitoria_metricas_temperatura: {label: 'Temperatura', icon: 'thermometer', parent: 'monitoria_metricas'},
		monitoria_disponibilidade: {label: 'Disponibilidade', parent: 'monitoria', type: 'group'},
			monitoria_disponibilidade_ativos: {label: 'Ativos', icon: 'circle-check', parent: 'monitoria_disponibilidade'},
			monitoria_disponibilidade_fora_do_ar: {label: 'Fora do ar', icon: 'circle-x', parent: 'monitoria_disponibilidade'},
			monitoria_disponibilidade_degradados: {label: 'Degradados', icon: 'triangle-alert', parent: 'monitoria_disponibilidade'},
			monitoria_disponibilidade_latencia: {label: 'Latência', icon: 'timer', parent: 'monitoria_disponibilidade'},
			monitoria_disponibilidade_sla_mensal: {label: 'SLA mensal', icon: 'calendar-check', parent: 'monitoria_disponibilidade'},
		monitoria_coleta: {label: 'Coleta', parent: 'monitoria', type: 'group'},
			monitoria_coleta_descoberta: {label: 'Descoberta', icon: 'radar', parent: 'monitoria_coleta'},
			monitoria_coleta_agentes: {label: 'Agentes', icon: 'radio', parent: 'monitoria_coleta'},
			monitoria_coleta_snmp: {label: 'SNMP', icon: 'plug', parent: 'monitoria_coleta'},
			monitoria_coleta_logs_remotos: {label: 'Logs remotos', icon: 'file-input', parent: 'monitoria_coleta'},
			monitoria_coleta_intervalos: {label: 'Intervalos', icon: 'refresh-cw', parent: 'monitoria_coleta'},
		monitoria_trafego: {label: 'Tráfego', parent: 'monitoria', type: 'group'},
			monitoria_trafego_por_interface: {label: 'Por interface', icon: 'chart-area', parent: 'monitoria_trafego'},
			monitoria_trafego_por_protocolo: {label: 'Por protocolo', icon: 'chart-pie', parent: 'monitoria_trafego'},
			monitoria_trafego_por_asn: {label: 'Por ASN', icon: 'earth', parent: 'monitoria_trafego'},
			monitoria_trafego_entrada_e_saida: {label: 'Entrada e saída', icon: 'arrow-up-down', parent: 'monitoria_trafego'},
			monitoria_trafego_percentil_95: {label: 'Percentil 95', icon: 'percent', parent: 'monitoria_trafego'},
		monitoria_relatorios: {label: 'Relatórios', parent: 'monitoria', type: 'group'},
			monitoria_relatorios_capacidade: {label: 'Capacidade', icon: 'file-chart-column', parent: 'monitoria_relatorios'},
			monitoria_relatorios_tendencias: {label: 'Tendências', icon: 'chart-line', parent: 'monitoria_relatorios'},
			monitoria_relatorios_executivo: {label: 'Executivo', icon: 'file-text', parent: 'monitoria_relatorios'},
			monitoria_relatorios_agendados: {label: 'Agendados', icon: 'calendar-clock', parent: 'monitoria_relatorios'},
			monitoria_relatorios_exportar: {label: 'Exportar', icon: 'download', parent: 'monitoria_relatorios'},
		monitoria_plantao: {label: 'Plantão', parent: 'monitoria', type: 'group'},
			monitoria_plantao_escalas: {label: 'Escalas', icon: 'users', parent: 'monitoria_plantao'},
			monitoria_plantao_escalonamento: {label: 'Escalonamento', icon: 'phone-call', parent: 'monitoria_plantao'},
			monitoria_plantao_turnos: {label: 'Turnos', icon: 'calendar-days', parent: 'monitoria_plantao'},
			monitoria_plantao_canais: {label: 'Canais', icon: 'message-square', parent: 'monitoria_plantao'},
			monitoria_plantao_passagem_de_turno: {label: 'Passagem de turno', icon: 'clipboard-pen', parent: 'monitoria_plantao'},
		monitoria_automacao: {label: 'Automação', parent: 'monitoria', type: 'group'},
			monitoria_automacao_fluxos: {label: 'Fluxos', icon: 'workflow', parent: 'monitoria_automacao'},
			monitoria_automacao_robos: {label: 'Robôs', icon: 'bot', parent: 'monitoria_automacao'},
			monitoria_automacao_webhooks: {label: 'Webhooks', icon: 'webhook', parent: 'monitoria_automacao'},
			monitoria_automacao_scripts: {label: 'Scripts', icon: 'square-terminal', parent: 'monitoria_automacao'},
			monitoria_automacao_execucoes: {label: 'Execuções', icon: 'circle-play', parent: 'monitoria_automacao'}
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
	#jmm_app {padding: 10px 16px; background-color: #030712; color: #fff; font-size: 14px;}
	#jmm_log {float: right; font-size: 12px; opacity: 0.85;}
	#jmm_menu .jmm_options {background-image: none; background-color: #111827; border-color: #374151 #030712 #030712 #374151;}
	#jmm_menu .jmm_bar_icon {display: inline-block; width: 16px; height: 16px; margin-right: 6px; vertical-align: -3px;}
</style>

<div id="jmm_app"><span id="jmm_log">Escolha uma op&ccedil;&atilde;o do menu</span>Central de operação de rede</div>
<div id="jmm_menu" style="padding-top: 14px; padding-left: 10px;"></div>

<!-- //@html-end -->
