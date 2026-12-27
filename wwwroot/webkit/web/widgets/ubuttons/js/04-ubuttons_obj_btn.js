



	/* objeto modelo do botao tipo ubutton */
	function ubuttons_button_properties(_idx, _joinobj, _sid){
		var _tbtn = {

			/* --------------------------------- PROPRIEDADES --------------------------------- */
			// id unico do botao
			sid: '',
	
			// label a ser exibido
			label: '',
	
			// estilo card: linha abaixo do label e rodape de acao
			subtitle: '',
			footer: '',			// texto do rodape (ex: Download)
			footer_icon: '',	// icone do rodape; vazio = seta para baixo, false = sem icone

			// acoes de clique
			url: '',			// link a ser invocado no click
			target: '',		// alvo do link da propriedade .url
			
			// eventos
			onclick: false,	/* ao clicar sobre o botao */
			
			// estado - enabled (padrao), disabled (desativado) ou default (padrao com destaque), cancel (para cancelar)
			status: 'enabled',
			
			// controle de visibilidade
			visible: true,
			
			// espacamento com botoes vizinhos
			margin_left: 0,
			margin_right: 0,
			align: '',			// left ou right
			
			// imagem no link, a usar com <img>
			image: '',
			icon: '',			/* icone CSS do botao */
			style: '',			/* estilo CSS do botao */
			variant: '',		/* variante visual individual (ex: pill, ghost, circle, send) */
			
			
			// comentario do botao
			description:  ''

		};

		/* importar propriedades do parametro */
		if('object'==typeof(_joinobj)) for(var _kx in _joinobj) _tbtn[_kx]=_joinobj[_kx];

		/* criticar titulo e descricao */
		_tbtn.label = stdlib.trim(_tbtn.label);
		_tbtn.description = stdlib.trim(_tbtn.description);

		if('function'!=typeof(_tbtn.onclick)) _tbtn.onclick = false;

		/* identificador de objeto */
		_tbtn.sid = _idx;

		/* id do dom */
		_tbtn.domid = 'ubtn_'+_sid+'_'+_idx;

		switch(_tbtn.status){
			case 'default':
			case 'enabled':
			case 'disabled':
			case 'cancel':
				break;
			default:
				_tbtn.status = 'enabled';
				break;
		}

		// analise de traducao
		_tbtn.label = jlang_detect(_tbtn.label);
		_tbtn.description = jlang_detect(_tbtn.description);
		_tbtn.subtitle = jlang_detect(stdlib.trim(_tbtn.subtitle));
		_tbtn.footer = jlang_detect(stdlib.trim(_tbtn.footer));
		_tbtn.visible = stdlib.tobool(_tbtn.visible);
		_tbtn.variant = ('string'==typeof(_tbtn.variant) ? stdlib.strtolower(stdlib.trim(_tbtn.variant)) : '');

		return(_tbtn);
	}

