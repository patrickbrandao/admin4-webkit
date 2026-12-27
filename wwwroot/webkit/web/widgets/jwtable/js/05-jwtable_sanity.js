/* avaliar sanidade dos tabs e limpar memoria dispensavel */


	// avaliar se um tab existe
	function jwtable_checkup(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);

		// verificar se o objeto existe
		if('object'!=typeof(jwtable_list[_nid])) return(false);

		// verificar se o DOM existe
		var _domid = jwtable_list[_nid].domid;
		var _obj = stdlib.getdom(_domid);
		if(!_obj) return(false);

		// objeto OK e tab existe, retornar OK!
		return(true);	
	}

	// manutençao, destruir slots inutilizados
	function jwtable_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in jwtable_list){
			if('object'!=typeof(jwtable_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(jwtable_list[_nid].domid)){
				jwtable_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) jwtable_list = {};
	}

	// destruir input
	function jwtable_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jwtable_list[_nid])){ jwtable_clean(); return false; }
		if(stdlib.getdom(jwtable_list[_nid].domid)){
			// destruir
			stdlib.set_html(jwtable_list[_nid].domid, '');
			stdlib.css(jwtable_list[_nid].domid, '');
			stdlib.style(jwtable_list[_nid].domid, '');
		}
		jwtable_list[_nid] = false;
		jwtable_clean();
		return true;
	}



	// Reiniciar lista vazia na ausencia de componentes
	function jwtable_cleanup(_nid){
		if(!stdlib.objcountobj(jwtable_list)) jwtable_list = {};
	}



