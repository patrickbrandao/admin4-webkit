// Validacao de valores e limpeza de arvores


	// Tamanho de icone valido: aceita numero ou texto ("20", "20px")
	function jtree_sanity_icon_size(_icon_size){
		var _size = Math.round(parseFloat(_icon_size));
		if(isNaN(_size) || _size <= 0) return jtree_global.icon_size_default;
		return Math.min(jtree_global.icon_size_max, Math.max(jtree_global.icon_size_min, _size));
	}

	// A arvore existe e o elemento dela esta na pagina?
	function jtree_checkup(_nid){
		var _tree = jtree_component_get(_nid);
		return !!(_tree && stdlib.getdom(_tree.domid));
	}

	// Esquecer a arvore, parando requisicoes e cronometros em andamento
	function jtree_clean(_xid){
		var _nid = stdlib.importxid(_xid);
		var _tree = jtree_component_get(_nid);
		if(!_tree) return false;
		// cancelar em silencio: o abort() nao deve ser tratado como resposta com erro
		if(_tree.xhttp) _tree.xhttp.onreadystatechange = null;
		cm_engine_stop(_nid, 'jtree');
		cm_engine_untimer(_nid, 'jtree');
		delete jtree_list[_nid];
		return true;
	}

	// Remover a arvore da pagina e da memoria
	function jtree_destroy(_xid){
		var _tree = jtree_component_get(stdlib.importxid(_xid));
		if(!_tree) return false;
		stdlib.set_html(_tree.domid, '');
		return jtree_clean(_tree.nid);
	}

	// Descartar arvores cujo elemento foi removido da pagina
	function jtree_cleanup(){
		for(var _nid in jtree_list){
			if(!jtree_checkup(_nid)) jtree_clean(_nid);
		}
	}
