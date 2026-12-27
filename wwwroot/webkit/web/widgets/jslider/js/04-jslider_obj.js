

// Objetos da biblioteca jslider


	// manipulacão de objetos do tipo jslider
	function jslider_properties(_sid, _options){
		var _sld = {
	// --------------------------------- PROPRIEDADES ---------------------------------
			// identificacao da janela
			nid: 0,							// identificador da janela - numerico
			sid: '',						// identificador de janela - string
			domid: '',						// preenche esse DOM com o html do slider
			setid: '',						// preenche esse DOM com o valor do slider
			dom_err_abort: 1,				// abortar e destruir este jslider caso DOM inexistente?
	
			style: "redset",				// estilo de slider: iphone, ipod, skyblue, winxp, redset
			icon: "",						// icone para substituir o selector ("add", "lu:circle", "sm-add")
			icon_prefix: 'sm',				// familia padrao do icone (sm, lu, bi...)
	
			// valores selecionaveis
			min: 0,							// valor minimo do slider
			max: 100,						// valor maximo do slider
			interval: 5,					// valor de intervalos validos
			value: 0,						// valor atual selecionado
			show_value: true,				// exibir valor junto com selector?
			pretext: '',					// texto a exibir no valor do seletor antes do valor nominal
			postext: '',					// texto a exibir no valor do seletor apos do valor nominal
	
			// posicao importada do mouse
			_x: 0,
			_y: 0,

			// tamanho do slider
			width: 300,

			// tamanho do seletor, necessario para calcular limites
			selector_width: 20,

			// limites relativos internos de deslocaçao
			min_x: 2,
			max_x: 280,

			// eventos
			onchange: false,				// funcao apos alterar o valor
			onformchange: false,			// evento onchange do form mestre
			onslider: false,				// evento ao deslocar o seletor
			onclick: false,					// funcao ao clicar no slider

			labels: {}
		};
		
		// importar propriedades do parametro
		if('object'==typeof(_options))
			for(var _kx in _options)
				_sld[_kx]=_options[_kx];

		// criticar, impedir que importacoes prejudiquem as sintaxes

		// identificador de objeto
		_sld.sid = _sid;
		_sld.nid = stdlib.str2number(_sld.sid);
		if('string'!=typeof(_sld.domid) || _sld.domid=='') _sld.domid = _sid;
	
		// sanidade dos valores
		if(_sld.value>_sld.max) _sld.value = _sld.max;
		if(_sld.value<_sld.min) _sld.value = _sld.min;
		
		// Labels sempre objeto array
		if('object'!==typeof(_sld.labels)) _sld.labels = {};

		// Traduzir labels
		for(var _kx in _sld.labels)
				_sld.labels[_kx]=jlang_detect(_sld.labels[_kx]);
		//-

		// tamanho
		_sld.width = stdlib.toint(_sld.width);
		if(!_sld.width)_sld.width=300;
		_sld.max_x = (_sld.width - _sld.selector_width);
		
		// estilo
		switch(_sld.style){
			case 'iblue':
			case 'ibluer':
			case 'iblack':
			case 'iblackr':
			case 'red':
			case 'black':
			case 'yellow':
			case 'simple':
			case 'redsetr':
			case 'grayset':
			case 'graysetr':
				break;
			default:
				_sld.style = 'redset';
		}

		// dom interno do slider
		_sld.container = "jslider_"+_sid+"_container";

		_sld.leftpart = "jslider_"+_sid+"_leftpart";
		_sld.leftside = "jslider_"+_sid+"_leftside";
		_sld.rightside = "jslider_"+_sid+"_rightside";
		_sld.rightpart = "jslider_"+_sid+"_rightpart";

		_sld.selector = "jslider_"+_sid+"_selector";
		_sld.label = "jslider_"+_sid+"_label";

		_sld.show_value = _sld.show_value ? true : false;

		return(_sld);
	}




