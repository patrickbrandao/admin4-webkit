

	// avaliar se um componente button existe
	function ubuttons_checkup(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// verificar se o objeto existe
		if('object'!=typeof(ubuttons_list[_nid])) return(-1);

		// verificar se o DOM existe
		var domid = ubuttons_list[_nid].domid;
		var _obj = stdlib.getdom(domid);
		if(!_obj) return(-2);
	
		// objeto OK e button existe, retornar OK!
		return(true);	
	}

	// avaliar se um componente button existe
	function ubuttons_btn_checkup(_nid, _btn_id){
		if(ubuttons_checkup(_nid)<0) return(-1);
		// verificar se o objeto botao existe na lista
		if('object'!=typeof(ubuttons_list[_nid].menu)) return(-2);
		if('object'!=typeof(ubuttons_list[_nid].menu[_btn_id])) return(-3);

		// verificar se o DOM existe
		var domid = ubuttons_list[_nid].menu[_btn_id].domid;
		var _obj = stdlib.getdom(domid);
		if(!_obj) return(-4);
	
		// objeto OK e button existe, retornar OK!
		return(true);	
	}

	// destruir ativamente componente ubuttons
	function ubuttons_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(ubuttons_list[_nid])){ ubuttons_clean(); return false; }
		if(stdlib.getdom(ubuttons_list[_nid].domid)) stdlib.set_html(ubuttons_list[_nid].domid, '');
		ubuttons_list[_nid] = false;
		ubuttons_clean();
		return true;
	}

	// destruir/desalocar slot ubutton
	function ubuttons_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in ubuttons_list){
			if('object'!=typeof(ubuttons_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(ubuttons_list[_nid].domid)){
				ubuttons_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) ubuttons_list = {};
	}


	// Reiniciar lista vazia na ausencia de componentes
	function ubuttons_cleanup(_nid){
		if(!stdlib.objcountobj(ubuttons_list)) ubuttons_list = {};
	}




