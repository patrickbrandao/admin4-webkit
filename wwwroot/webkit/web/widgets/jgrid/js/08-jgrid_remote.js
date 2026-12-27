
/*
 --------------------------------------------- gerenciamento de conexao remota ------------------------------------------
*/

	// iniciar motor XHR para obtencão de conteudo
	function jgrid_remote_up(_nid, _imediate){
		if('object'!=typeof(jgrid_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		//stdlib.logit("REMOTE_UP["+_nid+"] Build REMOTE");

		// desativar preenchimento do motor na DOMID e EXEC
		jgrid_list[_nid].agent = 'jgrid';
		jgrid_list[_nid].inner = false;
		jgrid_list[_nid].exec = false;
		jgrid_list[_nid].cleanup = false;

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'jgrid'); else cm_engine_play(_nid, 'jgrid');
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function jgrid_reply(_nid, _json){
		if('object'!=typeof(jgrid_list[_nid])) return;

		//stdlib.logit("REMOTE_REPLY["+_nid+"] LINES: "+stdlib.debugobj(_json));

		// remover loading de conto
		jgrid_gloading(_nid, false);
	
		// restaurar modified original, caso o motor tenha interval ativo
		jgrid_list[_nid].modified = (jgrid_list[_nid]._modified);
	
		// atualizar grid
		jgrid_update(_nid, _json);
	}


