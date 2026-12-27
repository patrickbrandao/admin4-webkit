// Criacao, consulta e reconstrucao da arvore


	// Criar arvore dentro do elemento _sid (ou _config.domid)
	function jtree(_sid, _config){
		// descartar arvores cujo elemento sumiu da pagina
		jtree_cleanup();

		var _tree = jtree_properties(_sid, _config);
		var _nid = _tree.nid;

		// substituir arvore anterior de mesmo id
		jtree_clean(_nid);
		jtree_list[_nid] = _tree;

		jtree_apply_style(_tree);
		stdlib.set_html(_tree.domid, jtree_html_loading());
		jtree_load(_nid);
		return _nid;
	}

	// Classes css no elemento que contem a arvore
	function jtree_apply_style(_tree){
		var _css = 'jtree jtree_' + _tree.style;
		// estilo sem css proprio usa tambem o visual do 'simple'
		if(!jtree_global.styles[_tree.style]) _css += ' jtree_simple';
		stdlib.css(_tree.domid, _css);
	}

	// Obter o menu e construir: imediato (static) ou apos a resposta remota (json)
	function jtree_load(_nid){
		if(jtree_list[_nid].loadmethod=='json'){
			jtree_remote_up(_nid);
		}else{
			jtree_build(_nid);
		}
	}

	// Construir a arvore na tela a partir do .menu
	function jtree_build(_nid){
		var _tree = jtree_component_get(_nid);
		if(!_tree) return false;

		jtree_build_nodes(_tree);
		jtree_restore_selection(_tree);

		stdlib.set_html(_tree.domid, jtree_html(_tree));
		jtree_apply_sizes(_tree);
		jtree_bind_events(_tree);

		if('function'==typeof(_tree.onload)) _tree.onload(_nid);
		return true;
	}

	// Reconstruir a arvore. _config (opcional) altera propriedades antes
	function jtree_refresh(_xid, _config){
		var _tree = jtree_obj(_xid);
		if(!_tree) return false;
		if(_config && 'object'==typeof(_config)){
			jtree_import(_tree, _config);
			jtree_normalize(_tree);
			jtree_apply_style(_tree);
		}
		jtree_load(_tree.nid);
		return true;
	}

	function jtree_update(_xid){
		return jtree_refresh(_xid, false);
	}


	// Objeto do componente pelo _nid (usado pelo barramento cm_*)
	function jtree_component_get(_nid){
		if(jtree_list[_nid] && 'object'==typeof(jtree_list[_nid])) return jtree_list[_nid];
		return false;
	}

	// Objeto da arvore, somente se ela ainda estiver na pagina
	function jtree_obj(_xid){
		var _nid = stdlib.importxid(_xid);
		if(!jtree_checkup(_nid)) return false;
		return jtree_list[_nid];
	}

	// Uma propriedade da arvore (false se nao existir)
	function jtree_var(_xid, _name){
		var _tree = jtree_obj(_xid);
		if(!_tree || 'undefined'==typeof(_tree[_name])) return false;
		return _tree[_name];
	}

	function jtree_item_exist(_xid, _item_id){
		var _tree = jtree_obj(_xid);
		return (_tree && _tree.nodes[_item_id] ? 1 : 0);
	}


	// Trocar o tamanho dos icones. Tudo no css depende das medidas, nao precisa reconstruir
	function jtree_set_icon_size(_xid, _icon_size){
		var _tree = jtree_obj(_xid);
		if(!_tree) return false;
		_tree.icon_size = jtree_sanity_icon_size(_icon_size);
		jtree_apply_sizes(_tree);
		return true;
	}
