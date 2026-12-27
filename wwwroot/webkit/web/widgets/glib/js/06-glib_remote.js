


// obter menu remotamente

	// iniciar motor XHR para obtencão de conteudo de uma tab
	function glib_remote_up(_xid, _imediate){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if('object'!=typeof(glib_list[_nid])) return false;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// propriedades remotas
		glib_list[_nid].exec = false;
		glib_list[_nid].inner = false;

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'glib'); else cm_engine_play(_nid, 'glib');

	}

	// funcao de retorno remoto
	function glib_reply(_nid, _json){
		if('object'!=typeof(glib_list[_nid])) return false;

		// preencher menu
		glib_list[_nid].sdata = _json;
		
		// preencher variaveis sinalizando retorno
		glib_list[_nid].ctime = stdlib.utime();

		glib_build(_nid);

	}



