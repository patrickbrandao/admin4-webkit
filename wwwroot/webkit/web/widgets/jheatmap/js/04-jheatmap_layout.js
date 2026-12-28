/*
	Encaixe da colmeia

	Hexagono com a ponta para cima: altura = largura * 1.1547 (2 / raiz de 3).
	Linhas impares avancam meia celula e cada linha sobe 1/4 da altura sobre a anterior.
*/

	// Medidas da colmeia de _count celulas em _width x _height (0 = altura livre)
	function jheatmap_layout(_map, _count, _width, _height){
		var _gap = jheatmap_gap(_map, _width);
		var _columns = _map.columns;

		if(!_columns && _map.cell_size)
			_columns = Math.max(1, Math.floor((_width + _gap) / (_map.cell_size + _gap) - 0.5));
		if(!_columns && !_height)
			_columns = Math.max(1, Math.floor((_width + _gap) / (20 + _gap) - 0.5));
		if(!_columns) _columns = jheatmap_best_columns(_map, _count, _width, _height, _gap);

		var _size = _map.cell_size || jheatmap_cell_width(_columns, _count, _width, _height, _gap);
		var _rows = Math.max(1, Math.ceil(_count / _columns));
		var _tall = _size * 1.1547;
		var _grid = {
			columns: _columns,
			rows: _rows,
			radius: _tall / 2,
			step_x: _size + _gap,
			step_y: _tall * 0.75 + _gap * 0.87,
			x: new Array(_count),
			y: new Array(_count)
		};
		_grid.used_width = Math.min(_columns, _count) * _grid.step_x + jheatmap_overhang(_columns, _count) * _grid.step_x - _gap;
		_grid.used_height = (_rows - 1) * _grid.step_y + _tall;

		// a esquerda, 1px livre para o contorno da primeira coluna
		var _left = (_map.align=='left' ? 1 : (_width - _grid.used_width) / 2) + _size / 2;
		var _top = (_height ? (_height - _grid.used_height) / 2 : 1) + _tall / 2;
		for(var _i=0; _i<_count; _i++){
			var _row = Math.floor(_i / _columns);
			_grid.x[_i] = _left + (_i % _columns) * _grid.step_x + (_row % 2 ? _grid.step_x / 2 : 0);
			_grid.y[_i] = _top + _row * _grid.step_y;
		}
		return _grid;
	}

	// Distancia entre as celulas: 2px nos mapas, proporcional nas celulas grandes
	function jheatmap_gap(_map, _width){
		if(_map.gap >= 0) return _map.gap;
		return (_map.type=='label' ? Math.max(4, _width * 0.01) : 2);
	}

	// Meia celula a mais na largura, se alguma linha recuada for ate a ultima coluna
	function jheatmap_overhang(_columns, _count){
		return (_count >= _columns * 2 ? 0.5 : 0);
	}

	// Maior largura de celula para este numero de colunas, sem passar da altura
	function jheatmap_cell_width(_columns, _count, _width, _height, _gap){
		var _rows = Math.ceil(_count / _columns);
		// 2px livres para o contorno das bordas
		var _size = (_width - 2 + _gap) / (_columns + jheatmap_overhang(_columns, _count)) - _gap;
		if(_height){
			var _limit = (_height - 2 - (_rows - 1) * _gap * 0.87) / ((_rows - 1) * 0.75 + 1) / 1.1547;
			_size = Math.min(_size, _limit);
		}
		return Math.max(1, _size);
	}

	// Numero de colunas que deixa as celulas maiores
	function jheatmap_best_columns(_map, _count, _width, _height, _gap){
		var _best = 0, _best_size = 0;		// qualquer numero de colunas
		var _full = 0, _full_size = 0;		// somente os que fecham o bloco
		for(var _columns=1; _columns<=Math.min(_count, 400); _columns++){
			var _size = jheatmap_cell_width(_columns, _count, _width, _height, _gap);
			if(_size > _best_size + 0.01){ _best = _columns; _best_size = _size; }
			if(_count % _columns == 0 && _size > _full_size + 0.01){ _full = _columns; _full_size = _size; }
		}
		// o bloco fechado vale a pena se nao encolher demais as celulas
		if(_map.block && _full_size >= _best_size * 0.9) return _full;
		return _best || 1;
	}

	// Vertices do hexagono, para o atributo points do SVG
	function jheatmap_points(_x, _y, _radius){
		var _points = [];
		for(var _k=0; _k<6; _k++){
			var _angle = Math.PI / 3 * _k - Math.PI / 2;
			_points.push((_x + Math.cos(_angle) * _radius).toFixed(1) + ',' + (_y + Math.sin(_angle) * _radius).toFixed(1));
		}
		return _points.join(' ');
	}

	// O mesmo hexagono como caminho do canvas
	function jheatmap_path(_ctx, _x, _y, _radius){
		var _half = _radius * 0.866;
		_ctx.beginPath();
		_ctx.moveTo(_x, _y - _radius);
		_ctx.lineTo(_x + _half, _y - _radius / 2);
		_ctx.lineTo(_x + _half, _y + _radius / 2);
		_ctx.lineTo(_x, _y + _radius);
		_ctx.lineTo(_x - _half, _y + _radius / 2);
		_ctx.lineTo(_x - _half, _y - _radius / 2);
		_ctx.closePath();
	}
