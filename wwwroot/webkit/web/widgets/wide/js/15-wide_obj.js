

// manipulacão de objetos do tipo wide
function wide_properties(_sid, _joinopts){

	var _wcfg = {
	// --------------------------------- PROPRIEDADES ---------------------------------
		// identificacao da janela
		nid: 0,						// identificador da janela - numerico
		sid: '',						// identificador de janela - string
		domid: '',						// nome da tag que identifica o objeto DOM da janela
	
		// parametros de posicionamento e dimensão da janela
		z: ++wide_global.z,				// profundidade z
		_top: 0,						// distancia do topo
		_left: 0,					// distancia da lateral esquerda
		x: false,					// posicao no eixo X, false=meio da tela, valor numerico seta posicao
		y: false,					// posicao no eixo Y, false=meio da tela, valor numerico seta posicao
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

		_sizeperc: false,				// flag para armazenar status se o tamanho da janela foi construido em porcentagem
		width: 400,						// largura
		height: 300,					// altura
	
		min_width: 300,					// largura minima permitida
		min_height: 200,				// altura minima permitida
		max_width: 0,					// largura maxima permitirda
		max_height: 0,					// altura maxima permitirda
	
		// comportamentos
		drag: true,						// permitir movimentar objeto?
		scroll: true,					// permitir scrool?
		minimize: true,					// permitir minimizar ?
		_minimized: false,				// controle interno: determina se esta minimizado ou nao
		
		maximize: true,					// permitir maximizar ?
		_maximized: false,				// controle interno: determina se esta maximizado ou nao
		
		resizable: true,				// permitir redimencionamento?
		closeable: true,				// permitir fechar?
		reload: false,					// recarregar em caso de janela existente reinvocada por wide() ?
	
		offset_width: 0,				// quantos pixels a janela deve ter a mais para comportar o conteudo no tamanha width
		offset_height: 0,				// quantos pixels a janela deve ter a mais para comportar o conteudo no tamanha height
	
		// HTML da janela
		html: "",						// codigo HTML (loadmethod=html) ou HTML preloader de XHR/IFRAME
		title: "$new_window",			// titulo da janela
		subtitle: "",					// subtitulo opcional ao lado do titulo (ex: caminho em monospace)
		icon: "",						// icone: nome simples ("save"), com familia ("lu:save") ou classe legada ("sm-save")
		icon_prefix: '',				// familia padrao do icone (sm, lu, bi...); vazio = wide_global.icon_prefix[style]
		style: '',						// modelo de janela (emim [padrao], dmim, white, thing, swhite, sblack, xwhite, xblack)
		layout: '',						// organizacao opcional do conteudo (ex: 'stack' para pilha vertical)
		wstyle: '',						// estilo CSS adicional na div principal da janela
		bstyle: '',						// estilo CSS adicional na div do conteudo da janela
	
		// eventos
		onbuild: false,					// executar apos terminar construção e exibição da janela
		onload: false,					// executar apos exibir o conteudo na janela (apos carregamento do conteudo)

		onresize: false,				// executar quando o tamanho da janela esta sendo alterado
		onresized: false,				// executar quando terminar de redimensionar o tamanho da janela

		onmove: false,					// executar quando a posicao da janela estiver sendo alterada
		onmoved: false,					// executar quando terminar de mover a janela

		onfocus: false,					// executar quando der foco na janela
		onclose: false,					// executar apos clicar em fechar ou duplo clique no icone
		oniconclick: false,				// executar ao clicar no icone do titulo da janela
		onicondblclick: false,			// executar ao clicar DUPLO no icone do titulo da janela
	
		// parametros de carregamento de conteudo
		loadmethod: '',					//  xhr/ajah, iframe/url, html
		url: "",						// url dos metodos: xhr, iframe
	
		// parametros para clonager
		clonable: 0,					// nao permitir clonagem
	
		// ajustes de clonagem (quando for criar um clone)
		clone_content: 0,				// clona conteudo em vez de requisitar, seta loadmethod em HTML
		store: {}						// banco de dados da janela
	};

	// copiar parametros globais
	if(typeof(wide_global)=='object'){
		for(var _gx in wide_global){
			switch(_gx){
				case 'position':
				case 'style':

				case 'width':
				case 'min_width':
				case 'max_width':

				case 'height':
				case 'min_height':
				case 'max_height':

					_wcfg[_gx] = stdlib.unlink(wide_global[_gx]);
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
		if(_wcfg.width<100) _wcfg.width = 100;
		if(_wcfg.height<50) _wcfg.height = 50;
	}

	// tamanho minimo
	if(!_wcfg.min_width||_wcfg.min_width>=_wcfg.width) _wcfg.min_width = stdlib.toint(_wcfg.width*0.9);
	if(!_wcfg.min_height||_wcfg.min_height>=_wcfg.height) _wcfg.min_height = stdlib.toint(_wcfg.height*0.9);

	// tamanho maximo
	if(_wcfg.max_width && _wcfg.max_width<=_wcfg.width) _wcfg.max_width = 0;
	if(_wcfg.max_height && _wcfg.max_height<=_wcfg.height) _wcfg.max_height = 0;

	// garantir formato
	if(typeof(_wcfg.data)!='object') _wcfg.data = {};
	if(typeof(_wcfg.tdata)!='object') _wcfg.tdata = {};

	// identificador de objeto
	if(typeof(_sid)!='string' || _sid=='') _sid = 'dfwide';
	_wcfg.sid = _sid;

	if(typeof(_wcfg.sid)!='string'||_wcfg.sid=='') _wcfg.sid='wide'+stdlib.rrandom(1000,9999);
	_wcfg.nid = stdlib.str2number(_wcfg.sid);
	_wcfg.domid = 'wide_'+_wcfg.sid;

	// camada de bloqueio
	_wcfg.blocklayerid = 'wide_blayer_'+_wcfg.sid;

	switch(_wcfg.style){
		case 'dmim':
		case 'emim':
		case 'white':
		case 'thing':
		case 'swhite':
		case 'sblack':
		case 'xwhite':
		case 'xblack':
			break;
		default:
			_wcfg.style = 'emim';
	}
	//stdlib.logit("style: "+_wcfg.style);

	// icone: resolvido pela familia padrao do estilo (ou icon_prefix explicito)
	// ANTES: icon recebia "sm-" na frente e virava classe do CSS legado.
	// AGORA: icon guarda o nome pedido e icon_class a classe gerada por stdlib.icon_class().
	if('string'!=typeof(_wcfg.icon)) _wcfg.icon='';
	if('string'!=typeof(_wcfg.icon_prefix) || _wcfg.icon_prefix==''){
		_wcfg.icon_prefix = ('string'==typeof(wide_global.icon_prefix[_wcfg.style]) ? wide_global.icon_prefix[_wcfg.style] : 'sm');
	}
	_wcfg.icon_class = stdlib.icon_class(_wcfg.icon!='' ? _wcfg.icon : 'sm:wide', _wcfg.icon_prefix);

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
	_wcfg._ico_id = 'wide_ico_'+_wcfg.nid;		// icone da janela
	_wcfg._mr_id = 'wide_close_'+_wcfg.nid;		// botao minimizar/restaurar
	_wcfg._close_id = 'wide_close_'+_wcfg.nid;	// botao fechar
	_wcfg._title_id = 'wide_title_'+_wcfg.nid;	// botao fechar

	// analise de traducao
	_wcfg.title = jlang_detect(_wcfg.title);
	if('string'!=typeof(_wcfg.subtitle)) _wcfg.subtitle = '';
	if(_wcfg.subtitle!='') _wcfg.subtitle = jlang_detect(_wcfg.subtitle);
	if('string'!=typeof(_wcfg.layout)) _wcfg.layout = '';
	return(_wcfg);

}
