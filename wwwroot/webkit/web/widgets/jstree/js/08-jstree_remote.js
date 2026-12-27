/* gerenciamento de conexao remota */

	// iniciar motor XHR para obtencão de conteudo
	function jstree_remote_up(_nid, _imediate){
		if('object'!=typeof(jstree_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// desativar preenchimento do motor na DOMID e EXEC
		jstree_list[_nid].inner = false;
		jstree_list[_nid].exec = false;
		jstree_list[_nid].cleanup = false;

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'jstree'); else cm_engine_play(_nid, 'jstree');
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function jstree_reply(_nid, _json){
		var _final_json={};
		if('object'!=typeof(jstree_list[_nid])) return;

		// Funcao de pre-build
		if('function'==typeof(jstree_list[_nid].onreply)){

			// Backup da funcao
			var _fnc = jstree_list[_nid].onreply;
			var _ret;
			jstree_list[_nid].onreply = false;

			// Executar
			_ret = _fnc(_nid, _json);

			// Restaurar backup da funcao
			jstree_list[_nid].onreply = _fnc;

			// Analisar retorno
			// - cancelamento de funcao
			if('boolean'==typeof(_ret) && !_ret){
				// abortado
				return false;
			}
			// - json substituido pela funcao
			if('object'==typeof(_ret)){
				_json = _ret;
			}
		}

		// armazenar json no menu interno
		jstree_list[_nid].menu = _json;

		// atualizar tree
		jstree_build(_nid);
	}
