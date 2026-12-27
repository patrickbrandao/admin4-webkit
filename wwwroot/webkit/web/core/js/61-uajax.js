/*

variaveis globais e configuracao mestre

*/



	/* lista de tarefas */
	uajax_list = {};

	/* valores padroes universais para uajax */
	uajax_globals = {
/* ------------------------------------------------------------------------------- */

		agent: 'uajax',				/* nome do agent padrao */
		datatype: 'text',			/* tipo de dados padrao */

		cleanup: true,				/* destruir motor apos finalizar servico? */
		exec: true,					/* procurar <script></script> nos textos recebidos */

		cache: false,				/* permitir cache? RECOMENDAVEL: FALSE */
		cachetime: 0,				/* se cache=true, cachetime determina o tempo para manter em cache */

		headers: {},				/* cabecalhos padroes */

		statuscode: {},				/* funcoes de erros especificos para tipo de resposta */

		url: '',					/* url do lado servidor XHR */
		method: 'POST',				/* metodo de postagem de parametros, GET ou POST */

		/* eventos globais */
		onerror: false,				/* funcao global para captura de erros HTTP */
		
		/* controle de requisicoes */
		wait: 0,					/* (float) tempo de espera antes de iniciar a tarefa (aguarda antes requsicao inicial) */
		retries: 0,					/* (int) numero de tentativas, inicializar com >0 para decrescer nas tentativas */
		timeout: 0,					/* (float) tempo a aguardar a resposta do servidor */

		/* estatisticas globais
			.count = numero de requisicoes atendidas pelo servidor
			.timeout = numero de requisicoes em timeout
			.err = numero de erros do lado servidor (timeout, crash, etc...)
			.request = numero de requisicoes enviadas ao servidor
			.retries = numero de vezes que a requisicao foi repetida (retentativas)
			.lifetime = tempo de vida do motor desde sua criacao
			.download = numero de bytes recebidos
			.upload = numero de bytes enviados
		*/
		stats: {
			replies: 0,
			timeout: 0,
			err: 0,
			request: 0,
			retries: 0,
			maxretries: 0,
			lifetime: 0,
			download: 0,
			upload: 0
		}

/* ------------------------------------------------------------------------------- */
	};



/* Biblioteca para obtencao de conteudo remoto de forma simples, rapida e flexiviel */

	/* funcao de inicialização dos eventos e disparo remoto */
	function uajax(_usid, _input_config){

		/* importar objeto: propriedades */
		var _properties = uajax_properties(_usid, _input_config);
		var _nid = _properties.nid;

		/* limpar slot caso atual esteja em uso */
		uajax_clean(_nid);

		/* exportar objeto */
		uajax_list[_nid]=(_properties); _properties = false;

		/* caso objeto DOM seja informado, ele precisa existir! */
		uajax_list[_nid].errno = 0;
		if(uajax_list[_nid].domid!='' && !stdlib.domexist(uajax_list[_nid].domid)){
			uajax_list[_nid].errno = 1;
		}else if(uajax_list[_nid].anchor!='' && !stdlib.domexist(uajax_list[_nid].anchor)){
			uajax_list[_nid].errno = 2;
		}else if(uajax_list[_nid].url==''){
			uajax_list[_nid].errno = 3;
		}
		// deu erro, destruir!
		if(uajax_list[_nid].errno){
			if('function'==typeof(uajax_list[_nid].onerror)) uajax_list[_nid].onerror(_nid, uajax_list[_nid].errno);
			uajax_destroy(_nid);
			return(false);
		}

		/* iniciar motor ! */
		cm_engine_play(_nid, 'uajax');
		return(_nid);
	}

	// reiniciar atividade de um motor existente
	function uajax_var(_xid, _vname){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uajax_list[_nid])) return false;
		if('undefined'==typeof(uajax_list[_nid][_vname])) return false;
		return uajax_list[_nid][_vname];
	}


	// Reiniciar lista vazia na ausencia de componentes
	function uajax_cleanup(_nid){
		if(!stdlib.objcountobj(uajax_list)) uajax_list = {};
	}

	// Limpar registro do componente
	function uajax_clean(_nid){
		if('undefined'!=typeof(uajax_list[_nid])) uajax_list[_nid] = false;
	}

	// Obter objeto do componente
	function uajax_component_get(_nid){
		if('object'==typeof(uajax_list[_nid])) return uajax_list[_nid];
		return false;
	}
	// recarregar uajax com suporte a reescrita de parametros de um motor existente
	function uajax_reload(_xid, _input_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// verificar se o motor existe
		if('object'!=typeof(uajax_list[_nid])) return(false);

		// obter objeto atual
		var _idx;
		var _properties = stdlib.objcopy(uajax_list[_nid]);
		var _sid = _properties.sid;

		/* importar propriedades para reescrita */
		if(typeof(_input_config)=='object')
			for(_idx in _input_config)
				_properties[_idx] = stdlib.unlink(_input_config[_idx]);

		// parar motor
		cm_engine_stop((_nid), 'uajax');

		// zerar e criticar
		_properties = uajax_properties(_sid, _properties);
			
		// enviar para init, reconstruir motor totalmente
		var _rp = uajax(_sid, _properties);
		return(_rp);
	}

	// reiniciar atividade de um motor existente
	function uajax_renew(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// verificar se o motor existe
		if('object'!=typeof(uajax_list[_nid])) return(false);

		// resetar estatisticas
		uajax_list[_nid].stats.replies = 0;
		uajax_list[_nid].stats.timeout = 0;
		uajax_list[_nid].stats.err = 0;
		uajax_list[_nid].stats.request = 0;
		uajax_list[_nid].stats.replies = 0;
		uajax_list[_nid].stats.lifetime = 0;
		uajax_list[_nid].stats.download = 0;
		uajax_list[_nid].stats.upload = 0;

		// parar motor
		cm_engine_stop((_nid), 'uajax');

		// iniciar imediatamente
		cm_engine_play(_nid, 'uajax');

	}

	function uajax_replay(_xid){
		uajax_renew((_xid));
	}

	// parar motor apenas
	function uajax_stop(_xid){
		cm_engine_stop((_xid), 'uajax');
	}

	// colocar motor em pause temporaria
	function uajax_pause(_xid, _pause){
		cm_engine_pause(_xid, 'uajax', (_pause));
	}

	// remover temporizadores
	function uajax_untimer(_xid){
		cm_engine_untimer((_xid), 'uajax');
	}

	// funcao vazia, necessaria para callback
	function uajax_reply(_nid, _){}

	/* envio de informacao temporaria */
	function uajax_send(_xid, _tdata){
		cm_engine_send(_xid, 'uajax', _tdata);
	}

	/* iniciar requisição de conteudo ajah */
	function uajax_play(_xid){
		cm_engine_play(_xid, 'uajax');
	}


