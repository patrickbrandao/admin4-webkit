
/*
 --------------------------------------------- gerenciamento de conexao remota ------------------------------------------
*/

	// iniciar motor XHR para obtencão de conteudo
	function jpage_remote_up(_nid, _imediate){
		if('object'!=typeof(jpage_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		//stdlib.logit("REMOTE_UP["+_nid+"] Build REMOTE");

		// desativar preenchimento do motor na DOMID e EXEC
		jpage_list[_nid].agent = 'jpage';
		jpage_list[_nid].inner = false;
		jpage_list[_nid].exec = false;
		jpage_list[_nid].cleanup = false;

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'jpage'); else cm_engine_play(_nid, 'jpage');
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function jpage_reply(_nid, _json){
		if('object'!=typeof(jpage_list[_nid])) return;

		// restaurar modified original, caso o motor tenha interval ativo
		jpage_list[_nid].modified = (jpage_list[_nid]._modified);
	
		// atualizar grid
		jpage_update(_nid, _json);
	}

