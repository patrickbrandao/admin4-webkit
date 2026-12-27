
	/* execucao de javascript remoto */

	// lista de motores jrpc
	jrpc_list={};

	function jrpc(_input_config){
		var _sid = 'jrpc'+stdlib.utime();
		var _nid = 0;

		/* importar objeto: propriedades */
		var _properties = stdlib.objjoin(_input_config, {
			nid: 0,
			sid: _sid,
			domid: '',
			url: '',
			data: {},
			tdata: {}
		});
		_nid = _properties.nid = stdlib.str2number(_properties.sid);

		/* exportar objeto */
		jrpc_list[_nid]=(_properties); _properties = false;

		// criar domid
		jrpc_list[_nid].domid = 'jrpc_'+_nid;
		if(stdlib.getdom(jrpc_list[_nid].domid)){
			// ja existe, limpar
			stdlib.set_html(jrpc_list[_nid].domid, '');
		}else{
			// criar dom invisivel para hospedar html de transicao
			var _body = document.getElementsByTagName('body')[0];
			var _xdiv = document.createElement('div');
			_xdiv.setAttribute('id', jrpc_list[_nid].domid);
			_xdiv.setAttribute('style', 'display: none; position: fixed; bottom: 0px; right: 0px; height: 0px; width: 0px;');
			_body.appendChild(_xdiv);
		}

		// caso a opcao de entrada seja uma url literal
		if('string'==typeof(_input_config) && _input_config!='') jrpc_list[_nid].url = stdlib.unlink(_input_config);

		// travar opcoes
		jrpc_list[_nid].anchor = jrpc_list[_nid].domid;
		//jrpc_list[_nid].domid = jrpc_list[_nid].domid;
		jrpc_list[_nid].loadmethod = 'text';
		jrpc_list[_nid].inner = true;
		jrpc_list[_nid].exec = true;
		jrpc_list[_nid].cleanup = true;
		jrpc_list[_nid].cache = false;

		/* iniciar motor ! */
		cm_engine_play(_nid, 'jrpc');
		return(_nid);
	}

	function jrpc_reply(_nid, _){
		// ja executou tudo, exterminar o motor
		jrpc_destroy(_nid);
	}

	function jrpc_destroy(_nid){
		// ja executou tudo, exterminar o motor
		stdlib.domdelete(jrpc_list[_nid].domid);
		jrpc_list[_nid] = false;
		if(!stdlib.objcountobj(jrpc_list)) jrpc_list = {};
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jrpc_cleanup(_nid){
		if(!stdlib.objcountobj(jrpc_list)) jrpc_list = {};
	}

	// Limpar registro do componente
	function jrpc_clean(_nid){
		if('undefined'!=typeof(jrpc_list[_nid])) jrpc_list[_nid] = false;
	}

	// Obter objeto do componente
	function jrpc_component_get(_nid){
		if('object'==typeof(jrpc_list[_nid])) return jrpc_list[_nid];
		return false;
	}


	// Registrar funcoes de callback
	cm_register_object_callback('jrpc', jrpc_component_get);
	cm_register_reply_callback('jrpc', jrpc_reply);
	cm_register_clean_callback('jrpc', jrpc_clean);
	cm_register_cleanup_callback('jrpc', jrpc_cleanup);




