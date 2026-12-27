

// manipulacão de objetos do tipo jitem
function jitem_properties(_sid, _joinopts){

	var _wcfg = {
		// --------------------------------- PROPRIEDADES ---------------------------------
		// identificacao da janela
		nid: 0,						// identificador da janela - numerico
		sid: '',						// identificador de janela - string
		domid: '',						// nome da tag que identifica o objeto DOM da janela
	
		// parametros de posicionamento e dimensão da janela
		z: ++jitem_global.z,				// profundidade z
		_top: 0,						// distancia do topo
		_left: 0,					// distancia da lateral esquerda
		x: false,					// posicao no eixo X, false=meio da tela, valor numerico seta posicao
		y: false,					// posicao no eixo Y, false=meio da tela, valor numerico seta posicao

		/*
		posref: 0,						// referencia de posicionamento para retorno e eventos, 0=[normal, canto superior esquerdo], 1=[centro do objeto]
		posref_x: 0,					// posicionamento X oficial para eventos e retornos
		posref_y: 0,					// posicionamento Y oficial para eventos e retornos
		*/

		_sizeperc: false,				// flag para armazenar status se o tamanho da janela foi construido em porcentagem
		width: 400,						// largura
		height: 300,					// altura
	
		// comportamentos
		drag: true,						// permitir movimentar objeto?
		scroll: true,					// permitir scrool?
		reload: false,					// recarregar em caso de janela existente reinvocada por jitem() ?
		selectable: false,				// permitir selecao de texto?

		offset_width: 0,				// quantos pixels a janela deve ter a mais para comportar o conteudo no tamanha width
		offset_height: 0,				// quantos pixels a janela deve ter a mais para comportar o conteudo no tamanha height

		// HTML da janela
		html: "",						// codigo HTML (loadmethod=html) ou HTML preloader de XHR/IFRAME

		style: '',						// modelo de janela (emim [padrao], dmim, white, thing)
		wstyle: '',						// estilo CSS adicional na div principal da janela
		bstyle: '',						// estilo CSS adicional na div do conteudo da janela

		// eventos
		onbuild: false,					// executar apos terminar construção e exibição da janela
		onload: false,					// executar apos exibir o conteudo na janela (apos carregamento do conteudo)

		onmove: false,					// executar quando a posicao da janela estiver sendo alterada
		onmoved: false,					// executar quando terminar de mover a janela

		onfocus: false,					// executar quando der foco na janela
		onclose: false,					// executar apos clicar em fechar ou duplo clique no icone
	
		// parametros de carregamento de conteudo
		loadmethod: '',					//  xhr/ajah, iframe/url, html
		url: "",						// url dos metodos: xhr, iframe
	
		// parametros para clonager
		clonable: 0,					// nao permitir clonagem
	
		// ajustes de clonagem (quando for criar um clone)
		clone_content: 0,				// clona conteudo em vez de requisitar, seta loadmethod em HTML
		store: {},						// banco de dados da janela


		// --------------------------------- REMOVER ---------------------------------

		position: false,				// position pode assumir:
										//		false = nao automatiza posicao, basear em x/y ou no x/y automatico randomico
										//		tl = top+left - coloca no topo e a esquerda
										//		tr = top+right - coloca no topo a direita
										//		ml ou l = middle+left - coloca no meio a esquerda
										//		mr ou r = middle+right - coloca no meio a direita
										//		bl = bottom+lerft = coloca em baixo a esquerda
										//		br = bottom+right = coloca em baixo a direita
										//		center ou c = coloca no meio da tela
										//      free = livre para posicionar fora dos offsets

	
		minimize: true,					// permitir minimizar ?
		_minimized: false,				// controle interno: determina se esta minimizado ou nao
		
		maximize: true,					// permitir maximizar ?
		_maximized: false,				// controle interno: determina se esta maximizado ou nao
		
		resizable: true,				// permitir redimencionamento?
		closeable: true,				// permitir fechar?
	
	
		title: "$new_window",			// titulo da janela
		icon: "",						// icone: nome simples ("save"), com familia ("lu:save") ou classe legada ("sm-save")
		icon_prefix: 'sm',				// familia padrao do icone (sm, lu, bi...)
	
	};

	// copiar parametros globais
	if(typeof(jitem_global)=='object'){
		for(var _gx in jitem_global){
			switch(_gx){
				case 'position':
				case 'style':
				case 'width':
				case 'height':
					_wcfg[_gx] = stdlib.unlink(jitem_global[_gx]);
					break;
			}
		}
	}
	
//	stdlib.logit("pre size w="+_wcfg.width+" h="+_wcfg.height);

	// importar propriedades do parametro
	if(typeof(_joinopts)=='object')
		for(var _kx in _joinopts)
			_wcfg[_kx]=(_joinopts[_kx]);


//	stdlib.logit("post size w="+_wcfg.width+" h="+_wcfg.height);

	// criticar, impedir que importacoes prejudiquem as sintaxes
	// flag de construicao concluida
	_wcfg.builded = false;
	_wcfg.scroll = (_wcfg.scroll?true:false);

	// posicoes anteriores ao movimento de posicao da janela
	_wcfg.pm_x = false;
	_wcfg.pm_y = false;

	// tamanho da janela
	_wcfg.width = stdlib.toint(_wcfg.width);
	_wcfg.height = stdlib.toint(_wcfg.height);
	if(_wcfg.position != 'free'){
		if(_wcfg.width<2) _wcfg.width = 10;
		if(_wcfg.height<2) _wcfg.height = 10;
	}

	// garantir formato
	if(typeof(_wcfg.data)!='object') _wcfg.data = {};
	if(typeof(_wcfg.tdata)!='object') _wcfg.tdata = {};

	// identificador de objeto
	if(typeof(_sid)!='string' || _sid=='') _sid = 'dfjitem';
	_wcfg.sid = _sid;

	if(typeof(_wcfg.sid)!='string'||_wcfg.sid=='') _wcfg.sid='jitem'+stdlib.rrandom(1000,9999);
	_wcfg.nid = stdlib.str2number(_wcfg.sid);
	_wcfg.domid = 'jitem_'+_wcfg.sid;

	// camada de bloqueio
	_wcfg.blocklayerid = 'jitem_blayer_'+_wcfg.sid;

	// icone
	if('string'!=typeof(_wcfg.icon)) _wcfg.icon='';
	// ANTES: icon recebia "sm-" na frente. AGORA: icon guarda o nome e icon_class a classe resolvida.
	_wcfg.icon_class = (_wcfg.icon!='' ? stdlib.icon_class(_wcfg.icon, _wcfg.icon_prefix) : '');

	switch(_wcfg.style){
		case 'circle':
		case 'square':
			break;
		default:
			_wcfg.style = 'circle';
	}
	//stdlib.logit("style: "+_wcfg.style);

	// --------------------------------- METODOS de carregamento ---------------------------------
	switch(_wcfg.loadmethod){
		case 'iframe':
		case 'url':
		case 'u':
			_wcfg.loadmethod = 'iframe';
			break;

		case 'xhr':
		case 'ajah':
		case 'http':
			_wcfg.loadmethod = 'xhr';
			break;

		default:
			_wcfg.loadmethod = 'html';
	}
	
	// ids de tags controlaveis
	_wcfg._ico_id = 'jitem_ico_'+_wcfg.nid;		// icone da janela
	_wcfg._mr_id = 'jitem_close_'+_wcfg.nid;		// botao minimizar/restaurar
	_wcfg._close_id = 'jitem_close_'+_wcfg.nid;	// botao fechar
	_wcfg._title_id = 'jitem_title_'+_wcfg.nid;	// botao fechar

	return(_wcfg);

}
