
//	modulo para medir velocidade unica

// função para inserir propriedades no objeto do grafico (pre construcao do schema)
function jchart_ping_init(_nid){

	// padroes do tipo
	var _chart = {
		width: jchart_list[_nid].width-100,
		height: jchart_list[_nid].height-120,
		position: 'absolute',
		top: 30,
		right: 10,
		gradient: palette.gradient({
			type: 'horizontal',
			colors: {0: '#CFD5E2', 1: '#F1F2F7'},
			linewidth: 2,
			linecolor: '#0000aa'
		}),
		border: '1px solid #022D9A',
		z: 10
	};

	// exportar parametros chart
	var _u = jchart_list[_nid].chart;			// salvar versao original
	jchart_list[_nid].chart = _chart;			// colocar versao padrao
	for(var _kx in _u) jchart_list[_nid].chart[_kx] = _u[_kx];	// copiar do antigo original por cima do padrao

	// Series padrao
	// - Latencia
	if( stdlib.isundef(jchart_list[_nid].series['us'])){
		jchart_list[_nid].series.us = jchart_serie_std();
		jchart_list[_nid].series.us.label = 'Latency';
		jchart_list[_nid].series.us.type = 'area';
		jchart_list[_nid].series.us.areacolor = '#33aa4466';
		jchart_list[_nid].series.us.linecolor = '#009900';
		jchart_list[_nid].series.us.linewidth = '2.0';
		jchart_list[_nid].series.us.shadow = 0;
		jchart_list[_nid].series.us.sdraw = 1;
	}
	// - Perda de pacotes
	if( stdlib.isundef(jchart_list[_nid].series['lost'])){
		jchart_list[_nid].series.lost = jchart_serie_std();
		jchart_list[_nid].series.lost.label = 'Lost';
		jchart_list[_nid].series.lost.type = 'line';
		jchart_list[_nid].series.lost.linecolor = '#AA000055';
		jchart_list[_nid].series.lost.linewidth = '2.0';
		jchart_list[_nid].series.lost.areacolor = '#FF000099';
		jchart_list[_nid].series.lost.shadow = 0;
		jchart_list[_nid].series.lost.sdraw = 0;
	}

	// inicializar fila de informacoes
	//jchart_list[_nid].queue = {};
	
	// maximo de elementos na fila (queue)
	jchart_list[_nid]._xstart = 0;

	// maximo de colunas
	//if(jchart_list[_nid].columns<10) jchart_list[_nid].columns = 10;
	jchart_list[_nid].colwidth = 10;
	jchart_list[_nid].columns = stdlib.toint(jchart_list[_nid].chart.width / jchart_list[_nid].colwidth);
	jchart_list[_nid]._qsize = jchart_list[_nid].columns+1;

	// estatisticas do grafico
	jchart_list[_nid]._stats = {};
	// numero maximo registrado
	jchart_list[_nid]._max = 0;
	// valor que representa o teto do grafico (para orientação)
	jchart_list[_nid]._topmax = 0;
	
	jchart_list[_nid]._min = false;
	// numero de elmentos validos
	jchart_list[_nid]._count = 0;
		
	// valor de referencia vertical entre valor e pixel
	jchart_list[_nid]._perpixel = 1;

	// Permitir reimpressao de dado repetido no motor ajax
	jchart_list[_nid].modified = false;

	// sanatizar cores das series
	for(var _seid in jchart_list[_nid].series){
		var _serie = stdlib.unlink(jchart_list[_nid].series[_seid]);
		var _type = _serie.type;

		// cor da serie
		var _base_color = _serie.color;
		var _area_color = _serie.areacolor;
		var _line_color = _serie.linecolor;
		
		// importar da serie
		// cor basica
		if(_base_color=='' && (_type=='area' && _area_color != '')) _base_color = _area_color;
		if(_base_color=='' && (_type=='line' && _line_color != '')) _base_color = _line_color;
		if(_base_color=='') _base_color = _area_color;
		if(_base_color=='') _base_color = '#f0f';

		// cor de preenchimento
		if(_serie.areacolor!='') _area_color = _serie.areacolor;	
		if(_area_color=='') _area_color = palette.brightness(_base_color, 10); // padrao ba area mais clara que a cor padrao

		// cor de linha
		if(_serie.linecolor!='') _line_color = _serie.linecolor;
		if(_line_color=='') _line_color = palette.brightness(_base_color, -40); // padrao da linha mais escura que a cor padrao

		// traducao RGBA
		var __base_color = palette.get(_base_color);
		var __area_color = palette.get(_area_color);
		var __line_color = palette.get(_line_color);
		_base_color = __base_color.rgba;
		_area_color = __area_color.rgba;
		_line_color = __line_color.rgba;

		// largura da linha de desenho visivel
		var _line_width = 1;
		if(_serie.linewidth) _line_width = _serie.linewidth;
		
		// sombra (apenas para linha)
		var _shadow = 0;
		var _shadow_color = '';
		if(_type=='line') _shadow = _serie.shadow;
		if(_shadow) _shadow_color = palette.get('#0003').rgba;

		// exportar oficialmente
		jchart_list[_nid].series[_seid].color = _base_color;
		jchart_list[_nid].series[_seid].areacolor = _area_color;
		jchart_list[_nid].series[_seid].linecolor = _line_color;
	}
	// init de cores basicas
	jchart_list[_nid].bgcolor = jchart_list[_nid].bgcolor=='transparent'?'#ffffffff' : palette.get(jchart_list[_nid].bgcolor).rgba;
	jchart_list[_nid].color = palette.get(jchart_list[_nid].color).rgba;
	return(true);
}

