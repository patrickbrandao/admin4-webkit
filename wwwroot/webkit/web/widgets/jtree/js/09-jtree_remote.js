// Carga remota do menu pelo motor XHR (cm_engine_*)


	function jtree_remote_up(_nid){
		var _tree = jtree_component_get(_nid);
		if(!_tree) return false;

		// a resposta e' tratada em jtree_reply(): o motor nao deve inserir o texto
		// no elemento, executar scripts nem destruir a arvore ao terminar
		_tree.inner = false;
		_tree.exec = false;
		_tree.cleanup = false;
		cm_engine_play(_nid, 'jtree');
		return true;
	}

	// Receber o JSON do servidor e construir a arvore
	function jtree_reply(_nid, _json){
		var _tree = jtree_component_get(_nid);
		if(!_tree) return false;

		if('function'==typeof(_tree.onreply_menu)){
			var _ret = _tree.onreply_menu(_nid, _json);
			if(_ret===false) return false;
			if(_ret && 'object'==typeof(_ret)) _json = _ret;
		}

		_tree.menu = (_json && 'object'==typeof(_json) ? _json : {});
		return jtree_build(_nid);
	}
