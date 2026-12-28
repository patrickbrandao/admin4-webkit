// Animacao: um canvas sobre as celulas e um laco de quadros que para quando nada se move


	// O usuario pediu menos movimento no sistema?
	function jheatmap_still(){
		return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
	}

	// Preparar o canvas para as medidas atuais. O calor sobrevive se a quantidade for a mesma
	function jheatmap_canvas_up(_map, _canvas, _width, _height){
		_map._ctx = false;
		if(!_canvas) return;
		var _ratio = Math.min(2, window.devicePixelRatio || 1);
		// sobra em volta, para o halo e as ondas nao serem cortados na borda
		var _bleed = (_map.type=='heat' ? 16 : 0);
		_canvas.width = Math.round((_width + _bleed * 2) * _ratio);
		_canvas.height = Math.round((_height + _bleed * 2) * _ratio);
		_canvas.style.cssText = 'left:-' + _bleed + 'px;top:-' + _bleed + 'px;width:' + (_width + _bleed * 2) + 'px;height:' + (_height + _bleed * 2) + 'px;';
		_map._ctx = _canvas.getContext('2d');
		_map._ctx.setTransform(_ratio, 0, 0, _ratio, _bleed * _ratio, _bleed * _ratio);
		_map._bleed = _bleed;
		_map._width = _width;
		_map._height = _height;
		_map._ripples = [];
		if(_map._heat.length!=_map._grid.x.length){
			_map._heat = []; _map._spark = [];
			for(var _i=0; _i<_map._grid.x.length; _i++){ _map._heat.push(0); _map._spark.push(0); }
		}
	}

	// Ligar a animacao, se ela estiver parada
	function jheatmap_kick(_map){
		if(!_map._ctx) return;
		if(jheatmap_still()){
			jheatmap_frame(_map, 0);
			return;
		}
		if(_map._raf) return;
		_map._last = performance.now();
		_map._raf = requestAnimationFrame(function(_now){ jheatmap_loop(_map, _now); });
	}

	function jheatmap_stop(_map){
		if(_map._raf) cancelAnimationFrame(_map._raf);
		_map._raf = 0;
	}

	function jheatmap_loop(_map, _now){
		_map._raf = 0;
		// mapa removido, substituido ou oculto (guia fechada): parar
		if(jheatmap_list[_map.nid]!==_map || !_map._ctx || !_map._ctx.canvas.isConnected) return;
		if(!_map._ctx.canvas.clientWidth) return;

		var _step = (_now - _map._last) / 1000;
		var _busy = true;
		if(_step >= (_map.type=='field' ? jheatmap_global.frame_field : jheatmap_global.frame_heat)){
			_map._last = _now;
			_busy = jheatmap_frame(_map, Math.min(_map.type=='field' ? 1 : 0.1, _step));
		}
		if(_busy) _map._raf = requestAnimationFrame(function(_next){ jheatmap_loop(_map, _next); });
	}

	// Desenhar um quadro, _step segundos depois do anterior (0 = quadro parado).
	// Retorna true enquanto houver o que mover
	function jheatmap_frame(_map, _step){
		_map._ctx.clearRect(-_map._bleed, -_map._bleed, _map._width + _map._bleed * 2, _map._height + _map._bleed * 2);
		switch(_map.type){
			case 'heat': return jheatmap_heat_frame(_map, _step);
			case 'sweep': return jheatmap_sweep_frame(_map, _step);
			case 'field': return jheatmap_field_frame(_map, _step);
		}
		return false;
	}

	// Cor da brasa para um calor de 0 a 1
	function jheatmap_color(_heat){
		var _scale = jheatmap_global.heat_scale;
		var _i = 1;
		_heat = Math.min(1, Math.max(0, _heat));
		while(_i < _scale.length - 1 && _scale[_i][0] < _heat) _i++;
		var _from = _scale[_i-1], _to = _scale[_i];
		return jheatmap_rgb(jheatmap_mix(_from[1], _to[1], (_heat - _from[0]) / (_to[0] - _from[0])));
	}

	function jheatmap_mix(_from, _to, _part){
		return _from.map(function(_value, _k){ return Math.round(_value + (_to[_k] - _value) * _part); });
	}

	function jheatmap_rgb(_color){
		return 'rgb(' + _color.join(',') + ')';
	}
