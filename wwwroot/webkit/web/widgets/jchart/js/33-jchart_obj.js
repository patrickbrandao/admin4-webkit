
/* objeto criador de jchart */

	// Retornar serie padrao
	function jchart_serie_std(){
		var _serie = {
			label: 'Serie',
			color: '#aa0000',
			areacolor: '#00aa00',
			linecolor: '#0000aa',
			type: 'line',
			linewidth: 1,
			shadow: 1,
			sdraw: 1
		};
		return _serie;
	}

	// Criticar objeto
	function jchart_properties(_sid, _input){
		var _cht = {

		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			sid: '',						/* identificador de jtable - string */
			nid: 0,						/* identificador numerico do grid - numerico */
			domid: false,					/* identificador do div onde o grafico sera instalado */
	
			// tipos: procura modulo gerador em jchart_modules: rate, ping
			type: 'rate',
	
			// div do grafico deve ser relativa
			position: 'relative',

			/*
				objeto com propriedades modulares do grafico
			*/
			chart: {},
			
			// declaracao de series do grafico (quantidade de valores representados por tempo, como 2 colunas no mes, o down e up)
			series: {},
	
			// fila de dados
			queue: {},
			
			/* tipo de numeros
				bit
				byte
				money
				number
				kbit
				
			*/
			dataformat: 'bit',
			fixedsize: 0,
			
			// numero de colunas
			columns: 1,
			
			/*
				objeto com legenda vertical, normalmente a esquerda
			*/
			_: {},
	
			// motor de datasource
			loadmethod: 'static',
			datasource: false,
			uajax_nid: 0,
	
			// eventos do jchart
			onbuild: false,		/* evento executado apos construcao concluida */
			onreload: false,		/* evento disparado sempre que houver atualizacao de dados */

			// funcao de pre-processamento do retorno
			onpreset: false,
		
			// evento ao receber dados remotos (pos processados)
			onset: false,

			// eventos interativos
			onclick: false,		/* evento on-click global do ubuttons */
	
			// funcao para usar dados recebidos do servico
			onreply: false,

			/* dimensoes em pixels ou porcentagem */
			width: 500,
			height: 400,
			
			// cores
			bgcolor: '#fff',
			color: 'red',

			// largura da coluna padrao
			colwidth: 10

		};

		/* importar propriedades do parametro */
		if('object'==typeof(_input))
			for(var _kx in _input)
				_cht[_kx]=_input[_kx];

		/* usar sid como dom padrao */
		_cht.sid = _sid;
		/* gerar id */
		_cht.nid = stdlib.str2number(_sid);

		// propriedades do grafico
		if('object'!=typeof(_cht.chart)) _cht.chart = {};

		// domid
		if(stdlib.isfalse(_cht.domid)) _cht.domid = _sid;

		// series
		if('object'!=typeof(_cht.series)) _cht.series = {};
		_cht.series_count = stdlib.objcount(_cht.series);

		// ids
		_cht.draw_id = _sid + '_draw';
		_cht.draw_canvas_id = _sid + '_drawcanvas';
		_cht.legend_id = _sid + '_legend';
		_cht.canvas_id = _sid + '_canvas';
		_cht.title_id = _sid +'_title';
		_cht.vaxis_id = _sid +'_vaxis';
		
		
		// objetos dom carregados
		_cht._canvas = false;
		_cht._draw = false;

		// sanatizar series
		if('object'!=typeof(_cht.series)) _cht.series = {};

		for(var _seid in _cht.series){
			var _s = _cht.series[_seid];
			if('object'!=typeof(_cht.series[_seid])) _s = {};
			var _df = jchart_serie_std();
			for(var _di in _df){
				if(!stdlib.keyexist(_s, _di)) _s[_di] = _df[_di];
				_s[_di] = stdlib.var_default(_s[_di], _df[_di]);
			}
			_s.label = jlang_detect(_s.label);
			_cht.series[_seid] = _s;
		}

		return(_cht);
	}


