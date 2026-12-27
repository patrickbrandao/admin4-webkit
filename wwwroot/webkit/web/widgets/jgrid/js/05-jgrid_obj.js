

/* manipulacão de objetos do tipo jgrid */
	function jgrid_properties(_sid, _config){
		var _tcfg = {
	
		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao do grid */
			sid: '',					// identificador de jgrid - string
			nid: 0,						// identificador numerico do grid - numerico
	
			/* metodo de carregamento */
			domid: false,			// nome id da tag que receberá o grid
			loadmethod: '',
			url: '',
			modified: true,			// por padrao, nao recarregar tabela se o conteudo recente for igual ao anterior
			_modified: true,		// valor original de modified, para restarar quando carregamento for feito por jgrid_reload
			/*
				metodo de carregamento:
					list: obtem o array de .list
					json/xhr: obtem o array de uma URL json
					xml: obtem o array de uma URL XML
					csv: obtem o array de um texto delimitado CSV
			*/
			list: {},				// lista com objetos {col:value} de cada linha
			count: 0,				// numero de celulas

			stdcell: { id: 0, status: 0, size: 0},
	
			// determinar limites, 0=automatico
			// - numero de colunas (celulas em serie)
			collimit: 0,
			// - numero de linhas
			linelimit: 0,

			/* estilo da tabela
				hive
				square
				ball
			*/
			style: 'hive',

			/* tamanho no estilo: nano, mic, min, med, big */
			style_size: 'big',
	
			// paleta de cores: 0 - 8
			palette: 0,

			/* objeto grid */
			startup: 0,				// flag de construção do grid

/* inicio modo de selecao -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
				0/none					= sem selecao de linha
				1/single-cell			= por celula unica
			*/
			selmode: 0, // single-cell
			autoselect: false,			// selecionar primeiro registro automaticamente?
			_first_sel: false,			// flag interna para detectar primeira execucao de autoselect
			unselect: true,				// permitir segundo click para deselecionar

			/* parametro de selecao de linhas */
			index: 'id',				/* nome da coluna que contem o valor para referencia unica, se */
			selected_css: 'selected',	/* nome da classe CSS para linhas marcadas */

			selecteds: {},				/* identificador das linhas selecionadas, contem chaves (valor da coluna) e valor e' o domid marcado */

			selected: false,			/* identificador de linha selecionada, caso selmode=1 */
			selected_domid: '',			/* domid da linha marcada */
		
			/* captura de eventos do grid */
			onselect: false, 			/* funcao a ser executada quando um alinha for selecionada */

			selcount: 0,				/* numero de elementos selecionados */

/* fim modo de selecao -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-= */
	
			/* propriedades de ordenamento */
			ordenable: -1,	/* permitir ordenacao? 0=nao, 1=sim */
			orderby: '',	/* nome da coluna (original) usada para ordenar grid */
			asc: true,		/* acentente? 1/true=sim, 0/false=nao (descending) */

			oncellclick: false, 	// ao clicar na celula
			oncelldblclick: false, 	// ao clicar duplamente na celula
			onposrefresh: false,	// evento apos atualizar tabela impressa, executado pela funcao jgrid_update
			onload: false,			// evento apos carregar o conteudo pela primeira, executado pela funcao jgrid_update

			onmouseover: false,     // ao passar mouse sobre celular,
			onmouseout: false,      // ao retirar mouse sobre celular,

			onprefill: false,		// evento pre-preenchimento da colmeia
			onfill: false,			// evento apos preencher tabela

			/* status de retorno do evento de click nas camadas prioritarias */
			cell_click_return: true,

			/* templates personalizado para selectores, linhas e celulas */
			celltemplate: false,
	
			/* dimensoes em pixels ou porcentagem */
			width: "100%",
			height: "-",
	
			/* icones de enfeite */
			show_header_icons: true		/* mostrar/ocultar icones no cabeçalho */
		};

		/* importar propriedades do parametro */
		if(typeof(_config)=='object') for(var _kx in _config) _tcfg[_kx]=_config[_kx];
		

		/* ============================================================================= */

		// travar estilo
		switch(_tcfg.style){
			case 'square':
			case 'ball':
				break;
			default:
				_tcfg.style = 'hive';
		}
		
	
		// sanatizar metodo
		if('string'!=typeof(_tcfg.url)) _tcfg.url = '';

		//stdlib.logit("A - PRE-METHOD="+_tcfg.loadmethod);
		if(_tcfg.loadmethod=='' && _tcfg.url!=''){
			_tcfg.loadmethod = 'json';
			//stdlib.logit("! - PRE-METHOD WITH URL DEFINED="+_tcfg.loadmethod+" URL=["+_tcfg.url+"]");
		}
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
		//stdlib.logit("B - PRE-METHOD="+_tcfg.loadmethod);
	
		// ajustes de ordenacao
		_tcfg.ordenable = (typeof(_tcfg.ordenable)=='boolean'||_tcfg.ordenable===-1?_tcfg.ordenable:true);
		_tcfg.asc = (_tcfg.asc?true:false);
		if(typeof(_tcfg.orderby)!='string') _tcfg.orderby = '';

		/* usar sid como dom padrao */
		_tcfg.sid = _sid;
		if(!_tcfg.domid) _tcfg.domid = _sid;

		/* gerar id */
		_tcfg.nid = stdlib.str2number(_sid);

		// estilo
		switch(_tcfg.style_size){
			case 'mic': break;
			case 'min': break;
			case 'med': break;
			case 'big': break;
			case 'nano': break;
			case 'pico': break;
			default:
				_tcfg.style = 'min';
		}
		_tcfg.palette = stdlib.toint(_tcfg.palette);
		if(_tcfg.palette < 0 || _tcfg.palette > 8) _tcfg.palette = 0;

		// critica de modo de selecao
		switch(typeof(_tcfg.selmode)){
			case 'number': break;
			default:
			case 'string':
				switch(_tcfg.selmode){
					case 'single-row': case 'single': _tcfg.selmode = 1; break;
					case 'multi-row': case 'multi': _tcfg.selmode = 2; break;
					default:  _tcfg.selmode = 0;
				}
				break;
		}

		// objeto padrao
		if(typeof(_tcfg.stdcell)!='object') _tcfg.stdcell = {id: 0, status: 0, size: 0};
		
		// identificadores do grid
		_tcfg.grid_id = _sid+'_grid_id'


		// Limites para linhas
		


		// ids internos (velhos)
		_tcfg.selector_id = _sid+'_selector';
		_tcfg.thead_id = _sid+'_thead';
		_tcfg.tbody_id = _sid+'_tbody';


		// mensagem de tabela vazia
		_tcfg.empty_msg = jlang_detect(_tcfg.empty_msg);


		return(_tcfg);
	}




	// analisar lista de itens e sincronizar com tipo
	// e chaves padrao


	// marcar coluna selecionada de ordenacao
	function jgrid_stdcell_sync(_nid){
		// conciliar formato padrao de celula
		// com registro de dados informado pelo usuario/servidor
		jgrid_list[_nid].count = 0;
		for(var _id in jgrid_list[_nid].list){
			jgrid_list[_nid].list[_id] = stdlib.objjoin(jgrid_list[_nid].list[_id], jgrid_list[_nid].stdcell);
			jgrid_list[_nid].count++;
		}
	}















