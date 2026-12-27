
S = svglib = {

	// Funcoes de desenho rapido, linha vertical, retorna HTML da linha
	draw_vline2: function(_id, _class, _a_x, _a_y, _b_x, _b_y){
		var _html = '';

		// Mover para ponto inicial
		var _mpath = 'M ' + _a_x + "," + _a_y;
		// Mover para um ponto 10% abaixo
		var _p1_x = _a_x - (_b_x - _a_x) * 0.05;
		var _p1_y = _a_y + (_b_y - _a_y) * 0.55;
		_mpath += ' C ' + _p1_x + ' ' + _p1_y;
		// Mover para um ponto 10% acima do fim
		var _p2_x = _b_x - (_b_x - _a_x) * 0.05;
		var _p2_y = _b_y - (_b_y - _a_y) * 0.55;
		_mpath += ' ' + _p2_x + ' ' + _p2_y;
		// Ponto final
		_mpath += ' ' + _b_x + " " + _b_y;
		_html += '<path id="'+_id+'" class="'+_class+'" d="' + _mpath + '"></path>';

		// Pontos medios
		// _html += '<circle cx="'+_p1_x+'" cy="'+_p1_y+'" fill="#f09" r="4"></circle>';
		// _html += '<circle cx="'+_p2_x+'" cy="'+_p2_y+'" fill="#cc5" r="4"></circle>';

		// // Ponto inicial e final
		// _html += '<circle cx="'+_a_x+'" cy="'+_a_y+'" r="4"></circle>';
		// _html += '<circle cx="'+_b_x+'" cy="'+_b_y+'" r="4"></circle>';

		return _html;
	}

};

