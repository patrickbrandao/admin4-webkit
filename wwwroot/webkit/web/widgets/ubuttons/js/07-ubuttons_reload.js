

	// alterar status global dos botoes
	function ubuttons_status(_xid, _status){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(ubuttons_list[_nid])) return false;

		// status de nao-inteferencia caso omitido
		if('undefined'==typeof(_status)) _status = -1;

		// salvar no componente
		ubuttons_list[_nid].status = _status;
		
		// reconstruir botoes
		ubuttons_build(_xid);
	}

	// alterar apenas um butao
	function ubuttons_setstatus(_xid, _btn_id, _status){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(ubuttons_list[_nid])) return false;
		if('object'!=typeof(ubuttons_list[_nid].menu)) return false;
		if('object'!=typeof(ubuttons_list[_nid].menu[_btn_id])) return false;

		// status de nao-inteferencia caso omitido
		if('undefined'==typeof(_status)) _status = 'enabled';
		if( stdlib.isbool(_status) || stdlib.isnumber(_status) ) _status = (_status ? 'enabled' : 'disabled');
		switch(_status){
			case 'default':
			case 'enabled':
			case 'disabled':
			case 'cancel':
				break;
			case 0:
			case false:
				_status = 'disabled';
				break;
			default:
			case true:
				_status = 'enabled';
				break;
		}

		// salvar no componente
		ubuttons_list[_nid].menu[_btn_id].status = _status;
		
		// reconstruir botoes
		ubuttons_build(_xid);
		
		return true;
	}




/* recarregar/atualizar botao */
	function ubuttons_btn_reload(_xid, _btn_id, _replaceobj){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);


		if(!ubuttons_btn_checkup(_nid, _btn_id)<0) return(-1);
		var _sid = ubuttons_list[_nid].sid;

		// atualizar botao interno
		if('object'==typeof(_replaceobj)){
			var _idx;
			var _obj = ubuttons_list[_nid].menu[_btn_id];
			if('object'!=typeof(_obj)) _obj = {};
			for(_idx in _replaceobj) _obj[_idx] = _replaceobj[_idx];
			// sanatizar opcoes e importar
			ubuttons_list[_nid].menu[_btn_id] = ubuttons_button_properties(_btn_id, _obj, _sid);
			//stdlib.debug(stdlib.debugobj(_obj), true);
		}
		// reimprimir barra de botoes
		ubuttons_build(_nid);
	
	}
