

	//============================================================================= Gerenciamento de templates locais



	// Propriedades de registro de template
	function jinterface_template_properties(_input_template){
		// Registro padrao completo
		var _std_template = {
			name: '',					// Nome do template (chave na lista de registros de templates)
			ttl: 0,						// Tempo em cache, em segundos, ao expirar o registro e' removido, 0=eterno

			// Eventos:
			onload: false,				// Evento de construcao do template, recebe argumentos: (_psname='', _tname='', _private_data={})
			onregister: false,			// Evento de registro do template, recebe argumentos: (_tname='', _template={})
			onunregister: false,		// Evento de remocao de registro do template

			// HTML anexado na template, sera coletado pela interface para instalacao antes do onload
			html: ''
		};

		// Retorno:
		var _tpl = stdlib.objjoin(_input_template, _std_template);

		// Sincronizar configuracoes personalizadas
		if('function'==typeof(_input_template['onload'])) _tpl['onload'] = _input_template['onload'];

		// Defaults
		// - TTL padrao
		if(_tpl.ttl < 1) _tpl.ttl = jinterface_template_ttl;

		// Fixar flags
		_tpl._loaded = 0;
		_tpl._expired = 0;
		_tpl._tsinstall = 0;

		// Timer de expiracao
		_tpl._etimer = 0;

		return _tpl;
	}


	// Verificar se uma interface expirou
	// Retorno:
	//     0 = nao expirou (existe)
	//     1 = nao existe
	//     2 = nao existe, expirou, relogio regredio
	//     3 = nao existe, expirou, ttl alcancado
	function jinterface_template_expired(_tname){
		if('object' != typeof(jinterface_template_list[_tname])) return 1;

		var _template_obj = jinterface_template_list[_tname];
		var _ttl = _template_obj.ttl;

		//@stdlib.logit("jinterface_template_expired() CALLED, tname="+_tname+" ttl="+_ttl);

		// - Sem ttl, sempre valido
		if(_ttl > 0){

			// Verificar se expirou
			var _now_ts = stdlib.time();
			var _inst_ts = _template_obj._tsinstall;
			var _diff_secs = _now_ts - _inst_ts;

			// Expirou?
			// - menor que zero significa mudanca no relogio para o passado
			if(_diff_secs < 0){
				jinterface_template_list[_tname]._expired = 2;
				return 2;
			}

			// - valor superior ao TTL significa que expirou
			if(_diff_secs > _ttl){
				jinterface_template_list[_tname]._expired = 3;
				return 3;
			}

		}
		// Nao expirou entao
		jinterface_template_list[_tname]._expired = 0;
		return 0;
	}


	// Remover registro de template
	function jinterface_template_unregister(_tname){
		if('object'!=typeof(jinterface_template_list[_tname])) return 0;

		// Evento de fim do registro
		var _template_obj = jinterface_template_list[_tname];
		
		// Evento de registro do template
		if('function'==typeof(_template_obj['onunregister'])){
			var _onunregister = _template_obj['onunregister'];
			_onunregister(_tname, _template_obj);
		}

		// Parar timer
		if(_template_obj._etimer) window.clearTimeout(_template_obj._etimer);

		// Apagar
		jinterface_template_list[_tname] = false;
		return 1;
	}


	// Registrar nova interface, imperativamente executada e salva
	function jinterface_template_register(_tname, _template){
		if('string' != typeof(_tname)) return 1;
		if('object' != typeof(_template)) return 2;

		// Substituicao de interface, finalizar anterior
		if('object'==typeof(jinterface_template_list[_tname])) jinterface_template_unregister(_tname);

		// Nova interface recebida
		var _template_obj = jinterface_template_properties(_template);
		_template_obj._tsinstall = stdlib.time();
		_template_obj.name = _tname;


		// Conferir validade do template
		// FALTA FAZER

		// Registrar na lista
		jinterface_template_list[_tname] = _template_obj;

		// Iniciar timer de expiracao
		// Acionamento do intervalo de manutencao de templates
		if(_template_obj.ttl > 0 && _template_obj._etimer===0){
			// tempo de espera para disparo
			var _wait = stdlib.sec2ms(_template_obj.ttl+2);
			jinterface_template_list[_tname]._etimer = window.setTimeout(function(){ jinterface_template_checkup(_tname); }, _wait);
		}

		// Evento de registro do template
		if('function'==typeof(_template_obj['onregister'])){
			var _onregister = _template_obj['onregister'];
			_onregister(_tname, _template_obj);
		}

		return 0;
	}


	// Adicionar nova template, mas nao registra se a em cache estiver valida
	//
	// Argumento:
	// - tname: nome do template
	// - template: objeto com propriedades do template
	//
	// Retorno:
	// -  0 = sucesso no registro
	// - +1 = codigo do erro
	//
	function jinterface_template_add(_tname, _new_template){
		if('string' != typeof(_tname)) return 1;
		if('object' != typeof(_new_template)) return 2;

		// Expirou, 1=nao existe, 2 e 3=expirado
		var _expired = jinterface_template_expired(_tname);
		switch(_expired){
			// 0 = existe, nao expirou
			case 0:
				// Nao registrar, manter template atual
				return 0;
				break;

			// 1 = nao existe
			case 1: break;

			// 2 = expirou, relogio regrediu
			// 3 = expirou, ttl ultrapassado
			case 2:
			case 3:
				// Executar remocao da template anterior expirada
				jinterface_template_unregister(_tname);
				// Continua, registrar nova ofertta de template
				break;

		}

		// Nova template recebida
		var _template_obj = jinterface_template_properties(_new_template);
		_template_obj._tsinstall = stdlib.time();
		_template_obj.name = _tname;

		// Conferir validade do template
		// FALTA FAZER

		// Registrar na lista
		jinterface_template_list[_tname] = _template_obj;

		// Iniciar timer de expiracao
		// Acionamento do intervalo de manutencao de templates
		if(_template_obj.ttl > 0 && _template_obj._etimer===0){
			// tempo de espera para disparo
			var _wait = stdlib.sec2ms(_template_obj.ttl+2);
			jinterface_template_list[_tname]._etimer = window.setTimeout(function(){ jinterface_template_checkup(_tname); }, _wait);
		}

		// Evento de registro do template
		if('function'==typeof(_template_obj['onregister'])){
			var _onregister = _template_obj['onregister'];
			_onregister(_tname, _template_obj);
		}

		return 0;
	}


	// Verificar se template existe
	function jinterface_template_exist(_tname){
		if('object'==typeof(jinterface_template_list[_tname])) return 1;
		return 0;
	}


	// Obter objeto da template
	function jinterface_template_get(_tname){
		if(jinterface_template_expired(_tname)===0){
			// Encontrado
			return jinterface_template_list[_tname];
		}else{
			return false;
		}
		return 0;
	}



	// Verificar se um template expirou e desregistra-lo
	// Retorno:
	// 0 = existe, nao expirou
	// 1 = nao existe
	// 2 e 3 = expirou
	function jinterface_template_checkup(_tname){
		var _expired = jinterface_template_expired(_tname);
		switch(_expired){
			// 0 = existe, nao expirou
			case 0: break;
			// 1 = nao existe (objeto apagado)
			case 1: break;

			// 2 = expirou, relogio regrediu
			// 3 = expirou, ttl ultrapassado
			case 2:
			case 3:
				// Executar remocao da template anterior expirada
				jinterface_template_unregister(_tname);
				break;
		}
		return _expired;
	}



	// Fazer limpeza de todos os templates expirados
	function jinterface_template_cleanup(){
		var _valid_templates = 0;
		for(var _tname in jinterface_template_list){
			var _expired = jinterface_template_checkup(_tname);
			if(_expired===0) _valid_templates++;
		}
		// Sem objetos validos, zerar a lista
		if(!_valid_templates) jinterface_template_list = {};
		return _valid_templates;
	}


	//============================================================================= Processos para obtencao remota - engine uajax


	// Obter template remotamente
	function jinterface_template_pull(_tname, _engine_properties){
		if( 'object' != typeof(_engine_properties) ) return 0;

		//@stdlib.logit("jinterface_template_pull() called, _tname=["+_tname+"] _engine_properties=["+stdlib.debugobj(_engine_properties)+"]");

		// Criar componente para obter dados remotamente
		var _nid = _tname;
		if(typeof(_tname)=='string') _nid = stdlib.importxid(_tname);

		// Objeto padrao de motores uajax
		var _engine_config = cm_engine_std();

		// Defaults locais
		_engine_config.method = 'GET';

		// Copiar propriedades alteradas
		for(var _idx in _engine_properties) _engine_config[_idx] = _engine_properties[_idx];

		// Fixar opcoes (ignorar defaults e opcoes informadas)
		_engine_config.sid = _tname;
		_engine_config.tname = _tname;
		_engine_config.datatype = 'json';
		_engine_config.interval = 0;

		// Nome de processo associado
		var _pname = '';
		if(typeof(_engine_config['pname'])=='string' && _engine_config['pname'] != '') _pname = _engine_config['pname'];
		_engine_config.pname = _pname;

		//@stdlib.logit("jinterface_template_pull() INFO, _tname=["+_tname+"]  _pname=["+_pname+"]");

		// Avisar interface associada sobre o retorno do template
		if(_pname != ''){
			// Criar funcao de callback
			var _callback_str = '_callback_fnc = function(){ jinterface_template_reply("'+_pname+'", "'+_tname+'"); }';
			var _callback_fnc = eval(_callback_str);
			//@stdlib.logit("jinterface_template_pull() onreply fnc, _callback_str=["+_callback_str+"]");
			_engine_config.onreply = _callback_fnc;
		}

		// Registrar novo objeto de motor remoto para obter templates
		jinterface_template_engines[_nid] = _engine_config;

		//@stdlib.logit("jinterface_template_pull() start engine, nid=["+_nid+"] _tname=["+_tname+"] _pname=["+_pname+"]");

		// parar motor
		cm_engine_stop(_nid, 'jinterface_template');

		// iniciar imediatamente
		cm_engine_play(_nid, 'jinterface_template');		
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jinterface_template_engine_cleanup(_nid){
		if(!stdlib.objcountobj(jinterface_template_engines))
			jinterface_template_engines = {};
		//-
	}

	// Limpar registro do componente
	function jinterface_template_engine_clean(_nid){
		if('undefined'!=typeof(jinterface_template_engines[_nid])) jinterface_template_engines[_nid] = false;
	}

	// Obter objeto do componente
	function jinterface_template_engine_get(_nid){
		if('object'==typeof(jinterface_template_engines[_nid])) return jinterface_template_engines[_nid];
		return false;
	}

	// Verificar se interface existe
	function jinterface_template_engine_exist(_nid){
		if('object'==typeof(jinterface_template_engines[_nid])) return 1;
		return 0;
	}

	// Destruir processo
	function jinterface_template_engine_destroy(_nid){
		if(_nid=='') return 1;
		if( 'undefined' ==typeof( jinterface_template_engines[_nid]) ) return 2;
		if( 'object' ==typeof( jinterface_template_engines[_nid]) ){
			// Objeto presente
			jinterface_template_engines[_nid] = false;
		}
		jinterface_template_engine_cleanup(_nid);
		return 0;
	}

	// Obter retorno remoto
	function jinterface_template_engine_reply(_nid, _template){
		//@stdlib.logit("jinterface_template_engine_reply() called, nid="+_nid+" _template("+typeof(_template)+")="+stdlib.debugobj(_template));

		// Componente foi destruido entre o pedido e a resposta
		if('object'!=typeof(jinterface_template_engines[_nid])) return false;
		var _tname = jinterface_template_engines[_nid].sid;

		// Objeto recebido com sucesso, registrar
		if('object'==typeof(_template)){
			jinterface_template_add(_tname, _template);
		}

		// Finalizou, destruir registro do motor
		jinterface_template_engine_destroy(_nid);
	}





