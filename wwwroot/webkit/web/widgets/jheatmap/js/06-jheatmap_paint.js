// Desenho das celulas (SVG)


	// Mostrar o estado atual. Chamada a cada mudanca de dados ou de tamanho
	function jheatmap_render(_map){
		jheatmap_put(_map, 'legend', jheatmap_html_legend(_map));
		jheatmap_put(_map, 'notes', jheatmap_html_notes(_map));

		var _area = stdlib.getdom(_map._dom + '_area');
		if(!_area) return false;
		if(_map._waiting && !_map.count){
			_area.innerHTML = jheatmap_wait_html();
			_map._key = '';
			return true;
		}
		// aba ou janela oculta: o observador de tamanho chama de novo quando ela aparecer
		if(!jheatmap_draw(_map, _area)) return false;
		jheatmap_paint(_map, _area);
		jheatmap_kick(_map);
		return true;
	}

	// Escrever no elemento somente o que mudou
	function jheatmap_put(_map, _part, _html){
		var _dom = stdlib.getdom(_map._dom + '_' + _part);
		if(!_dom || _dom._jheatmap===_html) return;
		_dom.innerHTML = _html;
		_dom._jheatmap = _html;
	}

	// Montar as celulas, se a quantidade ou o tamanho mudou
	function jheatmap_draw(_map, _area){
		var _width = _area.clientWidth;
		var _height = (_map.height=='auto' ? 0 : _area.clientHeight);
		if(!_width || (!_height && _map.height!='auto')) return false;

		var _key = _map.type + '|' + _map.count + '|' + _width + 'x' + _height;
		if(_map.type=='label') _key += '|' + JSON.stringify(_map.cells);
		if(_key==_map._key) return true;
		_map._key = _key;

		// a primeira pintura aparece pronta; so as mudancas seguintes sao suavizadas
		_area.classList.remove('jheatmap_eased');

		if(_map.type=='pattern'){
			_area.innerHTML = jheatmap_pattern_html(_map, _width, _height || 240);
			return true;
		}
		if(_map.type=='field'){
			_height = _height || 240;
			_map._grid = jheatmap_field_layout(_map, _width, _height);
			_area.innerHTML = '<canvas></canvas>';
		}else{
			_map._grid = jheatmap_layout(_map, _map.count, _width, _height);
			if(!_height) _height = Math.ceil(_map._grid.used_height + 2);
			_area.innerHTML = (_map.type=='label' ? jheatmap_html_labels(_map, _width, _height) : jheatmap_html_cells(_map, _width, _height));
			if(_map.type=='heat' || _map.type=='sweep') _area.appendChild(document.createElement('canvas'));
		}
		if(_map.height=='auto') _area.style.height = _height + 'px';
		jheatmap_canvas_up(_map, _area.querySelector('canvas'), _width, _height);

		requestAnimationFrame(function(){
			requestAnimationFrame(function(){ _area.classList.add('jheatmap_eased'); });
		});
		return true;
	}

	// Aplicar cor, brilho e contorno. So toca no que mudou: sao centenas de elementos
	function jheatmap_paint(_map, _area){
		if(_map.type=='label' || _map.type=='field' || _map.type=='pattern') return;
		var _cells = _area.firstChild.childNodes;
		var _list = (_map.type=='split' ? jheatmap_split(_map) : _map.kind);
		var _glow = jheatmap_glow(_map);
		var _kinds = {};

		for(var _i=0; _i<_cells.length; _i++){
			var _number = _list[_i];
			var _css = 'jheatmap_off', _fill = '', _stroke = '', _opacity = '';
			if(_number!==false){
				var _kind = _kinds[_number] || (_kinds[_number] = jheatmap_kind(_map, _number));
				_css = 'jheatmap_on';
				_fill = jheatmap_fill(_number);
				if(_map.type=='split'){
					_css += ' jheatmap_flat';
				}else{
					if(_kind.solid) _css += ' jheatmap_flat'; else _opacity = _glow(_i);
					if(_kind.hollow) _css += ' jheatmap_hollow';
					if(_kind.hollow && _kind.color) _stroke = _fill;
					if(_kind.mark && _map.rate[_i] > 0){ _css += ' jheatmap_mark'; _stroke = ''; }
				}
			}
			var _cell = _cells[_i];
			if(_cell.getAttribute('class')!=_css) _cell.setAttribute('class', _css);
			if(_cell.getAttribute('fill')!=_fill) _cell.setAttribute('fill', _fill);
			if(_cell.style.stroke!=_stroke) _cell.style.stroke = _stroke;
			// diferenca que o olho nao ve: nao reiniciar a suavizacao por ela
			var _now = _cell.style.fillOpacity;
			if(_now!=_opacity && (_now=='' || _opacity=='' || Math.abs(_now - _opacity) >= 0.02)) _cell.style.fillOpacity = _opacity;
		}
	}

	// Cor da categoria. As que o estilo e o usuario nao definem usam a primeira
	function jheatmap_fill(_number){
		return 'var(--jheatmap-k' + _number + ', var(--jheatmap-k0))';
	}

	// Funcao que calcula a opacidade de uma celula pela intensidade
	function jheatmap_glow(_map){
		var _range = (Array.isArray(_map.opacity) ? _map.opacity : (jheatmap_global.opacity[_map.type] || [0.3, 1]));
		var _scale = _map.value_scale;
		// no tipo heat a referencia e' a celula tipica (a mediana), nao um valor fixo
		if(_map.type=='heat'){
			var _sorted = _map.value.slice().sort(function(_a, _b){ return _a - _b; });
			_scale = (_sorted[_sorted.length >> 1] || 1) * 6;
		}
		return function(_i){
			var _value = Math.max(0, _map.value[_i]);
			var _level = (_map.value_max > 0 ? Math.min(1, _value / _map.value_max) : 1 - Math.exp(-_value / _scale));
			return String(+(_range[0] + (_range[1] - _range[0]) * _level).toFixed(2));
		};
	}

	// Tipo split: categoria de cada celula. As sobras do arredondamento vao para as
	// maiores fracoes, e a soma da' exatamente o numero de celulas
	function jheatmap_split(_map){
		var _shares = jheatmap_shares(_map);
		var _total = 0, _parts = [], _left = _map.count, _list = [];
		for(var _number in _shares) _total += Math.max(0, stdlib.tofloat(_shares[_number]));
		for(var _number in _shares){
			var _exact = (_total ? Math.max(0, stdlib.tofloat(_shares[_number])) / _total * _map.count : 0);
			_parts.push({number: stdlib.toint(_number), cells: Math.floor(_exact), rest: _exact - Math.floor(_exact)});
			_left -= Math.floor(_exact);
		}
		if(_total)
			_parts.slice().sort(function(_a, _b){ return _b.rest - _a.rest; }).forEach(function(_part){
				if(_left > 0){ _part.cells++; _left--; }
			});
		_parts.forEach(function(_part){ while(_part.cells-- > 0) _list.push(_part.number); });
		while(_list.length < _map.count) _list.push(false);
		return _list;
	}
