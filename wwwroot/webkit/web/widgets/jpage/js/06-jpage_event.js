
// Eventos do paginador


	function jpage_click(_xid, _to_page){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jpage_list[_nid])) return(false);

		// alterar pagina
		var _from_page = stdlib.unlink(jpage_list[_nid].page);
		_to_page = stdlib.toint(_to_page);
		
		// evento onclick
		var _do = true;
		if('function'==typeof(jpage_list[_nid].onclick)){
			var _r = jpage_list[_nid].onclick(_nid, _to_page, _from_page);
			if('boolean'==typeof(_r)) _do = (_r);
		}
		if(!_do) return false;

		// catalogar alteracao
		jpage_list[_nid].page = _to_page;
		
		// re-imprimir paginador
		jpage_update(_nid);	
	}