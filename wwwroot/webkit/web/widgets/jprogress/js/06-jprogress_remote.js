
/* funcoes de comunicacao remota  */


	// iniciar motor XHR para obtencão de conteudo
	function jprogress_remote_up(_nid, _imediate){
		if('object'!=typeof(jprogress_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// desativar preenchimento do motor na DOMID e EXEC
		jprogress_list[_nid].inner = false;
		jprogress_list[_nid].exec = false;
		jprogress_list[_nid].cleanup = false;

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'jprogress'); else cm_engine_play(_nid, 'jprogress');
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function jprogress_reply(_nid, _json){
		if('object'!=typeof(jprogress_list[_nid])) return;

		if('undefined'==typeof(_json['value'])) _json.value = 100;
		if('undefined'==typeof(_json['total'])) _json.total = 100;

		jprogress_list[_nid].json = (_json);

		// importar valores
		jprogress_list[_nid].total = _json.total;
		jprogress_list[_nid].value = _json.value;

		jprogress_set(_nid, jprogress_list[_nid].value);

	}

