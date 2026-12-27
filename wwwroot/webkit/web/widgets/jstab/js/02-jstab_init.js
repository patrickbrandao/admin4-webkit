// funções de startup do tab

/* gerenciamento de tarefas */

	// função construtora do tab
	function jstab(_sid, _options){
		/* efetuar manutenção dos tabs abandonados antes de registrar o novo tab */
		jstab_cleanup();

		/* importar objeto: propriedades */
		var _jstab = jstab_properties(_sid, _options);
		var _nid = (_jstab.nid);

		/* limpar caso atual esteja em uso e exportar como GLOBAL */
		jstab_clean(_nid);
		jstab_list[_nid] = _jstab; _jstab = false;

		/* css do tab - DOM SUPERIOR - instalar estilo da tab */
		stdlib.css(jstab_list[_nid].domid, 'jstab '+jstab_style_class(jstab_list[_nid].style));

		// colocar estilos definidos no objeto
		stdlib.style(jstab_list[_nid].domid, jstab_list[_nid]);

		// construir tab
		jstab_build(_nid);

		/* tentar selecionar uma aba inicial */
		var _s = jstab_tab_gethot(_nid);

		// pegar primeira opcao disponivel
		jstab_do_select(_nid, _s);

		return _nid;
	}


	// Obter objeto do componente
	function jstab_component_get(_nid){
		if('object'==typeof(jstab_list[_nid])) return jstab_list[_nid];
		return false;
	}

	// Obter objeto do componente - tabs
	function jstab_tabs_component_get(_nid){
		if('object'==typeof(jstab_tabs_list[_nid])) return jstab_tabs_list[_nid];
		return false;
	}


	// Retornar propriedade especifica do componente jstab
	function jstab_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jstab')) return false;
		if(!cm_checkup(_nid, 'jstab')) return false;
		var _obj = jstab_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// construir GRID
	function jstab_build(_xid){
		var _nid = _xid;
		if('string' == typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object' != typeof(jstab_list[_nid])) return false;
		var _idx;

		// construir inicial de tabs
		// ativar flag de construção finalizada para impedir reconstrução
		if(!jstab_list[_nid].startup) jstab_list[_nid].startup = 1;

		// preparar dados de tabs disponiveis
		jstab_sync_tabs(_nid);

		// preencher esquema de tags principais
		jstab_schema(_nid);
		
		// sincronizar tamanho
		jstab_sync_size(_nid);
		
		// preencher tabs
		// carrega html basico de estrutura das tabs
		jstab_load_tabs(_nid);

		// preencher consoles
		// carrega html dos consoles (.html) e ajustar .scrol e associar dom do conteudo
		// a guia associada
		jstab_load_consoles(_nid);

		// ativar pre-load em tabs marcadas para pre-load
		for(_idx in jstab_list[_nid].tabs)
			if(jstab_list[_nid].tabs[_idx].preload){
				jstab_content_play(_nid, _idx);
			}
		
		// selecionar automaticamente
		var _sel = jstab_list[_nid].selected;
		jstab_list[_nid].selected_old = '';
		jstab_list[_nid].selected = '';
		if(_sel!='') jstab_do_select(_nid, _sel);
	}


	/* limpar tab e os dados armazenados e imprimir o tab limpo */
	function jstab_flush(_nid){
		/* limpar toda a memoria que contem registros */
		jstab_list[_nid].tabs = {};
		jstab_list[_nid].tabs_count = 0;
		jstab_list[_nid].text = false;
		jstab_list[_nid].json = false;

		/* reconstruir tab sem os dados */
		jstab_build(_nid);
	}

	/* recarregar informacoes no tab */
	function jstab_refresh(_nid){
		/* preenchimento baseado no tipo */
		switch(jstab_list[_nid].loadmethod){
			case 'list':
				// re-construir tab
				jstab_build(_nid);
				break;
			case 'json':
				// recarregar motor remoto
				cm_engine_play(_nid, 'jstab');
				break;
		}
	}


	// Verificar se guia existe na jstab
	function jstab_tab_exist(_xid, _tab_id){
		// verificar se a tab existe e se a guia existe
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jstab_list[_nid]) || 'object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return false;
		return true;
	}


