// funcao para inicializar o grafico
function jchart_ping_start(_nid){
	var _html = '';
	var _st;

	// instalar canvas do draw e da legenda
	var _draw = {
		width: jchart_list[_nid].width,
		height: jchart_list[_nid].height,
		border: 'none',
		top: 0,
		right: 0,
		position: 'absolute',
		z: 1
	};
	_st = stdlib.mkstyle(_draw);
	_html  = '<canvas id="'+jchart_list[_nid].draw_canvas_id+'"';
	_html += ' width="'+_draw.width+'"';
	_html += ' height="'+_draw.height+'"';
	_html += ' class="jchart_canvas_draw" style="'+_st+'">Err: HTML5 nao suportado.</canvas>';
	stdlib.set_html(jchart_list[_nid].draw_id, _html);
}

// limpar grafico
function jchart_ping_clear(_nid){
	if(!jchart_list[_nid]._canvas) jchart_list[_nid]._canvas = stdlib.getdom(jchart_list[_nid].canvas_id);
	if(jchart_list[_nid]._canvas) jchart_list[_nid]._canvas.width = jchart_list[_nid]._canvas.width;
	if(jchart_list[_nid]._draw) jchart_list[_nid]._draw.width = jchart_list[_nid]._draw.width;
}

// função de impressão da queue no canvas, atualizacao de legendas
function jchart_ping_chart_print(_nid){

	// limpar tela
	jchart_ping_clear(_nid);

	// calcula estatisticas e imprimir labels, perpixel depende de print_stats
	jchart_ping_print_stats(_nid);
	
	// palco de desenho
	if(!jchart_list[_nid]._canvas) jchart_list[_nid]._canvas = stdlib.getdom(jchart_list[_nid].canvas_id);
	if(!jchart_list[_nid]._canvas){
		stdlib.debug("FATAL, impossivel pegar o canvas", true);
		return;
	}
	// criar contexto para desenhar
	var _chart = jchart_list[_nid]._canvas.getContext("2d");

	// calcular relacao entre unicade de valor e pixel
	//jchart_list[_nid]._perpixel = jchart_list[_nid].chart.height / jchart_list[_nid]._max;
	var _perpixel = jchart_list[_nid]._perpixel;
	
	// ultimas posicoes registradas para uso do desenho atual
	var _last_x = 0;
	var _last_y = 0;

	// dimensoes
	var _width = jchart_list[_nid].chart.width;
	var _height = jchart_list[_nid].chart.height;

	// calcular largura da coluna
	var _cols = jchart_list[_nid].columns;
	var _colwidth = _width / _cols;

	// posicao de inicio
	var _x_start = jchart_list[_nid]._xstart;

	var _bottom = jchart_list[_nid].chart.top + jchart_list[_nid].chart.height;
	var _y_start = _bottom+4;		// distancia do topo
	var _y_stop = _height;

	// desenhar linhas divisoras
	// altura da linha divisoria
	var _hline_height = _height / 10;
	for(var _k = _hline_height; _k < _height; _k+=_hline_height){
		// desenhar linha/linha delineadora			
		_chart.beginPath();
		_chart.lineWidth = 0.3;
		_chart.strokeStyle = 'rgba(255,255,255,0.5)';
		_chart.moveTo(0, _k);
		_chart.lineTo(_width, _k);
		_chart.stroke();
	}


	// percorrer queue e desenhar graficos e linhas!
	var _last_latency = 0;
	for(var _seid in jchart_list[_nid].series){
		//if(_seid!='a') continue;

		var _serie = jchart_list[_nid].series[_seid];
		var _type = _serie.type;
		var _c = 0;
		var _inlost = 0;

		// cor da serie
		var _base_color = _serie.color;
		var _area_color = _serie.areacolor;
		var _line_color = _serie.linecolor;

		// largura da linha de desenho visivel
		var _line_width = 1;
		if(_serie.linewidth) _line_width = _serie.linewidth;
		
		// sombra (apenas para linha)
		var _shadow = 0;
		var _shadow_color = '';
		if(_type=='line') _shadow = _serie.shadow;
		if(_shadow) _shadow_color = palette.get('#0003').rgba;

		for(var _i = 1; _i <= jchart_list[_nid]._qsize; _i++){
			var _slot = jchart_list[_nid].queue[_i];
			if(_slot==false||_slot==-1) continue;
			var _v = _slot[_seid];

			// Usar ultima latencia para caso de perdas
			_inlost = 0;
			if(_seid == 'us' && _v < 1){
				_inlost = 1;
				_v = _last_latency;
			}

			// posicao relativa dessa representacao (x inicial)
			var _temp_x = _x_start + (_colwidth * _i) - _colwidth;
			var _temp_y = _y_stop - (_v * _perpixel);

			// Em caso de perda
			if(_seid==='lost'){

				if(_v){
					// Desenhar Linha vermelha
					var _ty=_y_stop;

					// quadrado
					_chart.lineWidth = 1;
					_chart.strokeStyle = _serie.linecolor;
					_chart.beginPath();
					_chart.fillStyle=_serie.areacolor;

					var _sz = 10;
					_chart.moveTo(_temp_x, _y_stop); // marcar na base a direita

					_chart.lineTo(_temp_x - _sz, _y_stop); // para esquerda

					_chart.lineTo(_temp_x - _sz, _y_stop - _y_start); // para cima

					_chart.lineTo(_temp_x, _y_stop - _y_start); // para a direita

					_chart.lineTo(_temp_x, _y_stop); // para baixo

					_chart.fill();
					_chart.closePath();
					_chart.stroke();

				}
				continue;
			}

			// segundo passo, desenhar
			if(_c){
				// desenhar preenchimento para area
				if(_type=='area'){
					// linha de desenho, invisivel
					_chart.lineWidth = 0;
					_chart.strokeStyle = "rgba(255,255,255,0.0)";
					_chart.beginPath();
					_chart.fillStyle=_area_color;
					_chart.lineTo(_temp_x, _temp_y);
					_chart.lineTo(_temp_x, _y_stop);
					_chart.lineTo(_last_x, _y_stop);
					_chart.lineTo(_last_x, _last_y);
					//_chart.endFill();
					_chart.closePath();
					_chart.fill();
					_chart.stroke();
				}

				// desenhar linha/linha delineadora			
				_chart.beginPath();
				_chart.lineJoin = "round";
				_chart.lineCap = "round";
				_chart.lineWidth = _line_width;
				_chart.strokeStyle = _line_color;
				_chart.moveTo(_last_x, _last_y);
				_chart.lineTo(_temp_x, _temp_y);
				_chart.stroke();
				
				// desenhar sombra da linha
				if(_shadow){
					_chart.beginPath();
					_chart.lineJoin = "round";
					_chart.lineCap = "round";
					_chart.lineWidth = _shadow;
					_chart.strokeStyle = _shadow_color;
					_chart.moveTo(_last_x-1, _last_y+_shadow);
					_chart.lineTo(_temp_x-1, _temp_y+_shadow);
					_chart.stroke();
				}

			}else{
				// primeiro passo, colocar cursor no ponto para que o proximo passo ja desenhe a linha adiante
				_chart.moveTo(_temp_x, _temp_y);
			}
			_chart.moveTo(_temp_x, _temp_y);
			_last_x = _temp_x;
			_last_y = _temp_y;
			if(_v) _last_latency = _v;
			_c++;
		}
	}
}

