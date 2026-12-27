
/*

	- motor de busca para autocomplete
	- formato da resposta:
		{
			success: 0/1,
			errno: 0,
			error: '',
			count: 0,
			word: 'rato',
			list: {
				1: {id: 1, text: 'rato morreu'},
				2: {id: 2, text: 'rato roeu a roupa'},
				3: {id: 3, text: 'ratotoile'}
			}
		}




*/

	// iniciar motor XHR para obtencão de conteudo
	function uform_input_remote_up(_nid, _imediate){
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// desativar preenchimento do motor na DOMID e EXEC
		uform_input_list[_nid].inner = false;
		uform_input_list[_nid].exec = false;
		uform_input_list[_nid].cleanup = false;
		uform_input_list[_nid].anchor = (uform_input_list[_nid].domid);
		uform_input_list[_nid].loadmethod = 'json';
		uform_input_list[_nid].datatype = 'json';

		// copiar propriedades do autocomplete para o componente
		uform_input_list[_nid].method = (uform_input_list[_nid].autocomplete.method);
		uform_input_list[_nid].url = (uform_input_list[_nid].autocomplete.url);
		uform_input_list[_nid].timeout = (uform_input_list[_nid].autocomplete.timeout);
		uform_input_list[_nid].wait = (uform_input_list[_nid].autocomplete.wait);
		uform_input_list[_nid].data = (uform_input_list[_nid].autocomplete.data);
		//uform_input_list[_nid].tdata = {limit: 1};
		// tdata: preenchido com 'word' e 'limit'

		// destruir motor
		cm_engine_stop(_nid, 'uform_input');
		//stdlib.logit("SEND -- URL="+uform_input_list[_nid].url);
		// dar play em motor
		if(_imediate)
			cm_engine_request(_nid, 'uform_input');
		else
			cm_engine_play(_nid, 'uform_input');
		//-
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function uform_input_reply(_nid, _json){
		//var _fail=false;
		if('object'!=typeof(uform_input_list[_nid])) return;
		//stdlib.logit(stdlib.debugobj(_json));
		_json.success = stdlib.toint(_json['success']);
		_json.count = stdlib.toint(_json['count']);

		// desativar loading
		uform_input_autoboxload(_nid, false);

		// resposta recebida com sucesso
		if(_json.success){
			var _word = (_json.word);
			var _list = (_json.list);
			
			// colocar em cache, mesmo que nao haja lista (cache de nao encontrado)
			uform_input_list[_nid].autocomplete.cache[_word] = _list;

			// se a palavra solicita for igual a palavra recebida, aplicar na listagem
			if(_word==uform_input_list[_nid].autocomplete.text)
				uform_input_autofill(_nid, _list);
			//-
			
		}else{
			// erro ao obter conteudo remoto, tentar ocultar menu
			uform_input_autoboxshow(_nid, 0);
		}
	}


