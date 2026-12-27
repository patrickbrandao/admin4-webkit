

// manipulacão de objetos do tipo jline
function jline_properties(_sid, _joinopts){

	var _wcfg = {
		nid: 0,						// identificador da linha - numerico
		sid: '',					// identificador de linha - string
		domid: '',					// nome da tag que identifica o objeto DOM SVG da linha
	
		// parametros de posicionamento e dimensão da linha
		z: 0,						// profundidade z, 0= usar global +1
		_top: 0,					// distancia do topo
		_left: 0,					// distancia da lateral esquerda

		// Tipo de linha:
		type: 1,				// tipo: 1 => 2 pontos, x1/y1 -> x2/y2

		// Ponta 1
		x1: 0,						// posicao no eixo X
		y1: 0,						// posicao no eixo Y
		// Ponta 2
		x2: 0,						// posicao no eixo X
		y2: 0,						// posicao no eixo Y
		// Ponta 3
		x3: 0,						// posicao no eixo X
		y3: 0,						// posicao no eixo Y

		// label informativo no meio da linha
		label: '',										// Texto
		label_family: 'Tahoma, Arial, Helvetica',		// Fonte
		label_size: 15,									// Tamanho
		label_color: '#333',							// Cor da fonte e borda
		label_bg: '#fff',								// Fundo
		/*
		width: 400,					// largura
		height: 300,				// altura
		offset_width: 0,			// quantos pixels a linha deve ter a mais para comportar o conteudo no tamanha width
		offset_height: 0,			// quantos pixels a linha deve ter a mais para comportar o conteudo no tamanha height
		*/

		// HTML da linha
		html: "",					// codigo HTML (loadmethod=html) ou HTML preloader de XHR/IFRAME

		style: '',					// modelo de linha
		wstyle: '',					// estilo CSS adicional na div principal da linha
		bstyle: '',					// estilo CSS adicional na div do conteudo da linha

		// eventos
		onbuild: false,				// executar apos terminar construção e exibição da linha
		onload: false,				// executar apos exibir o conteudo na linha (apos carregamento do conteudo)
	
		// parametros de carregamento de conteudo
		loadmethod: '',				//  xhr/ajah, iframe/url, html
		url: "",					// url dos metodos: xhr, iframe
	
		// parametros para clonager
		clonable: 0,				// nao permitir clonagem
		store: {},					// banco de dados da linha	

		// propriedades da linha svg
		width: 1,						// largura da linha
		linecap: "round",				// tipo de ponta de linha: butt, square, round
		color: '#36f',					// cor da linha

		// animacao
		flowrate: 2,
		dasharray: '1,2',
		timer0: 0,						// timer do setInterval
		flowint: 15

	};

	// importar propriedades do parametro
	if(typeof(_joinopts)=='object')
		for(var _kx in _joinopts)
			_wcfg[_kx]=(_joinopts[_kx]);

	// Z padrao
	if(_wcfg.z < 1) _wcfg.z = ++jline_global.z;

	// garantir formato
	if(typeof(_wcfg.data)!='object') _wcfg.data = {};
	if(typeof(_wcfg.tdata)!='object') _wcfg.tdata = {};

	// identificador de objeto
	if(typeof(_sid)!='string' || _sid=='') _sid = 'dfjline';
	_wcfg.sid = _sid;

	if(typeof(_wcfg.sid)!='string'||_wcfg.sid=='') _wcfg.sid='jline'+stdlib.rrandom(1000,9999);
	_wcfg.nid = stdlib.str2number(_wcfg.sid);
	_wcfg.domid = 'jline_'+_wcfg.sid;


	switch(_wcfg.style){
		case 'solid':
		case 'dashed':
			break;
		default:
			_wcfg.style = 'solid';
	}

	// --------------------------------- METODOS de carregamento ---------------------------------
	switch(_wcfg.loadmethod){
		case 'json':
		case 'xhr':
		case 'ajah':
		case 'http':
			_wcfg.loadmethod = 'xhr';
			break;
		default:
			_wcfg.loadmethod = 'html';
	}
	
	// ids de tags controlaveis
	_wcfg.line_id = 'jline_line_'+_wcfg.nid;		// id do objeto line
	_wcfg.label_id = 'jline_label_'+_wcfg.nid;		// id do objeto label


	return(_wcfg);

}
