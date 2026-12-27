
// obter menu remotamente

	// iniciar motor XHR para obtencão de conteudo de uma tab
	function jmainmenu_remote_up(_xid, _imediate){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if('object'!=typeof(jmainmenu_list[_nid])) return false;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// propriedades remotas
		jmainmenu_list[_nid].exec = false;
		jmainmenu_list[_nid].inner = false;

		// disparar
		//cm_engine_play(_nid, 'jmainmenu');

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'jmainmenu'); else cm_engine_play(_nid, 'jmainmenu');

	}

	// funcao de retorno remoto
	function jmainmenu_reply(_nid, _json){
		if('object'!=typeof(jmainmenu_list[_nid])) return false;

		// preencher menu
		jmainmenu_list[_nid].menu = _json;
		
		// preencher variaveis sinalizando retorno
		jmainmenu_list[_nid].ctime = stdlib.utime();

		//stdlib.logit("Retorno json="+stdlib.debugobj(_json));

		// ordenar reconstrucao
		jmainmenu_mount(_nid);

	}
