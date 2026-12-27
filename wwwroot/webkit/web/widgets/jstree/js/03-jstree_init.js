// funções de startup do menu arvore



	// função construtora do tree
	function jstree(_sid, _input_options){
		// efetuar manutenção dos trees abandonados antes de registrar o novo tree
		jstree_cleanup();

		// importar objeto: propriedades
		if('object'!=typeof(_input_options)) _input_options = {};
		_input_options.sid = _sid;
		var _jstree = jstree_properties(_sid, _input_options);
		var _nid = _jstree.nid;

		// limpar caso atual esteja em uso e exportar como GLOBAL
		jstree_clean(_nid);
		jstree_list[_nid] = _jstree; _jstree = false;

		// css do tree - DOM SUPERIOR
		// estilo sem css proprio (ex.: 'plain') recebe tambem o 'simple', senao a arvore fica sem icones e linhas
		var _css = 'jstree jstree_'+jstree_list[_nid].style;
		if(!jstree_global.styles[jstree_list[_nid].style]) _css += ' jstree_simple';
		stdlib.css(jstree_list[_nid].domid, _css);

		// preencher alvo com html de loading
		stdlib.set_html(jstree_list[_nid].domid, jstree_html_loading(jstree_list[_nid]));

		// preenchimento baseado no tipo
		switch(jstree_list[_nid].loadmethod){
			case 'list':
			case 'static':
				// construir tree
				jstree_build(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				jstree_remote_up(_nid);
				break;
		}
		return(_nid);

	}

	// Obter objeto do componente
	function jstree_component_get(_nid){
		if('object'==typeof(jstree_list[_nid])) return jstree_list[_nid];
		return false;
	}

	// Retornar propriedade especifica do componente jstree
	function jstree_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jstree')) return false;
		if(!cm_checkup(_nid, 'jstree')) return false;
		var _obj = jstree_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// Retornar objeto de configuracao da jstree
	function jstree_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jstree')) return false;
		if(!cm_checkup(_nid, 'jstree')) return false;
		var _obj = jstree_list[_nid];
		return _obj;
	}


	// Atualizar arvore de menu baseado em informacoes atualizadas
	function jstree_update(_xid){
		return jstree_refresh(_xid, false);
	}


	// Verificar se o item de menu existe
	function jstree_item_exist(_nid, _item_id){
		if('object'!=typeof(jstree_list[_nid])) return 0;
		if('object'!=typeof(jstree_list[_nid].menu)) return 0;
		if('object'!=typeof(jstree_list[_nid].menu[_item_id])) return 0;
		return 1;
	}


	// atualizar conteudo da arvore baseado no tipo
	function jstree_refresh(_xid, _input){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if('object'!=typeof(jstree_list[_nid])) return(false);
		switch(jstree_list[_nid].loadmethod){
			case 'list':
			case 'static':
				// construir arvore
				jstree_build(_nid);
				break;
			case 'json':
				// caso _input esteja definido, mesclarar propriedades
				if('object'==typeof(_input))
					for(var _kx in _input)
						jstree_list[_nid][_kx] = (_input[_kx]);
					//-
				//-

				// iniciar motor remoto
				jstree_remote_up(_nid);
				break;

		}
		return(true);
	}

	// construir TREE
	function jstree_build(_nid){

		if(!_nid||'object'!=typeof(jstree_list[_nid])){alert("jstree_build: fatal error, no nid found:"+_nid); return(false); }
	
		// construir tree primario
		if(!jstree_list[_nid].startup){
			// construcoes de primeira instancia

			
			// ativar flag de construção finalizada para impedir reconstrução
			jstree_list[_nid].startup = 1;
		}
		
		// revalidar todos os objetos do .menu antes de exibi-lo
		// sanatizer objetos dos menus
		var mid;
		jstree_list[_nid].count=0;
		for(mid in jstree_list[_nid].menu){
			jstree_list[_nid].menu[mid] = jstree_menu_properties(mid, jstree_list[_nid].menu[mid]);
			// .icon e .icon_open ficam com o nome original: a classe css e' resolvida em
			// itree.add(). Gravar a classe aqui quebrava os icones na reconstrucao (jstree_refresh)
			jstree_list[_nid].count++;
		}


		// construcao geral
		var html = '';

		jstree_list[_nid].itree = new jstree_construtor(_nid);
		
		// titulo do menu
		jstree_list[_nid].itree.add('main',{parent: 'root', label: jstree_list[_nid].title } );

		// adicionar elementos
		for(var _iid in jstree_list[_nid].menu)
			jstree_list[_nid].itree.add(_iid, jstree_list[_nid].menu[_iid]);
		
		html = jstree_list[_nid].itree.build();

		// posta HTML no domid
		stdlib.set_html(jstree_list[_nid].domid, html);
		
		// expandir?
		if('boolean'==typeof(jstree_list[_nid].expand)) jstree_list[_nid].itree.do_open_all(jstree_list[_nid].expand);

		// evento onload
		if('function'==typeof(jstree_list[_nid].onload)) jstree_list[_nid].onload(_nid);
	}

	function jstree_getnodeid(str){
		if(str=='main') return(0);
		if(str=='root') return(-1);
		return(stdlib.str2number(str));
	}








