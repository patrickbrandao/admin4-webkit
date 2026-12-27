
// eventos internos -------------------------------------------------------------------------------

	// clique sobre o select
	function uform_select_click(_nid, _set_item){
		if(!uform_select_checkup(_nid)) return;
		var _sid = uform_select_list[_nid].sid;

		// obter valor do item clicado
		var _x = uform_select_itemexist(_nid, _set_item);
		if(stdlib.isfalse(_x)){
			//stdlib.debug("select_click(nid="+_nid+" setitem="+_set_item+") item not exist", true);
			return(false);
		}

		// ordem para executar selecao, que pode ser abortada pelo on-click do programador
		var _do_sel = true;

		// localizar objeto do item
//======================================================================================================

		// se o set-item nao for valido, escolhor o mais quente!
		if(!uform_select_itemexist(_nid, _set_item)) return false;		

		// obter objeto do menu
		var _obj = uform_select_list[_nid].real_menu[_set_item];
		if('object'!=typeof(_obj)) return false;
		_obj = uform_select_obj(_sid, _nid, _set_item, _obj);

//======================================================================================================

		// executar evento do programador
		if('function'==typeof(uform_select_list[_nid].onclick)){
			var _r = uform_select_list[_nid].onclick(_nid, _set_item, _obj, _obj.value);
			if('boolean'==typeof(_r)) _do_sel = _r;
			//stdlib.logit("Internal onclick nid="+_nid+" setitem="+_set_item);
		}
		//stdlib.debug("CLICK nid=["+_nid+"] setitem=["+_set_item+"]", true);

		// executar selecao
		if(_do_sel){
			//stdlib.debug("Select call nid="+_nid+" setitem="+_set_item, true);
			//stdlib.debug("Select item=["+_set_item+"]", true);
			uform_select_select(_nid, _set_item, true);
		}

		// fechar popup anexado ao body no tema minui
		if(uform_is_minui(uform_select_list[_nid].style)){
			uform_select_close(_nid);
		}
	}


	// colocar foco no elemento - subir/descer scroll da lista para manter o elemento no meio da tela
	function uform_select_focus(_xid, _item_id){
		var _nid = stdlib.importxid(_xid);
		if(!uform_select_checkup(_nid)) return;

		// numero de itens
		var _count = uform_select_list[_nid].count;
		if(!_count) return;

		// obter o numero de indice do item
		var _onumber = 0;

		for(var _mnu_key in uform_select_list[_nid].real_menu)
			if(_mnu_key==_item_id){
				// achei
				_onumber = uform_select_list[_nid].real_menu[_mnu_key].onumber;
				break;
			}
		//-

		// item nao encontrado
		if(!_onumber) return;
		
		// descobrir height do elemento domid .menu_inside_id
		var _m = stdlib.getdommetrics(uform_select_list[_nid].menu_inside_id);
		var _imenu = stdlib.getdom(uform_select_list[_nid].menu_inside_id);
		var _total_height = _m.sheight;
		if(!_total_height) return;
		var _item_height = _total_height / _count;
		var _focus_scroll = Math.ceil(_item_height * _onumber) - (_item_height*3);
	
		_imenu.scrollTop = _focus_scroll;

		// selecionar item
		if(uform_select_list[_nid].hotselect && uform_select_list[_nid].hotchange)
			uform_select_select(_nid, _item_id, true);
		//-

	}


	// eventos disparados pelo usuario
	function uform_select_mouseover(_nid){
		if(!uform_select_checkup(_nid)) return;

		// interromper fechamento automatico
		uform_select_list[_nid].autoclose_status = 2;
		uform_select_list[_nid].down_close = 0;
	}
	// usuario retirou o mouse do select, contabilizar tempo para fechar automaticamente
	function uform_select_mouseout(_nid){
		if(!uform_select_checkup(_nid)) return;

		uform_select_list[_nid].autoclose_status = 1;
		uform_select_list[_nid].down_close = 1;
	}
	function uform_select_mousemove(_nid){
		if(!uform_select_checkup(_nid)) return;

		uform_select_list[_nid].down_close = 0;
		// interromper fechamento automatico
		//uform_select_list[_nid].autoclose_status = 0;
	}




	// fechamento por mouse-down fora do select
	function uform_select_mousedown_close(){
		var _nid;
		for(_nid in uform_select_list) if(uform_select_list[_nid].down_close) uform_select_close(_nid);
	}

	// iniciar cronometro para fechar select
	// funcoes de fechamento automatico
	function uform_select_timeout_stop(_nid){
		if(uform_select_list[_nid].autoclose_interval) clearInterval(uform_select_list[_nid].autoclose_interval);
		uform_select_list[_nid].autoclose_interval = 0;
		uform_select_list[_nid].autoclose_status = 0;
	}
	function uform_select_timeout_start(_nid){
		// forçar zerar intervalo
		if(uform_select_list[_nid].autoclose_interval) clearInterval(uform_select_list[_nid].autoclose_interval);
		uform_select_list[_nid].autoclose_interval = 0;	
		// iniciar status de fechamento ativo
		uform_select_list[_nid].autoclose_status = 1;
		uform_select_list[_nid].autoclose_interval = window.setTimeout(function(){ uform_select_autoclose_timeout(_nid); }, uform_select_list[_nid].autoclose_timeout);
	}
	// fechar menu por timeout
	function uform_select_autoclose_timeout(_nid){
		if(uform_select_list[_nid].autoclose_status) uform_select_close(_nid);
	}

