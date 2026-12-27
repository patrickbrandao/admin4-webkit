/* gerenciamento de conexao remota */

	// iniciar motor XHR para obtencão de conteudo
	function ubuttons_remote_up(_xid, _imediate){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if('object'!=typeof(ubuttons_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// desativar preenchimento do motor na DOMID e EXEC
		ubuttons_list[_nid].agent = 'ubuttons';
		ubuttons_list[_nid].inner = false;
		ubuttons_list[_nid].exec = false;
		ubuttons_list[_nid].cleanup = false;
		ubuttons_list[_nid].datatype = 'json';

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'ubuttons'); else cm_engine_play(_nid, 'ubuttons');
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function ubuttons_reply(_nid, _json){
		if('object'!=typeof(ubuttons_list[_nid])) return;

		// preencher lista local
		ubuttons_list[_nid].menu = _json;
		// atualizar botoes
		ubuttons_build(_nid);
	}