// funcao para receber dados JSON enviados pelo servidor
/*
	formato do json:
	{
		a: 30,
		b: 33,
		c: 29,
		...	
	}
	chaves ignoradas: sucess, error, errno
*/
function jchart_ping_rx(_nid, _json){
	if('object'!=typeof(_json)) return;

	// repassar para funcao de pre-processamento
	if(typeof(jchart_list[_nid].onpreset)=='function'){
		var _new_json;
		_new_json = jchart_list[_nid].onpreset(_nid, _json);
		if(typeof(_new_json)=='object') _json = _new_json;
	}

	// criar objeto do slot vazio
	var _slot = {};
	for(var _kx in jchart_list[_nid].series) _slot[_kx] = 0;

	// obter numeros
	for(var _wx in _json){
		if(_wx=='sucess'||_wx=='error'||_wx=='errno') continue;
		// procurar indece idx no slot
		for(var _tx in _slot) if(_tx==_wx) _slot[_wx] = stdlib.tofloat(_json[_wx]);	
	}
	
	// armazenar na fila
	jchart_ping_fifo(_nid, _slot);
	
	// imprimir queue dentro do grafico
	jchart_ping_chart_print(_nid);

	// repassar para funcao de entrada
	if(typeof(jchart_list[_nid].onset)=='function') jchart_list[_nid].onset(_nid, _json, _slot);
	
}

