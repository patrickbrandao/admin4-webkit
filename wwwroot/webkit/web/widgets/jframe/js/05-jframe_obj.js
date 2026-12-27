

/* manipulacão de objetos do tipo jframe */
	function jframe_properties(_sid, _config){
		var _frm = {
	
		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			sid: '',						/* identificador de jframe - string */
			nid: 0,						/* identificador numerico do frame - numerico */
	
			/* metodo de carregamento */
			domid: false,		/* nome id da tag que receberá todo o obojeto frame */
	
			/*
				layout dos frames
				
				a	divisoes verticais, _a=esquerda, _b=direita
				b	divisores horizontais, _a=top, _b=baixo
	
			*/
			layout: 'vertical',
			separator_size: 4,
	
			/*
				estilo da frame, aparencia
				dot			modelo pontilhado discreto
				aqua		mac os aqua
				simple		estilo simples
				white		branco simples com separador dobrado
				
			*/
			style: 'simple',
	
			/* propriedades pos-carregamento do frame */
			frames: {},			/* objeto com colunas e seus nomes */
			frames_count: 0,		/* numero corrente de frames (uso interno) */
	
			/* permitir redimensionamento do tamanho */
			resize: 1,
	
			/* nome id dos frames na ordem */
			first: '',
			second: '',
			third: '',
	
			/* dimensoes em pixels ou porcentagem */
			width: "100%",
			height: "100%",
			maximize: 0		/* 0=usar width/height, 1=usar 100% do DOM superior */
		};

		/* importar propriedades do parametro */
		if('object'==typeof(_config)) for(var _kx in _config) _frm[_kx]=_config[_kx];


		/* ============================================================================= */

		/* usar sid como dom padrao */
		_frm.sid = _sid;
		if(stdlib.nothing(_frm.domid)) _frm.domid = _sid;
	
		_frm.inside_id = "jframe_"+_sid+"_inside";
		_frm.separator_id = "jframe_"+_sid+"_sep";

		// largura/altura do separator
		switch(_frm.layout){
			case 'vertical':
				_frm.separator_size = 4;
				switch(_frm.style){
					case 'white':
						_frm.separator_size = 8;
						break;					
					case 'app':
						_frm.separator_size = 6;
						break;					
				}
				break;
		}

		/* gerar id */
		_frm.nid = stdlib.str2number(_sid);

		/* consolidar tamanhos */
		if(_frm.width == '100%' && _frm.height == '100%') _frm.maximize = 1;



		return(_frm);
	}

