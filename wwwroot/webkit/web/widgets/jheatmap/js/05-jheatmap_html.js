// Geracao do HTML


	// Moldura do mapa. A colmeia e' desenhada depois, com a largura real (jheatmap_draw)
	function jheatmap_html(_map){
		var _css = 'jheatmap jheatmap_' + _map.style + ' jheatmap_type_' + _map.type + ' jheatmap_legend_' + _map.legend;
		if(_map.frame) _css += ' jheatmap_frame';
		if(_map.height=='100%') _css += ' jheatmap_fill';
		if(_map.height===0) _css += ' jheatmap_flatbar';
		if('function'==typeof(_map.oncellclick)) _css += ' jheatmap_click';

		// cores escolhidas pelo usuario
		var _colors = '';
		if(_map.kinds && 'object'==typeof(_map.kinds))
			for(var _number in _map.kinds)
				if(_map.kinds[_number] && _map.kinds[_number].color)
					_colors += '--jheatmap-k' + stdlib.toint(_number) + ':' + stdlib.attr_escape(_map.kinds[_number].color) + ';';

		var _height = ('number'==typeof(_map.height) ? ' style="height:' + _map.height + 'px;"' : '');
		var _html = '<div class="' + _css + '" id="' + _map._dom + '" style="' + _colors + '">';
		_html += '<div class="jheatmap_title" id="' + _map._dom + '_title">' + jheatmap_html_title(_map) + '</div>';
		_html += '<div class="jheatmap_legend" id="' + _map._dom + '_legend"></div>';
		_html += '<div class="jheatmap_area" id="' + _map._dom + '_area"' + _height + '></div>';
		_html += '<div class="jheatmap_notes" id="' + _map._dom + '_notes"></div>';
		return _html + '</div>';
	}

	function jheatmap_html_title(_map){
		if(!_map.title && !_map.subtitle) return '';
		return _map.title + (_map.subtitle ? '<span>' + _map.subtitle + '</span>' : '');
	}

	function jheatmap_html_notes(_map){
		if(!_map.note && !_map.note_right) return '';
		return '<span>' + jlang_detect(_map.note) + '</span><span>' + jlang_detect(_map.note_right) + '</span>';
	}

	// Celulas em SVG. Cor, brilho e contorno sao aplicados por jheatmap_paint()
	function jheatmap_html_cells(_map, _width, _height){
		var _grid = _map._grid;
		var _html = '<svg width="' + _width + '" height="' + _height + '" viewBox="0 0 ' + _width + ' ' + _height + '" aria-hidden="true">';
		for(var _i=0; _i<_map.count; _i++)
			_html += '<polygon data-cell="' + _i + '" points="' + jheatmap_points(_grid.x[_i], _grid.y[_i], _grid.radius) + '"/>';
		return _html + '</svg>';
	}

	// Celulas grandes, com marcador, nome e valor. Proporcoes para um hexagono de raio 187
	function jheatmap_html_labels(_map, _width, _height){
		var _grid = _map._grid;
		var _unit = _grid.radius / 187;
		var _html = '<svg width="' + _width + '" height="' + _height + '" viewBox="0 0 ' + _width + ' ' + _height + '">';
		_html += '<defs><linearGradient id="' + _map._dom + '_ember" x1="0" y1="0" x2="1" y2="1">';
		_html += '<stop offset="0" stop-color="#FFC566"/><stop offset=".55" stop-color="#F2662B"/><stop offset="1" stop-color="#C9461C"/></linearGradient></defs>';
		for(var _i=0; _i<_map.count; _i++){
			var _cell = (_map.cells && _map.cells[_i] ? _map.cells[_i] : {});
			var _x = _grid.x[_i], _y = _grid.y[_i];
			var _label = String('undefined'==typeof(_cell.label) ? '' : _cell.label);
			var _text = String('undefined'==typeof(_cell.text) ? '' : _cell.text);
			var _dot = '';
			if(_cell.active) _dot = 'url(#' + _map._dom + '_ember)';
			else if(_map.kinds && _map.kinds[_map.kind[_i]]) _dot = jheatmap_fill(_map.kind[_i]);

			_html += '<g data-cell="' + _i + '" class="jheatmap_big' + (_cell.active ? ' jheatmap_active' : '') + '">';
			_html += '<polygon class="jheatmap_shape" stroke-width="' + (_unit * (_cell.active ? 6 : 4)).toFixed(2) + '" points="';
			_html += jheatmap_points(_x, _y, _grid.radius - _unit * 3) + '"/>';
			_html += '<polygon class="jheatmap_dot"' + (_dot ? ' style="fill:' + _dot + ';"' : '') + ' points="' + jheatmap_points(_x, _y - 40 * _unit, 18 * _unit) + '"/>';
			_html += jheatmap_html_text('jheatmap_name', _x, _y + 25 * _unit, _label, 34 * _unit, 0.56, _grid.radius);
			_html += jheatmap_html_text('jheatmap_text', _x, _y + 60 * _unit, _text, 28 * _unit, 0.62, _grid.radius);
			_html += '</g>';
		}
		return _html + '</svg>';
	}

	// Texto centrado que diminui para caber no hexagono. _ratio: largura media da letra
	function jheatmap_html_text(_css, _x, _y, _text, _size, _ratio, _radius){
		if(_text=='') return '';
		_size = Math.min(_size, _radius * 1.55 / (_text.length * _ratio));
		return '<text class="' + _css + '" x="' + _x.toFixed(1) + '" y="' + _y.toFixed(1) + '" font-size="' + _size.toFixed(1) + '" text-anchor="middle">' + stdlib.html_escape(_text) + '</text>';
	}

	// Tres hexagonos em onda: espera por dados
	function jheatmap_wait_html(_label){
		var _hex = '<svg viewBox="0 0 8 8" aria-hidden="true"><polygon points="4,0 7.46,2 7.46,6 4,8 .54,6 .54,2"/></svg>';
		return '<span class="jheatmap_wait" role="img" aria-label="' + stdlib.attr_escape(_label || jlang('loading')) + '">' + _hex + _hex + _hex + '</span>';
	}


