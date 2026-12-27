

/* manipulacão de objetos tipo coluna */
	function jframe_frm_properties(_frame_id, _config, _sid, _nid){
		var _frame_obj = {
	
			id: _frame_id,
			title: '',				// texto a ser exibido
	
			icon: _frame_id,		// nome da classe do icone
			show_icon: false,		// exibir o icone? sobrepoe opcao global do framee caso desativado
			html: '',					// html estatico da frame
			domid: '',				// nome do domid que identifica o conteudo do quadro
	
			// dimensoes 
			//	width: largura inicial
			//	min_width: largura minima aceitavel
			//	height: altura inicial
			//	min_height: altura minima aceitavel
			width: 0,
			min_width: 0,
			height: 0,
			min_height: 0,
	
			loadmethod: 'html',
	
			//	metodo de carregamento:
			//		html: obtem o array de .html
			//		xhr: obtem conteudo remoto via XHR
			//		iframe: carrega um iframe
	
			// controle de inicializacao
			startup: 0,				// flag de construção do conteudo dessa frame
	
	
			// ativar barra de rolagem?
			//		-1=(detectar por necessida, iframe desativa por padrao mudando para 0)
			//		1=sim(padrao)
			//		0=nao
			//		2=nao, ocultar conteudo excedente
			scroll: -1,
	
			// ordem na exibicao
			order: 0,
	
			// eventos da frame
			// evento disparado quando o quadro for preenchido
			onload: false,
	
			// tempo em que o conteudo foi carregado
			ctime: 0
	
	
			// propriedades de carregamento remoto
			/*
			method: 'GET',				// metodo de busca http: GET ou POST 
			interval: 0,				// intervalo de carregamento automatico 
			lastupdate: 0,				// timestamp da ultima atualizacao 
			xhttp: false,				// objeto XHR para obter dados remotos 
			keepalive: 1,				// manter dados apos exibicao sem updates? 
			time: 0,					// atualizar tempo do ultimo uso 
			text: false,				// texto dos dados obtidos 
			json: false,				// lista de dados obtidos 
			url: false,				// URL que fornecerá os dados - datasource 
			querystring: false,		// ultima query string enviada (construida a partir da URL e dos dados internos) 		
			process: 0,				// em processamento? 
			xhr_count: 0,			// contagem de requisicoes concluidas 
			xhr_icount: 0,			// contador de segundos para atingir interval 
			data: false,
			tdata: false
			*/
		};

		// importar propriedades do parametro
		if('object'==typeof(_config)) for(var _kx in _config) _frame_obj[_kx]=_config[_kx];

		// criticas basicas
		if(_frame_obj.title=='') _frame_obj.title = 'Unamed '+_frame_id;

		// sanidade do loadmethod
		_frame_obj.loadmethod = stdlib.strtolower(stdlib.trim(_frame_obj.loadmethod));
		switch(_frame_obj.loadmethod){
			case 'x':
			case 'xhr':
				_frame_obj.loadmethod = 'xhr';
				break;
			case 'i':
			case 'iframe':
			case 'url':
				_frame_obj.loadmethod ='iframe';
				break;
			default:
				_frame_obj.loadmethod ='html';
				break;
		}


		// sanidade do XHR
		// metodo post ou get
	
		// scroll numerico 
		_frame_obj.scroll = stdlib.toint(_frame_obj.scroll);
		if(_frame_obj.scroll<0) _frame_obj.scroll = (_frame_obj.loadmethod=='iframe' ? 0 : 1);

		// id de componente motor terceirizado
		_frame_obj.remote_sid = _sid + '_remote_' + _frame_id;
		_frame_obj.remote_nid = (100000 + _nid) + stdlib.str2number(_frame_id);

		return(_frame_obj);
	}


// fazer consolidação dos dados oficiais de colunas visiveis
	function jframe_sync_frames(_nid){

		// tratar colunas e preparar cabeçalho
		var _frames = jframe_list[_nid].frames;
		jframe_list[_nid].frames = {};

		if('object'!=typeof(_frames)) _frames = {};
		jframe_list[_nid].frames_count = 0;

		for(var _idx in _frames){
			var _sid = jframe_list[_nid].sid;
			// propriedades basicas fixas
			_frames[_idx].order = jframe_list[_nid].frames_count;
			_frames[_idx].sid = jframe_list[_nid].sid;

			// criticar propriedades
			jframe_list[_nid].frames[_idx]=jframe_frm_properties(_idx, _frames[_idx], _sid, _nid);
			jframe_list[_nid].frames[_idx].domid = "jframe_"+_sid+"_"+_idx;

			// obter id para referencia no objeto principal
			switch(jframe_list[_nid].frames_count){
				case 0:
					jframe_list[_nid].first = _idx;
					// fixar tamanho minimo da primeira parte
					// largura
					if(!jframe_list[_nid].frames[_idx].width) jframe_list[_nid].frames[_idx].width = "30%";
					if(!jframe_list[_nid].frames[_idx].min_width) jframe_list[_nid].frames[_idx].min_width = "15%";
					// altura
					if(!jframe_list[_nid].frames[_idx].height) jframe_list[_nid].frames[_idx].height = "40%";
					if(!jframe_list[_nid].frames[_idx].min_height) jframe_list[_nid].frames[_idx].min_height = "20%";

					break;
				case 1:
					jframe_list[_nid].second = _idx;
					break;
				case 2:
					jframe_list[_nid].third = _idx;
					break;
			}
			
			// ordem da frame no indice
			jframe_list[_nid].frames_count++;
		}

	}

