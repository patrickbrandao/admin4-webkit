// obter dados remotamente

	// iniciar motor XHR para obtencão de conteudo
	function jchart_remote_up(_nid, _imediate){
		if('object'!=typeof(jchart_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// desativar preenchimento do motor na DOMID e EXEC
		jchart_list[_nid].inner = false;
		jchart_list[_nid].exec = false;
		jchart_list[_nid].cleanup = true;

		jchart_list[_nid].anchor = jchart_list[_nid].domid;
		jchart_list[_nid].loadmethod = 'json';
		jchart_list[_nid].datatype = 'json';

		// dar play em motor
		if(_imediate)
			cm_engine_request(_nid, 'jchart');
		else
			cm_engine_play(_nid, 'jchart');
		// -------------------------------------
	}

	// encerrar atividades remotdas do grafico
	function jchart_remote_down(_nid){
		cm_engine_stop(_nid, 'jchart');
	}

	// funcao que recebe dados remotos
	function jchart_reply(_nid, _json){
		// Adicionar dados ao modulo
		switch(jchart_list[_nid].type){
			case 'rate':
				jchart_rate_rx(_nid, _json);
				break;
			case 'ping':
				jchart_ping_rx(_nid, _json);
				break;
		}
		// Ponto de captura
		if(typeof(jchart_list[_nid].onreply)=='function'){
			jchart_list[_nid].onreply(_nid, _json);
		}

	}
