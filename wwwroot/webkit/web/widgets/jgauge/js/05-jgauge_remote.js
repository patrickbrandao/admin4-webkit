// obter dados remotamente

	// iniciar motor XHR para obtencão de conteudo
	function jgauge_remote_up(_nid, _imediate){
		if('object'!=typeof(jgauge_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// desativar preenchimento do motor na DOMID e EXEC
		jgauge_list[_nid].inner = false;
		jgauge_list[_nid].exec = false;
		jgauge_list[_nid].cleanup = true;
		jgauge_list[_nid].modified = false;

		jgauge_list[_nid].anchor = jgauge_list[_nid].domid;
		jgauge_list[_nid].datatype = jgauge_list[_nid].loadmethod = 'json';


		// dar play em motor
		if(_imediate)
			cm_engine_request(_nid, 'jgauge');
		else
			cm_engine_play(_nid, 'jgauge');
		// -------------------------------------

	}

	// funcao que recebe dados remotos
	function jgauge_reply(_nid, _json){
		jgauge_set(_nid, _json);
	}










