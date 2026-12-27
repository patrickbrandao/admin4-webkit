

/* manipulacão de objetos do tipo jsmenu */
	function jsmenu_properties(_sid, _config){
		var _mnu = {

	/* --------------------------------- PROPRIEDADES --------------------------------- */
		/* identificacao da janela */
		sid: '',						/* identificador de jsmenu - string */
		nid: 0,						/* identificador numerico do menu - numerico */

		/* metodo de carregamento */
		domid: false,		/* nome id da tag que receberá todo o obojeto menu */
		setid: false,		/* nome id do INPUT que receberá o valor */
		inputid: false,	/* id uform_input para dispara evento validador */

		/*
			metodo de carregamento:
				list/static/menus: obtem o array de .menu
				json: obtem o array de uma URL json

		*/
		loadmethod: 'list',
		
		/* tipo de menu
			choice: lista de opçoes a escolher
			color: tabela de cores a escolher
		*/
		type: 'choice',

		/*
			estilo da menu, aparencia
			win7		windows 7
			xp			windows xp
			aqua		mac os aqua
			simple		estilo simples
			
		*/
		style: 'win7',

		/* orientacao para aparecer
		
			mouse: posicao do mouse
			outro valor: id do DOM
		
		*/
		position: 'mouse',
		
		/* alinhamento horizontal
			quando position=mouse, orienta-se pela largura do menu
			quando position!=mouse, orienta-se pelo objeto alvo

			align: left, center, right
			valign: top, middle, bottom
		*/
		align: 'left',
		valign: 'top',
		
		/* modulo de menu
			menu: menu flutuante
			calendar: menu de calendario
			month: calendario de meses
			time: selecao de hora:minuto
			color: aquarela de cores
		*/
		module: 'menu',

		// valor selecionado
		value: '',

// MENU ------------------------------------------------------------------------------------------

		/* propriedades pos-carregamento do menu */
		menu: {},			/* objeto com colunas e seus nomes */
		menu_count: 0,		/* numero corrente de menus (uso interno) */
	
		/* icones de enfeite */
		show_menu_icons: true,		/* mostrar/ocultar icones no cabeçalho */
		icon_prefix: 'sm',			/* familia padrao dos icones (sm, lu, bi...): icon:'add' -> sm:add */

// COLOR ------------------------------------------------------------------------------------------


// CALENDAR ------------------------------------------------------------------------------------------
		// entrada do programador
		date: '',				// data selecionada inicial, se vazia, obtemd e setid, se vazio, obtem de today
		format: 'dd/mm/yyyy',	// formato de exportacao
		holidays: {},			// objeto com feriados

		// permissao para selecao
		permits: {},	
		// data minima permitida
		min_date: '',
		// data maxima permitida
		max_date: '',

		today: '',				// dia de hoje - padrao: hoje!

		cur_month: 0,			// mes corrente, carrega de date
		cur_year: 0,			// ano corrente, carrega de date

		sel_day: 0,			// dia selecionado, carrega de date
		sel_month: 0,			// mes selecionado, carrega de date
		sel_year: 0,			// ano selecionado, carrega de date

		// controle interno
		selclose: 0,			// fechar ao escolher data
		automove: 0,			// movimentacao automatica ao segurar o mouse sobre o botao de avancar
		autodirection: 0,		// direcao do movimento automatico: 0=para tras (mes), 1=para frente (mes)
		automove_interval: 0,	// cronometro javascript
		automove_interim: 0,	// cronometro javascript
		automove_count: 0,		// contador de movimentos automaticos
		automove_noclick: 0,	// controle para cancelar click apos auto-moves

// ---------------------------

		/* controle de inicializacao */
		startup: 0,		/* flag de construção do menuframe */

		// propriedades de carregamento remoto
		/*
		method: 'GET',				// metodo de busca http: GET ou POST
		interval: 0,				// intervalo de carregamento automatico	
		lastupdate: 0,				// timestamp da ultima atualizacao
		xhttp: false,				// _mnueto XHR para obter dados remotos
		keepalive: 1,				// manter dados apos exibicao sem updates?
		time: 0,					// atualizar tempo do ultimo uso
		text: false,				// texto dos dados obtidos
		json: false,				// lista de dados obtidos
		url: false,				// URL que fornecerá os dados - datasource
		querystring: false,		// ultima query string enviada (construida a partir da URL e dos dados internos)		
		process: 0,				// em processamento?
		xhr_count: 0,				// contagem de requisicoes
		data: false,
		tdata: false,
		*/
		
		// propriedades de armazenamento
		//keepalive: 1,	// manter dados apos exibir array sem udpate?
		//autoclean: 1,	// destruir dados do array quando o DOM mestre sumir?
	
		/* captura de eventos do menu */
		onclick: false,		/* funcao a ser executada quando uma menu receber duplo clique */
		onmouseover: false,	/* funcao a ser executada quando mouse over */
		onchange: false		/* funcao a ser executada quando o valor do menu for alterado */

		};

		/* importar propriedades do parametro */
		if('object'==typeof(_config)) for(var _kx in _config) _mnu[_kx]=_config[_kx];


		/* ============================================================================= */

		/* sanidade do loadmethod*/
		//obj.loadmethod = stdlib.strtolower(stdlib.trim(obj.loadmethod));
		if(_mnu.loadmethod!='list'&&_mnu.loadmethod!='json') _mnu.loadmethod = 'list';

		// sanidade do XHR
		// metodo post ou get
		/*
		obj.method = stdlib.strtoupper(obj.method);
		if(obj.method!='' && obj.method!='GET') obj.method = 'POST';
		obj.interval = stdlib.toint(obj.interval);
		obj.lastupdate = 0; obj.xhttp = false;
		obj.keepalive = stdlib.toint(obj.keepalive);
		obj.time = stdlib.time(); obj.text = false; obj.json = false;
		obj.querystring = false; obj.process = 0; obj.xhr_count = 0;
		// controle de refresh xhr
		obj.xhr_jsinterval = 0;		// id do interval javascript em execucao
		obj.xhr_monitor_status = 0;	// 0=sem motores ativos, 1=algum motor ativo
		*/

		/* usar sid como dom padrao */
		_mnu.sid = _sid;
		if('string'!=typeof(_mnu.domid) || _mnu.domid=='') _mnu.domid = 'jsmenu_'+_sid;

		_mnu.value_id = 'jsmenu_value_'+_sid;
		_mnu.label_id = 'jsmenu_label_'+_sid;

		/* ids de calendario */
		_mnu.cal_month_id = 'jsmenu_month_'+_sid;
		_mnu.cal_year_id = 'jsmenu_year_'+_sid;
		_mnu.cal_monthcontent_id = 'jsmenu_monthcontent_'+_sid;

		/* utilitarios para detectar fechamento automatico */
		_mnu.autoclose_interval = 0;
		_mnu.autoclose_status = 0;		/* 0=nao fechar, 1=preparado para ser fechado */
		_mnu.autoclose_timeout = 1000;	/* microsegundos fora do menu para fecha-lo */

		/* estilo fixo */
		if(_mnu.module=='color') _mnu.style = '';
		if(_mnu.module=='calendar'){
			if(_mnu.style!='iphone') _mnu.style = 'iphone';
		}

		// calendario
		if('object'!=typeof(_mnu.holidays)) _mnu.holidays = {};
		var _hi;
		for(_hi in _mnu.holidays){
			var _x = {month: 0, day: 0, year: 0, num: 0};
			var _u = _mnu.holidays[_hi];
			var _m;
			for(_m in _u) _x[_m] = _u[_m];
			_x.year = stdlib.toint(_x.year);
			_x.month = stdlib.toint(_x.month);
			_x.day = stdlib.toint(_x.day);
			var _num = stdlib.toint((_x.month)+''+(_x.day<=9?'0':'')+_x.day);
			_mnu.holidays[_hi] = _x;
		}
		_mnu.holidays_count = stdlib.objcount(_mnu.holidays);

		var _permits = {
			past: true,
			future: true,
			today: true,
			sunday:true,
			mondey:true,
			tuesday:true,
			wednesday:true,
			thursday:true,
			friday:true,
			saturday:true,
			holiday:true
		};
		if('object'!=typeof(_mnu.permits)) _mnu.permits = {};

		for(var _dx in _permits){
			var _v = _permits[_dx];
			var _tof = typeof(_mnu.permits[_dx]);
			if(_tof!='number' && _tof!='boolean') _mnu.permits[_dx] = _v;
			_mnu.permits[_dx] = (_mnu.permits[_dx]?true:false);
		}
		//stdlib.debug(stdlib.debugobj(_mnu.permits), true);

		/* gerar id */
		_mnu.nid = stdlib.str2number(_sid);
	
		return(_mnu);
	}






