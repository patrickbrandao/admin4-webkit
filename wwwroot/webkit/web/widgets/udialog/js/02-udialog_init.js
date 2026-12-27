/*

	sistema de janelas modais
	
	
	<div> (div mestre container id udialog)
		<div></div> (div da pelicula)
		<div></div> (div da janela com opcoes)
	</div>

*/

	// função construtora do grid
	function udialog(_sid, _options){
		// adaptacao de formato
		// 1: _sid, _options
		// 2: _options
		if('object'==typeof(_sid)){
			// formato 2
			_options = (_sid);
			_sid = '';
		}else
			// formato 1
			_options = (_options);
		//-
		if(_sid=='') _sid = 'udlg'+stdlib.rrandom(1000,9990);

		/* importar objeto: propriedades */
		_options.sid = _sid;
		var _udialog = udialog_properties(_sid, _options);
		var _nid = _udialog.nid;
		
		// definir ordem de exibicao
		_udialog.order = (udialog_order++);

		/* limpar caso atual esteja em uso e exportar como GLOBAL */
		udialog_list[_nid] = _udialog; _udialog = false;

		if(udialog_list[_nid].clear){
			udialog_clear(_nid);
		}else
			// verificar se ja esta aberto alguma dialog
			// (a que esta sumindo no fade ja foi fechada: nao conta, ou a fila pararia nela)
			if(udialog_status() && !udialog_is_closing())
				// nao sobrepor, enfileirar
				return(_nid);
			//-
		//-
		
		// recriar pelicula (cancelando o fade pendente da udialog anterior)
		udialog_stop_fade();
		stdlib.domdelete('udialog');

		// anexar estrutura ao documento
		var _body = document.getElementsByTagName('body')[0];
		var xdiv = document.createElement('div');

		// criar tag e colocar html nela ou preencher janela existente
		var xdiv = document.createElement('div');

		/* preencher atributos */
		xdiv.setAttribute('id', 'udialog');
		xdiv.setAttribute('class', udialog_style_class(udialog_list[_nid].style));
		
		/* porfim, inserir html da dialog */
		xdiv.innerHTML = udialog_build(_nid);

		/* afiliar janela a DOM wide */
		_body.appendChild(xdiv);

		// definir tamanho do programador
		stdlib.style(udialog_list[_nid].sid, { width: udialog_list[_nid].width, height: udialog_list[_nid].height });
		

		// click menu
		var _click = eval("(function(A,B,C){udialog_click("+_nid+",A,B,C);})");

		// MENU
		if(udialog_list[_nid].count_menu){
			//stdlib.logit("COUNT MENU");
			var _bnid = ubuttons(udialog_list[_nid].ubtn_sid, {
				domid: 'udialog_controls_menu',
				style: udialog_list[_nid].ubtn_style,
				onclick: _click,
				menu: udialog_list[_nid].menu
			});
			udialog_list[_nid].ubtn_nid = _bnid;
		}

		// EXTRA
		if(udialog_list[_nid].count_extra){
			//stdlib.logit("COUNT MENU EXTRA");
			var _bnid = ubuttons(udialog_list[_nid].ubtnextra_sid, {
				domid: 'udialog_controls_extra',
				style: udialog_list[_nid].ubtn_style,
				onclick: _click,
				menu: udialog_list[_nid].extra
			});
			udialog_list[_nid].ubtnextra_nid = _bnid;
		}

		// preenchimento de conteudo
		var _cof = typeof(udialog_list[_nid].content);
		var _h = false;
		switch(_cof){
			case 'function':
				// conteudo gerado por funcao do programador
				_h = udialog_list[_nid].content(_nid);
				if('string'!=typeof(_h)) _h = false;
				break;
			case 'object':
				// objeto como conteudo, repassar para uajax
				udialog_list[_nid].content.domid = 'udialog_content';
				udialog_list[_nid].content.datatype = 'text';
				udialog_list[_nid].content.agent = 'udialog';
				udialog_list[_nid].content_uajax_nid = uajax('udialog_content_uajax', udialog_list[_nid].content);
				_h = true;
				break;
			case 'string':
				_h = stdlib.trim(udialog_list[_nid].content);
				if(_h=='') _h = false;
				break;
		}
		// caso _h seja string enfim, preencher no conteudo
		if('boolean'==typeof(_h) && _h) _h = '<div class="'+stdlib.icon_class('gif-wait-border', 'sm')+'" style="background-repeat: no-repeat; height: 18px; line-height: 18px; padding-left: 18px;">'+jlang('loading')+'...</div>';

		// jogar na udialog se alguma string foi objetida em _h
		if('string'==typeof(_h)) stdlib.set_html('udialog_content',  _h);
	
		// VARIAVEL GLOBAL - armazenar SID da janale aberta
		udialog_sid = udialog_list[_nid].sid;
		
		// posicionar no centro
		udialog_repos();

		// executar evento de pos construçao
		if('function'==typeof(udialog_list[_nid].onbuild))
			udialog_list[_nid].onbuild(_nid);
		//-

		// jogar foco no botao de OK nos tipos de botao simples
		// - info
		// - alert
		// - error
		// - fatal
		// - confirm
		if(udialog_list[_nid].count_menu===1) switch(udialog_list[_nid].type){
			case 'info':
			case 'alert':
			case 'error':
			case 'fatal':
			case 'confirm':
				//stdlib.setfocus(udialog_list[_nid].menu_default_btn_id);
				// ubtn_alert_tickets_ubtn_default_ok
				// ubtn_alert_tickets_ubtn_default_ok
				var _btnid = 'ubtn_'+udialog_list[_nid].sid+'_ubtn_default_ok';
				stdlib.setfocus(_btnid);
				//stdlib.logit(_btnid);
				//stdlib.logit(udialog_list[_nid].menu_default_btn_id);
		}

		return(_nid);
	}


	// Obter objeto do componente
	function udialog_component_get(_nid){
		if('object'==typeof(udialog_list[_nid])) return udialog_list[_nid];
		return false;
	}

	
	// realocar janela para centraliza-la
	function udialog_repos(){
		if(!stdlib.getdom(udialog_sid)) return(false);
		var _nid = stdlib.str2number(udialog_sid);
		
		// ajustar margens negativas para centralização perfeita
		var _sizes = stdlib.getdomsize(udialog_sid);
		var _mleft = -1 * (_sizes.width / 2);
		var _mtop = -1 * (_sizes.height / 2);

		// aplicar margens
		stdlib.style(udialog_list[_nid].sid, {marginleft: _mleft, margintop: _mtop});
		
		return(true);
	}

	// funcao padrao de retorno (vazia para manter callback)
	function udialog_reply(_nid, _json){
		return false;
	}
	
	
	// chamada de interval/timeout
	function udialog_inside_clear(_k, _s){udialog_clear(_k, _s);}

	// limpar todas as udialogs e remover tudo
	function udialog_clear(_keep, _sleep){
		if('number'!=typeof(_sleep)) _sleep = 0;
		if('number'!=typeof(_keep)) _keep = 0;

		// esperar para limpeza
		if(_sleep){
			if(udialog_globals._js_sleep) window.clearTimeout(udialog_globals._js_sleep);
			if(_sleep<500) _sleep = _sleep*1000;
			udialog_globals._js_sleep = window.setTimeout(function(){ udialog_inside_clear(_keep, 0); }, _sleep);

			return;
		}

		// fechar gentilmente primeiro
		var _c = 0;
		for(var _idx_nid in udialog_list){
			if(_idx_nid==_keep) continue;
			if('object'==typeof(udialog_list[_idx_nid])){
				// - evento onclose
				if('function'==typeof(udialog_list[_idx_nid].onclose))
					udialog_list[_idx_nid].onclose(_idx_nid);
				//-

				// destruir componentes
				udialog_drop(_idx_nid);
				_c++;
			}
			// zerar slot
			udialog_list[_idx_nid] = false;
		}
		
		// apagar todos os slots vazios
		if(!_keep) udialog_list = {};
		
		return(_c);
	}


	// fechar udialog
	function udialog_close(_xid){
		var _nid = stdlib.importxid(_xid);
		
		if(!udialog_checkup(_nid)){
			if(!stdlib.isfalse(udialog_list[_nid])) udialog_list[_nid] = false;
			return(false);
		}
		
		// realmente fechar?
		var _close = true;
		
		// 1 - evento onclose
		if('function'==typeof(udialog_list[_nid].onclose)){
			var _close = udialog_list[_nid].onclose(_nid);
			if('boolean'!=typeof(_close)) _close = true;
		}
		// programador cancelou fechamento
		if(!_close) return(false);
		
		// 2 - destrui slot
		udialog_destroy(_nid);
		
	}

	// Funcoes de chamada rapida
	function udialog_fast(_type, _title, _text, _content, _icon){
		if('undefined'==typeof(_type)) _type = 'info';
		if('undefined'==typeof(_title)) _title = '';
		if('undefined'==typeof(_text)) _text = '';
		if('undefined'==typeof(_content)) _content = '';
		if('undefined'==typeof(_icon)) _icon = '';
		udialog('udialog_alert', {
			type: _type, clear: true, icon: _icon,
			title: _title, text: _text, content: _content,
		});
	}
	// Funcoes rapidas
	function udialog_alert(_title, _text, _content, _icon){
		udialog_fast('alert', _title, _text, _content, _icon);
	}
	function udialog_info(_title, _text, _content, _icon){
		udialog_fast('info', _title, _text, _content, _icon);
	}
	function udialog_fatal(_title, _text, _content, _icon){
		udialog_fast('fatal', _title, _text, _content, _icon);
	}
	function udialog_error(_title, _text, _content, _icon){
		udialog_fast('error', _title, _text, _content, _icon);
	}
	function udialog_banner(_title, _text, _content, _icon){
		udialog_fast('banner', _title, _text, _content, _icon);
	}
	function udialog_denied(_title, _text, _content){
		udialog_fast('fatal', _title, _text, _content, 'fingerpring-round');
	}


	





















