

	// Propriedades de registro de instancia
	function jinterface_properties(_input_config){
		// Registro padrao completo
		var _std_instance = {
			name: '',					// Nome do processo (indexado em jinterface_process)

			template: '',				// Nome do template (indexado em jinterface_templates)
			// Objeto para cadastro da interface (modo full, a instancia ja possui o template)
			_template: false,
			// Config de requisicao para obter o template remotamente
			template_engine: false,

			// Eventos:
			onload: false,				// Evento a executar quando a interface e os dados foram objetido
			onerror: false,				// Evento a executar quando nao for possivel obter dados ou template, argumentos: (pname, tname, error_number)
			// error_number:
			// - 1 = nao ha template nem como obte-los
			// - 2 = nao ha dados nem como obte-los

			// Dados da instancia a ser enviado para a construcao da interface
			data: false,
			// UAJAX - Config para obter os dados
			data_engine: false,

			// Manter processo registrado apos concluir tarefas?
			// 0 = nao, destroi o processo apos executar evento de onload
			// 1 = sim, mantem o processo, o que immpede sua re-execucao com o mesmo nome
			keep: 0,


			// Flags
			_loaded: 0,					// Sinaliza se o processo ja foi carregado, funcao onload executada
			_template_loaded: 0,		// Sinaliza se a interface ja foi carregada
			_data_loaded: 0,			// Sinaliza se a interface ja foi carregada
		};

		// Retorno:
		var _ret = stdlib.objjoin(_input_config, _std_instance);

		// Sincronizar configuracoes personalizadas
		if( 'function'==typeof(_input_config['onload']) ) _ret['onload'] = (_input_config['onload']);
		if( 'function'==typeof(_input_config['onerror']) ) _ret['onerror'] = (_input_config['onerror']);
		if( 'object'==typeof(_input_config['data']) ) _ret['data'] = (_input_config['data']);
		if( 'object'==typeof(_input_config['_template']) ) _ret['_template'] = (_input_config['_template']);

		if( 'object'==typeof(_input_config['template_engine']) ) _ret['template_engine'] = (_input_config['template_engine']);
		if( 'object'==typeof(_input_config['data_engine']) ) _ret['data_engine'] = (_input_config['data_engine']);

		return _ret;
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jinterface_cleanup(){
		if(!stdlib.objcountobj(jinterface_process)) jinterface_process = {};
	}

	// Limpar registro do componente
	function jinterface_clean(_pname){
		if('undefined'!=typeof(jinterface_process[_pname])) jinterface_process[_pname] = false;
	}

	// Verificar se processo existe
	function jinterface_exist(_pname){
		if('object'==typeof(jinterface_process[_pname])) return 1;
		return 0;
	}

	// Destruir processo
	function jinterface_destroy(_pname){
		if(_pname=='') return 1;
		if( 'undefined' ==typeof( jinterface_process[_pname]) ) return 2;
		if( 'object' ==typeof( jinterface_process[_pname]) ){
			// Objeto presente
			jinterface_process[_pname] = false;
		}
		return 0;
	}



	// Funcao para obter criar processo de interface
	// Argumentos:
	// - input_request: objeto com propriedades para registro do processo
	//
	// Retorno: 0 para ok, 1+ para erro
	function jinterface(_input_interface){
		var _new_interface = jinterface_properties(_input_interface);
		var _pname = _new_interface.name;
		var _tname = _new_interface.template;

		//@stdlib.logit("jinterface() CALLED, _new_interface="+stdlib.debugobj(_new_interface));
		//stdlib.logit("jinterface() CALLED, name(_pname)=["+_pname+"] template(_tname)=["+_tname+"]");
		if( _pname == '' || _tname == '') return 1;

		// Se o processo ja existe, nao devemos recria-lo ate que ele seja construido
		if(jinterface_exist(_pname)) return 2;

		// Limpar templates expirados
		jinterface_template_cleanup();

		// Registrar processo
		jinterface_process[_pname] = (_new_interface);


		// Registro onboard do template
		var _obj_template;
		var _template_ok = 0;
		if( 'object' == typeof(_new_interface._template) ){

			// Template onboard
			var _tret = jinterface_template_add(_tname, _new_interface._template);
			if(!_tret){
				// Adicionado com sucesso, podemos dispensar a requisicao
				_template_ok = 1;
				jinterface_process[_pname]._template_loaded = 1;
			}
			_obj_template = _new_interface._template;

		}


		// Nao ha template onboard
		// 1 - verificar se o nome do template esta carregado no inventario de templates
		if(!_template_ok){

			_obj_template = jinterface_template_get(_tname);
			if( 'object' == typeof(_obj_template) ){
				// Objeto da interface presente no inventario!
				jinterface_process[_pname]._template_loaded = 1;
				_template_ok = 1;
			}

		}


		// 2 - verificar se e' possivel obter o template remotamente
		if(!_template_ok){
			// Objeto da interface ausente, se o objeto estiver definido devemos
			// acionar a engine para buscar a interface
			if( 'object' == typeof(jinterface_process[_pname].template_engine) ){
				var _template_engine = (jinterface_process[_pname].template_engine);

				// Solicitar template remotamente
				// - anexar nome do processo solicitante
				_template_engine.pname = _pname;
				// - ligar motor de busca remota
				jinterface_template_pull(_tname, _template_engine);
				_template_ok = 1;

			}else{

				// Nao ha como obter a interface
				if('function'==typeof(_new_interface.onerror)) _new_interface.onerror(_pname, _tname, 1);

				// Destruir processo
				jinterface_destroy(_pname);
				return 3;

			}
		}


		// Obter dados
		var _data_ok = 0;
		var _data = jinterface_process[_pname].data;

		// 1 - se os dados estiverem presentes, considerar tudo OK
		if('object'==typeof(_data)){
			// Dados presentes
			jinterface_process[_pname]._data_loaded = 1;
			_data_ok = 1;
		}


		// 2 - nao havendo dados, mas ha o objeto do motor de dados, solicitar remotamente
		if(!_data_ok){

			// Dados ausentes, se o objeto estiver definido devemos
			// acionar a engine para buscar os dados
			if( 'object' == typeof(jinterface_process[_pname].data_engine) ){
				var _data_engine = jinterface_process[_pname].data_engine;

				// Solicitar dados remotamente
				// - anexar nome do processo solicitante
				_data_engine.pname = _pname;
				// - ligar motor de busca remota
				jinterface_data_pull(_pname, _data_engine);
				_data_ok = 1;

			}
		}

		// Nao houve uma forma obter os dados, abortar execucao da interface
		if(!_data_ok){
			jinterface_destroy(_pname);

			// Nao ha como obter os dados
			if('function'==typeof(_new_interface.onerror)) _new_interface.onerror(_pname, _tname, 2);

			return 4;
		}

		// Duas possibilidades ate aqui:
		// 1 - tudo ja estava anexado ao processo (dados + template) ou estava em cache (dados + template cached)
		// 2 - os dados e/ou templates dependem do retorno remoto e a construcao da interface dependera do callback

		// Modo de construcao rapida - tanto a interface quanto os dados estao presentes
		jinterface_exec(_pname);

		return 0;
	}



	// Executar processo
	function jinterface_exec(_pname){
		//@stdlib.logit("jinterface_exec() CALLED, _pname="+_pname);
		if(!jinterface_exist(_pname)){
			//@stdlib.logit("jinterface_exec() EXIT 1 - process not found, _pname="+_pname);
			return false;
		}

		var _pname = jinterface_process[_pname].name;
		var _tname = jinterface_process[_pname].template;
		var _data = jinterface_process[_pname].data;

		var _template_loaded = jinterface_process[_pname]._template_loaded;
		var _data_loaded = jinterface_process[_pname]._data_loaded;
		var _loaded = jinterface_process[_pname]._loaded;

		//@stdlib.logit("jinterface_exec() START, _pname="+_pname+" _template_loaded="+_template_loaded+" _data_loaded="+_data_loaded);

		// Se template e dados estao presentes, iniciar montagem da interface
		if(_template_loaded && _data_loaded && _loaded === 0){

			//@stdlib.logit( "jinterface_exec() FULL LOADED, begin constructors, _pname="+_pname+" _tname="+_tname+" _data="+stdlib.debugobj(_data) );

			var _obj_template = jinterface_template_get(_tname);
			if('object'==typeof(_obj_template)){
				// - Evento da interface
				if( !_obj_template._loaded && 'function'==typeof(_obj_template.onload) ){
					_obj_template.onload(_pname, _tname, _data);
				}
			}

			// - Evento do processo
			if('function'==typeof(jinterface_process[_pname].onload)) jinterface_process[_pname].onload(_pname, _tname, _data);

			// - Concluido, destruir processo
			if(!jinterface_process[_pname].keep){
				jinterface_destroy(_pname);
			}

			// Marcar como ja carregado para evitar re-execucao
			jinterface_process[_pname]._loaded = 1;

			return true;
		//}else{
			//@stdlib.logit("jinterface_exec() FAIL, missed parts");
		}
		return false;
	}



	// Recebendo dados (.data) do motor engine_data
	function jinterface_data_reply(_pname, _json_data){
		//@stdlib.logit("jinterface_data_reply() CALLED, _pname="+_pname+" _json_data="+stdlib.debugobj(_json_data));
		if(!jinterface_exist(_pname)){
			//@stdlib.logit("jinterface_data_reply() ABORT, process not found, _pname="+_pname);
			return false;
		}
		if('object'!=typeof(_json_data)){
			//@stdlib.logit("jinterface_data_reply() ABORT, data not object, _pname="+_pname+" _json_data="+typeof(_json_data));
			return false;
		}

		// Catalogar
		jinterface_process[_pname].data = (_json_data);

		// Marcar dados como recebidos
		jinterface_process[_pname]._data_loaded = 1;

		// Acionar construtor da interface
		jinterface_exec(_pname);
	}



	// Recebendo template (.template) do motor engine_template
	function jinterface_template_reply(_pname, _tname){
		//@stdlib.logit("jinterface_template_reply() CALLED, _pname="+_pname+" _tname="+_tname);

		// Processo da interface nao existe
		if(!jinterface_exist(_pname)){
			//@stdlib.logit("jinterface_template_reply() ABORT, process not found, _pname="+_pname+" _tname="+_tname);
			return false;
		}

		// Sinalizar template como recebido
		jinterface_process[_pname]._template_loaded = 1;

		// Acionar construtor da interface
		jinterface_exec(_pname);
		return true;
	}












