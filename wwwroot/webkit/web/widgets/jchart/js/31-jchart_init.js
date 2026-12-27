/*

	sistema de graficos


*/

	/* cadastro de jcharts */
	jchart_list = {};

	// função construtora do grid
	function jchart(_sid, _options){

		// adaptacao de formato
		// 1: _sid, _options
		// 2: _options
		if('object'==typeof(_sid)){
			// formato 2
			_options = stdlib.objcopy(_sid);
			_sid = '';
		}else{
			// formato 1
			_sid = stdlib.trim(_sid);
			_options = stdlib.objcopy(_options);
		}
		// obter sid pelo domid
		if(_sid=='' && 'string'!=typeof(_options['domid'])) _sid = _options.domid;
		if(_sid=='') _sid = 'jchrt'+stdlib.rrandom(1000,9990);

		// importar objeto: propriedades
		_options.sid = _sid;
		//stdlib.logit('B: '+_options.loadmethod);
		var _chart_properties = jchart_properties(_sid, _options);
		//stdlib.logit('C: '+_chart_properties.loadmethod);
		var _nid = _chart_properties.nid;

		// armazenar propriedades
		jchart_list[_nid] = (_chart_properties);
		//stdlib.logit('D: '+jchart_list[_nid].loadmethod);
		

		// varificar se o modulo é valido
		var _type = jchart_list[_nid].type;
		if('string'!=typeof(_type) || _type == '') return(-1);

		//stdlib.logit('H: '+jchart_list[_nid].loadmethod);
		
		// coletar DOMID
		var _domid = jchart_list[_nid].domid;
		if(!stdlib.getdom(_domid)) return(-2);

		// initializar variaveis do modulo
		// if(_type!='rate') return(-3);
		
		// init do tipo (mudar de rate para outro via switch, FALTA)

		// dar start do modulo
		switch(jchart_list[_nid].type){
			case 'rate':
				if(!jchart_rate_init(_nid)) return(-3);
				break;
			case 'ping':
				if(!jchart_ping_init(_nid)) return(-4);
				break;
		}

		// instalar extrutura
		//stdlib.logit('M: '+jchart_list[_nid].loadmethod);
		var _schema = jchart_schema(_nid);

		stdlib.set_html(_domid, _schema);

		// definir tamanho do programador - principal
		//stdlib.logit('W: '+jchart_list[_nid].loadmethod);
		stdlib.style(_domid, jchart_list[_nid]);

		// executar evento de pos construçao
		//stdlib.logit('Z: '+jchart_list[_nid].loadmethod);
		if('function'==typeof(jchart_list[_nid].onbuild))jchart_list[_nid].onbuild(_nid);
		// caso haja datasource, dar play
		//stdlib.logit('X: '+jchart_list[_nid].loadmethod);
		if(jchart_list[_nid].loadmethod=='json') jchart_remote_up(_nid);

		// dar start do modulo
		switch(jchart_list[_nid].type){
			case 'rate':
				jchart_rate_start(_nid);
				break;
			case 'ping':
				jchart_ping_start(_nid);
				break;
		}

		// Inserir dados iniciais para plotagem em brando
		switch(jchart_list[_nid].type){
			case 'rate':
				break;
			case 'ping':
				jchart_ping_rx(_nid, {us:0, lost:0});
				jchart_ping_chart_print(_nid);
				break;
		}

		return _nid;
	}

	// Atualizar dados do grafico
	function jchart_update(_xid, _options){
		// Erro: nao informou objeto
		if(_xid=='') return -1;
		if(!stdlib.isobject(_options)) return -2;
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jchart_list[_nid])) return -3;

		// jogar propriedades no objeto do grafico
		for(var _k in _options) jchart_list[_nid][_k] = _options[_k];

		// coletar DOMID
		var _domid = jchart_list[_nid].domid;
		if(!stdlib.getdom(_domid)) return(-4);

		// Iniciar motor
		if(jchart_list[_nid].loadmethod=='json') jchart_remote_up(_nid);

		return _nid;
	}


	// Limpar fila
	function jchar_clear_queue(_xid){
		if(_xid=='') return -1;
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jchart_list[_nid])) return -2;
		jchart_list[_nid].queue={};
		jchart_list[_nid]._stats={};
	}


	// Reiniciar lista vazia na ausencia de componentes
	function jchart_cleanup(_nid){
		if(!stdlib.objcountobj(jchart_list)) jchart_list = {};
	}

	// Limpar registro do componente
	function jchart_clean(_nid){
		if('undefined'!=typeof(jchart_list[_nid])) jchart_list[_nid] = false;
	}

	// Obter objeto do componente
	function jchart_component_get(_nid){
		if('object'==typeof(jchart_list[_nid])) return jchart_list[_nid];
		return false;
	}



