// Legenda


	// Valor de cada categoria: informado em .shares ou contado nas celulas
	function jheatmap_shares(_map){
		if(_map.shares && 'object'==typeof(_map.shares)) return _map.shares;
		var _shares = {};
		if(_map.type=='split') return _shares;
		if(_map.kinds && 'object'==typeof(_map.kinds)) for(var _number in _map.kinds) _shares[_number] = 0;
		for(var _i=0; _i<_map.count; _i++)
			if(_map.kind[_i]!==false) _shares[_map.kind[_i]] = (_shares[_map.kind[_i]] || 0) + 1;
		return _shares;
	}

	function jheatmap_html_legend(_map){
		if(_map.legend=='none' || !_map.legend || !_map.kinds) return '';
		var _shares = jheatmap_shares(_map);
		var _total = 0, _items = [];
		for(var _number in _shares) _total += Math.max(0, stdlib.tofloat(_shares[_number]));

		for(var _number in _map.kinds){
			var _kind = jheatmap_kind(_map, _number);
			if(!_kind.label || !_kind.legend) continue;
			var _known = ('undefined'!=typeof(_shares[_number]) && _shares[_number]!==null && _shares[_number]!==false);
			var _share = (_known ? stdlib.tofloat(_shares[_number]) : 0);
			var _percent = (_total ? _share * 100 / _total : 0);
			var _text = '-';
			if(_known && _total) _text = ('function'==typeof(_map.legend_format) ? _map.legend_format(stdlib.toint(_number), _share, _percent) : jheatmap_percent(_percent));
			_items.push({
				percent: _percent,
				number: stdlib.toint(_number),
				name: jheatmap_html_swatch(_map, _number, _kind) + '<span>' + _kind.label + '</span>',
				text: '<b>' + _text + '</b>'
			});
		}

		var _html = '';
		if(_map.legend=='bar'){
			_html += '<div class="jheatmap_bar">';
			for(var _i=0; _i<_items.length; _i++) _html += '<i style="width:' + _items[_i].percent.toFixed(2) + '%;background:' + jheatmap_fill(_items[_i].number) + ';"></i>';
			_html += '</div>';
		}
		for(var _i=0; _i<_items.length; _i++){
			var _first = (_map.legend=='inline' && !_i);
			_html += '<div class="jheatmap_item' + (_first ? ' jheatmap_first' : '') + '">';
			_html += (_first ? _items[_i].text + '<em>' + _items[_i].name + '</em>' : '<em>' + _items[_i].name + '</em>' + _items[_i].text) + '</div>';
		}
		return _html;
	}

	// Porcentagem com uma casa, no separador decimal do idioma
	function jheatmap_percent(_percent){
		return stdlib.number_format(_percent, 1, (String(lang.dict).substr(0,2)=='pt' ? ',' : '.'), '') + '%';
	}

	// Amostra de cor: cheia ou vazada, como a celula no mapa
	function jheatmap_html_swatch(_map, _number, _kind){
		var _flat = (_map.type=='split' || !_kind.hollow);
		return '<svg class="jheatmap_swatch' + (_flat ? '' : ' jheatmap_hollow') + '" viewBox="0 0 9 10" aria-hidden="true">'
			+ '<polygon points="4.5,.6 8.4,2.8 8.4,7.2 4.5,9.4 .6,7.2 .6,2.8" style="' + (_flat ? 'fill' : 'stroke') + ':' + (_flat || _kind.color ? jheatmap_fill(stdlib.toint(_number)) : 'var(--jheatmap-swatch)') + ';"/></svg>';
	}