// armazena slot na fila
function jchart_ping_fifo(_nid, _slot){
	var _queue_size = jchart_list[_nid]._qsize;

	// calcular maximo
	jchart_list[_nid]._max = 10;

	/*
		mover valores, o valor novo fica sempre no final, assim:
		1	2	
		2	3
		3	4
			5*
	*/
	for(var _i = 2; _i <= _queue_size; _i++){
		var _cp = jchart_list[_nid].queue[_i];
		if(typeof(_cp)=='object'){
			// slot movido!
			jchart_list[_nid].queue[_i-1] = stdlib.objcopy(_cp);
		}else{
			// valor vazio (-1) movido
			jchart_list[_nid].queue[_i-1] = -1;
		}
	}
	// hospedar novo valor
	jchart_list[_nid].queue[_queue_size] = _slot;
}



/*
	atualizar estatisticas e valores
*/
function jchart_ping_print_stats(_nid){
	var _queue_size = jchart_list[_nid]._qsize;
	var _si;
	// iniciar stats
	jchart_list[_nid]._stats = {};

	// calcular minimo, media e maximo de todas as series
	for(_si in jchart_list[_nid].series){
		// inicializar dados estatisticos da serie
		jchart_list[_nid]._stats[_si] = {
			_count: 0,		// total de elementos preenchidos
			_total: 0,		// total somado de tudo
			_max: false,	// valor maximo
			_min: false,	// valor minimo
			_cur: false,	// valor corrente
			_avg: false		// valor medio
		};
	}

	// Coletar respostas
	var _replies = 0;
	var _losts = 0;

	// percorrer queue e coletar estatisticas
	var _i;
	var _si;
	for(_i = 1; _i <= _queue_size; _i++){
		var _slot =  jchart_list[_nid].queue[_i];
		if(_slot===false||_slot==-1) continue;
		_replies++;

		for(_si in _slot){
			var _v = _slot[_si];
			if(stdlib.isfalse(_v)||_v==-1) continue;

			jchart_list[_nid]._stats[_si]._count++;

			if(_si=='lost' && _v) _losts++;

			// coletar maximo
			if(jchart_list[_nid]._stats[_si]._max==false || _v > jchart_list[_nid]._stats[_si]._max){
				jchart_list[_nid]._stats[_si]._max = _v;
			}
			// coletar minimo
			if(jchart_list[_nid]._stats[_si]._min==false || _v < jchart_list[_nid]._stats[_si]._min){
				jchart_list[_nid]._stats[_si]._min = _v;
			}

			// calcular total
			jchart_list[_nid]._stats[_si]._total += _v;

			// coletar ultimo valor
			jchart_list[_nid]._stats[_si]._cur = _v;
		}
	}
	_lostpc = 0;
	if(_replies && _losts){
		_lostpc = stdlib.to_fixed( (100 * _losts) / _replies, 2 );
	}

	// resumir estatistica (media)
	var _si;
	jchart_list[_nid]._max = 10;
	jchart_list[_nid]._min = false;
	for(_si in jchart_list[_nid].series){
		// calcular media
		jchart_list[_nid]._stats[_si]._avg = 0;
		if(jchart_list[_nid]._stats[_si]._total && jchart_list[_nid]._stats[_si]._count){
			jchart_list[_nid]._stats[_si]._avg = jchart_list[_nid]._stats[_si]._total / jchart_list[_nid]._stats[_si]._count;
		}
		// calcular maximo
		if(jchart_list[_nid]._stats[_si]._max > jchart_list[_nid]._max) jchart_list[_nid]._max = jchart_list[_nid]._stats[_si]._max;

		// calcular minimo
		if(jchart_list[_nid]._min===false || jchart_list[_nid]._stats[_si]._min < jchart_list[_nid]._min) jchart_list[_nid]._min = jchart_list[_nid]._stats[_si]._min;
		
		// a quantidade de qualquer serie é o total de slots
		jchart_list[_nid]._count = jchart_list[_nid]._stats[_si]._count;
	}

	// Procurar um multiplo de 10 mais proximo
	var _r = (jchart_list[_nid]._max % 1000);
	jchart_list[_nid]._max += _r;
	
	// calcular valor maximo da linha superior
	jchart_list[_nid]._topmax = jchart_list[_nid]._max;

	// buscar valores de grandeze
	var _g = 10;
	var _jg;
	for(_jg = 100; true; _jg *= 10){
		if(jchart_list[_nid]._topmax < _jg){
			_g = _jg / 10;
			break;
		}
	}
	// grandeza obtida, procurar valores com intervalos de 40% até encontrar teto mais proximo
	var _pc = _g * 0.4; if(_pc < 2) _pc = 2;
	var _top = jchart_list[_nid]._topmax;
	jchart_list[_nid]._topmax = 0;
	while(jchart_list[_nid]._topmax < _top) jchart_list[_nid]._topmax += _pc;
	if(jchart_list[_nid]._topmax==jchart_list[_nid]._max) jchart_list[_nid]._topmax+=_pc;

	// calcular relacao entre pixel e valor maximo representavel
	jchart_list[_nid]._perpixel = jchart_list[_nid].chart.height / jchart_list[_nid]._topmax;

	// preencher canvas de informacoes estatisticas
	// palco de desenho
	if(!jchart_list[_nid]._draw) jchart_list[_nid]._draw = stdlib.getdom(jchart_list[_nid].draw_canvas_id);
	if(!jchart_list[_nid]._draw){
		stdlib.debug("FATAL, impossivel pegar o canvas DRAW", true);
		return;
	}
	// criar contexto para desenhar
	var _draw = jchart_list[_nid]._draw.getContext("2d");

	// limpar
	// referencias locais de localizacao do convas do grafico
	var _left = jchart_list[_nid].width - jchart_list[_nid].chart.width - jchart_list[_nid].chart.right;
	var _top = jchart_list[_nid].chart.top+1; // incremento da borta
	var _bottom = jchart_list[_nid].chart.top + jchart_list[_nid].chart.height;
	var _height = _bottom - _top;
	// dados do canvas
	var _cwidth = jchart_list[_nid].chart.width;
	var _cheight = jchart_list[_nid].chart.height;
	// desenhar linhas divisoras e labels
	// obter salto entre valor base e linha superior
	var _vinterval = jchart_list[_nid]._topmax / 10;
	// altura da linha divisoria
	var _hline_height = _cheight / 10;
	_left-=10;
	var _m = 0;
	var _k;
	for(_k = _top; _k < _cheight+_top+_hline_height; _k+=_hline_height){
		// calcular valor a exibir
		var _v = (_vinterval*(10-_m));

		// Slot nao preenchido
		if(_v<0) continue;
		
		// desenhar linha/linha delineadora	ao lado do valor a esquerda		
		_draw.beginPath();
		_draw.lineWidth = 1;
		_draw.strokeStyle = 'rgba(0,0,0,3)';
		_draw.moveTo(_left+2, _k);
		_draw.lineTo(_left+8, _k);
		_draw.stroke();	

		// colocar textos nas linhas indicadores
		_draw.fillStyle = jchart_list[_nid].color;
		_draw.font = "10pt Helvetica";
		_draw.textAlign = "right";
		_draw.textBaseline = "middle";
		
		// valor no label lateral
		_draw.fillText( stdlib.to_fixed(_v/1000, 3), _left-2, _k);
		
		_m++;
	}

	// imprimir series com valores correntes, minimo, medio, maximo
	var _n = 1;
	var _y_start = _bottom+4;		// distancia do topo
	var _x_start = _left+10;	// distancia da linha esquerda do grafico
	var _y_distance = 22;			// distancia entre series
	
	// imprimir cabecalho das tabelas
	// largura disponivel para isso
	var _label_width = 60;
	var _width_table = _cwidth - _label_width;	// largura do grafico menos o usado para o label da serie
	var _x_table = _x_start + _label_width;
	var _y_table = _y_start + 10;
	var _interval_table = (_width_table / 4)-1;
	var _headers = {_cur: 'Atual', _min: 'Mínimo', _avg: 'Média', _max: 'Máximo'};
	var _h = 1;
	for(var _ih in _headers){
		_draw.fillStyle = jchart_list[_nid].color;
		_draw.font = "9pt Helvetica";
		_draw.textAlign = "right";
		_draw.textBaseline = "middle";
		_draw.fillText(_headers[_ih], _x_table+(_interval_table*_h)+1, _y_table);
		_h++;
	}
	
	// imprimir series
	for(var _seid in jchart_list[_nid].series){
		var _serie = jchart_list[_nid].series[_seid];
		var _y = _y_start + (_n*_y_distance);
		var _x = _x_start;
		var _type = _serie.type;

		// icone da serie
		switch(_type){
			case 'area':
			case 'line':
				// quadrado
				_draw.lineWidth = 1;
				_draw.strokeStyle = _serie.linecolor;
				_draw.beginPath();
				_draw.fillStyle=_serie.areacolor;
				var _sz = 13;
				_draw.moveTo(_x, _y);
				_draw.lineTo(_x+_sz, _y);
				_draw.lineTo(_x+_sz, _y+_sz);
				_draw.lineTo(_x, _y+_sz);
				_draw.lineTo(_x, _y);
				_draw.fill();
				_draw.closePath();
				_draw.stroke();
				break;
			/*
			case 'line':
				// linha
				var _lw = stdlib.toint(_serie.linewidth); if(!_lw) _lw = 1;
				_draw.lineWidth = _lw;
				_draw.strokeStyle = _serie.linecolor;
				_draw.beginPath();
				var _sz = 13;
				_draw.moveTo(_x, _y+_sz);
				_draw.lineTo(_x+_sz/2, _y);
				_draw.lineTo(_x+_sz, _y+_sz);
				_draw.stroke();
				break;
			*/
		}

		// label da serie
		_draw.fillStyle = jchart_list[_nid].color;
		_draw.font = "10pt Helvetica";
		_draw.textAlign = "left";
		_draw.textBaseline = "top";
		_draw.fillText(_serie.label, _x+18, _y);

		// imprimir valores
		var _xh = 1;
		for(var _xih in _headers){
			var _sv = jchart_list[_nid]._stats[_seid][_xih];

			// calcular valor a exibir
			var _nv = _sv;

			if(_seid=='lost'){
				_nv = _lostpc + ' %';
			}else{
				_nv = ( _nv ? stdlib.to_fixed(_nv/1000, 3) : '---' )  + ' ms';
			}
			_draw.fillStyle = jchart_list[_nid].color;
			_draw.font = "10pt Helvetica";
			_draw.textAlign = "right";
			_draw.textBaseline = "middle";
			_draw.fillText(_nv, _x_table+(_interval_table*_xh), _y);
			_xh++;
			if(_seid=='lost') break;
		}	
		_n++;
	}
}






















