/*
	Tipo sweep

	A faixa acesa desce uma linha por vez e deixa um rastro. Vai mais rapido quanto maior
	for .sweep.speed (escala logaritmica: a volta completa leva de 3,4 a 1,6 segundos) e
	desacelera nas linhas em que a maioria das celulas e' de categoria lenta (.slow).
*/

	function jheatmap_sweep_slow(_map, _row){
		var _columns = _map._grid.columns, _slow = 0;
		for(var _i=_row*_columns; _i<Math.min(_map.count, (_row+1)*_columns); _i++)
			if(_map.kind[_i]!==false && jheatmap_kind(_map, _map.kind[_i]).slow) _slow++;
		return (_slow * 2 > _columns);
	}

	function jheatmap_sweep_frame(_map, _step){
		var _ctx = _map._ctx, _grid = _map._grid, _sweep = _map._sweep, _rows = _grid.rows;
		var _speed = Math.max(1, stdlib.tofloat(_sweep.speed));
		var _period = Math.min(3.4, Math.max(1.6, 3.4 - 0.5 * Math.log(_speed / 25) / Math.LN2));

		var _current = Math.floor(_map._sweep_position) % _rows;
		if(_sweep.active && _step){
			_map._sweep_position += _step * _rows / _period * (jheatmap_sweep_slow(_map, _current) ? 0.3 : 1);
			if(_map._sweep_position >= _rows) _map._sweep_position -= _rows;
			_current = Math.floor(_map._sweep_position) % _rows;
		}

		var _down = 1 - Math.exp(-_step / (_period / _rows * 3.2));	// rastro de poucas linhas
		var _busy = !!_sweep.active;
		for(var _i=0; _i<_map.count; _i++){
			var _behind = _current - Math.floor(_i / _grid.columns);
			if(_behind < 0) _behind += _rows;
			var _target = (_sweep.active && _behind < _sweep.band ? 1 : 0);
			var _heat = _map._heat[_i];
			_heat = (_target > _heat || !_step ? _target : _heat + (_target - _heat) * _down);
			_map._heat[_i] = _heat;
			if(_heat > 0.01) _busy = true;
			if(_heat < 0.04 || _map.kind[_i]===false) continue;

			_ctx.globalAlpha = Math.min(1, _heat * 1.05);
			_ctx.fillStyle = jheatmap_color(0.3 + 0.5 * _heat);
			jheatmap_path(_ctx, _grid.x[_i], _grid.y[_i], _grid.radius * 0.96); _ctx.fill();
			if(_heat > 0.6){
				_ctx.globalAlpha = (_heat - 0.6) * 0.5;
				_ctx.lineWidth = 1;
				_ctx.strokeStyle = jheatmap_color(0.86);
				_ctx.stroke();
			}
		}
		_ctx.globalAlpha = 1;
		return _busy;
	}