// ------------------------------------------- EVENTOS GLOBAIS -------------------------------

	// evento de click do navegador
	function uform_select_master_click(){
		uform_select_autoclose_all();
	}

	// evento mouse down
	function uform_select_master_down(){
		//uform_select_autoclose_timeout();
		//stdlib.debug("global down", true);
		uform_select_mousedown_close();
	}

	// capturar tecla precionada
	function uform_select_master_keydown(_keycode){
		
		// nao ha como armazenar o nid da select no evento, portanto,
		// o ultimo select envolvido nos eventos sera armazenado na varivel uform_select_lastnid
		if(!uform_select_lastnid) return;
		var _nid = uform_select_lastnid;
		if('object'!=typeof(uform_select_list[_nid])) return;
		
		// select nao esta aberta para selecao, abortar indexacao de foco
		if(!uform_select_list[_nid].menuopen) return;
		
		// Fazer a magia acontecer:
		
		// Usuario teclou ENTER
		if(_keycode===13){
			var _hotidx = uform_select_list[_nid].hotidx;
			if(_hotidx!='') uform_select_click(_nid, _hotidx);
			return;
		}
		
		// filtrar de 32 a 126 apenas, que sao teclas de elementos do indice
		if(_keycode >= 32 && _keycode <= 126){
			var _chr = String.fromCharCode(_keycode);
	
			// obter item que representa a letra digitada
			
			if('object'==typeof(uform_select_list[_nid].charlinks) && 'undefined' != typeof(uform_select_list[_nid].charlinks[_chr])){
				
				var _it = uform_select_list[_nid].charlinks[_chr];
				var _c = _it.count;
				var _m = _c -1;
				var _s = _it.sel;
				var _k = 0;
				if(_s > -1){
					// ja foi selecionado, rotacionar
					if(_s >= _m) _s = 0; else _s++;
				}else _s = 0;
				
				var _v = _it.list[_s];
				//stdlib.logit('NID='+_nid+' :: Char found: '+_chr+ ' C='+_c+' M='+_m+' S='+_s+' K='+_k);
				
				// selecionar chave e preencher no valor fixo da select
				uform_select_focus(_nid, _v);
				
				
				// salvar ultimo indice usado, apagar classe para impedir selecao multipla visual
				var _hidx = uform_select_list[_nid].hotidx;
				uform_select_list[_nid].hotidx = _v;
				if(_hidx != '')
					stdlib.css('uform_select_'+uform_select_list[_nid].sid+'_opt_'+_hidx, 'uform_select_option');
				//-
				uform_select_list[_nid].charlinks[_chr].sel = _s;
				
				// alterar classe
				stdlib.css('uform_select_'+uform_select_list[_nid].sid+'_opt_'+_v, 'uform_select_option uform_select_option_hotselected');
				
				//- Antiga selecao:
				//- uform_select_focus(_nid, uform_select_list[_nid].charlinks[_chr]);
				
			} // else - letra nao tem elemento na lista de opcoes
		}		
	}
