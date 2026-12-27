
	// propriedades de um objeto SELECT (item da lista)
	function uform_select_obj(_sid, _nid, _idx, _config){
		var _sct = {
			// label a ser exibido
			label: '',					// texto a ser exibido
			icon: '',					// icone representativo entre o lavel e o marcador
			value: _idx,				// valor oficial para setid e getvalue
			description: '',			// descricao contextual
			enabled: true,				// ativo?
			onumber: 0					// numero de posicao do item na lista de exibicao
		};
		// importar propriedades do parametro
		if('object'==typeof(_config)){
			for(var _kx in _config) _sct[_kx]=_config[_kx];
		}else if('string'==typeof(_config))
			_sct.label = _config;
		//-
		
		_sct.enabled = (_sct.enabled?1:0);

		// icone, copiar do principal
		if(_sct.icon=='') _sct.icon = uform_select_list[_nid].icon;

		// label
		if(_sct.label=='') _sct.label = _idx;

		// id do item html
		_sct.item_id = 'uform_select_'+_sid+'_opt_'+_idx;

		// analise de traducao
		_sct.label = jlang_detect(_sct.label);

		return(_sct);
	}

	// propriedades de um objeto SELECT (componente)
	function uform_select_properties(_sid, _config){
		var _stp = {
			// opcoes do objeto select
	
			_item: false,			// id do item selecionado
			old_item: false,		// id do item selecionado anterior
			old_value: '',			// value do item selecionado anterior
	
			value: '',				// value do item selecionado
			defaultvalue: '',		// value do item selecionado por padrao
			readonly: false,		// quando true, impede alteracoes do usuario na select
	
			// primeira opcao do menu para autoselect, descoberta pelo implode()
			first: false,

			// permitir vazio!?
			optional: true,			// opcional ? true=aceita vazio, false=nao aceita vazio
			autoselect: false,		// auto-selecionar ? true=seleciona alguma se .value/.defaultvalue nao encontrado
	
			// estilo - me,web,xp,vista,xmim,minui,minui-light,minui-dark
			style: 'me',
			variant: '',					// variante visual opcional (ex no minui: faint)
	
			// dom de instalacao
			domid: false,
			parent: '',						// DOM pai onde criar container automaticamente se domid nao existir
			setid: false,					// id do _stpeto INPUT onde o valor será armazenado
			width: 0,						// largura do select, quando 0: auto
			height: 'auto',					// algura do box aberto abaixo da caixa
			min_width: 140,					// largura minima
			show_icon: true,				// exibir icones?
			icon: '',						// icone: "add", "lu:save" ou "sm-add"
			icon_prefix: 'sm',				// familia padrao dos icones (sm, lu, bi...)
	
			// lista de opcoes
			menu: {},						// menu fixo especificado pelo usuario
			remote_menu: {},				// menu obtido remotamente via xhr/json
			real_menu: {},					// menu real utilizado, uni .menu e .remote_menu
			count: 0,						// numero de itens na lista
	
			// captura de eventos
			onclick: false,					// clicar sobre um dos selects
			onchange: false,				// alterar o valor de um dos selects
			onformchange: false,			// evento onchange do uform mestre
	
			// parametros auxiliares para dados remotos
			/*
			loadmethod: '',					// metodo de carregamento, apenas JSON/json é aceito
			xhttp: null,					// var que contera _stpeto XmlHttpRequest
			wait: 0,						// tempo de espera antes de iniciar a tarefa
			interval: 0,					// intervalo de re-carregamento automatico para metodo xhr
			process: 0,						// flag de sinalizacao de processamento XHR ativo
			inner_app: 1,					// permitir procurar script para eval() dentro do conteudo carregao em xhr?
			time: 0,						// tempo do ultima atualizacao do conteudo baseado no xhr
			icount: 0,						// contador de verificacoes do metodo xhr
			method: 'POST',					// metodo de postagem de parametros, GET ou POST
			lastupdate: 0,					// timestamp do ultimo update
			xhr_jsinterval: 0,				// _stpeto javascript para controle de interval
			xhr_jswait: 0,					// _stpeto javascript para controle de latencia para inicializacao
			xhr_monitor_status: 0,			// status do motor interno de interval
			*/

			// array ou _stpeto de parametros submetidos
			data: {},
			tdata: false,					// dados extras a serem enviados uma unica vez
	
			// parametros de carregamento de conteudo
			url: "",						// url dos metodos: xhr, iframe
			request_string: "",			// string completa de variaveis e url solicitada ao servidor

			// caracteres de acesso rapido a itens do menu pela primeira letra
			charlinks: {},
			hotidx: '',					// id do item que foi selecionado da ultima vez pelo hotselect
			// - hotbuffer: '',				// buffer de teclas para auto-selecao, IMPOSSIVEL, backspace invoca o VOLTAR do navegador
			hotselect: 0,				// selecionar e fazer autochange quando houver selecao por tecla rapida? 0=nao, 1=sim, deixar
										// desativado por padrao para nao saturar a CPU com pesquisas em strings
			hotchange: 0				// disparar onchange quando hotselect alterar opcao?

		};

		// importar propriedades do parametro
		if('object'==typeof(_config))
			for(var _kx in _config)
				_stp[_kx]=_config[_kx];
			//-
		//-


		// dados devem estar em forma de objeto
		if('object'!=typeof(_stp.menu)) _stp.menu = {};
		if('object'!=typeof(_stp.remote_menu)) _stp.remote_menu = {};
		if('object'!=typeof(_stp.real_menu)) _stp.real_menu = {};

		_stp.sid = _sid;
		_stp.nid = stdlib.str2number(_stp.sid);
		if(!_stp.domid) _stp.domid = _sid;
		_stp.parent = ('string'==typeof(_stp.parent) ? stdlib.trim(_stp.parent) : '');
		_stp.variant = ('string'==typeof(_stp.variant) ? stdlib.strtolower(stdlib.trim(_stp.variant)) : '');
		
		// id do label e do icone de exibicao
		_stp.label_id = _sid +'_label';
		_stp.icon_id = _sid +'_icon';
		_stp.menu_id = _sid +'_menu';
		_stp.menu_inside_id = _sid +'_imenu';

		// estilo
		switch(_stp.style){
			case 'win7':
				_stp.style = 'me';
				break;
			case 'me':
			case 'xmim':
			case 'minui':
			case 'minui-light':
			case 'minui-dark':
				break;
			default: _stp.style = 'web';	
		}

		// no tema minui, por padrao o select e' compacto (sem icone e sem min_width fixo),
		// a menos que o programador informe explicitamente na configuracao
		if(uform_is_minui(_stp.style)){
			if('object'!=typeof(_config) || 'undefined'==typeof(_config.show_icon)) _stp.show_icon = false;
			if('object'!=typeof(_config) || 'undefined'==typeof(_config.min_width)) _stp.min_width = 0;
		}
		
		// largura
		if(_stp.width=='' || stdlib.toint(_stp.width) == 0) _stp.width = 'auto';

		// icone
		_stp.show_icon = (_stp.show_icon? 1:0);
		
		// flag de controle de exibicao
		_stp.menuopen = 0;				// 0=fechado, 1=aberto
		_stp.readonly = _stp.readonly ? true: false;

		// clicks permite controlar o numero de cliques globais antes de fechar o menu, para
		// nao acontecer do clique na opcao fechar imediatamente
		_stp.autoclose_status = 0;
		_stp.autoclose_interval = 0;	// timer js para fechamento automatico
		_stp.autoclose_timeout = 2000;	// tempo em ms para fechamento automatico
		_stp.down_close = 0;			// ativa/desativa fechamento via mousedown global

		// critica de configuracao remota
		_stp.loadmethod = stdlib.strtolower(_stp.loadmethod);
		if(_stp.loadmethod!='json') _stp.loadmethod = '';
		if(_stp.url == '') _stp.loadmethod = '';

		// flag para detectar primeiro preenchimento
		_stp._loaded = false;
		// flag para detectar se a lista e' nova
		_stp._news = true;

		return _stp;
	}