/* analise de sanidade do uajax para limpeza de tarefas mortas */

	// limpar slot uajax
	function uajax_destroy(_xid){
		cm_destroy(_xid, 'uajax');
	}

	// analiquilar motor desnecessario?
	function uajax_autoclean(_xid){
		cm_engine_autoclean(_xid, 'uajax');
	}



// objetos da biblioteca uajax


	// Manipulacão de objetos do tipo uajax
	function uajax_properties(_sid, _joinobj){
		var _uconfig = stdlib.unlink(_joinobj);
		if('object'!=typeof(_uconfig)) _uconfig = {};

		// ============================================================================================================
		// propriedades basicas do motor principal
		var _std_engine = cm_engine_std();
		for(var _kx in _std_engine) _uconfig[_kx] = _std_engine[_kx];

		// importar propriedades globais
		if(typeof(uajax_globals)=='object')
			for(var _kx in uajax_globals)
				if(_kx!='stats' && _kx!='statuscode') _uconfig[_kx]=uajax_globals[_kx];

		// importar propriedades do parametro
		if(typeof(_joinobj)=='object'){
			for(var _kx in _uconfig){
				if(typeof(_joinobj[_kx])!='undefined') _uconfig[_kx] = _joinobj[_kx];
			}

		}

		// ============================================================================================================


		// Sanatizar objeto, colocar valores padroes
		// -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=

		// Identificacao da janela
		if('string'!=typeof(_uconfig.domid)) _uconfig.domid = '';
		if('string'!=typeof(_uconfig.anchor)) _uconfig.anchor = '';
		if('string'!=typeof(_uconfig.master_type)) _uconfig.master_type = '';
		if('string'!=typeof(_uconfig.agent)) _uconfig.agent = (_uconfig.master_type == '' ? 'uajax' : _uconfig.master_type);

		// codigo de erro de execucao
		_uconfig.errno = 0;

		// DATATYPE, desativa javascript remoto em tipos DADOS (json, xml, numericos)
		if('string'!=typeof(_uconfig.datatype)) _uconfig.datatype = 'text';
		switch(_uconfig.datatype.toLowerCase().substr(0,1)){
			case 'j':
				_uconfig.datatype = 'json';
				_uconfig.exec = false;
				break;
			case 'i':
			case 'n':
				_uconfig.datatype = 'integer';
				_uconfig.exec = false;
				break;
			case 'f':
			case 'd':
			case 'l':
				_uconfig.datatype = 'float';
				_uconfig.exec = false;
				break;
			case 'x':
				_uconfig.datatype = 'xml';
				_uconfig.exec = false;
				break;

			default:
				_uconfig.datatype = 'text';
				_uconfig.exec = _uconfig.exec?true:false;
		}

		// metodo post ou get
		if('string'!=typeof(_uconfig.method)) _uconfig.method = 'get';
		switch(_uconfig.method.substr(0,1)){
			case 'g': case 'G': _uconfig.method = 'GET'; break;
			default: _uconfig.method = 'POST';
		}

		// conteudo
		_uconfig.content = '';
		_uconfig.inner = (_uconfig.inner ? true : false);
		_uconfig.modified = (_uconfig.modified ? true : false);

		// permitir cache?
		_uconfig.cache = (_uconfig.cache?true:false);
		_uconfig.cachetime = stdlib.toint(_uconfig.cachetime);

		// eventos
		if('function'!=typeof(_uconfig.onbuild)) _uconfig.onbuild = false;
		if('function'!=typeof(_uconfig.onplay)) _uconfig.onplay = false;
		if('function'!=typeof(_uconfig.onstatuschange)) _uconfig.onstatuschange = false;	
		if('function'!=typeof(_uconfig.ontimeout)) _uconfig.ontimeout = false;
		if('function'!=typeof(_uconfig.onretry)) _uconfig.onretry = false;
		if('function'!=typeof(_uconfig.onerror)) _uconfig.onerror = false;
		if('function'!=typeof(_uconfig.onreply)) _uconfig.onreply = false;	
		if('function'!=typeof(_uconfig.ondestroy)) _uconfig.ondestroy = false;
		if('function'!=typeof(_uconfig.onpause)) _uconfig.onpause = false;
		if('function'!=typeof(_uconfig.onrepeatover)) _uconfig.onrepeatover = false;
		//stdlib.logit("uajax obj onerror="+typeof(_uconfig.onerror));
		// motor desligado
		_uconfig.xhttp = false;
		_uconfig.xstatus = 0;
		_uconfig.modified = (_uconfig.modified?true:false);
		_uconfig.async = (_uconfig.async?true:false);

		if('object'!=typeof(_uconfig.data)) _uconfig.data = false;
		if('object'!=typeof(_uconfig.tdata)) _uconfig.tdata = false;

		if('string'!=typeof(_uconfig.url)) _uconfig.url = '';
		_uconfig.query_string = '';

		// iniciar id
		_uconfig.seqid = 0;

		// intervalos
		_uconfig.wait = stdlib.tofloat(_uconfig.wait);
		_uconfig.interval = stdlib.tofloat(_uconfig.interval);
		_uconfig.repeat = stdlib.toint(_uconfig.repeat);
		_uconfig.retries = stdlib.toint(_uconfig.retries);
		_uconfig.timeout = stdlib.tofloat(_uconfig.timeout);
		_uconfig.jstimer_wait = 0;
		_uconfig.jstimer_interval = 0;
		_uconfig.jstimer_lifetime = 0;
		_uconfig.jstimer_pause = 0;
		_uconfig.jstimer_timeout = 0;

		// timeout padrao
		if(_uconfig.retries && !_uconfig.timeout) _uconfig.timeout = 10;

		// zerar estatisticas iniciais
		_uconfig.process = 0;
		_uconfig.lifetime = 0;
		_uconfig.starttime = 0;
		_uconfig.stoptime = 0;
		_uconfig.lasttime = 0;
		_uconfig.playtime = 0;
		_uconfig.stoptime = 0;
		_uconfig.lastreply = 0;
		_uconfig.stats = {
			replies: 0,
			timeout: 0,
			err: 0,
			request: 0,
			retries: 0,
			lifetime: 0,
			download: 0,
			upload: 0
		};

		// Identificador de objeto
		// -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=

		_uconfig.sid = _sid;
		_uconfig.nid = stdlib.str2number(_uconfig.sid);
		
		return(_uconfig);
	}

	// setar uma variavel do motor
	function uajax_set(_xid, _vn, _vv){	
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('undefined'==typeof(uajax_list[_nid]) || 'boolean'==typeof(uajax_list[_nid])) return(false);
		if('undefined'==typeof(_vn) || 'undefined' == typeof(_vv)) return(false);

		// setar valor
		uajax_list[_nid][_vn] = stdlib.unlink(_vv);

		return(true);
	}



	// Registrar funcoes de callback
	cm_register_object_callback('uajax', uajax_component_get);
	cm_register_reply_callback('uajax', uajax_reply);
	cm_register_clean_callback('uajax', uajax_clean);
	cm_register_cleanup_callback('uajax', uajax_cleanup);

