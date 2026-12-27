

	// Funcoes para trabalhar mais rapido com CANVAS
	libcanvas = {};

	// Ajuste do CANVAS
	// On high resolution devices like e.g. 4k screens where
	// the page is not rendered 1:1 but instead shown scaled,
	// the renderd lines look bad if they had been rendered 1:1.
	// Fix this by scaling the whole canvas.
	libcanvas.fix_pixel_ratio = function(_dom_id){

		// Obter DOM do canvas pelo ID
		var _dom_canvas = document.getElementById(_dom_id);
		// Erro 1: DOM nao existe
		if(!_dom_canvas) return 1;

		// Obter contexto 2d
		var _ctx = _dom_canvas.getContext('2d');
		// Erro 2: context nao existe
		if (!_ctx) return 2;

		// Obter RATIO do dispositivo
		var _pixel_ratio_device = window.devicePixelRatio || 1;

		// Obter RADIO do navegador
		var _pixel_ratio_backing = _ctx.webkitBackingStorePixelRatio ||
								_ctx.mozBackingStorePixelRatio ||
								_ctx.msBackingStorePixelRatio ||
								_ctx.oBackingStorePixelRatio ||
								_ctx.backingStorePixelRatio || 1;

		// Obter escala real ajustada para o dispositivo
		var _ratio = _pixel_ratio_device / _pixel_ratio_backing;

		if (_pixel_ratio_device !== _pixel_ratio_backing) {
			// Obter tamanho atual
			var _width_old = _dom_canvas.width;
			var _height_old = _dom_canvas.height;

			// Ajustar canvas
			_dom_canvas.width = _width_old * _ratio;
			_dom_canvas.height = _height_old * _ratio;

			// Ajustar estilo
			_dom_canvas.style.width = _width_old + 'px';
			_dom_canvas.style.height = _height_old + 'px';

			// Ajustar contexto
			_ctx.scale(_ratio, _ratio);
		}

		return 0;
	}

	// Desenhar linha com ponta afinada (ponteira)
	libcanvas.render_pointer = function (_ctx, _args){
		var _stdargs = {
			xmin: 0, ymin: 0,
			x1: 0, y1: 0,
			x2: 0, y2: 0,
			width: 0,
			bgcolor: '',
			brcolor: '', brwidth: 1
		};
		var _param = stdlib.objjoin(_args, _stdargs);
		var x1 = _param.x1;
		var x2 = _param.x2;
		var y1 = _param.y1;
		var y2 = _param.y2;
		var _width = _param.width;

		// Ajustes de X e Y
		var _adjx = (_param.xmin + _param.brwidth);
		var _adjy = (_param.ymin + _param.brwidth);

		var _cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			},
			2: {
				x: _adjx + x2,
				y: _adjy + y2
			},
			3: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			},
			4: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			5: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}
		};
		// Ajustes de desenho
		_ctx.fillStyle = _param.bgcolor;
		_ctx.lineWidth = _param.brwidth;
		_ctx.strokeStyle = _param.brcolor;
		// Passar linha nos pontos
		_ctx.beginPath();
		libcanvas.trace_points( _ctx, _cords);
		_ctx.fill();
		_ctx.stroke();
		// // Desenhar linha com ponteira
		// _ctx.fillStyle = _param.bgcolor;
		// _ctx.beginPath();
		// _ctx.moveTo(_cords[0].x - _param.xmin + _param.brwidth, _cords[0].y - _param.ymin + _param.brwidth);
		// for (var a in _cords) _ctx.lineTo(_cords[a].x - _param.xmin + _param.brwidth, _cords[a].y - _param.ymin + _param.brwidth);
		// _ctx.fill();
		// // Fechar borda
		// _ctx.lineWidth = _param.brwidth;
		// _ctx.strokeStyle = _param.brcolor;
		// _ctx.stroke();
	}

	// Desenhar linha com largura ponta a ponta (tubo)
	libcanvas.render_pipe = function (_ctx, _args){
		var _stdargs = {
			xmin: 0, ymin: 0,
			x1: 0, y1: 0,
			x2: 0, y2: 0,
			width: 0,
			bgcolor: '',
			brcolor: '', brwidth: 1
		};
		var _param = stdlib.objjoin(_args, _stdargs);
		var x1 = _param.x1;
		var x2 = _param.x2;
		var y1 = _param.y1;
		var y2 = _param.y2;
		var _width = _param.width;

		// Ajustes de X e Y
		var _adjx = (_param.xmin + _param.brwidth);
		var _adjy = (_param.ymin + _param.brwidth);

		var _cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			2: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			3: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			4: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}
		};
		// Ajustes de desenho
		_ctx.fillStyle = _param.bgcolor;
		_ctx.lineWidth = _param.brwidth;
		_ctx.strokeStyle = _param.brcolor;
		// Passar linha nos pontos
		_ctx.beginPath();
		libcanvas.trace_points( _ctx, _cords);
		_ctx.fill();
		_ctx.stroke();

		// // Desenhar linha com ponteira
		// _ctx.fillStyle = _param.bgcolor;
		// _ctx.beginPath();
		// _ctx.moveTo(_cords[0].x - _param.xmin + _param.brwidth, _cords[0].y - _param.ymin + _param.brwidth);
		// for (var a in _cords) _ctx.lineTo(_cords[a].x - _param.xmin + _param.brwidth, _cords[a].y - _param.ymin + _param.brwidth);
		// _ctx.fill();
		// // Fechar borda
		// _ctx.lineWidth = _param.brwidth;
		// _ctx.strokeStyle = _param.brcolor;
		// _ctx.stroke();
	}

	// Desenhar linha com ponta em flexa
	libcanvas.render_arrow = function (_ctx, _args){
		var _stdargs = {
			xmin: 0, ymin: 0,
			x1: 0, y1: 0,
			x2: 0, y2: 0,
			width: 0,
			bgcolor: '',
			brcolor: '', brwidth: 1
		};
		var _param = stdlib.objjoin(_args, _stdargs);

		var x1 = _param.x1;
		var x2 = _param.x2;
		var y1 = _param.y1;
		var y2 = _param.y2;
		var _width = _param.width;

		// Ajustes de X e Y
		var _adjx = (_param.xmin + _param.brwidth);
		var _adjy = (_param.ymin + _param.brwidth);

		var _cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -4 * _width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -4 * _width, _width)
			},
			2: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -4 * _width, 2 * _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -4 * _width, 2 * _width)
			},
			3: {
				x: _adjx + x2,
				y: _adjy + y2
			},
			4: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -4 * _width, -2*_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -4 * _width, -2 * _width)
			},
			5: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -4 * _width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -4 * _width, -_width)
			},
			6: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			7: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}
		};

		// Ajustes de desenho
		_ctx.fillStyle = _param.bgcolor;
		_ctx.lineWidth = _param.brwidth;
		_ctx.strokeStyle = _param.brcolor;
		// Passar linha nos pontos
		_ctx.beginPath();
		libcanvas.trace_points( _ctx, _cords);
		_ctx.fill();
		_ctx.stroke();
	}

	// Desenhar linha com ponteira afinada
	libcanvas.render_halfarrow = function (_ctx, _args){
		var _stdargs = {
			xmin: 0, ymin: 0,
			x1: 0, y1: 0,
			x2: 0, y2: 0,
			width: 0,
			bgcolor: '',
			brcolor: '', brwidth: 1
		};
		var _param = stdlib.objjoin(_args, _stdargs);

		var x1 = _param.x1;
		var x2 = _param.x2;
		var y1 = _param.y1;
		var y2 = _param.y2;
		var _width = _param.width;

		// Ajustes de X e Y
		var _adjx = (_param.xmin + _param.brwidth);
		var _adjy = (_param.ymin + _param.brwidth);

		var _cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -4 * _width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -4 * _width, _width)
			},
			2: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -4 * _width, 2 * _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -4 * _width, 2 * _width)
			},
			3: {
				x: _adjx + x2,
				y: _adjy + y2
			},
			4: {
				x: _adjx + x1,
				y: _adjy + y1
			}
		};
		// Ajustes de desenho
		_ctx.fillStyle = _param.bgcolor;
		_ctx.lineWidth = _param.brwidth;
		_ctx.strokeStyle = _param.brcolor;
		// Passar linha nos pontos
		_ctx.beginPath();
		libcanvas.trace_points( _ctx, _cords);
		_ctx.fill();
		_ctx.stroke();
	}


	// Desenhar linha com ponta em flexa com 1 segmento
	libcanvas.render_segmented_pointer = function (_ctx, _args){
		var _stdargs = {
			xmin: 0, ymin: 0,
			x1: 0, y1: 0,
			x2: 0, y2: 0,
			x3: 0, y3: 0,
			width: 0,
			bgcolor: '',
			brcolor: '', brwidth: 1
		};
		var _param = stdlib.objjoin(_args, _stdargs);

		var x1 = _param.x1; var x2 = _param.x2; var x3 = _param.x3;
		var y1 = _param.y1; var y2 = _param.y2; var y3 = _param.y3;
		var _width = _param.width;

		// Ajustes de X e Y
		var _adjx = (_param.xmin + _param.brwidth);
		var _adjy = (_param.ymin + _param.brwidth);

		if(1){
			var _lw = _width;

			// Linha pura
			_ctx.lineWidth = _lw;
			_ctx.strokeStyle = _param.bgcolor;

			// round, bevel, miter
			_ctx.lineJoin = 'round';

			_ctx.beginPath();
			// Posicao 1
			_ctx.moveTo(x1, y1);
			_ctx.lineTo(x2, y2);
			_ctx.lineTo(x3, y3);
			_ctx.stroke();
			_ctx.closePath();


			// PONTOS PRINCIPAIS
			_ctx.lineWidth = 1;
			libcanvas.render_fcircle(_ctx, x1, y1, 3, '#ff0000');
			libcanvas.render_fcircle(_ctx, x2, y2, 3, '#00aa00');
			libcanvas.render_fcircle(_ctx, x3, y3, 3, '#0000ff');
			// LINHA MERIDIONAL
			libcanvas.render_line(_ctx, x1, y1, x2, y2, '#ff00ff');
			libcanvas.render_line(_ctx, x2, y2, x3, y3, '#aaaa00');
		}

		return;

		var _cords;
		// Pontos principais
		_cords = {
			// Ponto A
			0: {
				x: _adjx + x1,
				y: _adjy + y1
			},
			// Acima do ponto A
			1: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			//2: Linha de encontra de A=>B e B=>C
			// Acima do ponto C
			3: {
				x: _adjx + x3 + libcanvas.new_x(x3 - x2, y3 - y2, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x3 - x2, y3 - y2, 0, -_width)
			},
			// Ponto C
			4: {
				x: _adjx + x3,
				y: _adjy + y3
			},
			// Abaixo do ponto C
			5: {
				x: _adjx + x3 + libcanvas.new_x(x3 - x2, y3 - y2, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x3 - x2, y3 - y2, 0, _width)
			},
			//6: Linha de encontra de C=>B e B=>A
			// Abaixo do ponto A
			7: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
		};

		// Desenvolvimento, parte 1 (A=>B)
		_cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			},

			3: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			},
			4: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			5: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}
		};

		// Desenvolvimento, parte 2 (C=>B)
		_cords = {
			6: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			},
			7: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width)
			},

			8: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width)
			},
			9: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, -_width)
			},
			10: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			}
		};

		// Desenvolvimento, juntando
		_cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			},

			3: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			},
			4: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},
			5: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			6: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			},
			7: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width)
			},

			8: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width)
			},
			9: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, -_width)
			},
			10: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			}
		};

		// Desenvolvimento, final 1
		_cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},
			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			},
			2: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width)
			},
			3: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, -_width)
			},
			4: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			},
			5: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width)
			},

			6: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			},
			7: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},

			8: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}

		};


		// Desenvolvimento, final 2
		_cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},

			// 1: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			// },

			1: {
				x: libcanvas.calc_midpoint(_adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width), _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width)),
				y: libcanvas.calc_midpoint(_adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width), _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width))
			},


			// 2: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width)
			// },

			3: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, -_width)
			},
			4: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			},

			5: {
				x: libcanvas.calc_midpoint(_adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width), _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width)),
				y: libcanvas.calc_midpoint(_adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width), _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width))
			},

			// 5: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width)
			// },
			// 6: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			// },

			7: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},

			8: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}

		};


		// Desenvolvimento, final 3
		_cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},

			1: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			},

			2: {
				x: libcanvas.calc_midpoint(_adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width), _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width)),
				y: libcanvas.calc_midpoint(_adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width), _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width))
			},


			3: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width)
			},

			4: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, -_width)
			},
			5: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			},

			6: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width)
			},

			7: {
				x: libcanvas.calc_midpoint(_adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width), _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width)),
				y: libcanvas.calc_midpoint(_adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width), _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width))
			},

			8: {
				x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
				y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			},

			9: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},

			10: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}

		};


		// Desenvolvimento, final 4
		_cords = {
			0: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			},

			// 1: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, _width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, _width)
			// },

			2: {
				// mais ou menos:
				// x: _adjx + x2 + libcanvas.new_x(x3 - x1, y3 - y1, 0, _width),
				// y: _adjy + y2 + libcanvas.new_y(x3 - x1, y3 - y1, 0, _width)
				// nao...
				// x: _adjx + x2 + libcanvas.new_x(x3 - x2, y3 - y1, 0, _width),
				// y: _adjy + y2 + libcanvas.new_y(x3 - x2, y3 - y1, 0, _width)

				x: _adjx + x2 + libcanvas.new_x(x3 - x1, y3 - y1, 0, _width),
				y: _adjy + y2 + libcanvas.new_y(x3 - x1, y3 - y1, 0, _width)

			},

			// 3: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, -_width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, -_width)
			// },

			4: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, -_width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, -_width)
			},
			5: {
				x: _adjx + x3 + libcanvas.new_x(x2 - x3, y2 - y3, 0, _width),
				y: _adjy + y3 + libcanvas.new_y(x2 - x3, y2 - y3, 0, _width)
			},

			// 6: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x3, y2 - y3, -_width, _width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x3, y2 - y3, -_width, _width)
			// },

			7: {
				// ok, torto
				// x: _adjx + x2 + libcanvas.new_x(x1 - x3, y1 - y3, 0, _width),
				// y: _adjy + y2 + libcanvas.new_y(x1 - x3, y1 - y3, 0, _width)

				// nao
				// x: _adjx + x3 + libcanvas.new_x(x3 - x1, y3 - y1, _width, _width),
				// y: _adjy + y3 + libcanvas.new_y(x3 - x1, y3 - y1, 0, _width)

				x: _adjx + x2 + libcanvas.new_x(x1 - x3, y1 - y3, 0, _width),
				y: _adjy + y2 + libcanvas.new_y(x1 - x3, y1 - y3, 0, _width)

			},

			// 8: {
			// 	x: _adjx + x2 + libcanvas.new_x(x2 - x1, y2 - y1, -_width, -_width),
			// 	y: _adjy + y2 + libcanvas.new_y(x2 - x1, y2 - y1, -_width, -_width)
			// },

			9: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, -_width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, -_width)
			},

			10: {
				x: _adjx + x1 + libcanvas.new_x(x2 - x1, y2 - y1, 0, _width),
				y: _adjy + y1 + libcanvas.new_y(x2 - x1, y2 - y1, 0, _width)
			}

		};

		var _colors = {
			0: '#ff0000',
			1: '#0000ff',
			2: '#00bb00',
			3: '#ff0000',
			4: '#cc0000',
			5: '#cc0000',
			6: '#aa0000',
			7: '#aa0000',
			8: '#33aa33',
			9: '#330033',
			10: '#ff0000',
			11: '#0000ff',
			12: '#00bb00',
			13: '#ff0000',
			14: '#cc0000',
			15: '#cc0000',
			16: '#aa0000',
			17: '#aa0000',
			18: '#33aa33',
			19: '#330033',
		};
		var _pw = 10;
		var _px = 8;
		var _py = 4;
		_ctx.font = '13px courier';
		if(1) for (var _idx in _cords){
			//libcanvas.render_circle(_ctx, _cords[_idx].x, _cords[_idx].y,  _pw, _colors[_idx]);
			libcanvas.render_times(  _ctx, _cords[_idx].x, _cords[_idx].y,  _pw, _colors[_idx]);
			_ctx.fillStyle = '#000000';
			_ctx.fillText("P"+_idx, _cords[_idx].x+_px, _cords[_idx].y+_py);
			_pw+=1;
			//_px+=5;
			_py-=4;
		}


		// Ajustes de desenho
		_ctx.fillStyle = _param.bgcolor;
		_ctx.lineWidth = _param.brwidth;
		_ctx.strokeStyle = _param.brcolor;
		// Passar linha nos pontos
		_ctx.beginPath();
		libcanvas.trace_points( _ctx, _cords);
		_ctx.fill();
		_ctx.stroke();
	}

	// Desenhar linha seguindo coordenadas .x e .y de uma lista de objetos
	libcanvas.trace_points = function(_ctx, _point_list){
		if('object'!=typeof(_point_list)) return;
		var _c = 0;
		for (var _idx in _point_list){
			if(_c++===0) _ctx.moveTo(_point_list[_idx].x, _point_list[_idx].y);
			_ctx.lineTo(_point_list[_idx].x, _point_list[_idx].y);
		}
	}

	// Desenhar linha reta
	libcanvas.render_line = function(_ctx, _x1, _y1, _x2, _y2, _color){
		if('undefined'!=typeof(_color)) _ctx.strokeStyle = _color;
		_ctx.beginPath();
		// Posicao 1
		_ctx.moveTo(_x1, _y1);
		_ctx.lineTo(_x2, _y2);
		_ctx.stroke();
	}

	// Desenhar X em contexto canvas
	libcanvas.render_times = function(_ctx, _x, _y, _width, _color){
		if('undefined'!=typeof(_color)) _ctx.strokeStyle = _color;
		// Diagonal top-left -> down-right
		libcanvas.render_line(_ctx, _x-_width, _y-_width, _x+_width, _y+_width);
		// Diagonal down-left -> top-right
		libcanvas.render_line(_ctx, _x-_width, _y+_width, _x+_width, _y-_width);
	}
	// Desenhar + em contexto canvas
	libcanvas.render_plus = function(_ctx, _x, _y, _width, _color){
		if('undefined'!=typeof(_color)) _ctx.strokeStyle = _color;
		// Diagonal top -> down
		libcanvas.render_line(_ctx, _x, _y-_width, _x, _y+_width);
		// Diagonal down-left -> top-right
		libcanvas.render_line(_ctx, _x-_width, _y, _x+_width, _y);
	}

	// Desenhar bolinha em contexto canvas
	libcanvas.render_circle = function(_ctx, _x, _y, _radius, _color){
		if('undefined'!=typeof(_color)) _ctx.strokeStyle = _color;
		_ctx.beginPath();
		_ctx.arc(_x, _y, _radius, 0, 360, 0);
		_ctx.stroke();
	}

	// Desenhar bolinha preenchida em contexto canvas
	libcanvas.render_fcircle = function(_ctx, _x, _y, _radius, _color){
		if('undefined'!=typeof(_color)){
			_ctx.strokeStyle = _color;
			_ctx.fillStyle = _color;
		}
		_ctx.beginPath();
		_ctx.arc(_x, _y, _radius, 0, 360, 0);
		_ctx.stroke();
		if('undefined'!=typeof(_color)) _ctx.fill();
	}

	// Funcoes auxiliares
	libcanvas.new_x = function(a, b, x, y) {
	    return Math.round( Math.cos( Math.atan2(y, x) + Math.atan2(b, a) ) * Math.sqrt(x * x + y * y) );
	}
	libcanvas.new_y = function(a, b, x, y) {
	    return Math.round( Math.sin( Math.atan2(y, x) + Math.atan2(b, a) ) * Math.sqrt(x * x + y * y) );
	}

	// Calcular ponto medio entre duas coordenadas no mesmo eixo (x1 e x2, ou y1 e y2)
	libcanvas.calc_midpoint = function(_p1,_p2){
		var _pa = _p1 > _p2 ? _p1 : _p2;
		var _pb = _p1 < _p2 ? _p1 : _p2;
		var _ret = (_pa / 2) + (_pb / 2);
		return _ret;
	}
















