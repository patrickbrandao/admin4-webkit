
// gerenciamento para fechamento automatico de select



	// fechar select aberto
	function uform_select_close(_nid){
//- stdlib.logit(_nid+" - uform_select_close()");

		var _x = stdlib.getdom(uform_select_list[_nid].menu_id);
		if(_x) stdlib.domdelete(uform_select_list[_nid].menu_id);
		uform_select_list[_nid].menuopen = 0;	
		uform_select_list[_nid].autoclose_status = 0;
		uform_select_timeout_stop(_nid);
	}

	// construir select menu para usuário selecionar
	function uform_select_open(_nid){
//- stdlib.logit(_nid+" - uform_select_open()");

		if('object'!=typeof(uform_select_list[_nid])) return;

		// ignorar click em modo read-only
		if(uform_select_list[_nid].readonly) return;

		// caso exista, destruir
		var _x = stdlib.getdom(uform_select_list[_nid].menu_id);
		uform_select_list[_nid].menuopen = (_x?1:0);
		if(uform_select_list[_nid].menuopen){
			uform_select_close(_nid);
			return(0);
		}
		// fechar outros selects abertos antes de abrir este
		for(var _oid in uform_select_list){
			if(_oid != _nid && uform_select_list[_oid] && uform_select_list[_oid].menuopen){
				uform_select_close(_oid);
			}
		}

		// obter medidas do div principal
		var _pos = stdlib.getabsolutepos(uform_select_list[_nid].domid);
		var _dim = stdlib.getdomsize(uform_select_list[_nid].domid);
		var _is_minui = uform_is_minui(uform_select_list[_nid].style);

		// 2 clicks para fechar!
		uform_select_list[_nid].autoclose_status = 2;

		// nao fechar no click global
		uform_select_list[_nid].down_close = 0;
	
		/* criar div do menu */
		var _masterdom = stdlib.getdom(uform_select_list[_nid].domid);
		var xdiv = document.createElement('div');
		xdiv.setAttribute('id', uform_select_list[_nid].menu_id);

		if(_is_minui){
			var _theme = uform_minui_theme_of(uform_select_list[_nid].domid, uform_select_list[_nid].style);
			xdiv.setAttribute('class', 'uform_selectbox_minui '+_theme+' uform_select_menu');
			xdiv.setAttribute('style', 'position: fixed; z-index: 60000; visibility: hidden;');
		}else{
			xdiv.setAttribute('class', 'uform_selectbox_'+uform_select_list[_nid].style+' uform_select_menu');
			xdiv.setAttribute('style', 'position: absolute;background-color:#F4F4F4; top: 25px; left: 0px; overflow: auto; height: '+uform_select_list[_nid].height+'px;');
		}

		// eventos
		xdiv.onmouseover = function(){ uform_select_mouseover(_nid); };
		xdiv.onmouseout = function(){ uform_select_mouseout(_nid); };
		xdiv.onmousemove = function(){ uform_select_mousemove(_nid); };
		xdiv.onselectstart = function(){ return false; };

		// menu deve ser no minimo do mesmo tamanho do div principal estatico
		var _istyle = '';
		if(_dim.width) _istyle = 'min-width: '+Math.max(_dim.width, _is_minui ? 110 : 0)+'px;';

		// criar componentes html
		xdiv.innerHTML = '<div class="uform_select_inside" id="'+uform_select_list[_nid].menu_inside_id+'" style="'+_istyle+'"></div>';

		// anexar div flutuante (no tema minui vai para o body para nao ser cortado por overflow da wide)
		if(_is_minui){
			document.body.appendChild(xdiv);
		}else{
			_masterdom.appendChild(xdiv);
		}

		// popular menu
		uform_select_fill(_nid);

		// posicionar menu flutuante no tema minui (evita vazar da viewport)
		if(_is_minui && _masterdom && _masterdom.getBoundingClientRect){
			var _rect = _masterdom.getBoundingClientRect();
			var _mw = xdiv.offsetWidth;
			var _mh = xdiv.offsetHeight;
			var _top = _rect.bottom + 4;
			if(_top + _mh > window.innerHeight - 8){
				_top = Math.max(8, _rect.top - _mh - 4);
			}
			var _left = _rect.left;
			if(_left + _mw > window.innerWidth - 8){
				_left = Math.max(8, window.innerWidth - _mw - 8);
			}
			xdiv.style.top = _top + 'px';
			xdiv.style.left = _left + 'px';
			xdiv.style.visibility = 'visible';
		}

		// posicionar
		/*
		// nao precisa mais, somente quando era orientado ao body
		_top = _pos.y + _dim.height;
		_left = _pos.x+1;
		stdlib.style(uform_select_list[_nid].menu_id, {left: _left, top: _top});
		*/

		// marcar como exibido
		uform_select_list[_nid].menuopen = 1;
		
		// exportar nid para enventos externos
		uform_select_lastnid = _nid;
	}


	// fechar todos os menus em modo de fechamento automatico ativo
	function uform_select_autoclose_all(){
//- stdlib.logit("*** - uform_select_autoclose_all()");
		var _nid;
		for(_nid in uform_select_list){
			if(uform_select_list[_nid].menuopen){
				var _x = stdlib.getdom(uform_select_list[_nid].domid);
				var _e = (_x?1:0);
				if(!_e || uform_select_list[_nid].autoclose_status>1){
					uform_select_list[_nid].autoclose_status--;
					continue;
				}
				uform_select_close(_nid);
			}
		}
	}

