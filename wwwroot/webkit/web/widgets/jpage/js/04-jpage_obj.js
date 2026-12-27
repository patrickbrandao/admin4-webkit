

	// modelo de resposta remota para paginacao
	function jpage_pagination_properties(_object){
		// tipo padrao de paginacao
		var _pagination = {
			total: 0,		// total de registros
			page: 0,		// pagina atual fornecida
			pages: 0,		// total de paginas
			limit: 0,		// limite de registros por pagina
			type: 0,		// tipo de fornecimento, 0=pagina unica em list, 1=indice de paginas e listas
			list: {}		// registros da pagina em questao (quando presente typeof object)
		};
		// unir objeto informado com objeto padrao
		return stdlib.objjoin(_object, _pagination);
	}

	/* manipulacão de objetos do tipo jpage */
	function jpage_properties(_sid, _config){
		var _tcfg = {
			sid: '',					// identificador de jpage - string
			nid: 0,						// identificador numerico do grid - numerico
	
			// titulo da paginacao
			title: '',
	
			// metodo de carregamento
			domid: false,		// nome id da tag que receberá o grid
			loadmethod: '',		// json=remoto, list=propriedade .pagination informada pelo usuario
			url: '',
			modified: true,		// por padrao, nao recarregar tabela se o conteudo recente for igual ao anterior
			_modified: true,		// valor original de modified, para restarar quando carregamento for feito por jpage_reload
			/*
				metodo de carregamento:
					list: obtem o array de .list
					json/xhr: obtem o array de uma URL json
					xml: obtem o array de uma URL XML
					csv: obtem o array de um texto delimitado CSV
			*/
			
			// informacoes enviadas pelo site remoto
			total: 0,			// numero total de registros no pool (tabela remota/local, etc...)
			page: -1,			// pagina atual padrao/inicial a ser solicitada
			pages: -1,			// numero de paginas contabilizadas
			limit: 10,			// limite de registros por paginas
			
			show_back: true,	// mostrar botao de voltar pagina, type B, page = page -1
			show_next: true,	// mostrar botao de avancar pagina, type N, page = page +1
			show_first: true,	// mostrar botao de primeira pagina, type F, page = 1
			show_last: true,	// mostrar botao de ultima pagina, type L, page = X
			// tipo de botao de pagina: P
			
			// numero de botoes numericos a exibir
			inline: 10,			// -1 = exibir todas

			// dados obtidos do site
			cache: false,		// suportar cache de paginas?
			_cache: {},			// cache local

			// propriedades baixadas via datasource
			pagination: {
				total: 0,		// total de registros
				page: 0,		// pagina atual fornecida
				type: 0,		// 0=lista contem a pagina em questao, 1=lista contem indice de paginas e seus registros
				list: {}		// registros da pagina em questao (quando presente typeof object)
			},

			/* estilo da tabela
				win7
				web
			*/
			style: 'win7',
	
			onclick: false, 	/* ao clicar na pagina, parametros: (nid, type, _page,  */

		};

		/* importar propriedades do parametro */
		if(typeof(_config)=='object') for(var _kx in _config) _tcfg[_kx]=_config[_kx];

		// formatar paginacao
		_config.pagination = jpage_pagination_properties(_config.pagination);


		// stdlib.logit("OBJ START Call, pagination="+stdlib.debugobj(_config));
		
		/* ============================================================================= */

		// travar opcoes
		_tcfg.style = 'win7';
	
		// sanatizar metodo
		if('string'!=typeof(_tcfg.url)) _tcfg.url = '';
		
		// cache
		_tcfg.cache = (_tcfg.cache ? true : false);
		if('object'!=typeof(_tcfg._cache)) _tcfg._cache = {};

		//stdlib.logit("A - PRE-METHOD="+_tcfg.loadmethod);
		if(_tcfg.loadmethod=='' && _tcfg.url!='') _tcfg.loadmethod = 'json';

		switch(_tcfg.loadmethod){
			case 'json':
			case 'xhr':
			case 'j':
				_tcfg.loadmethod = 'json';
				break;
			default:
				_tcfg.loadmethod = 'list';
		}
		_tcfg._modified = _tcfg.modified = (_tcfg.modified ? true : false);
	
		/* usar sid como dom padrao */
		_tcfg.sid = _sid;
		if(!_tcfg.domid) _tcfg.domid = _sid;

		/* gerar id */
		_tcfg.nid = stdlib.str2number(_sid);

		// ids internos
		_tcfg.ul_id = _sid+'_ul';
		_tcfg.nav_id = _sid+'_nav';
		_tcfg.title_id = _sid+'_title';

		_tcfg.title = jlang_detect(_tcfg.title);

		// stdlib.logit("OBJ END Call, pagination="+stdlib.debugobj(_config));


		return(_tcfg);
	}

