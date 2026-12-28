// Tipos sem dados: campo de pedra (field) e malha de fundo (pattern)


	// Colunas de pedra vistas de cima, ate passar das bordas
	function jheatmap_field_layout(_map, _width, _height){
		var _size = _map.cell_size || 32.9;
		var _radius = _size / 1.732;
		var _grid = {radius: _radius, columns: 0, rows: 0, x: [], y: [], tone: [], emblem: []};
		var _tones = jheatmap_global.stone.base;
		for(var _y=0; _y<_height+_radius; _y+=_radius*1.5){
			var _column = 0;
			for(var _x=(_grid.rows % 2 ? _size / 2 : 0); _x<_width+_size; _x+=_size){
				_grid.x.push(_x);
				_grid.y.push(_y);
				_grid.tone.push(_tones[(_grid.rows * 7 + _column * 13) % _tones.length]);
				_column++;
			}
			_grid.rows++;
		}
		if(_map.emblem){
			// a celula mais proxima do centro e as seis vizinhas
			var _center = jheatmap_nearest(_grid, _width / 2, _height * 0.44);
			_grid.emblem.push(_center);
			for(var _k=0; _k<6; _k++)
				_grid.emblem.push(jheatmap_nearest(_grid, _grid.x[_center] + Math.cos(Math.PI / 3 * _k) * _size, _grid.y[_center] + Math.sin(Math.PI / 3 * _k) * _size));
		}
		_map._flares = {};
		_map._time = _map._time || 0;
		return _grid;
	}

	function jheatmap_nearest(_grid, _x, _y){
		var _best = 0, _distance = Infinity;
		for(var _i=0; _i<_grid.x.length; _i++){
			var _dx = _grid.x[_i] - _x, _dy = _grid.y[_i] - _y;
			if(_dx * _dx + _dy * _dy < _distance){ _distance = _dx * _dx + _dy * _dy; _best = _i; }
		}
		return _best;
	}

	function jheatmap_field_frame(_map, _step){
		var _ctx = _map._ctx, _grid = _map._grid, _stone = jheatmap_global.stone;
		_map._time += _step;

		// a faixa de luz cruza na diagonal
		var _span = _map._width + _map._height;
		var _position = ((_map._time / Math.max(1, _map.band_time) + 0.3) % 1) * (_span + 600) - 300;
		if(!_step) _position = _span * 0.35;

		// de vez em quando uma coluna acende e esfria em 9 segundos, no maximo 5 ao mesmo tempo
		var _lit = 0;
		for(var _cell in _map._flares){
			if(_map._time - _map._flares[_cell] >= 9) delete _map._flares[_cell]; else _lit++;
		}
		if(_map.flares && _step && _lit < 5 && Math.random() < 0.64 * _step){
			var _new = Math.floor(Math.random() * _grid.x.length);
			if(_grid.emblem.indexOf(_new) < 0) _map._flares[_new] = _map._time;
		}

		for(var _i=0; _i<_grid.x.length; _i++){
			var _far = _grid.x[_i] + _grid.y[_i] - _position;
			var _color = jheatmap_mix(_grid.tone[_i], _stone.light, Math.exp(-(_far * _far) / 80000) * 0.7);
			if(_grid.emblem.indexOf(_i) >= 0) _color = jheatmap_mix(_color, _stone.emblem, 0.75);
			if('undefined'!=typeof(_map._flares[_i])){
				var _heat = 1 - (_map._time - _map._flares[_i]) / 9;
				if(_heat > 0.7) _color = jheatmap_mix(_stone.hot[1], _stone.hot[2], (_heat - 0.7) / 0.3);
				else _color = jheatmap_mix(_color, _heat > 0.35 ? _stone.hot[1] : _stone.hot[0], Math.min(1, _heat / 0.35));
			}
			if(_i===_grid.emblem[0]) _color = _stone.hot[1];
			_ctx.fillStyle = jheatmap_rgb(_color);
			jheatmap_path(_ctx, _grid.x[_i], _grid.y[_i], _grid.radius - 1.2); _ctx.fill();
		}
		return true;
	}


	// Malha de contornos, desenhada uma vez: quem repete o desenho e' o proprio SVG
	function jheatmap_pattern_html(_map, _width, _height){
		var _w = _map.cell_size || 24.25;
		var _r = _w / 1.732;
		var _id = _map._dom + '_grid';
		var _html = '<svg class="jheatmap_mesh" width="' + _width + '" height="' + _height + '" aria-hidden="true"><defs>';
		_html += '<pattern id="' + _id + '" width="' + _w + '" height="' + (_r * 3).toFixed(3) + '" patternUnits="userSpaceOnUse">';
		_html += '<polygon points="' + jheatmap_points(_w / 2, _r, _r) + '"/><polygon points="' + jheatmap_points(0, _r * 2.5, _r) + '"/><polygon points="' + jheatmap_points(_w, _r * 2.5, _r) + '"/>';
		_html += '</pattern></defs><rect width="100%" height="100%" fill="url(#' + _id + ')"/>';

		// celulas acesas: espalhadas por uma sequencia fixa, iguais a cada desenho
		var _columns = Math.floor(_width / _w), _rows = Math.floor(_height / (_r * 1.5));
		for(var _i=1; _i<=stdlib.toint(_map.lights); _i++){
			var _column = Math.floor(((_i * 0.618) % 1) * _columns), _row = Math.floor(((_i * 0.414) % 1) * _rows);
			_html += '<polygon class="jheatmap_light" points="' + jheatmap_points(_w / 2 + _column * _w + (_row % 2 ? _w / 2 : 0), _r + _row * _r * 1.5, _r - 1) + '"/>';
		}
		_html += '</svg>';
		if(_map.cluster) _html += jheatmap_cluster_html(_map);
		return _html;
	}

	// Grupo de celulas grandes do canto: [coluna, linha, tom] em volta da celula em brasa
	function jheatmap_cluster_html(_map){
		var _cells = [
			[-2, 0, 'm'], [-1, 0, 'd'], [-3, 0, 'd'], [-1.5, 1, 'd'], [-2.5, 1, 'f'], [-0.5, 1, 'm'], [-1.5, -1, 'd'], [-0.5, -1, 'd'], [-2.5, -1, 'f'],
			[0.5, 1, 'd'], [0, 2, 'd'], [-1, 2, 'f'], [1, 2, 'f'], [1, 0, 'd'], [-3.5, 1, 'f'], [-4, 0, 'f'], [-2, 2, 'f'], [0, 0, 'e']
		];
		var _html = '<svg class="jheatmap_cluster" viewBox="0 0 760 480" aria-hidden="true"><defs><linearGradient id="' + _map._dom + '_ember" x1="0" y1="0" x2="1" y2="1">';
		_html += '<stop offset="0" stop-color="#FFC566"/><stop offset=".55" stop-color="#F2662B"/><stop offset="1" stop-color="#C9461C"/></linearGradient></defs>';
		for(var _i=0; _i<_cells.length; _i++){
			var _fill = (_cells[_i][2]=='e' ? ' fill="url(#' + _map._dom + '_ember)"' : '');
			_html += '<polygon class="jheatmap_c' + _cells[_i][2] + '"' + _fill + ' points="' + jheatmap_points(614.8 + _cells[_i][0] * 107.4, 130 + _cells[_i][1] * 93, 58) + '"/>';
		}
		return _html + '</svg>';
	}
