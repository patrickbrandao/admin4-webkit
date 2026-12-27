// definicao de objetos para construcao do menu

// manipulacão de objetos tipo coluna
	function jstree_menu_properties(_idn, _input){

		var _jtree = {
			id: 0,
			_id: 0,			// id interno de identificacao do menu
			label: '',			// texto a ser exibido
			description: '',	// descricao do item de arvore
			parent: 'main',	// nome do menu superior
			value: '',			// valor contido no menu
	
			// eventos
			onclick: false,
			ondblclick: false,
	
			// icone
			icon: '',
			icon_open: '',

			// Permitir destaque em selecao
			select: true,
			
			// pasta aberta ou fechada
			start_open: 0,
			// pasta inicialmente aberta ou fechada
			start_selected: 0

		};

		// importar propriedades do parametro
		if('object'==typeof(_input)) for(var _kx in _input) _jtree[_kx]=_input[_kx];

		// id nao pode ser sobreposto no objeto
		_jtree.id = _idn;
		
		// criticas basicas
		if(_jtree.label=='') _jtree.label = _jtree.id;
		if(_jtree.parent=='') _jtree.parent = 'main';

		// icone
		if(_jtree.icon_open=='') _jtree.icon_open=_jtree.icon;

		// id numero proprio e do parent
		_jtree._id = jstree_getnodeid(_idn);
		if(_jtree.parent=='main'){
			_jtree._parent_id = 0;
		}else{
			_jtree._parent_id = jstree_getnodeid(_jtree.parent);
		}
		// traducao automatica do label
		_jtree.label=jlang_detect(_jtree.label);

		return(_jtree);
	}


// manipulacão de objetos do tipo jstree
	function jstree_properties(_sid, _input){
		var _jtree = {
	
		// --------------------------------- PROPRIEDADES ---------------------------------
			// identificacao da janela
			sid: '',				// identificador de jstree - string
			nid: 0,					// identificador numerico do tree - numerico
			title: 'Menu',			// titulo mestre do menu
	
			// metodo de carregamento
			domid: false,			// nome id da tag que receberá o tree
			icon: '',				// icone da raiz da arvore
	
			// metodo de carregamento: static: obtem do objeto .menu / json: obtem o array de uma URL json
			loadmethod: 'static',
	
			// catalog do menu
			menu: {},				// array com objetos {col:value} de cada linha
			count: 0,				// numero de menus totais
	
			// opcoes de montagem da arvore
			itree: false,			// objeto importado para criação de menu arvore
			expand: -1,			// exibe arvore expandida/aberta
	
	/*
			// propriedades de carregamento remoto
			method: 'GET',				// metodo de busca http: GET ou POST
			interval: 0,				// intervalo de carregamento automatico	
			lastupdate: 0,				// timestamp da ultima atualizacao
			xhttp: false,				// _jtreeeto XHR para obter dados remotos
			time: 0,					// atualizar tempo do ultimo uso
			text: false,				// texto dos dados obtidos
			json: false,				// lista de dados obtidos
			url: false,					// URL que fornecerá os dados - datasource
			querystring: false,			// ultima query string enviada (construida a partir da URL e dos dados internos)		
			process: 0,				// em processamento?
			xhr_count: 0,				// contagem de requisicoes
			data: false,				// variaveis post/get
			tdata: false,				// variaveis post/get temporarias
	
			// propriedades de armazenamento
			keepalive: 1,				// manter dados apos exibir array sem udpate?
	*/
	
			// retorno remoto
			onreply: false,				// funcao para receptar json remoto

			// captura de eventos do tree
			ondblclick: false,			// funcao a ser executada quando um menu receber duplo clique
			onclick: false,			// funcao a ser executada quando um menu receber duplo clique
	
			// eventos por tipo
			onfolderclick: false,		// quando clicar sobre pasta
	
			// evento pos carregamento do componente
			onload: false,

			// Permitir selecao global
			use_selection: true,

			// familia padrao dos icones (sm, lu, bi...): icon:'add' -> sm:add
			icon_prefix: 'sm',

			// estilo de arvore menu
			// simple: menu simples tipo arvore do windows explorer (win XP)
			style: 'simple'
		};

		// importar propriedades do parametro
		if('object'==typeof(_input)) for(var _kx in _input) _jtree[_kx]=_input[_kx];

		// prefixo css dos icons
		//obj.style_prefix: 'jstree_'+obj.style+'_';
		// ANTES: 'sm-icon sm-' + nome. AGORA: 'sm-icon ' + stdlib.icon_class(nome, icon_prefix)
		_jtree.style_prefix = 'sm-icon ';

		// tratar colunas e preparar cabeçalho
		if('object'!=typeof(_jtree.menu)) _jtree.menu = {};
		_jtree.count = 0;

		if(_jtree.loadmethod!='json') _jtree.loadmethod = 'static';

		// usar sid como dom padrao
		_jtree.sid = _sid;
		if('string'!=typeof(_jtree.domid) || _jtree.domid == '') _jtree.domid = _sid;

		// gerar id
		_jtree.nid = stdlib.str2number(_jtree.sid);

		// traducao automatica do titulo
		_jtree.title = jlang_detect(_jtree.title);

		return(_jtree);
	}


