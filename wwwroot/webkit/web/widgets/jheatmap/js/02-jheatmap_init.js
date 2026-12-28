// Criacao, consulta e atualizacao do mapa


	// Criar mapa dentro do elemento _sid (ou _config.domid)
	function jheatmap(_sid, _config){
		// descartar mapas cujo elemento sumiu da pagina
		jheatmap_cleanup();

		var _map = jheatmap_properties(_sid, _config);
		var _nid = _map.nid;

		// substituir mapa anterior de mesmo id
		jheatmap_clean(_nid);
		jheatmap_list[_nid] = _map;

		jheatmap_build(_map);
		if(_map.loadmethod=='json') jheatmap_remote_up(_nid);
		return _nid;
	}

	// Construir a moldura (titulo, legenda, area do mapa e rodape) e desenhar
	function jheatmap_build(_map){
		if(!stdlib.set_html(_map.domid, jheatmap_html(_map))) return false;
		_map._key = '';
		jheatmap_bind_events(_map);
		jheatmap_watch_size(_map);
		jheatmap_render(_map);
		if('function'==typeof(_map.onload)) _map.onload(_map.nid);
		return true;
	}

	// Trocar os dados: somente o que vier em _data muda
	function jheatmap_set(_xid, _data){
		var _map = jheatmap_obj(_xid);
		if(!_map || !_data || 'object'!=typeof(_data)) return false;
		jheatmap_import_data(_map, _data);
		_map._waiting = false;
		jheatmap_render(_map);
		return true;
	}

	// Trocar as medidas de uma celula. Objeto parcial: o que nao vier permanece
	function jheatmap_set_cell(_xid, _index, _cell){
		var _map = jheatmap_obj(_xid);
		_index = stdlib.toint(_index);
		if(!_map || _index < 0 || _index >= _map.count || !_cell || 'object'!=typeof(_cell)) return false;
		if(_map.cells){
			_map.cells[_index] = _map.cells[_index] || {};
			jheatmap_import(_map.cells[_index], _cell);
		}
		if('undefined'!=typeof(_cell.kind)) _map.kind[_index] = jheatmap_sanity_kind(_cell.kind);
		if('undefined'!=typeof(_cell.value)) _map.value[_index] = jheatmap_sanity_number(_cell.value);
		if('undefined'!=typeof(_cell.rate)) _map.rate[_index] = jheatmap_sanity_number(_cell.rate);
		// nome, valor escrito e destaque fazem parte do html das celulas grandes
		if(_map.type=='label') _map._key = '';
		jheatmap_render(_map);
		return true;
	}

	// Mudar opcoes e redesenhar. Os dados atuais permanecem, se nao vierem outros
	function jheatmap_refresh(_xid, _config){
		var _map = jheatmap_obj(_xid);
		if(!_map) return false;
		if(_config && 'object'==typeof(_config)){
			jheatmap_import(_map, _config);
			jheatmap_normalize(_map, _config);
			jheatmap_import_data(_map, _config);
		}
		jheatmap_stop(_map);
		jheatmap_build(_map);
		if(_map.loadmethod=='json') jheatmap_remote_up(_map.nid);
		return true;
	}


	// Objeto do componente pelo _nid (usado pelo barramento cm_*)
	function jheatmap_component_get(_nid){
		if(jheatmap_list[_nid] && 'object'==typeof(jheatmap_list[_nid])) return jheatmap_list[_nid];
		return false;
	}

	// Objeto do mapa, somente se ele ainda estiver na pagina
	function jheatmap_obj(_xid){
		var _nid = stdlib.importxid(_xid);
		if(!jheatmap_checkup(_nid)) return false;
		return jheatmap_list[_nid];
	}

	// Dados de uma celula: as medidas atuais + o que o usuario colocou em .cells
	function jheatmap_cell(_xid, _index){
		var _map = jheatmap_obj(_xid);
		if(!_map || !(_index >= 0 && _index < _map.count)) return false;
		var _cell = {};
		if(_map.cells) jheatmap_import(_cell, _map.cells[_index]);
		_cell.index = _index;
		_cell.kind = _map.kind[_index];
		_cell.value = _map.value[_index];
		_cell.rate = _map.rate[_index];
		return _cell;
	}
