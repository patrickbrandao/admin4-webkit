/*
	Tipo heat

	O calor de cada celula segue a atividade dela (.rate, ou .value se nao houver rate):
	sobe rapido e esfria devagar. Entre uma leitura e outra as faiscas saem ao acaso, na
	frequencia medida de cada celula, reduzida para o mapa todo soltar no maximo 70 por segundo.
*/

	function jheatmap_activity(_map, _i){
		return (_map._use_value ? _map.value[_i] : _map.rate[_i]);
	}

	// Escala de calor. Sem .heat_range vai das celulas calmas (percentil 30) as mais ativas
	// (percentil 97): a celula acende por trabalhar mais que as outras
	function jheatmap_heat_scale(_map){
		var _i, _sorted = [];
		// so .value informado: ele e' a atividade
		_map._use_value = !_map._has_rate;

		_map._activity = 0;
		for(_i=0; _i<_map.count; _i++){
			_sorted.push(jheatmap_activity(_map, _i));
			_map._activity += _sorted[_i];
		}
		if(Array.isArray(_map.heat_range)){
			_map._heat_base = stdlib.tofloat(_map.heat_range[0]);
			_map._heat_size = Math.max(0.0001, stdlib.tofloat(_map.heat_range[1]) - _map._heat_base);
			return;
		}
		_sorted.sort(function(_a, _b){ return _a - _b; });
		_map._heat_base = _sorted[Math.floor(_sorted.length * 0.30)] || 0;
		_map._heat_size = Math.max(1, (_sorted[Math.min(_sorted.length - 1, Math.floor(_sorted.length * 0.97))] || 0) - _map._heat_base);
	}

	function jheatmap_heat_target(_map, _i){
		return Math.min(1, Math.max(0, jheatmap_activity(_map, _i) - _map._heat_base) / _map._heat_size);
	}

	function jheatmap_heat_frame(_map, _step){
		var _ctx = _map._ctx, _grid = _map._grid, _radius = _grid.radius;
		var _up = 1 - Math.exp(-_step / 0.25), _down = 1 - Math.exp(-_step / 1.4), _fade = Math.exp(-_step / 0.28);
		var _chance = (_map.sparks && _step && _map._activity > 0 ? Math.min(1, 70 / _map._activity) * _step : 0);
		var _busy = false;

		for(var _i=0; _i<_map.count; _i++){
			var _target = (_map.kind[_i]===false ? 0 : jheatmap_heat_target(_map, _i));
			var _heat = _map._heat[_i], _spark = _map._spark[_i] * _fade;
			_heat = (_step ? _heat + (_target - _heat) * (_target > _heat ? _up : _down) : _target);
			if(_chance && _map.kind[_i]!==false && Math.random() < jheatmap_activity(_map, _i) * _chance){
				_spark = 1;
				if(_map.ripples && _target > 0.6 && _map._ripples.length < 10 && Math.random() < 0.12) _map._ripples.push({cell: _i, age: 0});
			}
			if(!_step) _spark = 0;
			_map._heat[_i] = _heat;
			_map._spark[_i] = _spark;

			var _light = Math.max(_heat, _spark * 0.9);
			if(_light > 0.01) _busy = true;
			if(_light < 0.04) continue;

			// a celula em brasa; a faisca puxa a cor para o dourado
			var _x = _grid.x[_i], _y = _grid.y[_i];
			var _color = jheatmap_color(0.3 + 0.56 * Math.min(1, _heat + _spark * 0.45));
			_ctx.globalCompositeOperation = 'source-over';
			_ctx.globalAlpha = Math.min(1, _light * 1.15);
			_ctx.fillStyle = _color;
			jheatmap_path(_ctx, _x, _y, _radius * 0.96); _ctx.fill();

			_ctx.globalCompositeOperation = 'lighter';
			if(_spark > 0.3){
				_ctx.globalAlpha = (_spark - 0.3) * 0.8;
				_ctx.fillStyle = jheatmap_color(0.9);
				jheatmap_path(_ctx, _x, _y, _radius * 0.5); _ctx.fill();
			}
			if(_map.glow && _light > 0.5){
				_ctx.globalAlpha = (_light - 0.5) * 0.3;
				_ctx.fillStyle = _color;
				jheatmap_path(_ctx, _x, _y, _radius * 2); _ctx.fill();
			}
		}

		// ondas: contorno que abre e some em 0,9 segundo
		_ctx.globalCompositeOperation = 'lighter';
		_ctx.lineWidth = 1;
		_map._ripples = _map._ripples.filter(function(_ripple){ _ripple.age += _step / 0.9; return (_ripple.age < 1); });
		_map._ripples.forEach(function(_ripple){
			var _rest = 1 - _ripple.age;
			_ctx.globalAlpha = 0.28 * _rest * _rest;
			_ctx.strokeStyle = jheatmap_color(0.7 + 0.16 * _rest);
			jheatmap_path(_ctx, _grid.x[_ripple.cell], _grid.y[_ripple.cell], _radius * (1.1 + _ripple.age * 2.4)); _ctx.stroke();
		});
		_ctx.globalAlpha = 1;
		_ctx.globalCompositeOperation = 'source-over';
		return (_busy || _map._ripples.length > 0 || _map._activity > 0);
	}
