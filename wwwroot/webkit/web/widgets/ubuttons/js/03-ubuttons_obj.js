// objetos da biblioteca ubutton

	/* lista de tarefas */
	ubuttons_list = {};

	/* familia de icone padrao por estilo (stdlib.icon_class); estilo ausente = 'sm'.
	   Ex.: ubuttons_icon_prefix.win7 = 'lu'; -> icon:'save' vira Lucide nos botoes win7 */
	ubuttons_icon_prefix = {yoo: 'bi', nuva: 'mi', minui: 'lu', 'minui-light': 'lu', 'minui-dark': 'lu', card: 'lu', 'card-light': 'lu', 'card-dark': 'lu', cult: 'lu', 'cult-light': 'lu', 'cult-dark': 'lu'};

	function ubuttons_style_icon_prefix(_style){
		return('string'==typeof(ubuttons_icon_prefix[_style]) ? ubuttons_icon_prefix[_style] : 'sm');
	}

	// classes CSS do estilo (suporta minui, minui-light, minui-dark, card, card-light, card-dark, cult, cult-light, cult-dark)
	function ubuttons_style_class(_style){
		switch(_style){
			case 'minui': return 'ubuttons_minui';
			case 'minui-light': return 'ubuttons_minui minui_light';
			case 'minui-dark': return 'ubuttons_minui minui_dark';
			case 'card': case 'card-light': return 'ubuttons_card';
			case 'card-dark': return 'ubuttons_card card_dark';
			case 'cult': case 'cult-light': return 'ubuttons_cult';
			case 'cult-dark': return 'ubuttons_cult cult_dark';
			default: return 'ubuttons_'+_style;
		}
	}

	function ubuttons_is_minui(_style){
		return(_style=='minui' || _style=='minui-light' || _style=='minui-dark');
	}

	function ubuttons_is_card(_style){
		return(_style=='card' || _style=='card-light' || _style=='card-dark');
	}

	function ubuttons_is_cult(_style){
		return(_style=='cult' || _style=='cult-light' || _style=='cult-dark');
	}

	// estilo cult: normalizar quantidade de botoes por linha ([3,5,5,3] ou '3,5,5,3')
	function ubuttons_rows(_rows){
		var _list = [];
		if('number'==typeof(_rows)) _rows = [_rows];
		if('string'==typeof(_rows)) _rows = _rows.split(',');
		if(!Array.isArray(_rows)) return _list;
		for(var _i=0; _i<_rows.length; _i++){
			var _n = parseInt(_rows[_i], 10);
			if(_n > 0) _list.push(_n);
		}
		return _list;
	}

	// icone vetorial (qualquer familia SVG): pode ser usado como mascara, na cor do texto
	function ubuttons_icon_is_svg(_icon, _icon_prefix){
		var _ip = stdlib.icon_parse(_icon, _icon_prefix);
		return(!!_ip && /\.svg$/i.test(_ip.url));
	}

