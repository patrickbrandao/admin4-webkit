// Validacao de valores e limpeza de mapas


	// Categoria valida: inteiro de 0 em diante, ou false (celula vazia)
	function jheatmap_sanity_kind(_kind){
		if(_kind===false || _kind===null || _kind==='') return false;
		_kind = parseInt(_kind, 10);
		return (_kind >= 0 ? _kind : false);
	}

	// Lista de medidas. O ujson_encode() do PHP envia listas como objeto: {0: a, 1: b}
	function jheatmap_sanity_list(_list){
		if(Array.isArray(_list)) return _list;
		if(!_list || 'object'!=typeof(_list)) return false;
		return Object.keys(_list).map(function(_key){ return _list[_key]; });
	}

	function jheatmap_sanity_number(_number){
		_number = parseFloat(_number);
		return (isFinite(_number) ? _number : 0);
	}

	// O mapa existe e o elemento dele esta na pagina?
	function jheatmap_checkup(_nid){
		var _map = jheatmap_component_get(_nid);
		return !!(_map && stdlib.getdom(_map.domid));
	}

	// Esquecer o mapa, parando animacao, requisicoes e cronometros
	function jheatmap_clean(_xid){
		var _nid = stdlib.importxid(_xid);
		var _map = jheatmap_component_get(_nid);
		if(!_map) return false;
		jheatmap_stop(_map);
		jheatmap_unwatch_size(_map);
		if(_map._hit_timer) window.clearTimeout(_map._hit_timer);
		// cancelar em silencio: o abort() nao deve ser tratado como resposta com erro
		if(_map.xhttp) _map.xhttp.onreadystatechange = null;
		cm_engine_stop(_nid, 'jheatmap');
		cm_engine_untimer(_nid, 'jheatmap');
		delete jheatmap_list[_nid];
		return true;
	}

	// Remover o mapa da pagina e da memoria
	function jheatmap_destroy(_xid){
		var _map = jheatmap_component_get(stdlib.importxid(_xid));
		if(!_map) return false;
		stdlib.set_html(_map.domid, '');
		return jheatmap_clean(_map.nid);
	}

	// Descartar mapas cujo elemento foi removido da pagina
	function jheatmap_cleanup(){
		for(var _nid in jheatmap_list){
			if(!jheatmap_checkup(_nid)) jheatmap_clean(_nid);
		}
	}
