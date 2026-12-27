

	//============================================================================= Processos para obtencao remota - engine uajax


	// Obter dados remotamente
	function jinterface_data_pull(_pname, _engine_properties){
		if( 'object' != typeof(_engine_properties) ) return 0;

		//@stdlib.logit("jinterface_data_pull() called, _pname=["+_pname+"] _engine_properties=["+stdlib.debugobj(_engine_properties)+"]");

		// Criar componente para obter dados remotamente
		var _nid = _pname;
		if(typeof(_pname)=='string') _nid = stdlib.importxid(_pname);

		// Objeto padrao de motores uajax
		var _engine_config = cm_engine_std();

		// Copiar propriedades alteradas
		for(var _idx in _engine_properties) _engine_config[_idx] = _engine_properties[_idx];

		// Fixar opcoes
		_engine_config.sid = _pname;
		_engine_config.datatype = 'json';
		_engine_config.interval = 0;

		// Registrar novo objeto de motor remoto para obter dados
		jinterface_data_engines[_nid] = _engine_config;

		// parar motor
		cm_engine_stop(_nid, 'jinterface_data');

		// iniciar imediatamente
		cm_engine_play(_nid, 'jinterface_data');		
	}

	// Obter objeto do componente
	// Identificar objeto responsavel pelo motor de dados
	function jinterface_data_engine_component_get(_nid){
		if('object'==typeof(jinterface_data_engines[_nid])) return jinterface_data_engines[_nid];
		return false;
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jinterface_data_engine_cleanup(){
		if(!stdlib.objcountobj(jinterface_data_engines))
			jinterface_data_engines = {};
		//-
	}

	// Limpar registro do componente
	function jinterface_data_engine_clean(_nid){
		if('undefined'!=typeof(jinterface_data_engines[_nid])) jinterface_data_engines[_nid] = false;
	}

	// Obter objeto do componente
	function jinterface_data_engine_get(_nid){
		if('object'==typeof(jinterface_data_engines[_nid])) return jinterface_data_engines[_nid];
		return false;
	}

	// Verificar se interface existe
	function jinterface_data_engine_exist(_nid){
		if('object'==typeof(jinterface_data_engines[_nid])) return 1;
		return 0;
	}

	// Destruir processo
	function jinterface_data_engine_destroy(_nid){
		if(_nid=='') return 1;
		if( 'undefined' ==typeof( jinterface_data_engines[_nid]) ) return 2;
		if( 'object' ==typeof( jinterface_data_engines[_nid]) ){
			// Objeto presente
			jinterface_data_engines[_nid] = false;
		}
		jinterface_data_engine_cleanup();
		return 0;
	}

	// Obter retorno remoto
	function jinterface_data_engine_reply(_nid, _json_data){
		//@stdlib.logit("jinterface_data_engine_reply() called, nid="+_nid+" _json_data("+typeof(_json_data)+")="+stdlib.debugobj(_json_data));

		// Componente foi destruido entre o pedido e a resposta
		if('object'!=typeof(jinterface_data_engines[_nid])) return false;
		var _pname = jinterface_data_engines[_nid].sid;

		// Objeto recebido com sucesso, registrar
		if('object'==typeof(_json_data)){
			//@stdlib.logit('jinterface_data_engine_reply() DELIVER: _pname='+_pname+' _json_data='+stdlib.debugobj(_json_data));
			// Entregar dados ao processo
			jinterface_data_reply(_pname, _json_data);
		}

		// Finalizou, destruir registro do motor
		jinterface_data_engine_destroy(_nid);
	}









