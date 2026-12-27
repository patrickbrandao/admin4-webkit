/* funcao de inicio do componente */


	function unotify(_usid, _input_config){

		// importar objeto: propriedades
		var _properties = unotify_properties(_usid, _input_config);
		var _nid = _properties.nid;
		// instalar
		unotify_install();

		// limpar slot caso atual esteja em uso
		unotify_clean(_nid);


		// caso propriedade seja boolean false, ordem para remover componente
		if('boolean'==typeof(_input_config)) return(0);


		// instalar novo componente
		unotify_list[_nid]=_properties; _properties = false;
		
		// padronizar queue hospedada no componente
		unotify_queue_format(_nid);

		// dar partida
		unotify_start(_nid);
	}


	// Obter objeto do componente
	function unotify_component_get(_nid){
		if('object'==typeof(unotify_list[_nid])) return unotify_list[_nid];
		return false;
	}

	// Funcao vazia para callback
	function unotify_reply(_nid, _json){
		return false;
	}

	// ocultar/exibir icone
	function unotify_show(_xid, _hide_show){
		var _nid = _xid;
		if('string' == typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object' != typeof(unotify_list[_nid])) return(false);

		// padrao - setar automatico
		var _show = -1;
		
		// caso parametro informado, travar no desejado
		if('boolean'==typeof(_hide_show) || 'number'==typeof(_hide_show))_show = (_hide_show?1:0);
		
		// definir no objeto
		unotify_list[_nid].show = _show;
		
		// sincronizar exibicao
		unotify_hideshow(_nid);
		
		return(true);
	}

	// exibir todos os icones
	function unotify_showall(_hide_show){
		
		// padrao - setar automatico
		var _show = -1;
		var _nid;

		// caso parametro informado, travar no desejado
		if('boolean'==typeof(_hide_show) || 'number'==typeof(_hide_show))_show = (_hide_show?1:0);
		
		for(_nid in unotify_list){
			if('object'!=typeof(unotify_list[_nid])) continue;
			
			// definir propriedade
			unotify_list[_nid].show = _show;
			
			// atualizar status de exibicao
			unotify_hideshow(_nid);
		}

		
	}

	// iniciar componente registrado na barra
	function unotify_start(_nid){


		// deletar DOM caso exista
		stdlib.domdelete(unotify_list[_nid].domid);
		// inserir DOM
		var _xdiv = document.createElement('div');
		if(!_xdiv || _xdiv == null) return false;

		// id
		_xdiv.setAttribute('id', unotify_list[_nid].domid);

		// colar eventos
		var _evs = {
			0: 'onclick',
			1: 'onmouseover',
			2: 'onmousedown',
			3: 'onmouseout',
			4: 'onmouseup',
			5: 'ondblclick'
		};
		var _ev;
		var _obj = unotify_list[_nid];
		for(_ev in _obj)
			if('function'==typeof(_obj[_ev]))
				_xdiv.setAttribute(_ev, "unotify_event(" + _nid + ", '"+_ev+"');");
		
		// click na linha
		/*
		if('function'==typeof(unotify_list[_nid].onclick))
			_xdiv.setAttribute("onclick", "unotify_event(" + _nid + ", 'onclick');");

		if('function'==typeof(unotify_list[_nid].onmouseover))
			_xdiv.setAttribute("onmouseover", "unotify_event(" + _nid + ", 'onmouseover');");

		if('function'==typeof(unotify_list[_nid].onmousedown))
			_xdiv.setAttribute("onmousedown", "unotify_event(" + _nid + ", 'onmousedown');");

		if('function'==typeof(unotify_list[_nid].onmouseout))
			_xdiv.setAttribute("onmouseout", "unotify_event(" + _nid + ", 'onmouseout');");

		if('function'==typeof(unotify_list[_nid].onmouseup))
			_xdiv.setAttribute("onmouseup", "unotify_event(" + _nid + ", 'onmouseup');");

		if('function'==typeof(unotify_list[_nid].ondblclick))
			_xdiv.setAttribute("ondblclick", "unotify_event(" + _nid + ", 'ondblclick');");
		*/
	
		// classe / icone
		_xdiv.setAttribute('class', 'unotify_item sm-icon '+stdlib.icon_class(unotify_list[_nid].icon, unotify_list[_nid].icon_prefix));

		// title
		if(unotify_list[_nid].tips!='') _xdiv.setAttribute('title', unotify_list[_nid].tips);

		// inserir na tag mestre dos itens
		var _ngid = document.getElementById('unotify');
		if(_ngid) _ngid.appendChild(_xdiv);

		// iniciar animacao de icone blink
		if(unotify_list[_nid].blink) anim.blink(unotify_list[_nid].domid, {});

		// sincronizar avisos de itens
		unotify_queue_counter(_nid);


	}


	// instalador
	function unotify_install(){
		if(!unotify_globals.install){
			unotify_globals.install = true;
			
			// adicionar a body	
			// criar div do menu
			var _body = document.getElementsByTagName('body')[0];
			var _xdiv = document.createElement('div');
		
			// inserir html da janela ja com medidas e posicoes preparadas, variaveis novas na lista
			//_xdiv.innerHTML = '<div id="unotify_group"></div>';
	
			// preencher atributos
			_xdiv.setAttribute('id', 'unotify');
			_xdiv.setAttribute('class', 'unotify unotify_'+unotify_globals.style);
		
			// afiliar janela a DOM wide
			_body.appendChild(_xdiv);			
		}
	}






