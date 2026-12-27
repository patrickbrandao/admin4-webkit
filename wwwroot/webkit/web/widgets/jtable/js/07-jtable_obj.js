

	// manipulacão de objetos do tipo jtable
	function jtable_properties(_sid, _config){
		var _tcfg = {

			// --------------------------------- PROPRIEDADES ---------------------------------
			// identificacao da janela
			sid: '',					// identificador de jtable - string
			nid: 0,						// identificador numerico do grid - numerico

			// metodo de carregamento
			domid: false,				// nome id da tag que receberá o grid
			loadmethod: '',
			url: '',
			modified: true,				// por padrao, nao recarregar tabela se o conteudo recente for igual ao anterior
			_modified: true,			// valor original de modified, para restarar quando carregamento for feito por jtable_reload

			//	metodo de carregamento:
			//		list: obtem o array de .list
			//		json/xhr: obtem o array de uma URL json
			//		xml: obtem o array de uma URL XML
			//		csv: obtem o array de um texto delimitado CSV
			list: {},	// lista com objetos {col:value} de cada linha
			count: 0,	// numero de linhas
			pcount: 0,	// numero de linhas impressas

            // para tratar rodape da planilha
            foots: {},

			// propriedades pos-carregamento do grid
			cols: {},			// objeto com colunas e seus nomes
			cols_count: 0,		// numero de colunas

			// estilo da tabela
			//	win7
			style: 'win7',

			// objeto grid do AWS
			startup: 0,			// flag de construção do grid

			// seletor
			show_selector: true,

			// inicio modo de selecao
			//	0/none					= sem selecao de linha
			//	1/single-row			= por linha, uma apenas
			//	2/multi-row			    = por linha, suporte a varias linhas
			selmode: 0, 				// padrao: none
			autoselect: false,			// selecionar primeiro registro automaticamente?
			_first_sel: false,			// flag interna para detectar primeira execucao de autoselect
			unselect: true,				// permitir segundo click para deselecionar

			// parametro de selecao de linhas
			index: 'id',				// nome da coluna que contem o valor para referencia unica, se
			selected_css: 'selected',	// nome da classe CSS para linhas marcadas

			selecteds: {},				// identificador das linhas selecionadas, contem chaves (valor da coluna) e valor e' o domid marcado

			selected: false,			// identificador de linha selecionada, caso selmode=1
			selected_domid: '',			// domid da linha marcada

			// captura de eventos do grid
			onselect: false, 			// funcao a ser executada quando um alinha for selecionada

			selcount: 0,				// numero de elementos selecionados
			selrow: {},					// registro completo da linha selecionada para selmode 1

			// fim modo de selecao -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=


			// Filtragem
			filter: false,				// ativar filtragem? 0/false = nao,  1/true = sim
			filterop: false,			// operador logico de filtro: 0/false = AND,  1/true = OR
			filters: false,				// filtros de expressao regular, nome da coluna e a expressao de filtro
			filter_eregi: true,			// ativar expressao regular no filtro? padrao sim(true)
			onfilter: false,			// funcao para filtrar registro pelo evento da tabela, requer filter=1


			// mensagem para grid vazio
			empty_msg: '$list_notcontent',
			show_empty_msg: true,

			// icone de carregamento
			loading_icon: 'gif-loader',

			// familia padrao dos icones de cabecalho/celulas (sm, lu, bi...): 'add' -> sm:add
			icon_prefix: 'sm',

			// propriedades de ordenamento
			ordenable: true,			// permitir ordenacao? 0=nao, 1=sim
			orderby: '',				// nome da coluna (original) usada para ordenar grid
			asc: true,					// acentente? 1/true=sim, 0/false=nao (descending)

			onrowclick: false, 			// ao clicar na linha (qualquer celula)
			oncellclick: false, 		// ao clicar na celula

			onrowdblclick: false, 		// ao clicar duplamente na linha (qualquer celula)
			oncelldblclick: false, 		// ao clicar duplamente na celula

			onselclick: false, 			// ao clicar no selector principal
			onselrowclick: false, 		// ao clicar no selector da linha
			onheaderclick: false, 		// ao clicar no cabeçalho
			onrowmouseover: false,		// ao passar o mouse sobre a linha
			
			onprep: false,				// funcao anterior a impressao da lista
			onfill: false,				// ao terminar de preencher tabela/atualizar

			// status de retorno do evento de click nas camadas prioritarias
			cell_click_return: true,

			// templates personalizado para selectores, linhas e celulas
			celltemplate: false,
			rowtemplate: false,
			seltemplate: false,

			// dimensoes em pixels ou porcentagem
			width: "100%",
			height: "-",

			// icones de enfeite
			show_header_icons: true		// mostrar/ocultar icones no cabeçalho
		};

		// importar propriedades do parametro
		if(typeof(_config)=='object') for(var _kx in _config) _tcfg[_kx]=_config[_kx];


		// travar estilo
		_tcfg.style = 'win7';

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
		if(_tcfg.ordenable===-1) _tcfg.ordenable = true;
		_tcfg.ordenable = _tcfg.ordenable ? true : false;
		//_tcfg.ordenable = (typeof(_tcfg.ordenable)=='boolean'||_tcfg.ordenable===-1?_tcfg.ordenable:true);
		_tcfg.asc = (_tcfg.asc?true:false);
		if(typeof(_tcfg.orderby)!='string') _tcfg.orderby = '';

		// usar sid como dom padrao
		_tcfg.sid = _sid;
		if(!_tcfg.domid) _tcfg.domid = _sid;

		// gerar id
		_tcfg.nid = stdlib.str2number(_sid);

		// estilo
		if(_tcfg.style==''||_tcfg.style!='xmim') _tcfg.style = 'win7';

		// critica de modo de selecao
		switch(typeof(_tcfg.selmode)){
			case 'number': break;
			default:
			case 'string':
				switch(_tcfg.selmode){
					case 'single-row': case 'single': _tcfg.selmode = 1;
					case 'multi-row': case 'multi': _tcfg.selmode = 2;
					default:  _tcfg.selmode = 0;
				}
				break;
		}

		// ids internos
		_tcfg.selector_id = _sid+'_selector';
		_tcfg.thead_id = _sid+'_thead';
		_tcfg.tbody_id = _sid+'_tbody';
        _tcfg.tfoot_id = _sid+'_tfoot';
               

		return(_tcfg);
	}

