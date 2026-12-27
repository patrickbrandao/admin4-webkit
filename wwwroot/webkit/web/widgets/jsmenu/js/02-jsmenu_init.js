// funções de startup do menu

/* gerenciamento de tarefas */

	// função construtora do tab
	function jsmenu(_sid, _options){
		// instalar eventos
		jsmenu_install();

		/* efetuar manutenção dos menu abandonados antes de registrar o novo tab */
		jsmenu_cleanup();

		/* importar objeto: propriedades */
		var _jsmenu = jsmenu_properties(_sid, _options);
		var jsmenu_nid = _jsmenu.nid;

		/* limpar caso atual esteja em uso e exportar como GLOBAL */
		jsmenu_destroy(jsmenu_nid);
		jsmenu_list[jsmenu_nid] = _jsmenu; _jsmenu=false;

		/* preparar css do estilo */
		var _style = 'jsmenu';
		var _jst = jsmenu_list[jsmenu_nid].style;
		var _is_minui = (_jst=='minui' || _jst=='minui-light' || _jst=='minui-dark');
		if(jsmenu_list[jsmenu_nid].module=='calendar') _style='jsmenu_calendar';
		if(jsmenu_list[jsmenu_nid].module=='color') _style='jsmenu jsmenu_color';
		if(_is_minui){
			var _mtheme = 'minui_light';
			if(_jst=='minui-dark'){
				_mtheme = 'minui_dark';
			}else if(_jst=='minui' && jsmenu_list[jsmenu_nid].position!='mouse'){
				var _pel = stdlib.getdom(jsmenu_list[jsmenu_nid].position);
				while(_pel && _pel.nodeType===1){
					var _pcn = ' ' + (_pel.className || '') + ' ';
					if(_pcn.indexOf(' minui_dark ')>=0 || _pcn.indexOf(' wide_style_sblack ')>=0 || _pcn.indexOf(' wide_style_xblack ')>=0){
						_mtheme = 'minui_dark';
						break;
					}
					if(_pcn.indexOf(' minui_light ')>=0 || _pcn.indexOf(' wide_style_swhite ')>=0 || _pcn.indexOf(' wide_style_xwhite ')>=0){
						_mtheme = 'minui_light';
						break;
					}
					_pel = _pel.parentNode;
				}
			}
			_style += ' jsmenu_minui ' + _mtheme;
		}else if(_jst!=''){
			_style+=' jsmenu_'+_jst;
		}

		/* obter posicao inicial do menu */
		var _pos = stdlib_mouse.getPos();
		//stdlib_mouse.debug();
		var _top = _pos.cy-1;
		var _left = _pos.cx-1;
		var _floattype = 'fixed';
		//stdlib.debug("Top: ["+_top+"] Left: ["+_left+"]", true);

		if(jsmenu_list[jsmenu_nid].position!='mouse'){
			/* obter posicao do DOMID */
			var _pdom = stdlib.getdom(jsmenu_list[jsmenu_nid].position);
			if(_is_minui && _pdom && _pdom.getBoundingClientRect){
				var _pr = _pdom.getBoundingClientRect();
				_top = _pr.top;
				_left = _pr.left;
				var _dim = {width: _pr.width, height: _pr.height};
			}else{
				_pos = stdlib.getabsolutepos(jsmenu_list[jsmenu_nid].position);
				var _dim = stdlib.getdomsize(jsmenu_list[jsmenu_nid].position);
				_top = _pos.y;
				_left = _pos.x;
			}

			// posicionamento horizontal
			switch(jsmenu_list[jsmenu_nid].align){
				case 'right':
					// obter largura do alvo e incrementar ao x
					_left+=_dim.width;
					break;

				case 'center':
					// obter largura do alvo e incrementar sua metade
					var _center = (_dim.width?(_dim.width/2):0);
					_left+=_center;
					break;
				// alinhamento padrao é a esquerda do alvo
			}
			
			// posicionamento vertical
			switch(jsmenu_list[jsmenu_nid].valign){
				case 'middle':
					// obter altura total e usar metade disso
					var _middle_h = (_dim.height?(_dim.height/2):0);
					_top+=_middle_h;
					break;

				case 'bottom':
					// obter altura total e incrementar
					var _h = _dim.height;
					_top+=_h;
					break;
				// alinhamento padrao é a esquerda do alvo
			}
		
			
		}
		
		/* criar div do menu */
		var _body = document.getElementsByTagName('body')[0];
		var _xdiv = document.createElement('div');
		_xdiv.setAttribute('id', jsmenu_list[jsmenu_nid].domid);
		_xdiv.setAttribute('class', _style);
		_xdiv.setAttribute('style', 'top: '+(_top)+"px; position: "+_floattype+"; left: "+(_left)+"px; z-index: 59000;");

		// eventos
		_xdiv.onmouseover = function(){ jsmenu_master_mouseover(jsmenu_nid); };
		_xdiv.onmouseout = function(){ jsmenu_master_mouseout(jsmenu_nid); };
		_xdiv.onmousemove = function(){ jsmenu_master_mousemove(jsmenu_nid); };
		_xdiv.onselectstart = function(){ return false; };
		_body.appendChild(_xdiv);

		/* preenchimento baseado no tipo */
		switch(jsmenu_list[jsmenu_nid].module){
			case 'menu':
				switch(jsmenu_list[jsmenu_nid].loadmethod){
					case 'list':
						// construir tab
						jsmenu_build(jsmenu_nid);
						break;
					case 'json':
						// iniciar motor remoto
						cm_engine_play(jsmenu_nid, 'jsmenu');
						break;
				}
				break;

			case 'calendar':
				jsmenu_build_calendar(jsmenu_nid);
				break;

			case 'color':
				jsmenu_build_color(jsmenu_nid);
				break;
		}
		return(jsmenu_nid);
	}

	// Obter propriedade do slider
	function jsmenu_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jsmenu_list[_nid])) return false;
		var _obj = jsmenu_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}



	// Obter objeto do componente
	function jsmenu_component_get(_nid){
		if('object'==typeof(jsmenu_list[_nid])) return jsmenu_list[_nid];
		return false;
	}


	// construir menu
	function jsmenu_build(_nid){
		if(!_nid||'object'!=typeof(jsmenu_list[_nid])){
			alert("jsmenu_build: fatal error, no nid found:"+_nid); return(false);
		}

		// construir inicial de menu
		if(!jsmenu_list[_nid].startup){
			//stdlib.debug("Start building", true);
			/* ativar flag de construção finalizada para impedir reconstrução */
			jsmenu_list[_nid].startup = 1;
		}

		// preparar dados de menu disponiveis
		jsmenu_sync_menu(_nid);

		// preencher menu
		jsmenu_load_menu(_nid);

		// colocar auto-close ativo, sera desativado se o usuario interagir com o menu
		jsmenu_list[_nid].autoclose_status = 2;

		//stdlib.debug("jsmenu_build() DONE NID: "+_nid, true);
	}


	/* limpar tab e os dados armazenados e imprimir o tab limpo */
	function jsmenu_flush(_nid){
		/* limpar toda a memoria que contem registros */
		jsmenu_list[_nid].menu = {};
		jsmenu_list[_nid].menu_count = 0;
		jsmenu_list[_nid].text = false;
		jsmenu_list[_nid].json = false;

		/* reconstruir tab sem os dados */
		//stdlib.debug("FLUSH! call jsmenu_build("+_nid+")", true);
		jsmenu_build(_nid);
		
	}

	/* recarregar informacoes no tab */
	function jsmenu_refresh(_nid){
		/* preenchimento baseado no tipo */
		switch(jsmenu_list[_nid].loadmethod){
			case 'list':
				// re-construir tab
				jsmenu_build(_nid);
				break;
			case 'json':
				// recarregar motor remoto
				cm_engine_play(_nid, 'jsmenu');
				break;
		}
	}


	// instalar jsmenu nos eventos do navegador
	function jsmenu_install(){
		if(!jsmenu_global._installed){
			jsmenu_global._installed=true;
			stdlib_mouse.slots_click[2] = jsmenu_master_click;
		}
	}
