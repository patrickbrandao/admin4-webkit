
/* objeto criador de udialog */

	// estilos da familia MinUI
	function udialog_is_minui(_style){
		return(_style=='minui' || _style=='minui-light' || _style=='minui-dark');
	}

	// classes CSS do estilo (suporta minui, minui-light, minui-dark)
	function udialog_style_class(_style){
		switch(_style){
			case 'minui-light': return 'udialog_minui minui_light';
			case 'minui-dark': return 'udialog_minui minui_dark';
			// glass: mesma estrutura do me, com a caixa translucida
			case 'glass': return 'udialog_me udialog_glass';
			default: return 'udialog_'+_style;
		}
	}

	// icone padrao de cada tipo nos estilos minui (Lucide)
	function udialog_minui_icon(_type){
		switch(_type){
			case 'confirm': return 'lu:circle-question-mark';
			case 'alert': return 'lu:triangle-alert';
			case 'error': return 'lu:circle-x';
			case 'fatal': return 'lu:octagon-x';
			default: return 'lu:info';
		}
	}

	function udialog_properties(_sid, _input){
		var _udlg = {

			/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			sid: '',						/* identificador de jtable - string */
			nid: 0,						/* identificador numerico do grid - numerico */
	
			// clear permite limpar as filas e a udialog atual para exibir a nova
			clear: false,

			/*
			tipos:
				info: informativo, botao de OK (true) sempre presente
				banner: sem botao padrao, requer declaracao em .menu
				alert: semelhante a info, mas com fundo amarelo
				error: semelhante a info, mas com fundo vermelho
				fatal: semelhante a info, mas com fundo cor de sangue forte
				confirm: informativo com botao OK (true) e CANCEL (false) sempre presentes
				
				
			*/
			type: 'info',
			
			// propriedade permite declarar cor de fundo, padrao de acordo com .type
			bgcolor: '',
	
			/* menu botoes */
			/*
				lista de botoes será repassada para ubuttons
			*/
			menu: {},	/* lista com definicao de botoes ubuttons */
			count_menu: 0,	/* numero de botoes */
			menu_default_btn_id: '', // identificador do botao padrao para foco do ENTER
			
			extra: {},	/* lista com definicao de botoes para menu extra (apenas tipos difernete de default) */
			count_extra: 0,
	
			/*
				conteudo destacado dentro do udialog
				quando false: sem conteudo
				quando string: colocar HTML direto
				quando objeto: repassar para uajax preencher o conteudo
				
			*/
			content: false,
	
			/* estilo da udialog
				me
				glass
				minui		familia MinUI, herda o tema de um ancestral .minui_light/.minui_dark (sem ele: claro)
				minui-light	minui com tema claro fixo
				minui-dark	minui com tema escuro fixo
			
			*/
			style: 'me',
			ubtn_style: '',	/* estilo dos botoes (ubuttons) */
	
			// icone principal
			icon: '',
			// familia padrao do icone (bi, lu, sm...); vazio = 'lu' nos estilos minui, 'bi' (bigicons 64x64) nos demais
			icon_prefix: '',
			// titulo
			title: '',
			// texto
			text: '',
	
			// eventos do udialog
			onbuild: false,	/* evento executado apos construcao concluida */
			onclose: false,	/* fechamento, return false aborta fechamento */
			ondestroy: false,/* funcao executada apos confirmar fechamento para destruir componentes associados ao udialog */
		
			// eventos interativos
			onclick: false,		/* evento on-click global do ubuttons */
	
			// evento de confirmacao dos tipos info, alert e confirm
			onconfirm: false,
			// eventos de cancelamento do tipo confirm
			oncancel: false,
	
			/* dimensoes em pixels ou porcentagem */
			width: 500,
			height: false

		};

		/* importar propriedades do parametro */
		if('object'==typeof(_input))
			for(var _wx in _input)
				_udlg[_wx]=_input[_wx];
			//-
		//-

		/* usar sid como dom padrao */
		_udlg.sid = _sid;

		/* gerar id */
		_udlg.nid = stdlib.str2number(_sid);

		// estilo desconhecido nao tem CSS, usar o padrao
		if(_udlg.style!='glass' && !udialog_is_minui(_udlg.style)) _udlg.style = 'me';

		// estilo dos botoes
		if(_udlg.ubtn_style==''){
			switch(_udlg.style){
				case 'glass':
					_udlg.ubtn_style = 'win7';
					break;
				case 'minui':
				case 'minui-light':
				case 'minui-dark':
					_udlg.ubtn_style = _udlg.style;
					break;
				default:
					_udlg.ubtn_style = 'simple';
					break;
			}
		}
		
		// apelidos dos tipos
		switch(_udlg.type){
			default: case 'i': case 'in': case '!': case 'inf': case 'info': case 'infor': _udlg.type = 'info'; break;
			case 'b': case 'ba': case 'ban': case 'bann': case 'banne': case 'banner': _udlg.type = 'banner'; break;
			case 'a': case 'al': case 'ale': case 'aler': case 'alert': _udlg.type = 'alert'; break;
			case 'e': case 'er': case 'err': case 'erro': case 'error': _udlg.type = 'error'; break;
			case 'f': case 'fa': case 'fat': case 'fata': case 'fatal': _udlg.type = 'fatal'; break;
			case 'c': case 'co': case 'con': case 'conf': case 'confi': case 'confir': case 'confirm':_udlg.type='confirm'; break;
		}
		// icone
		if(_udlg.icon=='none'){
			_udlg.icon='';
		}else if(_udlg.icon=='' && udialog_is_minui(_udlg.style)){
			// minui: icones Lucide (banner continua sem icone padrao)
			if(_udlg.type!='banner') _udlg.icon = udialog_minui_icon(_udlg.type);
		}else if(_udlg.icon==''){
			switch(_udlg.type){
				case 'info':
				case 'confirm':
				case 'error':
					_udlg.icon = _udlg.type;
					break;
				case 'alert':
					_udlg.icon = 'warning';
					break;
				case 'fatal':
					_udlg.icon = 'bomb';
					break;
				case 'banner':
					_udlg.icon = '';
					break;
			}
		}
		
		// prefixo do icone
		// ANTES: sempre 'bi-' (ignorava o informado). AGORA: familia de stdlib.icon_class(), padrao 'bi' ('lu' nos estilos minui).
		if('string'!=typeof(_udlg.icon_prefix) || _udlg.icon_prefix=='') _udlg.icon_prefix = udialog_is_minui(_udlg.style) ? 'lu' : 'bi';
		//switch(_udlg.style){
		//	default:			
		//}

		// ids de componentes internos - menu
		_udlg.content_sid = _sid+'_content';
		_udlg.content_uajax_nid = 0;

		// ids de componentes internos - menu
		_udlg.ubtn_sid = _sid+'_ubtn';
		_udlg.ubtn_nid = 0;

		// ids de componentes internos - extra menu
		_udlg.ubtnextra_sid = _sid+'_ubtnextra';
		_udlg.ubtnextra_nid = 0;


		/* conteudo ---------------------------------------------------------------------- */
		switch(typeof(_udlg.content)){
			case 'object': if(!stdlib.objcount(_udlg.content)) _udlg.content = false; break;
			case 'function': break;
			case 'string': _udlg.content = stdlib.trim(_udlg.content); if(_udlg.content=='') _udlg.content = false; break;
			default: _udlg.content = false;
		}
		//if('object'==typeof(_udlg.content)&&!stdlib.objcount(_udlg.content)) _udlg.content = false;
		//if('function'!=typeof(_udlg.content)&&'object'!=typeof(_udlg.content)&&'string'!=typeof(_udlg.content)) _udlg.form = false;

		/* menus --------------------------------------------------------------------------- */
		var _hok = false;
		var _hcancel = false;
		var _hdisabled = false;

		if('object'!=typeof(_udlg.menu)){
			_udlg.menu = {};
		}else{
			// processar menus
			var _menu = {};
			for(var _yx in _udlg.menu){
				var _btn = _udlg.menu[_yx];
				if('string'==typeof(_btn)){
					_btn = { label: _btn };
				}else{
					// status nao definido
					if('string'!=typeof(_btn['status'])) _btn.status = '';
					
					// dentificar botao
					switch(_btn.status){
						case 'disabled':
							_hdisabled = (_yx);
							break;
						case 'default':
							_hok = (_yx);
							break;
						case 'cancel':
							_hcancel = (_yx);
							break;
						case 'enabled':
						default:
							_btn.status = 'enabled';
							break;
					}
	
					// nao pode ter dois icones tipo default
					if(!stdlib.isfalse(_hok) && _btn.status=='default' && _hok != _yx) _btn.status = 'enabled';

					// nao pode ter dois icones tipo cancel
					if(!stdlib.isfalse(_hcancel) && _btn.status=='cancel' && _hcancel != _yx) _btn.status = 'enabled';
				
					// pronto, catalogar botao criticado
					_udlg.menu[_yx] = _btn;
					
					//if(_udlg.menu_default_btn_id=='')menu_default_btn_id=_yx;
				}
				
				
			}
		}
		// adicionar botoes para os tipos ausentes
		// tipos que precisam do botao cancelar
		if((_udlg.type=='confirm'))
			if(stdlib.isfalse(_hcancel))
				_udlg.menu['default_cancel'] = {label: '$cancel', status: 'cancel'};
			//-
		//-
		// tipos que precisam do botao padrao
		if((_udlg.type=='confirm' || _udlg.type=='alert' || _udlg.type=='info'||_udlg.type=='error'||_udlg.type=='fatal'))
			if(stdlib.isfalse(_hok))
				_udlg.menu['default_ok'] = {label: (_udlg.type=='confirm'?'$confirm':'$ok'), status: 'default'};
			//-
		//-
		//stdlib.logit(_udlg.menu);
	
		// botoes extras
		if('object'!=typeof(_udlg.extra)) _udlg.extra = {};
		for(var _tx in _udlg.extra){
			var _btn = _udlg.extra[_tx];
			if('string'==typeof(_btn)) _btn = {label: _btn };
			if('undefined'==typeof(_btn['status'])) _btn.status = '';
			switch(_btn.status){
				case 'cancel':
				case 'disabled': break;
				default: _btn.status = 'enabled';
			}
			// pronto, catalogar validado
			_udlg.extra[_tx] = _btn;
		}

		// cor de fundo
		if('string'!=typeof(_udlg.bgcolor) || _udlg.bgcolor=='') _udlg.bgcolor = '';

		// contagem de itens nos menus
		_udlg.count_menu = stdlib.objcount(_udlg.menu);
		_udlg.count_extra = stdlib.objcount(_udlg.extra);

		// traducao automatica
		_udlg.title = jlang_detect(_udlg.title);
		_udlg.text = jlang_detect(_udlg.text);
		_udlg.content = jlang_detect(_udlg.content);

		return(_udlg);
	}