// manipulacão de objetos do tipo ubutton
	function ubuttons_properties(_sid, _joinobj){
		var _ubtn = {
			// --------------------------------- PROPRIEDADES ---------------------------------
			// identificacao da janela
			nid: 0,						// identificador da janela - numerico
			sid: '',					// identificador de janela - string
			domid: '',					// preenche o DOM com esse id caso ele seja especificado e exista
			parent: '',					// DOM pai onde criar o container automaticamente se domid nao existir
			
			// estilo dos botoes
			style: '',
			variant: '',				// variante visual (ex no minui: pill, ghost, circle, send)
			css: '',					// classes CSS extras no container da barra

			// familia padrao dos icones (sm, lu, bi, mi...); vazio = padrao do estilo (ubuttons_icon_prefix)
			icon_prefix: '',
			icon_mask: null,			// null = mascara automatica para SVG (Lucide no tema minui, qualquer SVG no card e no cult); true/false explicito
			/// yoo (padrao): modelo copiado do YOO
			/// metal: pilula com borda de metal liquido animada (08-ubuttons_metal.js)

			/// card (= card-light) e card-dark: cartao vertical com icone, label, subtitle e footer
			/// cult (= cult-light) e cult-dark: azulejos quadrados com icone (label opcional)

			// opcoes do estilo cult
			rows: [],					// botoes por linha, ex: [3,5,5,3] (losango); vazio = linha unica com quebra automatica
			animate: true,				// entrada em cascata na primeira montagem da barra

			// opcoes do estilo metal
			metal_preset: 'chromatic',	// chromatic, silver, gold
			metal_theme: 'auto',		// auto, dark, light
			metal_strength: 1,			// 0..1
			metal_glow: true,			// halo no ponto mais claro do anel

			// estilo CSS na tag de botao
			margin_left: 0,
			margin_right: 0,
	
			// botoes da barra
			menu: {},
			count: 0, // numero de botoes
	
			// titulo da barra
			title: '',
			align: '',				// left, right, center

			// eventos
			onclick: false,			// evento ao clicar sobre item de menu

			// propriedades UAJAX
			// -> basta informar loadmethod
			loadmethod: 'menu',		// menu=usa propriedade .menu, xhr/json=usa UAJAX em JSON para obter menu

			// ativar/desativar barra principal (deixa todos os botoes desativados)
			// -1: nao interfere
			// true/1: ativa todos
			// false/0: desativa todos
			status: -1,

			// ID do uform pai do botao (botao comum no uform)
			uform_nid: 0

		};

		// importar propriedades do parametro
		if('object'==typeof(_joinobj)) for(var _px in _joinobj) _ubtn[_px]=_joinobj[_px];

		// criticar titulo
		_ubtn.title = stdlib.trim(_ubtn.title);

		// dados devem estar em forma de objeto
		if('object'!=typeof(_ubtn.menu)) _ubtn.menu = {};

		// estilo dos botoes
		_ubtn.style = stdlib.strtolower(_ubtn.style);
		if(_ubtn.style==''||_ubtn.style=='default') _ubtn.style = 'yoo';

		// opcoes do estilo metal
		_ubtn.metal_preset = stdlib.strtolower(''+_ubtn.metal_preset);
		if('object'!=typeof(ubuttons_metal_presets[_ubtn.metal_preset])) _ubtn.metal_preset = 'chromatic';
		_ubtn.metal_theme = stdlib.strtolower(''+_ubtn.metal_theme);
		if(_ubtn.metal_theme!='dark' && _ubtn.metal_theme!='light') _ubtn.metal_theme = 'auto';
		_ubtn.metal_strength = parseFloat(_ubtn.metal_strength);
		if(isNaN(_ubtn.metal_strength)) _ubtn.metal_strength = 1;
		_ubtn.metal_strength = Math.min(1, Math.max(0, _ubtn.metal_strength));
		_ubtn.metal_glow = !(_ubtn.metal_glow===false || _ubtn.metal_glow===0 || _ubtn.metal_glow==='0');

		// opcoes do estilo cult
		_ubtn.rows = ubuttons_rows(_ubtn.rows);
		_ubtn.animate = !(_ubtn.animate===false || _ubtn.animate===0 || _ubtn.animate==='0');
		_ubtn.entered = false;		// interno: a entrada em cascata ja foi exibida

		// identificador de objeto
		_ubtn.sid =  _sid;
		_ubtn.nid = stdlib.str2number(_sid);

		// dom sem espacoes
		_ubtn.domid = stdlib.trim(_ubtn.domid);
		if(_ubtn.domid=='') _ubtn.domid = _sid;
		_ubtn.parent = ('string'==typeof(_ubtn.parent) ? stdlib.trim(_ubtn.parent) : '');
		_ubtn.variant = ('string'==typeof(_ubtn.variant) ? stdlib.strtolower(stdlib.trim(_ubtn.variant)) : '');
		_ubtn.css = ('string'==typeof(_ubtn.css) ? stdlib.trim(_ubtn.css) : '');

		// prefixo de icone
		// ANTES: 'sm-' | 'bi-' (yoo) | 'micon-' (nuva), concatenado ao nome como classe.
		// AGORA: familia para stdlib.icon_class(); aceita tambem as formas antigas ('bi-').
		if('string'!=typeof(_ubtn.icon_prefix) || _ubtn.icon_prefix=='') _ubtn.icon_prefix = ubuttons_style_icon_prefix(_ubtn.style);

		// tipo de carregamento
		switch(_ubtn.loadmethod){
			case 'json': case 'j': case 'xhr':
				_ubtn.loadmethod = 'json';
				break;
			default:
				_ubtn.loadmethod = 'menu';
		}

		// alinhamento
		if(_ubtn.align!='')
			switch(_ubtn.align){
				case 'right':
				case 'left':
				case 'center':
					break;
				default:
					_ubtn.align = 'left';
			}
		//-

		// analise de traducao
		_ubtn.title = jlang_detect(_ubtn.title);


		return(_ubtn);
	}


