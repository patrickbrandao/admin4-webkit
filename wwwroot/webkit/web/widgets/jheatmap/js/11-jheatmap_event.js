// Eventos do mouse, mudanca de tamanho e acontecimentos (jheatmap_hit)


	// Um unico ouvinte por evento, na area do mapa, recriada a cada construcao
	function jheatmap_bind_events(_map){
		var _area = stdlib.getdom(_map._dom + '_area');
		if(!_area) return;
		var _nid = _map.nid;
		_area.onclick = function(_ev){ jheatmap_fire(_nid, jheatmap_cell_of(_ev.target), 'oncellclick'); };
		_area.onmouseover = function(_ev){
			var _index = jheatmap_cell_of(_ev.target);
			if(_index===jheatmap_cell_of(_ev.relatedTarget)) return;
			jheatmap_tip(_nid, _area, _index);
			jheatmap_fire(_nid, _index, 'onmouseover');
		};
		_area.onmouseout = function(_ev){
			var _index = jheatmap_cell_of(_ev.target);
			if(_index!==jheatmap_cell_of(_ev.relatedTarget)) jheatmap_fire(_nid, _index, 'onmouseout');
		};
	}

	// Numero da celula em que esta o elemento html, false se nenhuma
	function jheatmap_cell_of(_element){
		var _dom = (_element && _element.closest ? _element.closest('[data-cell]') : false);
		return (_dom ? stdlib.toint(_dom.getAttribute('data-cell')) : false);
	}

	function jheatmap_fire(_nid, _index, _event_name){
		var _map = jheatmap_component_get(_nid);
		if(!_map || _index===false || 'function'!=typeof(_map[_event_name])) return;
		_map[_event_name](_nid, _index, jheatmap_cell(_nid, _index));
	}

	// Dica da celula sob o mouse
	function jheatmap_tip(_nid, _area, _index){
		var _map = jheatmap_component_get(_nid);
		var _text = '';
		if(_map && _index!==false){
			var _cell = jheatmap_cell(_nid, _index);
			if('function'==typeof(_map.ontip)) _text = _map.ontip(_nid, _index, _cell);
			else if(_map.type!='label') _text = _cell.title || _cell.label;
		}
		if(_text) _area.title = _text; else _area.removeAttribute('title');
	}

	// Redesenhar quando a area mudar de tamanho ou sair de uma guia oculta
	function jheatmap_watch_size(_map){
		jheatmap_unwatch_size(_map);
		var _area = stdlib.getdom(_map._dom + '_area');
		if(!_area || 'function'!=typeof(window.ResizeObserver)) return;
		_map._observer = new ResizeObserver(function(){
			if(jheatmap_list[_map.nid]===_map) jheatmap_render(_map);
		});
		_map._observer.observe(_area);
	}

	function jheatmap_unwatch_size(_map){
		if(_map._observer) _map._observer.disconnect();
		_map._observer = false;
	}


	// Registrar _count acontecimentos (padrao 1) em uma celula. Uma vez por segundo eles
	// viram atividade (.rate) e somam na intensidade (.value), que diminui conforme .decay
	function jheatmap_hit(_xid, _index, _count){
		var _map = jheatmap_obj(_xid);
		_index = stdlib.toint(_index);
		if(!_map || _index < 0 || _index >= _map.count) return false;
		if(!_map._hits) _map._hits = {};
		_map._hits[_index] = (_map._hits[_index] || 0) + ('undefined'==typeof(_count) ? 1 : jheatmap_sanity_number(_count));
		if(!_map._hit_timer) _map._hit_timer = window.setTimeout(function(){ jheatmap_hit_sum(_map); }, 1000);
		return true;
	}

	function jheatmap_hit_sum(_map){
		_map._hit_timer = 0;
		if(jheatmap_list[_map.nid]!==_map || !jheatmap_checkup(_map.nid)) return;
		var _hits = _map._hits || {}, _alive = false;
		_map._hits = false;
		_map._has_rate = true;
		for(var _i=0; _i<_map.count; _i++){
			_map.rate[_i] = _hits[_i] || 0;
			_map.value[_i] = _map.value[_i] * _map.decay + _map.rate[_i];
			if(_map.value[_i] < 0.05) _map.value[_i] = 0;
			if(_map.value[_i] || _map.rate[_i]) _alive = true;
		}
		jheatmap_heat_scale(_map);
		jheatmap_render(_map);
		// continuar enquanto houver brilho para apagar
		if(_alive && !_map._hit_timer) _map._hit_timer = window.setTimeout(function(){ jheatmap_hit_sum(_map); }, 1000);
	}
